import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Building, Briefcase, DraftingCompass, Award, Construction, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Devlet İhaleleri",
  description: "TOR Group KKTC'de devlet ihalelerine katılım ve proje yürütme. Kamu projeleri alım ve uygulama hizmetleri. Lefkoşa'da ihale projeleri.",
  keywords: ["KKTC devlet ihaleleri", "Lefkoşa ihale projeleri", "kamu projeleri", "ihale kazanma", "proje uygulama", "Kuzey Kıbrıs ihaleleri"],
  openGraph: {
    title: "Devlet İhaleleri | TOR Group",
    description: "TOR Group KKTC'de devlet ihalelerine katılım ve proje yürütme hizmetleri.",
    url: "https://torgroupcy.com/services/government-tenders",
  },
  alternates: {
    canonical: "/services/government-tenders",
  },
}

export default function GovernmentTendersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image src="/images/project-2.png" alt="Devlet İhaleleri" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold-500 mb-4">Devlet İhaleleri</h1>
          <p className="text-xl text-gold-400 max-w-2xl">
            Kamu ihalelerine katılım ve proje yürütme konusunda uzman ekibimizle hizmet veriyoruz.
          </p>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                İhale Katılım ve Proje Yürütme
              </div>
              <h2 className="text-4xl font-bold mb-2 text-gold-500">Kamu İhalelerinde Güvenilir Yüklenici</h2>
              <p className="text-white mb-8 text-lg">Devlet ihalelerine katılım ve kazandığımız projeleri başarıyla tamamlama konusunda uzmanız.</p>
              <p className="text-white mb-8">
                KKTC'deki kamu ihalelerine aktif olarak katılıyor, kazandığımız projeleri zamanında ve kaliteli bir şekilde tamamlıyoruz. İnşaat, altyapı ve teknik projelerde güvenilir çözüm ortağınızız.
              </p>
              <Link href="/iletisim">
                <Button className="bg-gold-400 hover:bg-gold-500 text-black">
                  Proje Teklifi Alın
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/commercial-2.png" alt="Devlet ihalesi projesi" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              İhale Katılım Süreçleri
            </div>
            <h2 className="text-4xl font-bold mb-2 text-gold-500">İhale Katılım ve Proje Yürütme Süreçlerimiz</h2>
            <p className="text-white mb-8 text-lg">Kamu ihalelerine katılım ve proje yürütme konusundaki uzmanlığımız.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {tenderServices.map((service, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Kamu Projeleriniz İçin Güvenilir Yüklenici</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Devlet ihalelerinde başarılı geçmişimiz ve uzman ekibimizle projelerinizi hayata geçirmek için bizimle iletişime geçin.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/iletisim">
              <Button size="lg" className="bg-gold-400 hover:bg-gold-500 text-black font-medium px-8">
                Proje Teklifi Alın
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const tenderServices = [
  {
    title: "İhale Katılım ve Teklif Hazırlama",
    description: "Kamu ihalelerine katılım için gerekli tüm dokümanları hazırlıyor ve rekabetçi teklifler sunuyoruz.",
    icon: FileText,
    features: [
      "İhale şartnamelerinin detaylı incelenmesi",
      "Teknik ve mali teklif hazırlama",
      "Yeterlilik belgelerinin düzenlenmesi",
      "Rekabetçi fiyatlandırma stratejisi",
    ],
  },
  {
    title: "Proje Yürütme ve Uygulama",
    description: "Kazandığımız ihaleleri zamanında, kaliteli ve bütçe dahilinde tamamlıyoruz.",
    icon: Construction,
    features: [
      "Proje planlama ve programlama",
      "Kalite kontrol ve denetim",
      "Zamanında teslim garantisi",
      "Müşteri memnuniyeti odaklı hizmet",
    ],
  },
  {
    title: "Sözleşme Yönetimi ve Takip",
    description: "İhale sözleşmelerinin tüm aşamalarını profesyonel bir şekilde yönetiyoruz.",
    icon: Award,
    features: [
      "Sözleşme müzakereleri ve imza",
      "İlerleme raporları ve takip",
      "Hakediş ve ödeme süreçleri",
      "Yasal yükümlülüklerin yerine getirilmesi",
    ],
  },
]; 