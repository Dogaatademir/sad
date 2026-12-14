import { useEffect, useRef, useState, type ReactNode } from 'react';
import { contactDetails, contactMapUrl } from '../data/contactDetails';
import { legalDocuments } from '../data/legalContent';
import { CookieNotice } from '../components/CookieNotice';
import { services } from '../data/services';

const resources = [
  { href: '/sik-sorulan-sorular/', label: 'Sık Sorulan Sorular' },
  { href: '/fyy-nedir/', label: 'FYY Nedir?' },
];

const groups = [
  { id: 'expertise', title: 'Uzmanlık Alanlarımız', links: services.map(item => ({ href: item.path, label: item.name })) },
  { id: 'resources', title: 'Bilgi Merkezi', links: resources },
];

const navigationLinks = [
  { href: '/', label: 'Anasayfa' },
  { href: '/hakkimizda/', label: 'Hakkımızda' },
  { href: '/#uzmanlik-alanlarimiz', label: 'Uzmanlık Alanlarımız' },
  resources[0],
  { href: '/iletisim/', label: 'İletişim' },
];

type LayoutProps = {
  children: ReactNode;
  currentPath: string;
};

export default function Layout({ children, currentPath }: LayoutProps) {
  const [menu, setMenu] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  function closeNavigation() {
    setGroup(null);
    setMenu(false);
  }
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 0);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('pageshow', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('pageshow', updateScrollState);
    };
  }, []);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu && !group) return;
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (group) {
          document.getElementById(group + '-toggle')?.focus();
          setGroup(null);
          return;
        }
        setMenu(false);
        menuToggleRef.current?.focus();
      }
    };
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('.header')) closeNavigation();
    };
    const desktopQuery = window.matchMedia('(min-width: 601px)');
    const dismissOnDesktop = closeNavigation;
    document.addEventListener('keydown', dismissOnEscape);
    document.addEventListener('pointerdown', dismissOutside);
    desktopQuery.addEventListener('change', dismissOnDesktop);
    return () => {
      document.removeEventListener('keydown', dismissOnEscape);
      document.removeEventListener('pointerdown', dismissOutside);
      desktopQuery.removeEventListener('change', dismissOnDesktop);
    };
  }, [menu, group]);
  return <>
    <a className="skip-link" href="#main" onClick={() => {
      setMenu(false);
      document.getElementById('main')?.focus({ preventScroll: true });
    }}>İçeriğe geç</a>
    <header onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeNavigation();
    }} className={['header', currentPath === '/' ? 'header-home' : '', scrolled ? 'is-scrolled' : ''].filter(Boolean).join(' ')}>
      <a href="/" className="wordmark sad-wordmark" aria-label="SAD ana sayfa"><span className="sad-logo-frame"><img src="/SAD%20LOGO%20NAVBAR.png" alt="" width="1000" height="1000"/></span></a>
      <button ref={menuToggleRef} className="menu-toggle" aria-expanded={menu} aria-controls="mobile-navigation" aria-label={menu ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => menu ? closeNavigation() : setMenu(true)}><svg className="menu-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false"><path d="M3 6h18M3 12h18M3 18h18" /></svg></button>
      <nav id="mobile-navigation" aria-label="Ana gezinme" className={menu ? 'navigation open' : 'navigation'}>
        <a href="/hakkimizda/" aria-current={currentPath === '/hakkimizda' ? 'page' : undefined}>Hakkımızda</a>
        {groups.map(({ id, title, links }) => <div className="nav-group" key={id}
          onBlur={event => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setGroup(null);
          }}>
          <button id={id + '-toggle'} aria-controls={id} aria-expanded={group === id}
            onClick={() => setGroup(group === id ? null : id)}>{title}</button>
          <div id={id} className="nav-panel" hidden={group !== id}>
            {links.map(({ href, label }) => <a key={href} href={href} onClick={closeNavigation}
              aria-current={href === currentPath + '/' ? 'page' : undefined}>{label}</a>)}
          </div>
        </div>)}
        <a href="/iletisim/" aria-current={currentPath === '/iletisim' ? 'page' : undefined}>İletişim</a>
      </nav>
    </header>
    {children}
    <footer className="site-footer premium-footer">
      <div className="footer-body">
        <div className="footer-identity">
          <span className="footer-wordmark"><span className="sad-logo-frame"><img src="/SAD%20LOGO%20FOOTER.png" alt="SAD" width="1000" height="1000" loading="lazy"/></span></span>
        </div>
        <nav className="footer-links" aria-label="Alt menü">
          <h2 className="footer-eyebrow">KURUMSAL</h2>
          {navigationLinks.map(({ href, label }) => <a key={href} href={href} aria-current={currentPath === (href.replace(/\/+$/, '') || '/') ? 'page' : href === '/hakkimizda/' && currentPath.startsWith('/hakkimizda/') ? 'location' : undefined}>{label}</a>)}
        </nav>
        <nav className="footer-links footer-legal" aria-label="Yasal bilgiler">
          <h2 className="footer-eyebrow">YASAL BİLGİLER</h2>
          {legalDocuments.map(document => <a key={document.path} href={document.path}>{document.label}</a>)}
        </nav>
        <div className="footer-reach">
          <div className="footer-phone">
            <h2 className="footer-eyebrow">İLETİŞİM</h2>
            <a className="footer-telephone" href={contactDetails.phoneHref}>{contactDetails.phone}</a>
            <a className="footer-email" href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          </div>
          <div className="footer-office">
            <h2 className="footer-eyebrow">ADRES</h2>
            <address>{contactDetails.street}<br/>{contactDetails.building}<br/>{contactDetails.district}</address>
            <a className="footer-detail-link" href={contactMapUrl} target="_blank" rel="noreferrer">Haritada görüntüle</a>
          </div>
        </div>
      </div>
      <div className="footer-utility">
        <p>© {new Date().getFullYear()} SAD Tüm hakları saklıdır.</p>
        <p className="footer-credit">Designed and developed by <a href="https://opsiron.com" target="_blank" rel="noreferrer">Opsiron</a></p>
      </div>
    </footer>
    <CookieNotice />
  </>;
}
