import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_NAME } from './site';

interface PageMetadataOptions {
  path: string;
  title: string;
  description: string;
}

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
