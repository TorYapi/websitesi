import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Building, Briefcase, DraftingCompass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Lojistik",
  description: "TOR Group KKTC'de lojistik hizmetleri. İnşaat malzemeleri ve ekipmanların proje sahasına zamanında ulaştırılması. Lefkoşa'da entegre lojistik çözümleri.",
  keywords: ["KKTC lojistik", "Lefkoşa lojistik", "inşaat lojistiği", "malzeme taşımacılığı", "depolama", "Kuzey Kıbrıs lojistik"],
  openGraph: {
    title: "Lojistik | TOR Group",
    description: "TOR Group KKTC'de lojistik hizmetleri. Entegre lojistik çözümleri.",
    url: "https://torgroupcy.com/services/logistics",
  },
  alternates: {
    canonical: "/services/logistics",
  },
}

export default function LogisticsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image src="/images/industrial-2.png" alt="Lojistik" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold-500 mb-4">Lojistik</h1>
          <p className="text-xl text-gold-400 max-w-2xl">
            İnşaat projeleriniz için hızlı, güvenilir ve entegre lojistik çözümleri.
          </p>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                Entegre Lojistik
              </div>
              <h2 className="text-4xl font-bold mb-2 text-gold-500">Proje Lojistiğinde Kesintisiz Destek</h2>
              <p className="text-white mb-8 text-lg">Malzeme ve ekipmanlarınızın tedarik zincirini başından sonuna kadar yönetiyoruz.</p>
              <p className="text-white mb-8">
                Geniş tedarikçi ağımız ve deneyimli lojistik ekibimizle, inşaat projelerinizin ihtiyaç duyduğu her türlü malzeme ve ekipmanın zamanında ve en uygun maliyetle proje sahasına ulaşmasını sağlıyoruz. Depolama, taşıma ve gümrükleme hizmetlerimizle projenizin aksamadan ilerlemesini destekliyoruz.
              </p>
              <Link href="/iletisim">
                <Button className="bg-gold-400 hover:bg-gold-500 text-black">
                  Lojistik Teklifi Alın
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/industrial-1.png" alt="Lojistik operasyonu" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Lojistik Hizmetlerimiz
            </div>
            <h2 className="text-4xl font-bold mb-2 text-gold-500">Sunduğumuz Lojistik Çözümleri</h2>
            <p className="text-white mb-8 text-lg">Projenizin ihtiyaçlarına özel olarak tasarlanmış lojistik hizmetlerimiz.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {logisticsServices.map((service, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Lojistik İhtiyaçlarınız İçin Bize Ulaşın</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Projenizin lojistik süreçlerini optimize etmek ve maliyetlerinizi düşürmek için uzman ekibimizden destek alın.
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

const logisticsServices = [
  {
    title: "Malzeme Tedariği",
    description: "İnşaat projeniz için gerekli olan tüm malzemelerin en uygun fiyat ve kalitede tedarik edilmesini sağlıyoruz.",
    icon: Briefcase,
    features: [
      "Geniş tedarikçi ağı",
      "Fiyat ve kalite analizi",
      "Satın alma ve sipariş yönetimi",
      "Malzeme kalite kontrolü",
    ],
  },
  {
    title: "Depolama ve Stok Yönetimi",
    description: "Malzemelerinizin güvenli bir şekilde depolanması ve proje takvimine uygun olarak sahaya sevk edilmesini yönetiyoruz.",
    icon: Building,
    features: [
      "Güvenli depolama alanları",
      "Stok takibi ve envanter yönetimi",
      "Zamanında sevkiyat planlaması",
      "Sigortalama ve risk yönetimi",
    ],
  },
  {
    title: "Nakliye ve Taşımacılık",
    description: "Her türlü inşaat malzemesi ve ekipmanının yurt içi ve yurt dışı nakliyesini organize ediyoruz.",
    icon: DraftingCompass,
    features: [
      "Kara, deniz ve hava yolu taşımacılığı",
      "Ağır yük ve proje taşımacılığı",
      "Gümrükleme ve sigorta işlemleri",
      "Rota optimizasyonu ve takip",
    ],
  },
]; 