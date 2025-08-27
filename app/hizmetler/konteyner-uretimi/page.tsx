import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Building, Briefcase, DraftingCompass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Konteyner Üretimi",
  description: "TOR Group KKTC'de konteyner üretimi hizmetleri. Yaşam, ofis ve özel amaçlı konteynerler. Lefkoşa'da modern ve dayanıklı konteyner çözümleri.",
  keywords: ["KKTC konteyner üretimi", "Lefkoşa konteyner", "yaşam konteynerleri", "ofis konteynerleri", "konteyner ev", "Kuzey Kıbrıs konteyner"],
  openGraph: {
    title: "Konteyner Üretimi | TOR Group",
    description: "TOR Group KKTC'de konteyner üretimi hizmetleri. Modern ve dayanıklı konteyner çözümleri.",
    url: "https://torgroupcy.com/services/container-production",
  },
  alternates: {
    canonical: "/services/container-production",
  },
}

export default function ContainerProductionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image src="/images/project-1.png" alt="Konteyner Üretimi" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold-500 mb-4">Konteyner Üretimi</h1>
          <p className="text-xl text-gold-400 max-w-2xl">
            İhtiyaçlarınıza özel, modern ve dayanıklı konteyner çözümleri sunuyoruz.
          </p>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                Konteyner Çözümleri
              </div>
              <h2 className="text-4xl font-bold mb-2 text-gold-500">Yenilikçi ve Fonksiyonel Konteynerler</h2>
              <p className="text-white mb-8 text-lg">Yaşam, ofis veya özel amaçlı kullanımlar için yüksek kaliteli konteynerler üretiyoruz.</p>
              <p className="text-white mb-8">
                Modern tasarım anlayışını ve dayanıklı malzemeleri bir araya getirerek, her türlü ihtiyaca uygun konteyner çözümleri sunuyoruz. Projeleriniz için esnek, hızlı ve ekonomik mekanlar yaratıyoruz.
              </p>
              <Link href="/iletisim">
                <Button className="bg-gold-400 hover:bg-gold-500 text-black">
                  Detaylı Bilgi Alın
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/project-6.png" alt="Konteyner projesi" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Üretim Alanlarımız
            </div>
            <h2 className="text-4xl font-bold mb-2 text-gold-500">Konteyner Çeşitlerimiz</h2>
            <p className="text-white mb-8 text-lg">Farklı ihtiyaçlara yönelik özel konteyner üretim hizmetleri sunuyoruz.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {containerServices.map((service, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Projeniz İçin Konteyner Çözümü mü Arıyorsunuz?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Uzman ekibimizle projenize en uygun konteyner çözümünü bulmak için bizimle iletişime geçin.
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

const containerServices = [
  {
    title: "Yaşam Konteynerleri",
    description: "Konforlu ve modern yaşam alanları sunan, kişiselleştirilebilir konteyner evler.",
    icon: Building,
    features: [
      "Isı ve ses yalıtımı",
      "Modern iç tasarım seçenekleri",
      "Hızlı kurulum ve montaj",
      "Genişletilebilir modüler yapı",
    ],
  },
  {
    title: "Ofis Konteynerleri",
    description: "Şantiyeler ve geçici ofis ihtiyaçları için pratik ve fonksiyonel çalışma alanları.",
    icon: Briefcase,
    features: [
      "Esnek ofis planları",
      "Elektrik ve data altyapısı",
      "Güvenli ve dayanıklı yapı",
      "Klima ve havalandırma sistemleri",
    ],
  },
  {
    title: "Özel Amaçlı Konteynerler",
    description: "Kafe, büfe, WC, duş ve depolama gibi özel ihtiyaçlara yönelik konteyner çözümleri.",
    icon: DraftingCompass,
    features: [
      "İhtiyaca özel tasarım",
      "Yüksek kaliteli malzeme",
      "Mobil ve taşınabilir çözümler",
      "Farklı sektörlere uygunluk",
    ],
  },
]; 