import { readFileSync } from 'node:fs';
import path from 'node:path';

export type CssRule = { selector: string; declarations: string; media: string | null };

export function parseCss(source: string): CssRule[] {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules: CssRule[] = [];
  const stack: string[] = [];
  let buffer = '';
  for (const char of css) {
    if (char === '{') {
      stack.push(buffer.trim());
      buffer = '';
    } else if (char === '}') {
      const selector = stack.pop();
      if (selector && !selector.startsWith('@') && !stack.some((p) => p.startsWith('@keyframes'))) {
        const media = [...stack].reverse().find((p) => p.startsWith('@media')) ?? null;
        rules.push({ selector, declarations: buffer.trim(), media });
      }
      buffer = '';
    } else {
      buffer += char;
    }
  }
  return rules;
}

export function declaration(rule: CssRule, property: string): string | undefined {
  const match = rule.declarations.match(new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*([^;]+)`));
  return match?.[1]?.trim();
}

export const siteCss = () => readFileSync(path.resolve('src/app/styles.css'), 'utf8');

export function mediaMatches(media: string | null, width: number): boolean {
  if (!media) return true;
  return [...media.matchAll(/\((min|max)-width:\s*(\d+)px\)/g)].every(([, kind, value]) =>
    kind === 'min' ? width >= Number(value) : width <= Number(value),
  );
}
