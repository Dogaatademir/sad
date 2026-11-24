import { ArrowIcon } from '../components/ArrowIcon';
import { memberPath, teamMembers, type TeamMember } from '../data/teamMembers';
import { usePageMotion } from '../hooks/usePageMotion';

export function TeamMemberPage({ member }: { member: TeamMember }) {
  usePageMotion('.founder-portrait, .founder-biography, .about-section-intro, .career-list article');
  const otherMembers = teamMembers.filter(person => person.slug !== member.slug);
  return <main id="main" tabIndex={-1} className="about-page member-page" data-member={member.slug}>
    <div className="member-page-top"><a className="text-link" href="/hakkimizda/#ekibimiz">Ekibimize dön <ArrowIcon /></a><span className="eyebrow">SAD / EKİBİMİZ</span></div>
    <section className="founder-section member-profile" aria-labelledby="member-heading">
      <div className="founder-portrait"><img src={member.image} alt={member.name} width={member.imageWidth} height={member.imageHeight}/></div>
      <div className="founder-biography"><span className="eyebrow">DENEYİM VE UZMANLIK</span><h1 id="member-heading">{member.name}</h1><p className="founder-role">{member.role}</p>{member.biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<div className="founder-education">{member.education.map(item => <div key={item.institution}><span>{item.institution}</span><p>{item.degree}</p></div>)}</div><a className="text-link member-linkedin" href={member.linkedIn} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} LinkedIn profili (yeni sekmede açılır)`}>LinkedIn profili <ArrowIcon /></a></div>
    </section>
    <section className="about-experience" aria-labelledby="experience-heading"><div className="about-section-intro"><span className="eyebrow">MESLEKİ BİRİKİM</span><h2 id="experience-heading">Sahadan gelen<br/><span>bir perspektif.</span></h2></div><div className="career-list">{member.career.map(item => <article key={item.date}><span className="career-date">{item.date}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>
    <nav className="member-other" aria-label="Diğer ekip üyeleri"><span className="eyebrow">EKİBİMİZİ TANIYIN</span>{otherMembers.map(person => <a className="text-link" key={person.slug} href={memberPath(person)}>{person.name} <ArrowIcon /></a>)}</nav>
  </main>;
}
