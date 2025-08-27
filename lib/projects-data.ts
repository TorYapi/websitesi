export interface Project {
  id: string;
  title: string;
  category: string;
  year: number;
  location: string;
  area: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
}

export const projectsData: Project[] = [
  {
    id: "skyline-tower",
    title: "Skyline Tower",
    category: "Ticari",
    year: 2023,
    location: "İstanbul, Levent",
    area: "45.000 m²",
    summary: "Şehrin kalbinde yükselen, modern mimarinin ve teknolojinin birleştiği prestijli bir ofis kulesi.",
    description: `Skyline Tower, İstanbul'un en önemli finans merkezlerinden Levent'te, 25 katlı bir ofis binası olarak hayata geçirilmiştir. Proje, çalışan verimliliğini ve konforunu en üst düzeye çıkarmak amacıyla tasarlanmıştır. Akıllı bina otomasyonu, A sınıfı enerji verimliliği ve LEED Gold sertifikası adayı olan sürdürülebilir özellikleriyle öne çıkar.\n\nDış cephede kullanılan özel yansıtmalı camlar ve altın rengi kompozit paneller, binaya dinamik ve ikonik bir kimlik kazandırırken, iç mekanlarda geniş ve ferah çalışma alanları, sosyal tesisler ve yeşil teraslar yer almaktadır. Proje, zamanında ve belirlenen bütçe dahilinde tamamlanarak bölgenin yeni simgesi haline gelmiştir.`,
    image: "/images/project-1.png",
    gallery: ["/images/project-1.png", "/images/project-5.png", "/images/commercial-1.png"],
  },
  {
    id: "riverside-residences",
    title: "Nehir Kenarı Konakları",
    category: "Konut",
    year: 2022,
    location: "Ankara, Çankaya",
    area: "32.500 m²",
    summary: "Doğayla iç içe, modern ve lüks bir yaşam sunan, su kenarında konumlanmış seçkin bir konut projesi.",
    description: `Ankara'nın en değerli lokasyonlarından birinde, nehir kenarında yer alan Nehir Kenarı Konakları, 50 lüks daireden oluşmaktadır. Proje, sakinlerine hem şehrin olanaklarına kolay erişim hem de doğanın huzurunu bir arada sunmayı hedefler. Geniş peyzaj alanları, özel iskele, yüzme havuzu ve sosyal tesisler ile zenginleştirilmiştir.\n\nHer daire, panoramik nehir manzarasına hakim, geniş balkonlara ve akıllı ev teknolojilerine sahiptir. Yüksek kaliteli malzemeler ve ince işçilikle tamamlanan proje, bölgedeki konut standartlarını yeniden tanımlamaktadır.`,
    image: "/images/project-2.png",
    gallery: ["/images/project-2.png", "/images/residential-1.png", "/images/project-6.png"],
  },
  {
    id: "heritage-plaza",
    title: "Miras Plaza Renovasyonu",
    category: "Yenileme",
    year: 2023,
    location: "İzmir, Alsancak",
    area: "8.000 m²",
    summary: "Tarihi bir yapının, orijinal mimarisine sadık kalınarak modern işlevlerle yeniden canlandırılması projesi.",
    description: `Alsancak'ın tarihi dokusunun önemli bir parçası olan Miras Plaza, aslına uygun bir restorasyon ve modernizasyon projesiyle yeniden hayata döndürülmüştür. Binanın tarihi cephesi özenle korunurken, iç mekanlar günümüzün ofis ve mağaza ihtiyaçlarına cevap verecek şekilde yeniden düzenlenmiştir.\n\nProje kapsamında, yapısal güçlendirme, modern mekanik ve elektrik sistemleri entegrasyonu ve enerji verimliliği çalışmaları yapılmıştır. Bu hassas çalışma, tarihi mirasın korunması ve modern yaşama kazandırılması açısından örnek bir proje niteliği taşımaktadır.`,
    image: "/images/project-3.png",
    gallery: ["/images/project-3.png", "/images/commercial-2.png", "/images/about-team.png"],
  },
  {
    id: "eurasia-logistics-hub",
    title: "Avrasya Lojistik Üssü",
    category: "Sanayi",
    year: 2022,
    location: "Kocaeli, Gebze",
    area: "120.000 m²",
    summary: "Avrupa ve Asya arasında köprü görevi gören, son teknolojiye sahip devasa bir lojistik ve depolama merkezi.",
    description: `Kocaeli'nin stratejik sanayi bölgesi Gebze'de inşa edilen Avrasya Lojistik Üssü, uluslararası ticaretin kalbinde yer almaktadır. 120.000 m²'lik bu devasa tesis, otomasyonlu depolama sistemleri, akıllı filo yönetimi ve gümrüklü antrepo hizmetleri sunmaktadır.\n\nProje, tır ve demiryolu bağlantılarına doğrudan erişim sağlayarak, verimliliği en üst düzeye çıkarmaktadır. Sürdürülebilir enerji çözümleri ve çevre dostu tasarımıyla, bölgedeki sanayi yapılarına yeni bir standart getirmektedir.`,
    image: "/images/industrial-1.png",
    gallery: ["/images/industrial-1.png", "/images/industrial-2.png", "/images/quality.png"],
  },
  {
    id: "innovation-center",
    title: "İnovasyon Merkezi",
    category: "Ticari",
    year: 2024,
    location: "Teknopark, İstanbul",
    area: "22.000 m²",
    summary: "Teknoloji ve yaratıcılığın buluşma noktası olan, iş birliğini teşvik eden esnek ofis kompleksi.",
    description: `İstanbul Teknopark'ta yer alan İnovasyon Merkezi, start-up'lar ve teknoloji şirketleri için dinamik bir çalışma ortamı sunmak üzere tasarlanmıştır. Esnek ofis çözümleri, ortak çalışma alanları (co-working), laboratuvarlar ve sosyal etkinlik mekanları ile donatılmıştır.\n\nSürdürülebilir mimari ilkeleriyle tasarlanan bina, yeşil çatıları, yağmur suyu toplama sistemleri ve doğal havalandırma çözümleriyle çevreye duyarlı bir yapıya sahiptir. Bu merkez, Türkiye'nin teknoloji ekosistemine önemli bir katkı sağlamaktadır.`,
    image: "/images/project-5.png",
    gallery: ["/images/project-5.png", "/images/about-story.png", "/images/team-1.png"],
  },
  {
    id: "lakeside-community",
    title: "Göl Evi Topluluğu",
    category: "Konut",
    year: 2023,
    location: "Sapanca, Sakarya",
    area: "75.000 m²",
    summary: "Göl manzaralı, sosyal donatıları zengin, modern bir yaşam ve komşuluk kültürü sunan planlı konut projesi.",
    description: `Sapanca Gölü'nün eşsiz manzarasına hakim bir arazide kurulan Göl Evi Topluluğu, müstakil villalar ve sıra evlerden oluşmaktadır. Proje, sakinlerine doğayla baş başa, huzurlu bir yaşam sunarken, spor alanları, çocuk parkları, yürüyüş yolları ve bir kulüp binası gibi zengin sosyal olanaklar da sağlar.\n\nModern mimari, kaliteli malzemeler ve peyzajla bütünleşen tasarımıyla öne çıkan proje, hem sürekli yaşam hem de bir kaçış noktası arayanlar için ideal bir seçenek oluşturmaktadır.`,
    image: "/images/project-6.png",
    gallery: ["/images/project-6.png", "/images/residential-2.png", "/images/testimonial-1.png"],
  },
  {
    id: "central-warehouse",
    title: "Merkez Dağıtım Tesisi",
    category: "Sanayi",
    year: 2023,
    location: "Gebze, Kocaeli",
    area: "20.000 m²",
    summary: "Stratejik konumu ve gelişmiş lojistik sistemleriyle bölgenin en büyük ve en modern dağıtım merkezi.",
    description: `Gebze Organize Sanayi Bölgesi'nde, ana ulaşım arterlerinin kesişim noktasında yer alan bu tesis, e-ticaret ve perakende sektörlerinin lojistik ihtiyaçları için özel olarak tasarlanmıştır. Yüksek tavanlı depolama alanları, otomatik raf sistemleri ve akıllı envanter yönetimi altyapısına sahiptir.\n\nProje, enerji verimliliği sağlayan aydınlatma ve iklimlendirme sistemleri ile donatılmıştır. Bu sayede, operasyonel verimliliği en üst düzeye çıkarırken, işletme maliyetlerini de minimize etmektedir.`,
    image: "/images/industrial-1.png",
    gallery: ["/images/industrial-1.png", "/images/industrial-2.png", "/images/process.png"],
  },
  {
    id: "mountain-retreat",
    title: "Dağ Evi",
    category: "Konut",
    year: 2024,
    location: "Uludağ, Bursa",
    area: "650 m²",
    summary: "Doğal malzemelerle inşa edilmiş, modern ve konforlu, dört mevsim yaşanabilecek özel bir lüks dağ evi.",
    description: `Uludağ'ın eteklerinde, ormanla çevrili bir arazide yer alan bu özel konut, doğadan ilham alan bir tasarıma sahiptir. Yerel taş ve ahşap malzemelerin modern mimariyle harmanlandığı proje, hem sıcak bir yuva atmosferi sunar hem de lüks ve konforu bir arada yaşatır.\n\nGeniş pencereleriyle panoramik orman manzarasını içeri taşıyan evde, şömine, sauna ve özel bir sinema odası gibi detaylar bulunmaktadır. Sürdürülebilir ve doğayla uyumlu bu yapı, huzurlu bir kaçış noktasıdır.`,
    image: "/images/residential-2.png",
    gallery: ["/images/testimonial-2.png", "/images/about-team.png"],
  },
  {
    id: "historic-theater",
    title: "Büyük Tiyatro Restorasyonu",
    category: "Yenileme",
    year: 2022,
    location: "Beyoğlu, İstanbul",
    area: "3.500 m²",
    summary: "1920'lerin mimari ihtişamını bugüne taşıyan, aslına uygun olarak restore edilmiş tarihi bir sanat merkezi.",
    description: `Beyoğlu'nun kültürel mirasının önemli bir parçası olan Büyük Tiyatro, bir yıllık titiz bir restorasyon çalışmasının ardından yeniden sanatseverlerle buluştu. Proje kapsamında, binanın orijinal tavan süslemeleri, locaları ve sahne arkası detayları özenle restore edildi.\n\nAynı zamanda, modern akustik, aydınlatma ve sahne mekaniği sistemleri entegre edilerek, günümüz gösteri sanatları için en üst düzeyde bir altyapı oluşturuldu. Bu restorasyon, tarihi bir yapının nasıl modern ihtiyaçlarla buluşturulabileceğinin en güzel örneklerinden biridir.`,
    image: "/images/commercial-2.png",
    gallery: ["/images/commercial-2.png", "/images/project-3.png", "/images/services-hero.png"],
  },
];

export const projects = projectsData.slice(0, 6); 