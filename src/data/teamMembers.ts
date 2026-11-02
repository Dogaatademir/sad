export type TeamMember = {
  slug: string; name: string; role: string; image: string; linkedIn: string;
  imageWidth: number; imageHeight: number; summary: string;
  biography: string[];
  education: { institution: string; degree: string }[];
  career: { date: string; title: string; text: string }[];
};
export const teamMembers: TeamMember[] = [
  {
    slug: 'sitki-arslan', name: 'Sıtkı Arslan', linkedIn: 'https://www.linkedin.com/in/s%C4%B1tk%C4%B1-arslan-372a633a0/', role: 'Kurucu · Finansal Yönetim Danışmanı',
    image: '/team/sitki-arslan.jpg', imageWidth: 1254, imageHeight: 1254,
    summary: 'Bankacılıkta denetim, şube ve bölge yönetimi ile kredi tahsis ve izleme alanlarında edindiği deneyimi finansal yönetim ve FYY süreçlerine taşır.',
    biography: [
      'Sıtkı Arslan, 1998 yılında ODTÜ İşletme Bölümü’nden mezun oldu. 2003 yılında Londra City Üniversitesi’nden Bankacılık ve Finans alanında yüksek lisans derecesi aldı.',
      '1998’de Türkiye İş Bankası Teftiş Kurulu’nda başlayan kariyerinin devamında 3 Şube Müdürlüğü ve 3 farklı alanda 4 Bölge Müdürlüğü görevlerinde bulundu. Nisan 2024’te İş Bankası’ndan emekli olmadan önce son olarak Krediler İzleme Ankara Bölge Müdürlüğü görevini yürütüyordu.',
      'Haziran 2024’te SAD – Sıtkı Arslan Danışmanlık’ı kurdu. Finansal yönetim danışmanlığı ve Finansal Yeniden Yapılandırma (FYY) süreçleri üzerine çalışmaktadır.',
    ],
    education: [
      { institution: 'ODTÜ', degree: 'İşletme · Lisans, 1998' },
      { institution: 'THE CITY UNIVERSITY · LONDRA', degree: 'Bankacılık ve Finans · Yüksek Lisans, 2003' },
    ],
    career: [
      { date: '1998 — 2007', title: 'Denetim', text: 'Türkiye İş Bankası Teftiş Kurulu’nda Müfettiş Yardımcılığı ve Müfettişlik; Şube ve Genel Müdürlük birimlerinde denetim çalışmaları.' },
      { date: '2007 — 2016', title: 'Şube Müdürlüğü', text: 'Anafartalar, Ostim ve Ostim Ticari şubelerinde müdürlük.' },
      { date: '2016 — 2019', title: 'Bölge Satış Yönetimi', text: 'Ankara 2. Bölge Satış Müdürlüğü.' },
      { date: '2019 — 2024', title: 'Kredi Tahsis ve İzleme', text: 'KOBİ Kredileri Tahsis Ankara 1. ve 2. Bölge Müdürlükleri ile Krediler İzleme Ankara Bölge Müdürlüğü.' },
      { date: '2024’TEN BUGÜNE', title: 'SAD ve Kurumsal Danışmanlık', text: 'Haziran 2024’ten bu yana SAD – Sıtkı Arslan Danışmanlık ile finansal yönetim ve FYY süreç danışmanlığı.' },
    ],
  },
  {
    slug: 'zafer-goksel-karaaslan', name: 'Zafer Göksel Karaaslan', linkedIn: 'https://www.linkedin.com/in/zafer-g%C3%B6ksel-karaaslan-2742a259/', role: 'Danışman · Kredi İzleme ve Takip',
    image: '/team/zafer-goksel-karaaslan.jpg', imageWidth: 1600, imageHeight: 1066,
    summary: '27 yıllık bankacılık deneyiminde sorunlu alacakların yönetimi, idari ve yasal takip süreçleri, müzakere ve çözüm alanlarında uzmanlaştı.',
    biography: [
      'Zafer Göksel Karaaslan, 1997 yılında Ankara Üniversitesi Siyasal Bilgiler Fakültesi Kamu Yönetimi Bölümü’nden mezun oldu.',
      'Kariyerine 1998 yılında Türkiye İş Bankası A.Ş.’de başladı. Aynı kurumdaki 27 yıllık bankacılık kariyerinde müfettişlik, krediler izleme ve takip bölge müdür yardımcılığı, perakende krediler takip bölge müdürlüğü ve şube müdürlüğü görevlerinde bulundu.',
      'Bölge teşkilatlarındaki 14 yıllık kariyerinde sorunlu alacakların idari ve yasal yollardan tasfiyesine yönelik süreç yönetimi, müzakere ve çözüm konularında uzmanlaştı. Şube müdürlüğü görevinin ardından Ekim 2025’te emekli oldu.',
    ],
    education: [{ institution: 'ANKARA ÜNİVERSİTESİ · SİYASAL BİLGİLER FAKÜLTESİ', degree: 'Kamu Yönetimi · Lisans, 1997' }],
    career: [
      { date: '1998 — 2008', title: 'Denetim', text: 'Türkiye İş Bankası Teftiş Kurulu’nda Müfettiş Yardımcılığı ve Müfettişlik; yurt içi ve yurt dışı şube ve genel müdürlük birimlerinde denetim çalışmaları.' },
      { date: '2009 — 2016', title: 'Bölge Müdür Yardımcılığı', text: 'Ankara Perakende Krediler İzleme ve Takip Bölge Müdürlüğünde bireysel ve ticari alacakların idari ve yasal yollardan tasfiyesi çalışmaları.' },
      { date: '2016 — 2023', title: 'Bölge Müdürlüğü', text: 'İzmir Perakende Krediler Takip Bölge Müdürlüğünde bireysel ve ticari alacakların idari ve yasal yollardan tasfiyesi çalışmaları.' },
      { date: '2023 — 2025', title: 'Şube Müdürlüğü', text: 'Bornova / İzmir Şubesi.' },
    ],
  },
];
export function memberPath(member: TeamMember) { return `/hakkimizda/${member.slug}/`; }
