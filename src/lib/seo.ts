import type { Metadata } from "next";

export const SITE_URL = "https://www.checkmydomain.me";
export const SOCIAL_IMAGE = "https://www.checkmydomain.me/og-image.png";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string | URL;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "CheckMyDomain",
      title,
      description,
      url: path,
      images: [
        {
          url: SOCIAL_IMAGE,
          width: 1200,
          height: 630,
          alt: `${title} social preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}
