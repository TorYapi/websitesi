import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Building, Briefcase, DraftingCompass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Mimari Danışmanlık",
  description: "TOR Group KKTC'de mimari danışmanlık hizmetleri. Konsept tasarımı, uygulama projeleri ve iç mimari. Lefkoşa'da profesyonel mimari çözümler.",
  keywords: ["KKTC mimari danışmanlık", "Lefkoşa mimar", "konsept tasarımı", "uygulama projeleri", "iç mimari", "Kuzey Kıbrıs mimari"],
  openGraph: {
    title: "Mimari Danışmanlık | TOR Group",
    description: "TOR Group KKTC'de mimari danışmanlık hizmetleri. Profesyonel mimari çözümler.",
    url: "https://torgroupcy.com/services/architectural-consulting",
  },
  alternates: {
    canonical: "/services/architectural-consulting",
  },
}

export default function ArchitecturalConsultingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image src="/images/project-3.png" alt="Mimari Danışmanlık" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold-500 mb-4">Mimari Danışmanlık</h1>
          <p className="text-xl text-gold-400 max-w-2xl">
            Projelerinizi estetik ve fonksiyonellikle buluşturan profesyonel mimari danışmanlık hizmetleri.
          </p>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                Mimari Çözümler
              </div>
              <h2 className="text-4xl font-bold mb-2 text-gold-500">Vizyonunuzu Hayata Geçiriyoruz</h2>
              <p className="text-white mb-8 text-lg">Yaratıcı ve yenilikçi mimari çözümlerle projelerinize değer katıyoruz.</p>
              <p className="text-white mb-8">
                Deneyimli mimar kadromuzla, projenizin her aşamasında size özel çözümler sunuyoruz. Konsept geliştirmeden uygulama çizimlerine kadar tüm süreçlerde yanınızdayız.
              </p>
              <Link href="/iletisim">
                <Button className="bg-gold-400 hover:bg-gold-500 text-black">
                  Projenizi Görüşelim
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/about-story.png" alt="Mimari proje" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Hizmetlerimiz
            </div>
            <h2 className="text-4xl font-bold mb-2 text-gold-500">Danışmanlık Hizmetlerimiz</h2>
            <p className="text-white mb-8 text-lg">Farklı ihtiyaçlara yönelik özel mimari danışmanlık hizmetleri sunuyoruz.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {architecturalServices.map((service, index) => (
              <Card key={index} className="bg-black gold-border rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col items-center p-0">
                <CardHeader className="flex flex-col items-center space-y-0 p-8 pb-2">
                  <div className="bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-gray-300" />
                  </div>
                  <CardTitle className="text-2xl font-bold mb-2 text-gold-500">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-white text-base pb-8 pt-0 px-8 w-full">
                  <p className="mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                        <span className="text-white">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">Mimari Projeniz İçin Hazır mısınız?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Hayalinizdeki projeyi gerçeğe dönüştürmek için uzman mimar ekibimizle iletişime geçin.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/iletisim">
              <Button size="lg" className="bg-gold-400 hover:bg-gold-500 text-black font-medium px-8">
                Teklif Alın
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const architecturalServices = [
  {
    title: "Konsept Tasarımı",
    description: "Projenizin ana fikirlerini ve görsel kimliğini oluşturan yaratıcı konsept tasarımları.",
    icon: DraftingCompass,
    features: [
      "İhtiyaç analizi ve programlama",
      "Vaziyet planı ve kütle etütleri",
      "3D görselleştirme ve sunum",
      "Malzeme ve renk paleti seçimi",
    ],
  },
  {
    title: "Uygulama Projeleri",
    description: "İnşaat sürecinin her aşaması için detaylı ve eksiksiz teknik çizimler ve belgeler.",
    icon: Briefcase,
    features: [
      "Statik, mekanik ve elektrik projeleri",
      "Detay çizimleri ve imalat resimleri",
      "Keşif, metraj ve ihale dosyaları",
      "Uygulama kontrollüğü ve danışmanlık",
    ],
  },
  {
    title: "İç Mimari",
    description: "Mekanlarınızı daha fonksiyonel, estetik ve konforlu hale getiren iç mimari çözümleri.",
    icon: Building,
    features: [
      "Mekan planlama ve yerleşim",
      "Mobilya ve aydınlatma tasarımı",
      "Malzeme ve renk seçimi",
      "Uygulama ve anahtar teslim projeler",
    ],
  },
]; 