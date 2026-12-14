import { usePageMotion } from '../hooks/usePageMotion';
import { ArrowIcon } from '../components/ArrowIcon';
import { serviceGroups, services } from '../data/services';
import { memberPath, teamMembers } from '../data/teamMembers';

const steps = [
  ['Dinleme', 'Şirketinizin nasıl çalıştığını, önceliklerinizi ve hedeflerinizi sizden dinliyoruz.'],
  ['Analiz', 'Finansal verilerinizi ve yönetim yapınızı, önünüzdeki kararlar açısından inceliyoruz.'],
  ['Planlama', 'Seçenekleri karşılaştırıyor, atılacak adımları ve sorumlulukları birlikte belirliyoruz.'],
  ['Uygulama ve Takip', 'Uygulama boyunca ekibinize eşlik ediyor, sonuçlara göre planı güncelliyoruz.'],
];

export function HomePage() {
  usePageMotion('#expertise-heading, .expertise-group, .home-founder, .process-heading, .process-steps, .home-contact', 'reveal', 'visible');
  const founder = teamMembers[0];
  return <main id="main" tabIndex={-1} className="home-page">
    <section className="image-hero" aria-labelledby="hero-heading">
      <img className="hero-image" src="/hero-sad.webp" alt="" width="1672" height="940" fetchPriority="high" decoding="async"/>
      <div className="hero-top"><span className="hero-index">SITKI ARSLAN DANIŞMANLIK</span></div>
      <div className="hero-content">
        <h1 id="hero-heading"><span className="hero-line">Finansal ve Kurumsal </span><span className="hero-line">Yönetim Danışmanlığı.</span></h1>
        <div className="hero-message">
          <p>Şirket sahiplerine ve yönetim kurullarına yatırım kararlarında, finansal planlamada ve kurumsallaşma sürecinde eşlik ediyoruz.</p>
          <div className="hero-actions">
            <a className="hero-cta" href="#uzmanlik-alanlarimiz">Uzmanlık alanlarımız <ArrowIcon direction="down"/></a>
            <a className="text-link" href="/iletisim/">Bizimle iletişime geçin <ArrowIcon/></a>
          </div>
        </div>
      </div>
      <div className="hero-bottom"><p>25 yılı aşan bankacılık deneyimi.</p></div>
    </section>
    <section id="uzmanlik-alanlarimiz" className="work-section" aria-labelledby="expertise-heading">
      <h2 id="expertise-heading" className="eyebrow home-section-label">01 / UZMANLIK ALANLARIMIZ</h2>
      <div className="expertise-groups">
        {serviceGroups.map(({ id, question, accent }) => <div key={id} className="expertise-group">
          <h3>{question} <span>{accent}</span></h3>
          {services.filter(service => service.group === id).map(({ path, shortName, intro }) =>
            <a className="expertise-link" href={path} key={path}>
              <div><h4>{shortName}</h4><p>{intro}</p></div>
              <ArrowIcon/>
            </a>
          )}
        </div>)}
      </div>
    </section>
    <section className="home-founder" aria-labelledby="founder-heading">
      <div>
        <h2 className="eyebrow home-section-label">02 / KURUCUMUZ</h2>
        <h3 id="founder-heading">Deneyimden gelen<br/><span>stratejik bakış.</span></h3>
        <p>Sıtkı Arslan, Türkiye İş Bankası’nda müfettiş olarak başladığı kariyerinde üç şube ve dört bölge müdürlüğü görevinde bulundu. Satış yönetimi, kredi tahsisi ve izleme alanlarında ekipler yönetti.</p>
        <p>25 yılı aşan bankacılık deneyimini şirketlerin finansal ve kurumsal gelişimine aktarmak amacıyla 2024’te SAD’ı kurdu.</p>
        <a className="text-link" href="/hakkimizda/#ekibimiz">Ekibimizi tanıyın <ArrowIcon/></a>
      </div>
      <a className="founder-link" href={memberPath(founder)} aria-label="Sıtkı Arslan’ın özgeçmişi">
        <img src={founder.image} width={founder.imageWidth} height={founder.imageHeight} alt={founder.name} loading="lazy"/>
        <span>{founder.name} <ArrowIcon/></span>
      </a>
    </section>
    <section id="yaklasim" className="approach approach-process" aria-labelledby="approach-heading">
      <div className="process-heading">
        <h2 className="eyebrow home-section-label">03 / YAKLAŞIMIMIZ</h2>
        <div className="process-intro">
          <h3 id="approach-heading">Önce anlayalım.<br/><span>Sonra planlayalım.</span></h3>
          <p>İster yeni bir yatırım planlayın ister şirketinizin yönetimini bir sonraki kuşağa devredin, çalışmaya birlikte yanıt arayacağımız soruları belirleyerek başlıyoruz.</p>
        </div>
      </div>
      <ol className="process-steps">
        {steps.map(([step, description], index) => <li className="process-step" key={step}>
          <span className="process-number" aria-hidden="true">0{index + 1}</span>
          <h4>{step}</h4><p>{description}</p>
        </li>)}
      </ol>
    </section>
    <section className="home-contact">
      <h2>Şirketinizin geleceğini <span>konuşalım.</span></h2>
      <a className="text-link" href="/iletisim/">İletişime geçin <ArrowIcon/></a>
    </section>
  </main>;
}
