export type FaqQuestion = [question: string, answer: string, link?: { label: string; href: string }];

export const fyyQuestions: FaqQuestion[] = [
  [
    "FYY’nin amacı nedir?",
    "FYY’nin amacı, İlgili mevzuat çerçevesinde alınacak tedbirler ile borçluların geri ödeme yükümlülüklerini yerine getirebilmelerine ve istihdama katkıda bulunmaya devam etmelerine imkan verilmesini sağlamaktır."
  ],
  [
    "FYY hangi işletmeler için uygundur?",
    "FYY, borçlarının önemli bölümü finansal kuruluşlara olan, öz varlığı yükümlülüklerinden fazla olmakla beraber geri ödemeleri kısa vadeye yığılmış olan, nakit akımı uyumsuzluğu nedeniyle içine düştüğü geçici sıkışıklıktan çıkış için somut planı / kaynağı olan işletmeler için uygundur."
  ],
  [
    "FYY, tüm borçları kapsar mı?",
    "Hayır. FYY’nin odağında ilgili finansal kuruluşlara (Bankalar, Finansal Kiralama Şirketleri, Faktoring Şirketleri, Finansman Şirketleri) olan kredi borçları bulunur. "
  ],
  [
    "FYY kapsamındayken çek ödemelerimi yapacak mıyım?",
    "Evet. Piyasaya keşide edilen çekler, gününde ödenmezse karşılıksız olarak belgelendirilir."
  ],
  [
    "FYY başvurusu yapıldığında üçüncü kişiler bundan haberdar olur mu?",
    "Hayır. FYY mevzuatı gereği, FYY süreci ile İlgili tüm kuruluşlar, yapılandırmaya konu borçlunun finansal yeniden yapılandırılması süreci boyunca gizlilik ilkesine tam olarak uyarlar. 5411 sayılı Bankacılık Kanunu’nun bankacılık sırrı ve müşteri sırrının korunmasına ilişkin hükümleri ile 6698 Sayılı Kişisel Verilerin Korunması Kanunu hükümleri ve ilgili diğer mevzuat hükümlerine tamamen riayet edilir."
  ],
  [
    "FYY başvuru ve yapılandırma sürecinde Şirket Yönetiminde kayyım söz konusu mudur?",
    "Hayır. FYY sürecinde şirket yönetimi aynen devam eder."
  ],
  [
    "FYY başvurusu ile FYY imzalanma tarihi arasındaki kredi geri ödemelerim ertelenir mi?",
    "Evet. FYY başvurusunun kabul edilmesinin ardından, FYY imza tarihine kadar olan kredi ödemeleri ilgili finansal kuruluş tarafından ertelenir."
  ],
  [
    "FYY başvurusundan itibaren anlaşmanın imzalanması ne kadar sürer?",
    "Büyük Ölçekli Uygulama 90 gün (+90) gün içinde olumlu ya da olumsuz sonuçlanır. Küçük Ölçekli uygulama ise Büyük Ölçekli Uygulamaya göre daha hızlı (90 günü bulmadan) sonuçlanır."
  ],
  [
    "FYY kapsamındaki bir işletme ilave kredi kullanabilir mi?",
    "Evet. Alacaklı kuruluşların onayına tabi olmak üzere ilave kredi tahsisi mümkündür."
  ],
  [
    "FYY mevzuatı Türkiye’deki tüm Finansal Kuruluşları bağlar mı?",
    "Hayır. Piyasa payı en büyük Bankalar başta olmak üzere Bankaların önemli bölümü ve belli başlı Finansal Kiralama Şirketleri ve Faktoring Şirketleri Çerçeve Sözleşmeye imza koymuş olmakla beraber, Çerçeve Sözleşmeye imza koymayan Finansal Kuruluşlar açısından FYY süreci bağlayıcı değildir. Çerçeve sözleşmeyi imzalayan kuruluşların listesine TBB sayfasından ulaşılabilir.",
    {
      "label": "Çerçeve sözleşmeyi imzalayan kuruluşlar",
      "href": "https://www.tbb.org.tr/pdf/faaliyetler/9584/6438"
    }
  ],
  [
    "Ödemelerim henüz gecikmeye düşmedi. Yine de FYY’ye başvurabilir miyim?",
    "Evet. Ödemelerin henüz gecikmeye düşmemiş olması, tek başına FYY başvurusuna engel değildir."
  ],
  [
    "Vergi ve SGK borçları FYY kapsamında değerlendirilir mi?",
    "Hayır. FYY, finansal kuruluşlara olan kredi borçlarına yöneliktir; vergi ve SGK borçlarını kapsamaz."
  ],
  [
    "FYY’ye başvurmuş olmak, bir işletmenin itibarına zarar verir mi?",
    "FYY’ye başvurmak, borçlu olunan finansal kuruluşlara “şirketinizin finansal bir güçlük içinde olduğunun ve yapılandırma talebiniz bulunduğunun” bildirilmesidir. Kredilerinizin finansal kuruluşlar nezdinde “yapılandırılmış / yakın izleme” sınıfında takip edilmesi, kredi taksit ödemelerinin yapılamadığı, çeklerin karşılıksız kaldığı, piyasa ödemelerinin ertelendiği, maaşların ödenemediği alternatif senaryoya göre çok daha tercih edilebilir bir durumdur. Dolayısıyla, nakit akımlarında ve faaliyet döngülerinde bir sorun öngörülmeyen, kredi geri ödemelerinde bir gecikme yaşanması beklenmeyen veya alternatif çözümler yaratma kabiliyeti olan işletmeler FYY ile ilgilenmemelidir."
  ],
  [
    "Ankara dışında faaliyet gösteren işletmelere de hizmet veriliyor mu?",
    "Evet. SAD, Ankara dışında faaliyet gösteren işletmelere de danışmanlık hizmeti sunmaktadır. Yerinde ziyaretler ve online toplantılar aracılığıyla Türkiye’nin tüm illerindeki işletmelerle çalışılabilmektedir."
  ]
];

