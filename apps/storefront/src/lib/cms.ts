import { env } from "./env";

export type HomepageContent = {
  heroKicker: string;
  heroTitle: string;
  heroBody: string;
};

const fallbackContent: HomepageContent = {
  heroKicker: "San Antonio Exclusive",
  heroTitle: "Dainese technical apparel, curated for street + track riders.",
  heroBody:
    "Shop premium gear plus OEM-focused parts and accessories for Ducati, Triumph, Aprilia, and Moto Guzzi."
};

export const getHomepageContent = async (): Promise<HomepageContent> => {
  if (!env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return fallbackContent;
  }

  const query = encodeURIComponent('*[_type == "homepage"][0]{heroKicker,heroTitle,heroBody}');
  const url = `https://${env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v${env.NEXT_PUBLIC_SANITY_API_VERSION}/data/query/${env.NEXT_PUBLIC_SANITY_DATASET}?query=${query}`;

  try {
    const response = await fetch(url, { next: { revalidate: 60 } });
    if (!response.ok) {
      return fallbackContent;
    }

    const payload = (await response.json()) as {
      result?: { heroKicker?: string; heroTitle?: string; heroBody?: string };
    };

    return {
      heroKicker: payload.result?.heroKicker || fallbackContent.heroKicker,
      heroTitle: payload.result?.heroTitle || fallbackContent.heroTitle,
      heroBody: payload.result?.heroBody || fallbackContent.heroBody
    };
  } catch {
    return fallbackContent;
  }
};
