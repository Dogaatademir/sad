import { ArrowIcon } from '../components/ArrowIcon';
import type { AdvisoryService } from '../data/services';
import { usePageMotion } from '../hooks/usePageMotion';

export function ServicePage({ service }: { service: AdvisoryService }) {
  usePageMotion('.about-section-intro, .fyy-options article, .fyy-editorial-copy, .fyy-process li, .service-outcome');
  return <main id="main" tabIndex={-1} className="fyy-page service-page">
    <section className="fyy-page-hero" aria-labelledby="service-heading">
      <a className="eyebrow service-back" href="/#uzmanlik-alanlarimiz"><ArrowIcon direction="left"/> UZMANLIK ALANLARIMIZ</a>
      <h1 id="service-heading">{service.heading[0]} <br/><span>{service.heading[1]}.</span></h1>
      <div className="fyy-page-definition">
        <span className="eyebrow">SAD / DANIŞMANLIK</span>
        <div><p>{service.summary}</p><p>{service.example}</p></div>
      </div>
    </section>

    <section className="fyy-page-section" id="kapsam" aria-labelledby="scope-heading">
      <div className="about-section-intro">
        <span className="eyebrow">01 / KAPSAM</span>
        <h2 id="scope-heading">Birlikte neler<br/><span>yapıyoruz?</span></h2>
      </div>
      <div className="fyy-options">
        {service.scope.map(([title, text], index) => <article key={title}>
          <span className="fyy-item-number" aria-hidden="true">0{index + 1}</span>
          <div><h3>{title}</h3><p>{text}</p></div>
        </article>)}
      </div>
    </section>

    <section className="fyy-page-section" id="ihtiyac" aria-labelledby="assessment-heading">
      <div className="about-section-intro">
        <span className="eyebrow">02 / İHTİYAÇLAR</span>
        <h2 id="assessment-heading">Hangi sorulara<br/><span>yanıt arıyoruz?</span></h2>
      </div>
      <div className="fyy-editorial-copy">
        <ul className="fyy-document-list">{service.questions.map(question => <li key={question}>{question}</li>)}</ul>
      </div>
    </section>

    <section className="fyy-page-section" id="surec" aria-labelledby="process-heading">
      <div className="about-section-intro">
        <span className="eyebrow">03 / SÜREÇ</span>
        <h2 id="process-heading">Nasıl<br/><span>ilerliyoruz?</span></h2>
      </div>
      <div>
        <ol className="fyy-process">
          {service.process.map(([title, text], index) => <li key={title}>
            <span className="fyy-item-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </li>)}
        </ol>
        <div className="service-outcome">
          <h3 className="eyebrow">ÖRNEK ÇALIŞMA</h3>
          <p>{service.outcome}</p>
        </div>
      </div>
    </section>

    <section id="hazirlik" className="fyy-page-section" aria-labelledby="preparation-heading">
      <div className="about-section-intro">
        <span className="eyebrow">04 / HAZIRLIK</span>
        <h2 id="preparation-heading">İlk görüşmeye<br/><span>hazırlık.</span></h2>
      </div>
      <div className="fyy-editorial-copy">
        <p>İlk görüşmede gündeminizdeki kararı ve beklentilerinizi konuşuyoruz. Aşağıdaki bilgilerden elinizde olanlar görüşmeye yön verebilir.</p>
        <ul className="fyy-document-list">{service.preparation.map(item => <li key={item}>{item}</li>)}</ul>
        <a className="text-link" href="/iletisim/">Görüşme planlayalım <ArrowIcon/></a>
      </div>
    </section>
    <nav className="fyy-page-anchors service-links" aria-label="İlgili sayfalar">
      <a href="/#uzmanlik-alanlarimiz"><ArrowIcon direction="left"/> Tüm uzmanlık alanları</a>
      <a href={'/sik-sorulan-sorular/#' + service.path.slice(1, -1)}>Sık sorulan sorular <ArrowIcon/></a>
    </nav>
  </main>;
}
