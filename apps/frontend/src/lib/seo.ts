import type { Metadata } from 'next';
import { siteUrl, plainText } from './server-api';

export function pageMetadata(
  path: string,
  title: string,
  summary: string,
  image = '/assets/editorial/laundry-editorial.webp',
): Metadata {
  const description = plainText(summary);
  const url = new URL(path, siteUrl).href;
  const images = [new URL(image, siteUrl).href];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Megha Laundry Equipment',
      title,
      description,
      url,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
