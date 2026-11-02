import { getStructuredData } from './structuredData';
import { memberPath, teamMembers } from '../data/teamMembers';
import { legalDocuments } from '../data/legalContent';

export const siteOrigin = 'https://www.sitkiarslan.com';
export const socialImage = `${siteOrigin}/social/sad-share.png`;

type PageMetadata = { path: string; label: string; title: string; description: string; indexable?: boolean };

export const pages: PageMetadata[] = [
  {
    path: '/',
    label: 'Anasayfa',
    title: 'Sıtkı Arslan Danışmanlık | FYY ve Finansal Yönetim — SAD',
    description: 'SAD — Sıtkı Arslan Danışmanlık. İşletmelere finansal yeniden yapılandırma (FYY) ve finansal yönetim danışmanlığı; borç analizi, planlama ve müzakere desteği.',
  },
  {
    path: '/hakkimizda/',
    label: 'Hakkımızda',
    title: 'Hakkımızda ve Ekibimiz | Sıtkı Arslan Danışmanlık — SAD',
    description: 'SAD’ın kuruluşunu, çalışma yaklaşımını ve ekibini tanıyın. Sıtkı Arslan ve Zafer Göksel Karaaslan’ın bankacılık deneyimi ve uzmanlık alanları.',
  },
  {
    path: '/fyy-nedir/',
    label: 'FYY Nedir?',
    title: 'Finansal Yeniden Yapılandırma (FYY) Nedir? | SAD',
    description: 'Finansal Yeniden Yapılandırma (FYY) nedir? Kapsamı, uygunluk değerlendirmesi, süreç ve başvuruya hazırlık hakkında SAD ile bilgi edinin.',
  },
  {
    path: '/sik-sorulan-sorular/',
    label: 'Sık Sorulan Sorular',
    title: 'FYY Hakkında Sık Sorulan Sorular | SAD',
    description: 'Finansal yeniden yapılandırma kapsamı, başvuru değerlendirmesi ve süreç hakkında sık sorulan sorular ve yanıtları.',
  },
  {
    path: '/iletisim/',
    label: 'İletişim',
    title: 'İletişim | Sıtkı Arslan Danışmanlık — SAD',
    description: 'SAD ile iletişime geçin. Telefon: 0312 400 05 62. Konutkent Mahallesi, 3028. Cadde, Kule Evo No: 109, Çankaya / Ankara.',
  },
  ...teamMembers.map(member => ({
    path: memberPath(member), label: member.name, title: `${member.name} | ${member.role.split(' · ').at(-1)} — SAD`,
    description: `${member.name} — ${member.role}. ${member.summary}`,
  })),
  ...legalDocuments.map(document => ({
    path: document.path, label: document.label, title: `${document.label} | SAD`,
    description: document.description, indexable: false,
  })),
];

type MetaTag = { attribute: 'name' | 'property'; name: string; content: string };

export function getPageHead(pathname: string) {
  const path = `${pathname.replace(/\/+$/, '')}/`;
  const page = pages.find(item => item.path === path);
  const title = page?.title ?? 'Sayfa bulunamadı — SAD';
  const description = page?.description ?? 'Aradığınız sayfa bulunamadı. SAD ana sayfasına dönün veya bizimle iletişime geçin.';
  const meta: MetaTag[] = [
    { attribute: 'name', name: 'description', content: description },
    { attribute: 'name', name: 'robots', content: page && page.indexable !== false ? 'index, follow, max-image-preview:large' : 'noindex, follow' },
    { attribute: 'property', name: 'og:type', content: 'website' },
    { attribute: 'property', name: 'og:site_name', content: 'SAD — Sıtkı Arslan Danışmanlık' },
    { attribute: 'property', name: 'og:locale', content: 'tr_TR' },
    { attribute: 'property', name: 'og:url', content: `${siteOrigin}${path}` },
    { attribute: 'property', name: 'og:title', content: title },
    { attribute: 'property', name: 'og:description', content: description },
    { attribute: 'property', name: 'og:image', content: socialImage },
    { attribute: 'property', name: 'og:image:secure_url', content: socialImage },
    { attribute: 'property', name: 'og:image:type', content: 'image/png' },
    { attribute: 'property', name: 'og:image:width', content: '1200' },
    { attribute: 'property', name: 'og:image:height', content: '630' },
    { attribute: 'property', name: 'og:image:alt', content: 'SAD — Finansal yeniden yapılandırma. Borç analizi, yapılandırma planı ve müzakere desteği.' },
    { attribute: 'name', name: 'twitter:card', content: 'summary_large_image' },
    { attribute: 'name', name: 'twitter:title', content: title },
    { attribute: 'name', name: 'twitter:description', content: description },
    { attribute: 'name', name: 'twitter:image', content: socialImage },
    { attribute: 'name', name: 'twitter:image:alt', content: 'SAD — Finansal yeniden yapılandırma' },
  ];
  return { title, canonical: page ? `${siteOrigin}${page.path}` : null, meta, structuredData: page ? getStructuredData(siteOrigin, page) : null };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
}

export function serializeStructuredData(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function renderPageHead(pathname: string) {
  const head = getPageHead(pathname);
  return [
    `<title>${escapeHtml(head.title)}</title>`,
    ...head.meta.map(tag => `<meta ${tag.attribute}="${tag.name}" content="${escapeHtml(tag.content)}"/>`),
    ...(head.canonical ? [`<link rel="canonical" href="${escapeHtml(head.canonical)}"/>`] : []),
    ...(head.structuredData ? [`<script id="sad-structured-data" type="application/ld+json">${serializeStructuredData(head.structuredData)}</script>`] : []),
  ].join('\n    ');
}
