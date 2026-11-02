import { usePageMotion } from '../hooks/usePageMotion';
import { ArrowIcon } from '../components/ArrowIcon';
import { memberPath, teamMembers } from '../data/teamMembers';

export function AboutPage() {
  usePageMotion('.about-section-intro, .about-principles-copy, .team-card');
  return <main id="main" tabIndex={-1} className="about-page">
    <section className="about-hero" aria-labelledby="about-heading">
      <div className="hero-top"><span className="eyebrow">SAD / HAKKIMIZDA</span><span className="hero-index">DENEYİMDEN GELECEĞE</span></div>
      <h1 id="about-heading">Deneyimle şekillenen<br/><span>bütünsel bir bakış.</span></h1>
      <div className="about-introduction"><span className="eyebrow">SITKI ARSLAN DANIŞMANLIK</span><div>
        <p>SAD, Sıtkı Arslan tarafından Haziran 2024’te, bankacılık, finans ve kurumsal yönetim alanındaki birikimini işletmelerin karar süreçlerine yansıtmak amacıyla kuruldu.</p>
        <p>Finansal yönetim danışmanlığı ve özellikle Finansal Yeniden Yapılandırma (FYY) süreçleri üzerine çalışıyoruz. İşletmenin borç yapısını ve nakit akışını birlikte ele alıyor; analizden planlamaya, alacaklı kuruluşlarla müzakereden sürecin takibine kadar destek sunuyoruz.</p>
      </div></div>
    </section>
    <section className="about-principles" aria-labelledby="principles-heading">
      <div className="about-section-intro"><span className="eyebrow">01 / YAKLAŞIMIMIZ</span><h2 id="principles-heading">Her işletmeyi<br/><span>kendi koşullarıyla.</span></h2></div>
      <div className="about-principles-copy"><p>Finansal bir kararın etkisi, yalnızca bilanço üzerinde görülmez. Nakit akışı, operasyonlar ve işletmenin gelecek planları da bu kararın parçasıdır.</p><p>Bu nedenle sürece işletmeyi dinleyerek başlıyoruz. Verileri ve borç yapısını inceliyor, varsayımları netleştiriyor ve alternatifleri birlikte değerlendiriyoruz. Analizden müzakereye, planlamadan takibe kadar açık iletişimi ve uygulanabilirliği esas alıyoruz.</p></div>
    </section>
    <section className="about-team" id="ekibimiz" aria-labelledby="team-heading">
      <div className="team-section-heading"><div className="about-section-intro"><span className="eyebrow">02 / EKİBİMİZ</span><h2 id="team-heading">Farklı deneyimler.<br/><span>Ortak bir bakış.</span></h2></div><p>Bankacılığın farklı alanlarında edindiğimiz birikimi, işletmenizin ihtiyaçlarını anlamak ve uygulanabilir çözümler geliştirmek için bir araya getiriyoruz.</p></div>
      <div className="team-grid">{teamMembers.map(member => <article className="team-card" id={member.slug} key={member.slug} aria-labelledby={`${member.slug}-heading`}>
        <a className="team-portrait-link" href={memberPath(member)} aria-label={`${member.name} — özgeçmişi incele`}><img src={member.image} alt={member.name} width={member.imageWidth} height={member.imageHeight} loading="lazy"/></a>
        <div className="team-card-copy"><p className="team-role">{member.role}</p><h3 id={`${member.slug}-heading`}>{member.name}</h3><p className="team-summary">{member.summary}</p><a className="text-link" href={memberPath(member)} aria-label={`${member.name} — özgeçmişi incele`}>Özgeçmişi incele <ArrowIcon /></a></div>
      </article>)}</div>
    </section>
  </main>;
}
