import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Building, Briefcase, DraftingCompass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Proje Yönetimi",
  description: "TOR Group KKTC'de proje yönetimi hizmetleri. İnşaat projelerinin planlama, uygulama ve kontrol süreçleri. Lefkoşa'da profesyonel proje yönetimi.",
  keywords: ["KKTC proje yönetimi", "Lefkoşa inşaat yönetimi", "proje planlama", "saha yönetimi", "inşaat kontrol", "Kuzey Kıbrıs proje yönetimi"],
  openGraph: {
    title: "Proje Yönetimi | TOR Group",
    description: "TOR Group KKTC'de proje yönetimi hizmetleri. Profesyonel inşaat proje yönetimi.",
    url: "https://torgroupcy.com/services/project-management",
  },
  alternates: {
    canonical: "/services/project-management",
  },
}

export default function ProjectManagementPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image src="/images/process.png" alt="Proje Yönetimi" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold-500 mb-4">Proje Yönetimi</h1>
          <p className="text-xl text-gold-400 max-w-2xl">
            Projelerinizi zamanında, bütçesinde ve kaliteden ödün vermeden tamamlıyoruz.
          </p>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                Profesyonel Yönetim
              </div>
              <h2 className="text-4xl font-bold mb-2 text-gold-500">İnşaat Projeleriniz Emin Ellerde</h2>
              <p className="text-white mb-8 text-lg">Planlama, uygulama ve kontrol süreçlerinde bütüncül bir proje yönetimi yaklaşımı benimsiyoruz.</p>
              <p className="text-white mb-8">
                Deneyimli proje yöneticilerimiz, projenizin her aşamasını titizlikle yönetir. Kaynak planlaması, risk yönetimi, kalite kontrol ve paydaş iletişimi gibi kritik alanlarda uzmanlığımızı sunarak projenizin başarısını garanti altına alıyoruz.
              </p>
              <Link href="/iletisim">
                <Button className="bg-gold-400 hover:bg-gold-500 text-black">
                  Yönetim Hizmeti Alın
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/quality.png" alt="Proje yönetimi süreci" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Yönetim Alanlarımız
            </div>
            <h2 className="text-4xl font-bold mb-2 text-gold-500">Proje Yönetimi Hizmetlerimiz</h2>
            <p className="text-white mb-8 text-lg">Projenizin her aşamasında sunduğumuz profesyonel yönetim hizmetleri.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {managementServices.map((service, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Projenizi Profesyonellere Emanet Edin</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            İnşaat projelerinizin yönetimini üstlenerek size zaman ve maliyet avantajı sağlıyoruz. Başarılı bir proje için bizimle iletişime geçin.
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

const managementServices = [
  {
    title: "Stratejik Planlama",
    description: "Projenizin hedeflerini, kapsamını, bütçesini ve zaman çizelgesini belirleyerek yol haritasını oluşturuyoruz.",
    icon: DraftingCompass,
    features: [
      "Fizibilite çalışmaları ve ihtiyaç analizi",
      "Bütçe ve maliyet planlaması",
      "İş programı ve zaman çizelgesi",
      "Risk analizi ve yönetimi",
    ],
  },
  {
    title: "Saha Yönetimi ve Kontrol",
    description: "İnşaat sahasındaki tüm operasyonları yönetiyor, kalite ve iş güvenliği standartlarını sağlıyoruz.",
    icon: Briefcase,
    features: [
      "Günlük saha denetimi ve koordinasyon",
      "Kalite kontrol ve test süreçleri",
      "İş sağlığı ve güvenliği (İSG) yönetimi",
      "Tedarikçi ve alt yüklenici yönetimi",
    ],
  },
  {
    title: "Raporlama ve İletişim",
    description: "Projenin ilerleyişi hakkında sizi düzenli olarak bilgilendiriyor, şeffaf bir iletişim süreci yürütüyoruz.",
    icon: Building,
    features: [
      "Periyodik ilerleme raporları",
      "Maliyet ve bütçe kontrol raporları",
      "Paydaş ve ekip toplantıları",
      "Proje teslim ve kapanış işlemleri",
    ],
  },
]; 