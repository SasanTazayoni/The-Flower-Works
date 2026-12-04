import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { SITE_URL } from './src/lib/site';

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const htaccess = readFileSync('public/.htaccess', 'utf8').replace(/\r/g, '');
const vercelHeaders: { key: string; value: string }[] = vercel.headers[0].headers;
const header = (key: string) => vercelHeaders.find((h) => h.key === key)?.value;
const csp = header('Content-Security-Policy')!;
const directive = (name: string) =>
  csp.split('; ').find((d) => d === name || d.startsWith(`${name} `));
const externalOrigins = csp.match(/https:\/\/[\w.-]+/g) ?? [];
const host = new URL(SITE_URL).host;

describe('Vercel security headers (vercel.json)', () => {
  test('apply to every route', () => {
    expect(vercel.headers).toHaveLength(1);
    expect(vercel.headers[0].source).toBe('/(.*)');
  });

  test.each([
    ['X-Frame-Options', 'SAMEORIGIN'],
    ['X-Content-Type-Options', 'nosniff'],
    ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ])('sends %s: %s', (key, value) => {
    expect(header(key)).toBe(value);
  });

  test('turns off browser features the site never uses', () => {
    expect(header('Permissions-Policy')).toMatch(/camera=\(\).*microphone=\(\).*geolocation=\(\)/);
  });
});

describe('Content-Security-Policy', () => {
  test('loads everything from this site by default, and never plugins', () => {
    expect(directive('default-src')).toBe("default-src 'self'");
    expect(directive('object-src')).toBe("object-src 'none'");
    expect(directive('base-uri')).toBe("base-uri 'self'");
  });

  test('loads scripts, styles and fonts only from this site', () => {
    expect(directive('script-src')).toBe("script-src 'self' 'unsafe-inline'");
    expect(directive('style-src')).toBe("style-src 'self'");
    expect(directive('font-src')).toBe("font-src 'self'");
  });

  test('lets the contact form post to Formspree and the contact page embed Google Maps', () => {
    expect(directive('form-action')).toBe("form-action 'self' https://formspree.io");
    expect(directive('frame-src')).toBe('frame-src https://www.google.com');
  });

  test('stops other sites framing these pages', () => {
    expect(directive('frame-ancestors')).toBe("frame-ancestors 'self'");
  });

  test('allows only the third parties the privacy policy names', () => {
    expect([...new Set(externalOrigins)].sort()).toEqual(['https://formspree.io', 'https://www.google.com']);
    const policy = readFileSync('src/app/privacy-policy/page.tsx', 'utf8');
    expect(policy).toContain('Formspree');
    expect(policy).toContain('Google Maps');
  });

  test('allows the form endpoint and map the contact page actually uses', () => {
    const page = readFileSync('src/app/contact/page.tsx', 'utf8');
    const action = page.match(/action="(https:\/\/[^"/]+)/)![1];
    const frame = page.match(/src="(https:\/\/[^"/]+)/)![1];
    expect(directive('form-action')).toContain(action);
    expect(directive('frame-src')).toContain(frame);
  });
});

describe('Hostinger configuration (public/.htaccess)', () => {
  const htaccessHeader = (key: string) =>
    htaccess.match(new RegExp(`Header always set ${key} "([^"]+)"`))?.[1];

  test('sends exactly the same security headers as Vercel', () => {
    for (const { key, value } of vercelHeaders) expect(htaccessHeader(key), key).toBe(value);
  });

  test('adds HSTS without covering subdomains', () => {
    expect(htaccessHeader('Strict-Transport-Security')).toBe('max-age=31536000');
  });

  test('serves about.html for /about, despite the about/ data folder next to it', () => {
    expect(htaccess).toContain('DirectorySlash Off');
    expect(htaccess).toContain('RewriteOptions AllowNoSlash');
    expect(htaccess).toMatch(
      /RewriteCond %\{REQUEST_FILENAME\}\.html -f\s+RewriteRule \^\(\[\^\.\]\+\)\$ \$1\.html \[L\]/,
    );
  });

  test('redirects http to https on the canonical domain, guarding against a CDN redirect loop', () => {
    expect(htaccess).toMatch(
      new RegExp(
        String.raw`RewriteCond %\{HTTPS\} !=on\s+RewriteCond %\{HTTP:X-Forwarded-Proto\} !\^https\$ \[NC\]\s+RewriteRule \^ ${SITE_URL.replace(/\./g, '\\.')}%\{REQUEST_URI\} \[R=301,L\]`,
      ),
    );
  });

  test('redirects www to the bare domain the canonical URLs use', () => {
    expect(htaccess).toContain(`RewriteCond %{HTTP_HOST} ^www\\.${host.replace(/\./g, '\\.')}$ [NC]`);
    expect(htaccess).toContain(`RewriteRule ^ ${SITE_URL}%{REQUEST_URI} [R=301,L]`);
  });

  test('redirects /page/ to /page straight to https', () => {
    expect(htaccess).toContain(`RewriteRule ^(.+)/$ ${SITE_URL}/$1 [R=301,L]`);
  });

  test('maps Next.js prefetch requests to the files the export writes', () => {
    expect(htaccess).toContain(
      'RewriteRule ^(.*)/__next\\.([^/]+)\\.__PAGE__\\.txt$ $1/__next.$2/__PAGE__.txt [L]',
    );
  });

  test("shows the site's own 404 page and hides folder listings", () => {
    expect(htaccess).toContain('ErrorDocument 404 /404.html');
    expect(htaccess).toMatch(/Options -Indexes/);
  });
});
