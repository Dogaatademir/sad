import { memberPath, teamMembers } from '../data/teamMembers';
import { contactDetails } from '../data/contactDetails';
import { services } from '../data/services';
import { fyyQuestions, advisoryQuestions } from '../data/faqContent';
import { sourceLinks } from '../data/sourceLinks';

type Entity = Record<string, unknown>;

export function getStructuredData(origin: string, page: { path: string; title: string; description: string; label: string }) {
  const organizationId = `${origin}/#organization`;
  const founderId = `${origin}/hakkimizda/sitki-arslan/#person`;
  const member = teamMembers.find(person => memberPath(person) === page.path);
  const service = services.find(item => item.path === page.path);
  const url = `${origin}${page.path}`;
  const organization: Entity = {
    '@type': 'Organization', '@id': organizationId,
    name: 'SAD — Sıtkı Arslan Danışmanlık', alternateName: 'SAD', url: `${origin}/`,
    description: 'Şirketlere finansal ve kurumsal yönetim danışmanlığı.',
    telephone: contactDetails.phoneHref.replace('tel:', ''),
    email: contactDetails.email,
    logo: `${origin}/SAD%20LOGO%20NAVBAR.png`,
    areaServed: { '@type': 'Country', name: 'Türkiye' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${contactDetails.street}, ${contactDetails.building}`,
      addressLocality: 'Çankaya', addressRegion: 'Ankara', addressCountry: 'TR',
    },
    founder: { '@id': founderId },
  };
  const people: Entity[] = teamMembers.map(person => ({
    '@type': 'Person', '@id': `${origin}${memberPath(person)}#person`, name: person.name,
    url: `${origin}${memberPath(person)}`, jobTitle: person.role,
    image: `${origin}${person.image}`, description: person.summary,
    sameAs: [person.linkedIn],
    worksFor: { '@id': organizationId },
  }));
  const offerings = services.filter(item => page.path === '/' || item === service).map(item => ({
    '@type': 'Service', '@id': origin + item.path + '#service',
    name: item.name, serviceType: item.name, url: origin + item.path,
    provider: { '@id': organizationId }, description: item.summary,
  }));
  const questions = page.path === '/sik-sorulan-sorular/' ? [...advisoryQuestions, ...fyyQuestions] : null;
  const pageEntity: Entity = {
    '@type': questions ? ['WebPage', 'FAQPage'] : page.path === '/hakkimizda/' ? 'AboutPage' : page.path === '/iletisim/' ? 'ContactPage' : member ? 'ProfilePage' : 'WebPage',
    '@id': `${url}#webpage`, url, name: page.title, description: page.description,
    inLanguage: 'tr-TR', isPartOf: { '@id': `${origin}/#website` },
    publisher: { '@id': organizationId },
    about: { '@id': service ? url + '#service' : organizationId },
    ...(member ? { mainEntity: { '@id': `${url}#person` } } : {}),
    ...(questions ? { mainEntity: questions.map(([question, answer]) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })), citation: [sourceLinks.tbb] } : {}),
  };
  const graph: Entity[] = [organization, ...people, ...offerings, {
    '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`,
    name: 'SAD — Sıtkı Arslan Danışmanlık', inLanguage: 'tr-TR', publisher: { '@id': organizationId },
  }, pageEntity];
  // Only subpages have a hierarchical breadcrumb. No invisible business claims.
  if (page.path !== '/') {
    pageEntity.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: `${origin}/` },
      ...(member ? [{ '@type': 'ListItem', position: 2, name: 'Hakkımızda', item: `${origin}/hakkimizda/` }] : []),
      { '@type': 'ListItem', position: member ? 3 : 2, name: page.label, item: url },
    ] });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
