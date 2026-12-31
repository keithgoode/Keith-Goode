import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.href ?? 'https://keithgoode.com/').replace(/\/$/, '');

  const articles = (await getCollection('articles', (e) => !e.data.draft)).sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf()
  );
  const caseStudies = await getCollection('caseStudies', (e) => !e.data.draft);

  const fmtDate = (d: Date) => d.toISOString().slice(0, 10);

  const lines: string[] = [
    '# Keith L. Goode',
    '',
    '> Enterprise SEO, AI discoverability, and digital product strategy leader with 20+ years in search and scalable web architecture.',
    '',
    'Keith L. Goode (also known as Keith Goode) is a Senior Product Manager specializing in Platform & Discovery Systems, Technical SEO, AI discoverability (GEO/AIO), Content Strategy, and scalable web architecture. He is based in Round Rock, Texas, and leads Goode Search.',
    '',
    '## Core Pages',
    '',
    `- [Home](${origin}/): Overview of Keith L. Goode’s focus on search infrastructure, AI discoverability, and digital strategy.`,
    `- [About Keith](${origin}/about/): Personal background, leadership philosophy, literature roots, and systems thinking.`,
    `- [Professional Experience](${origin}/about/experience/): 20+ year career history across The Permanente Medical Group, Cox Automotive / Dealer.com, IBM, seoClarity, Dell, Builder Homesite, and HomeAway.`,
    `- [Frequently Asked Questions](${origin}/about/faq/): Answers on leadership and buy-in, technical and AI search prioritization, and cross-functional working style.`,
    `- [Publications & Inventions](${origin}/about/publications-and-inventions/): Book contributions (SEO in 2027, SEO in 2026, 12 Habits of Successful SEOs, SEO in 2022), IBM U.S. Patent 11,657,226 B2, IBM technical disclosure IPCOM000265188D, and archived external articles.`,
    `- [Speaking & Education](${origin}/about/speaking-and-education/): Filterable archive of 40+ talks, podcasts, videos, press mentions, and industry awards.`,
    `- [Let's Talk](${origin}/contact/): Contact page for speaking, media commentary, and enterprise search inquiries.`,
    `- [Two-Page Résumé (PDF)](${origin}/Keith-Goode-Resume.pdf): Downloadable executive résumé.`,
    '',
  ];

  if (caseStudies.length > 0) {
    lines.push('## Case Studies', '');
    for (const c of caseStudies) {
      const url = `${origin}/case-studies/${c.id}/`;
      const meta = [c.data.industry, c.data.organizationPlatform].filter(Boolean).join(' · ');
      lines.push(`- [${c.data.title}](${url}): ${c.data.summary}${meta ? ` (${meta})` : ''}`);
    }
    lines.push('');
  }

  if (articles.length > 0) {
    lines.push('## Articles', '');
    for (const a of articles) {
      const url = `${origin}/articles/${a.id}/`;
      const dates = a.data.updatedDate
        ? `Published ${fmtDate(a.data.publishedDate)}, Updated ${fmtDate(a.data.updatedDate)}`
        : `Published ${fmtDate(a.data.publishedDate)}`;
      lines.push(`- [${a.data.title}](${url}): ${a.data.summary} (${a.data.topic} · ${dates})`);
    }
    lines.push('');
  }

  lines.push(
    '## Optional',
    '',
    `- [XML Sitemap](${origin}/sitemap-index.xml): Machine-readable index of all canonical pages.`,
    '- [Goode Search](https://goodesearch.com/): Organization website.',
    '- [LinkedIn](https://www.linkedin.com/in/keithlgoode/): Professional profile.',
    '- [X (Twitter)](https://x.com/keithgoode/): Industry commentary.',
    '- [Bluesky](https://bsky.app/profile/keithgoode.bsky.social): Social profile.',
    '- [Crunchbase](https://www.crunchbase.com/person/keith-goode): Executive profile.',
    ''
  );

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