type AdvisoryFaqGroup = {
  id: string;
  heading: [string, string];
  questions: FaqQuestion[];
};

export const advisoryFaqGroups: AdvisoryFaqGroup[] = [
  {
    id: 'danismanlik',
    heading: ['Danışmanlık', 'hizmetleri'],
    questions: [
      [
        'Hangi hizmete ihtiyacımız olduğunu bilmiyorsak nereden başlayabiliriz?',
        'Önünüzdeki kararı anlatarak başlayabilirsiniz. Örneğin yeni bir üretim hattı kurmayı düşünüyorsanız önce projenin ne zaman gelir yaratacağını inceleriz. Yatırım kararı alınmış ve bankalardan teklifler gelmişse doğrudan finansman koşullarını karşılaştırabiliriz.',
      ],
      [
        'İlk görüşme için hangi bilgileri hazırlamalıyız?',
        'Şirketinizin faaliyet alanını, görüşmek istediğiniz konuyu ve ne zamana kadar karar vermeniz gerektiğini paylaşmanız iyi bir başlangıç olur. Finansal bir konuda güncel bir bütçe, yönetimle ilgili bir konuda ise karar almakta zorlandığınız somut bir örnek görüşmeye yön verebilir.',
      ],
      [
        'Ankara dışındaki şirketlerle çalışıyor musunuz?',
        'Evet. Türkiye genelinde yerinde ziyaretler ve çevrim içi toplantılarla çalışıyoruz. Hangi görüşmelere kimlerin katılacağını ve hangi konuları şirketinizde ele almanın daha yararlı olacağını birlikte planlıyoruz.',
      ],
    ],
  },
  {
    id: 'finansal-yonetim-danismanligi',
    heading: ['Finansal', 'yönetim'],
    questions: [
      [
        'Kâr ettiğimiz hâlde neden nakit sıkışıklığı yaşıyoruz?',
        'Vadeli satış yaptığınızda satış geliri ile paranın hesabınıza girdiği tarih farklı olabilir. Örneğin tedarikçiye 30 günde ödeme yapıp müşteriden 75 günde tahsilat yapıyorsanız aradaki 45 günü finanse etmeniz gerekir. Tahsilatları, stok alımlarını ve ödemeleri aynı takvimde inceleyerek nakdin nerede bağlandığını gösteriyoruz.',
      ],
      [
        'Satışlarımız büyürken ne kadar işletme sermayesine ihtiyacımız olacak?',
        'Yeni siparişleri karşılamak için ne zaman malzeme alacağınızı, ürünlerin stokta ne kadar kalacağını ve müşterilerin ne zaman ödeme yapacağını inceliyoruz. Tedarikçilerin tanıdığı vadeyi de hesaba katarak büyüme planının hangi aylarda ne kadar ek kaynak gerektireceğini hesaplıyoruz.',
      ],
      [
        'Bütçemizle gerçekleşen sonuçlar arasındaki farkı nasıl açıklıyorsunuz?',
        'Önce farkın hangi ürün, müşteri veya gider grubunda oluştuğunu belirliyoruz. Örneğin satış geliri hedefe ulaşsa bile daha düşük kârlı ürünlerin payı artmış olabilir. Fiyat, satış miktarı, ürün dağılımı ve maliyet değişimlerinin etkisini ayrı ayrı gösteriyoruz.',
      ],
      [
        'Düzenli bir bütçemiz yoksa nakit akışını planlamaya başlayabilir miyiz?',
        'Evet. Mevcut banka bakiyeleri, açık faturalar ve yaklaşan ödemelerle ilk nakit takvimini kurabiliriz. Tutarı ve tarihi kesinleşmiş ödemelerle tahmini tahsilatları ayrı gösteririz. Yeni bilgiler geldikçe tahminleri günceller, daha uzun vadeli bütçeye temel oluştururuz.',
      ],
      [
        'Muhasebe ve finans ekibimiz varken SAD nasıl katkı sağlar?',
        'Ekibinizin hazırladığı verileri yönetimin önündeki kararlara göre düzenliyoruz. Örneğin bir müşteriye daha uzun vade tanımanın nakit ihtiyacını nasıl değiştireceğini birlikte hesaplıyoruz. Ardından hangi göstergelerin kim tarafından ve ne sıklıkla izleneceğini belirliyoruz.',
      ],
    ],
  },
  {
    id: 'yatirim-ve-finansman',
    heading: ['Yatırım ve', 'finansman'],
    questions: [
      [
        'Yatırım henüz fikir aşamasındayken görüşebilir miyiz?',
        'Evet. Kapasiteyi artırmak, üretim maliyetini düşürmek veya yeni bir pazara girmek gibi hedeflerinizi konuşarak başlarız. Beklenen satış miktarını, yaklaşık maliyeti ve devreye alma tarihini ele alırız. Kararı en çok etkileyen belirsizlikleri belirleyip hangi tekliflerin ve verilerin toplanacağını netleştiririz.',
      ],
      [
        'Fizibilite çalışmasında makine veya tesis bedeli dışında neleri dikkate alıyorsunuz?',
        'Nakliye, kurulum, deneme üretimi ve personel giderlerinin yanı sıra ilk tahsilata kadar gereken hammadde ve stok finansmanını inceliyoruz. Harcamaları gerçekleşecekleri aylara yerleştirerek toplam yatırım tutarını ve aynı anda ihtiyaç duyulacak en yüksek kaynak miktarını ayrı ayrı gösteriyoruz.',
      ],
      [
        'Üretim geç başlarsa veya satışlar hedefin altında kalırsa ne olur?',
        'Örneğin üretimin üç ay geciktiği bir senaryoda ilk tahsilatı ileri alırken devam eden giderleri ve kredi taksitlerini takvimde tutuyoruz. Ardından satışların daha yavaş arttığı bir senaryoyu inceliyoruz. Her durumda ek nakit ihtiyacının ve tahmini geri dönüş süresinin nasıl değiştiğini karşılaştırıyoruz.',
      ],
      [
        'Yatırımı tek seferde yapmakla aşamalı ilerlemeyi nasıl karşılaştırıyorsunuz?',
        'Her iki seçenekte harcamaların ve satış gelirlerinin hangi tarihlerde gerçekleşeceğini hesaplıyoruz. Aşamalı yatırım ilk dönemde daha az kaynak gerektirebilir, ancak ikinci kurulum ek maliyet yaratabilir. Bu farkı, kapasitenin daha geç devreye girmesinin satışlara etkisiyle birlikte değerlendiriyoruz.',
      ],
      [
        'Yatırım için ne kadar öz kaynak, ne kadar kredi kullanacağımızı nasıl değerlendiriyorsunuz?',
        'Farklı öz kaynak ve kredi tutarlarıyla ödeme planları hazırlıyoruz. Her planda şirketin günlük faaliyetleri için ne kadar nakit kalacağını ve proje gelirlerinin taksitleri ne ölçüde karşılayacağını gösteriyoruz. Özellikle ilk taksit ile ilk tahsilat arasındaki dönemi yönetimle birlikte inceliyoruz.',
      ],
    ],
  },
  {
    id: 'yonetim-kurulu-uyeligi',
    heading: ['Yönetim kurulu', 'üyeliği'],
    questions: [
      [
        'Yönetim kurulu üyeliği ile danışmanlık arasındaki fark nedir?',
        'Üyelikte kurulun çalışmalarına üye sıfatıyla düzenli olarak katılıyor, farklı gündemlerde alınan kararların sonuçlarını izliyoruz. Danışmanlıkta kurulun seçtiği bir konuda inceleme yapıyor ve görüşümüzü üyelere sunuyoruz. Örneğin tek bir yatırım teklifinin değerlendirilmesi için danışmanlık kapsamı belirlenebilir.',
      ],
      [
        'Yönetim kuruluna hangi konularda katkı sağlıyorsunuz?',
        'Bütçe, finansman, yatırım ve büyüme kararlarını şirketin kaynakları açısından ele alıyoruz. Örneğin yeni bir bölgede şube açmakla yerel bir dağıtıcıyla çalışmayı karşılaştırırken başlangıç maliyetini, sabit giderleri ve beklenen satış hacmini aynı tabloda gösteriyoruz.',
      ],
      [
        'Toplantı öncesinde hangi bilgileri paylaşmamız gerekir?',
        'Kuruldan beklenen kararı, değerlendirilen seçenekleri ve varsa önceki toplantıda açık kalan soruları bilmek hazırlığı kolaylaştırır. Gündem bir kapasite artışıysa mevcut kapasite kullanımı, sipariş beklentileri ve yatırım teklifleri üzerinden çalışabiliriz.',
      ],
      [
        'Yönetim kuruluna sunulan raporları nasıl daha kullanışlı hâle getirebiliriz?',
        'Önce kurulun hangi karar için hangi bilgiye ihtiyaç duyduğunu belirliyoruz. Örneğin satış raporunda toplam cironun yanında hedefle farkı, farkın nedenini ve tahsilatlara etkisini gösteriyoruz. Böylece üyeler toplantıda hangi konuya karar vermeleri gerektiğini görebiliyor.',
      ],
      [
        'Alınan kararların uygulamaya geçip geçmediğini nasıl izliyorsunuz?',
        'Her karar için sorumlu yöneticiyi, beklenen sonucu ve yeniden değerlendirme tarihini kayda alıyoruz. Örneğin yeni bir şube için açılış tarihiyle birlikte bütçe ve satış hedeflerini de izliyoruz. Sonraki toplantıda sapmaları ve gerekiyorsa alınacak ek kararları ele alıyoruz.',
      ],
    ],
  },
  {
    id: 'aile-sirketlerinde-kurumsallasma',
    heading: ['Aile şirketlerinde', 'kurumsallaşma'],
    questions: [
      [
        'Kurumsallaşmaya nereden başlamalıyız?',
        'Günlük işleyişte en çok bekleyen veya birden fazla kişiden onay gerektiren bir kararı seçiyoruz. Örneğin bir satın alma talebinin kimden çıktığını, kimlerin görüş verdiğini ve son kararı kimin aldığını inceliyoruz. İlk düzenlemeyi en fazla belirsizlik yaşanan noktada yapıyoruz.',
      ],
      [
        'Kurucu yönetimde kalırken yetki devri yapılabilir mi?',
        'Evet. Kurucunun hangi stratejik konularda karar vermeyi sürdüreceğini, hangi günlük işlerde bilgilendirilmesinin yeterli olacağını birlikte belirliyoruz. Örneğin bütçe içindeki rutin alımlar ilgili yöneticiye devredilirken yeni tesis yatırımları kurul gündeminde kalabilir.',
      ],
      [
        'Aile üyeleriyle profesyonel yöneticilerin sorumluluklarını nasıl ayırıyorsunuz?',
        'Her görev için beklenen sonucu, karar yetkisini ve kime bilgi verileceğini tanımlıyoruz. Bir aile üyesi hem ortak hem satış yöneticisiyse ortaklıkla ilgili görüşmelerle satış ekibinin günlük kararlarını ayrı ele alıyoruz. Böylece çalışanlar hangi konuda kime başvuracaklarını biliyor.',
      ],
      [
        'Yeni kuşağın yönetime geçişini nasıl planlıyorsunuz?',
        'Yeni kuşağın deneyimini ve üstlenmek istediği görevleri değerlendiriyoruz. Önce belirli bir proje veya birim için sorumluluk alanı seçiyoruz. Hangi kararların tek başına alınacağını, hangi konularda destek verileceğini ve bir sonraki adımın ne zaman değerlendirileceğini birlikte belirliyoruz.',
      ],
      [
        'Aile toplantılarıyla şirketin yönetim toplantılarını nasıl ayırabiliriz?',
        'Aile üyelerinin gelecek beklentileri ve şirkette üstlenmek istedikleri roller aile toplantısında ele alınabilir. Bütçe, satış sonuçları ve yatırımlar ise ilgili yöneticilerin katıldığı toplantılarda görüşülebilir. Her toplantı için gündemi, katılımcıları ve alınan kararların kime aktarılacağını netleştiriyoruz.',
      ],
    ],
  },
  {
    id: 'bankacilik-ve-kredi-yonetimi',
    heading: ['Bankacılık ve', 'kredi yönetimi'],
    questions: [
      [
        'Bankalardan aldığımız kredi tekliflerini nasıl karşılaştırıyorsunuz?',
        'Teklifleri aynı kredi tutarı ve kullanım süresi üzerinden karşılaştırıyoruz. Faiz, komisyon ve diğer ücretleri ödeme tarihlerine göre tabloya işliyoruz. Ayrıca hesaba geçecek net tutarı, toplam ödemeyi ve istenen teminatları yan yana gösteriyoruz.',
      ],
      [
        'Sezon öncesinde kredi limitlerimizin yeterli olup olmadığını nasıl anlayabiliriz?',
        'Stok alımlarından müşteri tahsilatlarına kadar beklenen nakit çıkışlarını ve girişlerini haftalara ayırıyoruz. Kaynak ihtiyacının en yüksek olduğu haftayı belirleyip o tarihte kullanılabilecek limitlerle karşılaştırıyoruz. Beklenen tahsilatların gecikmesi hâlinde oluşabilecek farkı da ayrıca inceliyoruz.',
      ],
      [
        'Birden fazla bankayla çalışıyoruz. Limitleri ve teminatları birlikte inceleyebilir miyiz?',
        'Evet. Her banka için tanımlanan limiti, kullanılan tutarı, kalan kapasiteyi ve verilen teminatları aynı tabloda topluyoruz. Kredi türlerine göre kullanım koşullarını ve yaklaşan yenileme tarihlerini kontrol ederek hangi konuların hangi bankayla görüşüleceğini belirliyoruz.',
      ],
      [
        'Kredi taksitlerini tahsilat takvimimize göre değerlendirebilir miyiz?',
        'Evet. Örneğin satış gelirinin büyük kısmı yılın son çeyreğinde tahsil ediliyorsa eşit aylık taksitlerin yılın ilk aylarında yaratacağı nakit ihtiyacını hesaplıyoruz. Bankanın sunduğu farklı ödeme seçeneklerini de aynı takvim üzerinde karşılaştırıyoruz.',
      ],
      [
        'Kredi limiti yenilenmeden önce banka görüşmesine nasıl hazırlanıyoruz?',
        'Önce talep edilen limitin hangi siparişler, stok alımları veya yatırımlar için kullanılacağını belirliyoruz. Güncel mali sonuçlar ve tahsilat planıyla birlikte talebin gerekçesini hazırlıyoruz. Görüşmede netleştirilecek vade, maliyet ve teminat koşullarını sıralıyoruz. Kredi kararını banka verir.',
      ],
    ],
  },
];

export const advisoryQuestions = advisoryFaqGroups.flatMap(group => group.questions);
