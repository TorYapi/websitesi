import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Hizmetlerimiz",
  description: "TOR Group'un KKTC'de sunduğu kapsamlı hizmetler: konteyner üretimi, mimari danışmanlık, devlet ihaleleri, proje yönetimi ve lojistik. Lefkoşa'da profesyonel inşaat çözümleri.",
  keywords: ["TOR Group hizmetleri", "KKTC konteyner üretimi", "mimari danışmanlık", "devlet ihaleleri", "proje yönetimi", "lojistik", "Lefkoşa inşaat hizmetleri"],
  openGraph: {
    title: "Hizmetlerimiz | TOR Group",
    description: "TOR Group'un KKTC'de sunduğu kapsamlı inşaat hizmetleri: konteyner üretimi, mimari danışmanlık, devlet ihaleleri, proje yönetimi ve lojistik.",
    url: "https://torgroupcy.com/services",
  },
  alternates: {
    canonical: "/services",
  },
}

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image
          src="/images/services-hero.png"
          alt="TOR Holding Hizmetler"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-500 mb-3 md:mb-4">Hizmetlerimiz</h1>
          <p className="text-base sm:text-lg md:text-xl text-gold-400 max-w-xl sm:max-w-2xl">
            İhtiyaçlarınıza özel kapsamlı inşaat çözümleri sunuyoruz.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-12 md:py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-3 md:mb-4">
              Neler Sunuyoruz
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-gold-500">
              Kapsamlı İnşaat Çözümleri
            </h2>
            <p className="text-base md:text-lg text-gold-400">
              Fikirden teslimata kadar, vizyonunuzu hayata geçirmek için uçtan uca hizmetler sunuyoruz.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{service.title}</h3>
                  <p className="text-gray-700 mb-5 md:mb-6 text-sm sm:text-base">{service.description}</p>
                  <Link href={service.link}>
                    <Button className="bg-gold-500 hover:bg-gold-600 text-black w-full">
                      Daha Fazla Bilgi
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-3 md:mb-4">
              İşlem Süreci
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-gold-500">Nasıl Çalışıyoruz</h2>
            <p className="text-base md:text-lg text-gray-700">
              İlk danışmanlıktan tamamlanmaya kadar, inşaat projelerimizde akıllı ve verimli bir deneyim sunuyoruz.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Vertical line - hidden on mobile, visible on larger screens */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gold-200 hidden md:block"></div>

              {/* Process steps - mobile optimized */}
              <div className="space-y-8 md:space-y-12 relative">
                {processSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center gap-4 md:gap-8 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                  >
                    <div className="md:w-1/2 relative w-full">
                      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md relative z-10">
                        <div className="bg-gold-100 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4">
                          <span className="text-gold-700 font-bold text-lg md:text-xl">{index + 1}</span>
                        </div>
                        <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-4">{step.title}</h3>
                        <p className="text-gray-700 text-sm sm:text-base">{step.description}</p>
                      </div>
                      {/* Circle on the timeline - hidden on mobile */}
                      <div className="absolute top-1/2 left-0 md:left-auto md:right-0 transform translate-y-[-50%] translate-x-[-50%] md:translate-x-[50%] w-6 h-6 bg-gold-500 rounded-full border-4 border-white z-20 hidden md:block"></div>
                    </div>
                    <div className="md:w-1/2 hidden md:block">{/* This div is just for spacing in the timeline */}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
              <Image
                src="/images/quality.png"
                alt="Construction quality"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-3 md:mb-4">
                Neden Bizi Seçin
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-gold-500">TOR Holding Farkı</h2>
              <p className="text-base md:text-lg text-gray-700 mb-5 md:mb-8">
                TOR Holding'i seçtiğinizde, sadece bir işlem değil, bir ortaklık seçiyorsunuz.
              </p>
              <div className="space-y-4 md:space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-gold-500 mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-base md:text-lg">{benefit.title}</h3>
                      <p className="text-gray-700 text-sm sm:text-base">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gold-500">Projenize Başlamak İstersiniz?</h2>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl md:max-w-2xl mx-auto mb-6 md:mb-10">
            Görüşünüzü gerçekleştirmek için bizimle iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                          <Link href="/iletisim">
              <Button
                size="lg"
                className="bg-gold-500 hover:bg-gold-600 text-black font-medium px-6 md:px-8 w-full sm:w-auto"
              >
                Ücretsiz Teklif Alın
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Sample data
const services = [
  {
    title: "Konteyner Üretimi",
    description:
      "İhtiyaçlarınıza özel, modern ve dayanıklı konteyner çözümleri sunuyoruz. Yaşam, ofis veya özel amaçlı konteynerler için yenilikçi tasarımlar.",
    image: "/images/project-1.png",
                    link: "/hizmetler/konteyner-uretimi",
  },
  {
    title: "Mimari Danışmanlık",
    description:
      "Projelerinizin her aşamasında, estetik ve fonksiyonelliği bir araya getiren profesyonel mimari danışmanlık hizmetleri.",
    image: "/images/project-3.png",
                    link: "/hizmetler/mimari-danismanlik",
  },
  {
    title: "Devlet İhaleleri",
    description:
      "Kamu projeleri ve devlet ihaleleri için kapsamlı hazırlık, başvuru ve yönetim hizmetleri sunarak başarı şansınızı artırıyoruz.",
    image: "/images/project-2.png",
                    link: "/hizmetler/devlet-ihaleleri",
  },
  {
    title: "Proje Yönetimi",
    description:
      "Planlamadan teslime kadar inşaat projelerinizin tüm süreçlerini titizlikle yönetiyor, zamanında ve bütçeye uygun tamamlanmasını sağlıyoruz.",
    image: "/images/process.png",
                    link: "/hizmetler/proje-yonetimi",
  },
  {
    title: "Lojistik",
    description:
      "İnşaat malzemelerinizin ve ekipmanlarınızın proje sahasına zamanında ve güvenli bir şekilde ulaştırılması için komple lojistik çözümleri.",
    image: "/images/industrial-2.png",
                    link: "/hizmetler/lojistik",
  },
]

const processSteps = [
  {
    title: "Başlangıç Danışmanlığı",
    description:
      "İhtiyaçlarınızı ve vizyonunuzu anlamak için detaylı bir danışmanlık başlatıyoruz.",
  },
  {
    title: "Tasarım ve Planlama",
    description:
      "Tasarım ekibimiz, her aşamada geri bildirimlerinizi içerecek detaylı planlar ve görselleştirmeler oluşturuyor.",
  },
  {
    title: "İzin ve Onaylar",
    description: "Tüm gerekli izinleri ve düzenleme onaylarını işletmenizin düzgün ilerlemesini sağlamak için ele alıyoruz.",
  },
  {
    title: "İnşaat",
    description:
      "Becerilerimizle, kalite malzemelerle ve detaylı incelemelerle, projenizi hayata geçirmekteyiz.",
  },
  {
    title: "Kalite Kontrolü",
    description:
      "İnşaat sürecinde her aşamada sıkı kontroller, kalite standartlarımızın karşılanmasını sağlıyor.",
  },
  {
    title: "Proje Tamamlama",
    description: "Projenizi süreylere uygun olarak teslim ediyoruz ve tamamlanma sonrası destek sunuyoruz.",
  },
]

const benefits = [
  {
    title: "Deneyimli Ekip",
    description: "Ekibimiz, inşaat ve tasarım konularında on yıllık birleşim deneyimi ile gelmektedir.",
  },
  {
    title: "Kalite Kusursuzluk",
    description: "Sadece en iyi malzemeleri ve teknikleri kullanarak dayanıklılık ve estetik çekici bir çözüm sunuyoruz.",
  },
  {
    title: "Açık İletişim",
    description: "Sürekli güncellemeler ve açık iletişim, projeniz boyunca bilgi sahibi olmanızı sağlıyor.",
  },
  {
    title: "Süreylere Uygun Teslimat",
    description: "Süreylere uygun teslimat ve projelerimizin söz verilen sürelerde tamamlanmasına önem veriyoruz.",
  },
  {
    title: "Mükemmel Fiyatlandırma",
    description: "Adil, açık ve herhangi bir gizli masraf veya beklenmeyen şoklar olmadan, güvenli bir fiyatlandırma sunuyoruz.",
  },
]
