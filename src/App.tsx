import { advisoryServices } from './data/services';
import { ServicePage } from './pages/ServicePage';
import Layout from './layouts/layout';
import { usePageMetadata } from './hooks/usePageMetadata';
import { HomePage } from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { TeamMemberPage } from './pages/TeamMemberPage';
import { memberPath, teamMembers } from './data/teamMembers';
import { FaqPage } from './pages/FaqPage';
import { FyyPage } from './pages/FyyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LegalPage } from './pages/LegalPage';
import { legalDocuments } from './data/legalContent';

export default function App({ pathname = window.location.pathname }: { pathname?: string }) {
  const currentPath = pathname.replace(/\/+$/, '') || '/';
  usePageMetadata(currentPath);
  const legalDocument = legalDocuments.find(document => document.path === `${currentPath}/`);
  const member = teamMembers.find(person => memberPath(person) === `${currentPath}/`);
  const service = advisoryServices.find(item => item.path === `${currentPath}/`);
  const page = service ? <ServicePage service={service} /> : member ? <TeamMemberPage member={member} /> : currentPath === '/iletisim' ? <ContactPage />
    : currentPath === '/hakkimizda' ? <AboutPage />
    : currentPath === '/fyy-nedir' ? <FyyPage />
    : currentPath === '/sik-sorulan-sorular' ? <FaqPage />
    : currentPath === '/' ? <HomePage />
    : legalDocument ? <LegalPage document={legalDocument} />
    : <NotFoundPage />;

  return <Layout currentPath={currentPath}>{page}</Layout>;
}
