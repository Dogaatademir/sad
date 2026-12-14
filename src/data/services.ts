export const serviceGroups = [
  { id: 'growth', question: 'Büyümeyi nasıl', accent: 'finanse ederiz?' },
  { id: 'governance', question: 'Yönetimi nasıl', accent: 'paylaşırız?' },
  { id: 'credit', question: 'Kredileri nasıl', accent: 'planlarız?' },
] as const;

export const advisoryServices = [
  {
    path: '/finansal-yonetim-danismanligi/',
    group: 'growth',
    intro: 'Bütçenizi ve nakit akışınızı büyüme hedeflerinize göre planlıyoruz.',
    heading: ['Finansal Yönetim', 'Danışmanlığı'],
    summary: 'Bütçe, nakit akışı ve kârlılık verilerini birlikte ele alarak yönetimin finansal önceliklerini belirlemesine yardımcı oluyoruz.',
    example: 'Satışları artan bir şirkette tahsilat vadeleri de uzuyorsa, büyümenin ne kadar işletme sermayesi gerektireceğini yönetimle birlikte hesaplıyoruz.',
    questions: [
      'Satışlar artarken kasamızdaki para neden aynı hızda artmıyor?',
      'Hangi ürünlerde maliyet artışını satış fiyatına yansıtamadık?',
      'Yeni siparişler için stok alırsak önümüzdeki aylarda ne kadar nakde ihtiyaç duyarız?',
    ],
    process: [
      ['İşletmenin para akışını izliyoruz', 'Satın almadan müşteri tahsilatına kadar geçen süreyi çıkarıyoruz. Stokta bekleyen ürünlerin ve vadeli satışların ne kadar kaynağı bağladığını hesaplıyoruz.'],
      ['Farklı vadeleri karşılaştırıyoruz', 'Örneğin tahsilat süresi 45 günden 60 güne uzarsa maaş, tedarikçi ve kredi ödemeleri için hangi haftalarda ek kaynak gerekeceğini nakit planı üzerinde gösteriyoruz.'],
      ['Takip düzenini kuruyoruz', 'Finans ve satış ekipleriyle hangi verinin kim tarafından, ne sıklıkla güncelleneceğini belirliyoruz. Gerçekleşen tahsilatlar plandan ayrıldığında yeni tahmini birlikte gözden geçiriyoruz.'],
    ],
    outcome: 'Haftalık nakit tablosunda beklenen tahsilatları, ödemeleri ve dönem sonu bakiyesini yan yana görebilirsiniz. Böylece hangi hafta için ek kaynak veya yeni bir ödeme takvimi görüşmeniz gerektiğini önceden değerlendirebilirsiniz.',
    preparation: [
      'Son döneme ait bilanço ve gelir tablosu',
      'Varsa bütçe ve gerçekleşen satış, gider ve stok bilgileri',
      'Yaklaşan tahsilatlarla tedarikçi ve kredi ödemelerinin takvimi',
    ],
    scope: [
      ['Nakit akışı', 'Tahsilat ve ödeme takvimlerini karşılaştırıyor, nakit ihtiyacının hangi dönemlerde yoğunlaştığını belirliyoruz.'],
      ['Bütçe ve performans', 'Gerçekleşen sonuçlarla bütçe arasındaki farkları inceliyor, fiyat, satış hacmi ve maliyet değişimlerinin kârlılığa etkisini ayrıştırıyoruz.'],
      ['Yönetim raporlaması', 'Yönetimin düzenli izleyeceği göstergeleri seçiyor, sonuçları ve alınacak kararları aynı raporda bir araya getiriyoruz.'],
    ],
  },
  {
    path: '/yatirim-ve-finansman/',
    group: 'growth',
    intro: 'Yeni yatırımınızın geri dönüşünü hesaplıyor, finansman seçeneklerini karşılaştırıyoruz.',
    heading: ['Yatırım ve Finansman', 'Danışmanlığı'],
    summary: 'Makine alımı, kapasite artışı veya yeni tesis kurulumu gibi şirket yatırımlarının fizibilitesini inceliyor, finansman seçeneklerini karşılaştırıyoruz.',
    example: 'Yeni bir üretim hattı kurulurken satışların beklenenden geç başlaması, yatırımın geri dönüşünü ve şirketin nakit ihtiyacını nasıl değiştirir? Bu soruyu farklı üretim ve satış senaryolarıyla ele alıyoruz.',
    questions: [
      'Yeni üretim hattı hangi satış hacminde giderlerini karşılayabilir?',
      'Yatırımı tek seferde yapmakla aşamalı ilerlemek arasında nasıl bir maliyet farkı var?',
      'İlk kredi taksiti geldiğinde proje ne kadar nakit üretebilir?',
    ],
    process: [
      ['Projenin sınırlarını belirliyoruz', 'Yatırım ekibiyle kapasite hedefini, kurulum takvimini ve ilk satış tarihini netleştiriyoruz. Tekliflere dayanan tutarlarla henüz tahmin aşamasındaki maliyetleri ayırıyoruz.'],
      ['Varsayımları sınayıp karşılaştırıyoruz', 'Örneğin üretim üç ay geç başlarsa ek giderleri ve geciken tahsilatları aylık plana işliyoruz. Bu senaryoyu planlanan başlangıç tarihiyle karşılaştırıyoruz.'],
      ['Karar seçeneklerini sunuyoruz', 'Her seçenek için gerekli öz kaynağı, finansman ihtiyacının en yüksek olduğu ayı ve tahmini geri dönüş süresini gösteriyoruz. Sonucu en çok etkileyen varsayımları yönetimle gözden geçiriyoruz.'],
    ],
    outcome: 'Bir fizibilite tablosunda tam kapasiteyle başlama ve kademeli yatırım seçeneklerini karşılaştırabilirsiniz. Satış tahmini değiştiğinde ek kaynak ihtiyacının ve geri dönüş süresinin nasıl değiştiğini görebilirsiniz.',
    preparation: [
      'Projenin amacı, hedeflenen kapasite ve planlanan başlangıç tarihi',
      'Varsa makine, inşaat, kurulum veya diğer yatırım teklifleri',
      'Beklenen satış miktarı, fiyat ve üretim giderleri',
      'Yatırıma ayrılabilecek öz kaynak ve varsa kredi teklifleri',
    ],
    scope: [
      ['Yatırım bütçesi', 'İlk yatırım maliyetleriyle birlikte devreye alma giderlerini ve işletme sermayesi ihtiyacını hesaplıyoruz.'],
      ['Fizibilite çalışması', 'Kapasite kullanımı, satış fiyatı ve maliyet varsayımlarının projenin nakit akışına ve geri dönüş süresine etkisini inceliyoruz.'],
      ['Finansman planı', 'Öz kaynak ve kredi seçeneklerini maliyet, vade ve projenin gelir yaratmaya başlayacağı tarih açısından karşılaştırıyoruz.'],
    ],
  },
  {
    path: '/yonetim-kurulu-uyeligi/',
    group: 'governance',
    intro: 'Kurulunuza üye veya danışman olarak katılıp stratejik kararları birlikte değerlendiriyoruz.',
    shortName: 'Yönetim Kurulu Üyeliği',
    heading: ['Yönetim Kurulu', 'Üyeliği ve Danışmanlığı'],
    summary: 'Yönetim kurullarına üye veya danışman olarak katılıyor, yatırım ve büyüme kararlarına finansal açıdan katkı sunuyoruz.',
    example: 'Üyelikte kurulun çalışmalarına ve karar süreçlerine üye sıfatıyla düzenli olarak katılıyoruz. Danışmanlıkta ise kurulun seçtiği bir konuyu inceliyor, seçenekleri ve görüşlerimizi karar verecek üyelere sunuyoruz.',
    questions: [
      'Kurula finans deneyimi olan bir üye mi arıyoruz, yoksa tek bir yatırım kararı için mi görüş almak istiyoruz?',
      'Yeni bir pazara açılma kararından önce hangi varsayımları sorgulamalıyız?',
      'Yatırım kararı alındıktan sonra hangi sonuçları ne sıklıkta izlemeliyiz?',
    ],
    process: [
      ['Çalışma biçimini seçiyoruz', 'Kurul başkanı ve ortaklarla öncelikli kararları konuşuyoruz. Düzenli üyelik veya belirli konularda danışmanlık için beklentileri, toplantı sıklığını ve bilgi paylaşımını netleştiriyoruz.'],
      ['Gündemi karara hazırlıyoruz', 'Örneğin yeni bir pazara girişte doğrudan şube açmakla yerel bir dağıtıcıyla çalışmanın maliyetlerini karşılaştırıyoruz. Eksik bilgileri ve toplantıda yanıtlanması gereken soruları belirliyoruz.'],
      ['Kararları izliyoruz', 'Uygulamadan sorumlu yöneticiyi, izlenecek göstergeleri ve konunun kurula dönüş tarihini birlikte belirliyoruz. Sonraki toplantıda gerçekleşen sonuçları ilk varsayımlarla karşılaştırıyoruz.'],
    ],
    outcome: 'Kurul için hazırlanan bir karar notunda seçenekler, her seçeneğin kaynak ihtiyacı ve açık kalan sorular yer alabilir. Karar sonrasında takip tablosu üzerinden sorumlular ve değerlendirme tarihleri izlenebilir.',
    preparation: [
      'Kurulun mevcut yapısı ve toplantı düzeni',
      'Yakın dönemde karar alınması beklenen bir veya iki konu',
      'Üyelikten ya da danışmanlıktan beklentiler ve varsa örnek bir toplantı gündemi',
    ],
    scope: [
      ['Finansal gözetim', 'Nakit akışını, kârlılığı ve borçlanmayı kurulun belirlediği hedeflerle karşılaştırıyoruz. Sonuçları etkileyen değişimleri ve yönetimden açıklama beklenen konuları belirliyoruz.'],
      ['Yatırım ve büyüme kararları', 'Yeni bir tesis, ürün veya pazar için ayrılacak kaynağı şirketin diğer yatırım öncelikleriyle karşılaştırıyoruz. Bir projeye kaynak ayırmanın diğer planlara etkisini inceliyoruz.'],
      ['Kurula sunulan bilgiler', 'Yönetim raporlarında hangi bilgilerin karar almak için gerekli olduğunu belirliyoruz. Kuruldan beklenen kararı, seçenekleri ve her seçeneğin mali etkisini bir araya getiriyoruz.'],
    ],
  },
  {
    path: '/aile-sirketlerinde-kurumsallasma/',
    group: 'governance',
    intro: 'Aile üyeleri arasında yetki paylaşımını ve yönetimin yeni kuşağa devrini planlıyoruz.',
    heading: ['Aile Şirketlerinde', 'Kurumsallaşma'],
    summary: 'Aile üyeleri ve profesyonel yöneticilerle görev paylaşımını, karar süreçlerini ve kuşaklar arası geçişi planlıyoruz.',
    example: 'İkinci kuşak yönetime katılırken hangi kararların kurucuda kalacağını, hangi yetkilerin ne zaman devredileceğini aile üyeleriyle birlikte ele alıyoruz.',
    questions: [
      'Hangi kararları aile üyeleri, hangilerini profesyonel yöneticiler almalı?',
      'Kurucunun günlük onayı olmadan hangi işler ilerleyebilir?',
      'Bir sonraki kuşağa sorumluluk devrini nereden başlatabiliriz?',
    ],
    process: [
      ['Günlük kararları inceliyoruz', 'Aile üyeleri ve yöneticilerle son dönemde alınan kararları konuşuyoruz. Örneğin bir satın alma talebinin kimlere gittiğini ve nerede beklediğini adım adım çıkarıyoruz.'],
      ['Yetki paylaşımını tasarlıyoruz', 'Rutin alımlarda kimin karar vereceğini, hangi tutarın üzerindeki taleplerin kurula taşınacağını ve kimlerin bilgilendirileceğini birlikte belirliyoruz.'],
      ['Devri aşamalı olarak deniyoruz', 'Seçilen bir iş alanında yeni sorumlulukları denemek için bir takvim hazırlıyoruz. İlk uygulamaları aile ve yönetim ekibiyle değerlendirip belirsiz kalan görevleri netleştiriyoruz.'],
    ],
    outcome: 'Örneğin satın alma sorumlusu bütçe içindeki rutin siparişleri onaylayabilir. Bütçe dışı bir alımı ise gerekçesiyle birlikte yönetime sunar. Hazırlanan yetki tablosunda bu iki durumun sınırları ve onay sorumluları açıkça görülür.',
    preparation: [
      'Aile üyelerinin ve profesyonel yöneticilerin üstlendiği görevler',
      'Yetki veya sorumluluk konusunda belirsizlik yaşanan bir karar örneği',
      'Varsa organizasyon şeması ve görev devri için öngörülen zaman aralığı',
    ],
    scope: [
      ['Roller ve yetkiler', 'Ortaklık, yönetim kurulu ve günlük operasyonlarda üstlenilen görevleri ayırıyor, her karar için kimin yetkili olduğunu netleştiriyoruz.'],
      ['Çalışma düzeni', 'Ailenin ve şirket yönetiminin hangi konuları, hangi toplantılarda ve hangi bilgilerle ele alacağını belirliyoruz.'],
      ['Kuşaklar arası geçiş', 'Yeni kuşağın sorumluluk üstleneceği alanları, deneyim kazanacağı aşamaları ve görev devri takvimini planlıyoruz.'],
    ],
  },
  {
    path: '/bankacilik-ve-kredi-yonetimi/',
    group: 'credit',
    intro: 'Bankaların tekliflerini maliyet, vade ve teminat koşullarına göre karşılaştırıyoruz.',
    heading: ['Bankacılık ve', 'Kredi Yönetimi'],
    summary: 'Yeni kredi kullanımı veya limit yenileme öncesinde banka tekliflerini ve finansman maliyetlerini şirketin faaliyet döngüsüne göre değerlendiriyoruz.',
    example: 'Mevsimsel satış yapan bir şirkette stok alımı ile tahsilatlar arasında aylar olabilir. Kredi vadelerini ve limit kullanımını bu takvime göre inceliyoruz.',
    questions: [
      'Sezon öncesi stok alımında mevcut kredi limitlerimiz yeterli mi?',
      'Faizi daha düşük görünen teklif, ücretler eklendiğinde de avantajlı mı?',
      'Taksitlerin tarihleri müşterilerden tahsilat yaptığımız dönemlere denk geliyor mu?',
    ],
    process: [
      ['Kredi kullanımını çıkarıyoruz', 'Her banka için tanımlanan limiti, kullanılan tutarı, kalan kapasiteyi ve verilen teminatları aynı tabloda topluyoruz. Bu tabloyu beklenen alım ve tahsilat tarihleriyle eşleştiriyoruz.'],
      ['Teklifleri aynı koşullarda inceliyoruz', 'Aynı tutar ve kullanım süresi için faiz, komisyon ve diğer masrafları hesaba katıyoruz. Farklı ödeme tarihlerinin aylık nakit ihtiyacını nasıl değiştirdiğini gösteriyoruz.'],
      ['Banka görüşmesini hazırlıyoruz', 'Şirketin talep edeceği tutarı ve vadeyi faaliyet planıyla ilişkilendiriyoruz. Bankaya sorulacak soruları belirliyor, görüşme sonrasında güncellenen teklifleri karşılaştırıyoruz.'],
    ],
    outcome: 'Bir teklif karşılaştırma tablosunda her banka için toplam ödeme, ilk taksit tarihi, dönemsel nakit çıkışı ve istenen teminatlar birlikte görülebilir. Bu bilgiler hangi koşulların yeniden görüşüleceğini belirlemenize yardımcı olur.',
    preparation: [
      'Banka bazında kredi limitleri, kullanılan tutarlar ve teminatların özeti',
      'Mevcut ödeme planları ve varsa yeni teklifler',
      'Finansman ihtiyacının nedeni, tutarı ve beklenen tahsilat tarihleri',
    ],
    scope: [
      ['Banka ilişkileri', 'Bankalarla yapılacak görüşmeler için şirketin faaliyetlerini, finansal sonuçlarını ve kaynak ihtiyacını açıklayan bilgileri hazırlıyoruz.'],
      ['Limit ve teminat yapısı', 'Banka bazında tanımlı limitleri, kullanılan kredileri ve teminatları birlikte inceleyerek yeni ihtiyaçlar için mevcut kapasiteyi belirliyoruz.'],
      ['Teklif karşılaştırması', 'Faiz, komisyon, ödeme takvimi ve teminat koşullarını aynı tabloda karşılaştırıyor, tekliflerin nakit akışına etkisini gösteriyoruz.'],
    ],
  },
];

export type AdvisoryService = typeof advisoryServices[number];

export const services = [
  ...advisoryServices.map(({ path, group, intro, heading, shortName, summary }) => ({
    path, group, intro, name: heading.join(' '), shortName: shortName ?? heading.join(' ').replace(/ Danışmanlığı$/, ''), summary,
  })),
  {
    path: '/fyy-nedir/',
    group: 'credit',
    intro: 'Borç ödeme planınızı nakit akışınıza göre hazırlıyor, banka görüşmelerine eşlik ediyoruz.',
    name: 'Finansal Yeniden Yapılandırma (FYY)',
    shortName: 'Finansal Yeniden Yapılandırma',
    summary: 'Borç yapısının analizinden ödeme planına, başvuru hazırlığından alacaklı kuruluşlarla görüşmelere kadar sürece eşlik ediyoruz.',
  },
];
