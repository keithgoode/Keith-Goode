// Shared Schema.org JSON-LD builders for entity consistency across the site.

export interface PersonOptions {
  siteUrl: string;
  imageUrl?: string;
}

export function buildPersonSchema({ siteUrl, imageUrl }: PersonOptions) {
  const normalizedSite = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;

  return {
    '@type': 'Person',
    '@id': `${normalizedSite}#person`,
    name: 'Keith L. Goode',
    alternateName: 'Keith Goode',
    url: normalizedSite,
    ...(imageUrl ? { image: imageUrl } : {}),
    description:
      'Enterprise SEO, AI discoverability, and digital product strategy leader with 20+ years in search and scalable web architecture.',
    jobTitle:
      'Senior Product Manager | Platform & Discovery Systems | SEO, AI & Scalable Web Architecture',
    knowsAbout: [
      'SEO',
      'Technical SEO',
      'AI discoverability',
      'Content Strategy',
      'Product Management',
      'GEO',
      'AIO',
    ],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'Scrum Master Certification',
      credentialCategory: 'certification',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Scrum Alliance',
        url: 'https://www.scrumalliance.org/',
      },
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'The University of North Carolina at Asheville',
      url: 'https://www.unca.edu/',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Goode Search',
      url: 'https://goodesearch.com/',
    },
    sameAs: [
      'https://www.linkedin.com/in/keithlgoode/',
      'https://x.com/keithgoode/',
      'https://bsky.app/profile/keithgoode.bsky.social',
      'https://www.crunchbase.com/person/keith-goode',
    ],
  };
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|live\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export interface VideoObjectOptions {
  siteUrl: string;
  url: string;
  title: string;
  description: string;
  uploadDate: string;
  duration?: string;
}

export function buildVideoObjectSchema({
  siteUrl,
  url,
  title,
  description,
  uploadDate,
  duration,
}: VideoObjectOptions) {
  const id = extractYouTubeId(url);
  if (!id) return null;

  return {
    '@type': 'VideoObject',
    name: title,
    description,
    thumbnailUrl: [
      `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    ],
    uploadDate,
    ...(duration ? { duration } : {}),
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    author: buildAuthorRef(siteUrl),
  };
}

export function buildAuthorRef(siteUrl: string) {
  const normalizedSite = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  return {
    '@type': 'Person',
    '@id': `${normalizedSite}#person`,
    name: 'Keith L. Goode',
    alternateName: 'Keith Goode',
    url: normalizedSite,
  };
}

export interface ProfilePageOptions {
  siteUrl: string;
  pageUrl: string;
  title: string;
  description?: string;
  imageUrl?: string;
}

export function buildProfilePageSchema({
  siteUrl,
  pageUrl,
  title,
  description,
  imageUrl,
}: ProfilePageOptions) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${pageUrl}#profilepage`,
    url: pageUrl,
    name: title,
    ...(description ? { description } : {}),
    mainEntity: buildPersonSchema({ siteUrl, imageUrl }),
  };
}

export interface CollectionItem {
  type: 'Article' | 'CreativeWork';
  name: string;
  url: string;
  description?: string;
  datePublished?: string;
  dateModified?: string;
}

export interface CollectionPageOptions {
  siteUrl: string;
  pageUrl: string;
  title: string;
  description: string;
  items: CollectionItem[];
}

export interface FaqEntry {
  question: string;
  answerHtml: string;
}

export interface FaqPageOptions {
  siteUrl: string;
  pageUrl: string;
  title: string;
  description: string;
  items: FaqEntry[];
}

export function buildFaqPageSchema({
  siteUrl,
  pageUrl,
  title,
  description,
  items,
}: FaqPageOptions) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faqpage`,
    url: pageUrl,
    name: title,
    description,
    author: buildAuthorRef(siteUrl),
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answerHtml,
      },
    })),
  };
}

export function buildCollectionPageSchema({
  siteUrl,
  pageUrl,
  title,
  description,
  items,
}: CollectionPageOptions) {
  const author = buildAuthorRef(siteUrl);

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#collectionpage`,
    url: pageUrl,
    name: title,
    description,
    mainEntity: {
      '@type': 'ItemList',
      '@id': `${pageUrl}#itemlist`,
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: item.url,
        item: {
          '@type': item.type,
          ...(item.type === 'Article' ? { headline: item.name } : { name: item.name }),
          url: item.url,
          ...(item.description ? { description: item.description } : {}),
          ...(item.datePublished ? { datePublished: item.datePublished } : {}),
          ...(item.dateModified ? { dateModified: item.dateModified } : {}),
          author,
        },
      })),
    },
  };
}
