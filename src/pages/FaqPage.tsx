import { advisoryFaqGroups, fyyQuestions, type FaqQuestion } from '../data/faqContent';
import { ArrowIcon } from '../components/ArrowIcon';
import { sourceLinks } from '../data/sourceLinks';
import { usePageMotion } from '../hooks/usePageMotion';

function QuestionList({ questions }: { questions: FaqQuestion[] }) {
  return <div className="faq-list">
    {questions.map(([question, answer, link]) => <details key={question}>
      <summary>{question}<span aria-hidden="true">+</span></summary>
      <p>{answer}{link && <> <a className="faq-answer-link" href={link.href} target="_blank" rel="noreferrer">{link.label}</a></>}</p>
    </details>)}
  </div>;
}

export function FaqPage() {
  usePageMotion('.faq-list');
  return <main id="main" tabIndex={-1} className="fyy-page faq-page">
    <section className="fyy-page-hero">
      <div className="hero-top"><span className="eyebrow">SAD / BİLGİ MERKEZİ</span></div>
      <h1>Sık sorulan<br/><span>sorular.</span></h1>
    </section>
    {advisoryFaqGroups.map(({ id, heading, questions }) =>
      <section className="fyy-page-section faq-topic" id={id} key={id} aria-labelledby={id + '-heading'}>
        <div className="about-section-intro">
          <h2 id={id + '-heading'}>{heading[0]} <br/><span>{heading[1]}.</span></h2>
          {id !== 'danismanlik' &&
            <a className="text-link" href={'/' + id + '/'}>Hizmeti inceleyin <ArrowIcon/></a>}
        </div>
        <QuestionList questions={questions}/>
      </section>
    )}
    <section className="fyy-page-section" id="fyy">
      <div className="about-section-intro"><h2>Finansal yeniden<br/><span>yapılandırma.</span></h2></div>
      <div>
        <QuestionList questions={fyyQuestions}/>
        <div className="source-note"><p>Genel bilgilendirmedir. Başvuru uygunluğu ve uygulanabilecek koşullar işletme özelinde değerlendirilir.</p><a href={sourceLinks.tbb} target="_blank" rel="noreferrer">Türkiye Bankalar Birliği / FYY dokümanları</a></div>
      </div>
    </section>
  </main>;
}
