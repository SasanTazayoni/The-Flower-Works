import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_NAME } from './site';

interface PageMetadataOptions {
  /** Route path, e.g. '/about'. Resolved against `metadataBase` in the root layout. */
  path: string;
  title: string;
  description: string;
}

/**
 * Builds a page's title, description, canonical URL and Open Graph tags from one source.
 * A page's `openGraph` replaces the layout's rather than merging with it, so every field
 * is set here.
 */
export function pageMetadata({ path, title, description }: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: DEFAULT_OG_IMAGE,
    },
  };
}
