import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle, Award, Clock, Target, Eye, Lightbulb, Compass, Wrench } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export const metadata = {
  title: "Hakkımızda",
  description: "TOR Group'un 20 yılı aşkın deneyimi, KKTC'de inşaat sektöründe öncü konumu ve kaliteli hizmet anlayışı. Lefkoşa'da güvenilir inşaat çözümleri.",
  keywords: ["TOR Group hakkında", "KKTC inşaat şirketi", "Lefkoşa inşaat", "güvenilir inşaat", "kaliteli inşaat", "Kuzey Kıbrıs inşaat"],
  openGraph: {
    title: "Hakkımızda | TOR Group",
    description: "TOR Group'un 20 yılı aşkın deneyimi ve KKTC'deki öncü konumu hakkında bilgi edinin.",
    url: "https://torgroupcy.com/about",
  },
  alternates: {
    canonical: "/about",
  },
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image src="/banner.png" alt="TOR Holding Ekibi" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold-500 mb-4">Hakkımızda</h1>
          <p className="text-xl text-white max-w-2xl">
            Yenilikçi çözümler, kaliteli işçilik ve müşterilerimize olan sarsılmaz bağlılık ile mükemmelliği inşa ediyoruz.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Amacımız
            </div>
            <h2 className="text-4xl font-bold mb-6 text-gold-500">Misyon & Vizyon</h2>
            <p className="text-white text-lg">
              Temel ilkelerimiz doğrultusunda, inşaat sektörünü dönüştürmeye ve müşterilerimiz için kalıcı değer yaratmaya çalışıyoruz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-black gold-border p-10 rounded-2xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="bg-gold-100 w-14 h-14 rounded-full flex items-center justify-center mr-4">
                  <Target className="h-7 w-7 text-gold-500" />
                </div>
                <h3 className="text-2xl font-bold text-gold-500">Misyonumuz</h3>
              </div>
              <p className="text-white mb-6">
                Yenilik, dürüstlük ve ustalıkla müşteri beklentilerini aşan inşaat hizmetleri sunmak. Hedeflerimiz:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Kullanıcıların yaşam kalitesini artıran güvenli, sürdürülebilir ve fonksiyonel alanlar oluşturmak
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Ekibimizde mükemmeliyet, sürekli gelişim ve profesyonel büyüme kültürü oluşturmak
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Şeffaf iletişim ve etik uygulamalarla kalıcı ilişkiler kurmak
                  </p>
                </li>
              </ul>
            </div>

            <div className="bg-black gold-border p-10 rounded-2xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="bg-gold-100 w-14 h-14 rounded-full flex items-center justify-center mr-4">
                  <Eye className="h-7 w-7 text-gold-500" />
                </div>
                <h3 className="text-2xl font-bold text-gold-500">Vizyonumuz</h3>
              </div>
              <p className="text-white mb-6">
                Sektörün en güvenilir ve yenilikçi inşaat şirketi olmak:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Kalite, güvenlik ve müşteri memnuniyetinde yeni standartlar belirlemek
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Sürdürülebilir uygulamalarla çevreye duyarlı, dayanıklı projeler üretmek
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Sorumlu iş anlayışı ve toplumsal katkı ile pozitif değişim yaratmak
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-black gold-border p-8 rounded-2xl max-w-3xl mx-auto">
              <div className="bg-gold-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-7 w-7 text-gold-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gold-500">Yaklaşımımız</h3>
              <p className="text-white text-lg mb-6">
                Başarılı projelerin temeli iş birliği, yenilik ve detaylara gösterilen özenle atılır. Geleneksel ustalığı modern teknolojiyle birleştirerek kalıcı projeler üretiyoruz.
              </p>
              <Link href="/iletisim">
                <Button className="bg-gold-400 hover:bg-gold-500 text-black font-semibold">
                  Bizimle Çalışın
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                Hikayemiz
              </div>
              <h2 className="text-4xl font-bold mb-6 text-gold-500">Mükemmellik Mirası İnşa Ediyoruz</h2>
              <p className="text-white mb-8 text-lg">TOR Holding, yenilik ve kaliteli işçilikle sektörü dönüştürme vizyonuyla 2000 yılında kuruldu.</p>
              <p className="text-white mb-6">
                Son iki on yılda, konut, ticari ve endüstriyel sektörlerde 500'den fazla projeyi tamamlayarak önde gelen bir inşaat firması haline geldik. Başarımız mükemmellik, dürüstlük ve müşteri memnuniyetine olan bağlılığımıza dayanır.
              </p>
              <p className="text-white mb-6">
                Bugün TOR Holding, yeni teknolojileri ve sürdürülebilir uygulamaları benimseyerek müşterilerimiz için olağanüstü sonuçlar sunmaya devam ediyor.
              </p>
              <Link href="/iletisim">
                <Button className="bg-gold-400 hover:bg-gold-500 text-black font-semibold">
                  İletişime Geçin
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/about-story.png" alt="Şirket tarihi" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Değerlerimiz
            </div>
            <h2 className="text-4xl font-bold mb-6 text-gold-500">Bizi Yönlendirenler</h2>
            <p className="text-white mb-8 text-lg">Kurumsal değerlerimiz, tüm projelerimizde ve müşteri ilişkilerimizde yol göstericidir.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Award className="h-8 w-8 text-gray-300" />, title: "Mükemmellik", desc: "Planlamadan uygulamaya ve ötesine kadar, işimizin her yönünde mükemmellik için çaba gösteriyoruz."
              },
              {
                icon: <Wrench className="h-8 w-8 text-gray-300" />, title: "Dürüstlük", desc: "İşimizi her zaman dürüstlük, şeffaflık ve etik uygulamalarla yürütüyoruz."
              },
              {
                icon: <Compass className="h-8 w-8 text-gray-300" />, title: "Yenilik", desc: "Müşterilerimiz için yenilikçi çözümler sunmak için yeni teknolojileri ve yöntemleri benimsiyoruz."
              },
              {
                icon: <Clock className="h-8 w-8 text-gray-300" />, title: "Güvenilirlik", desc: "Sözlerimizi tutuyor, sürelere uyuyor ve beklentileri sürekli olarak aşıyoruz."
              },
            ].map((item, i) => (
              <Card key={i} className="bg-black gold-border rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 text-center flex flex-col items-center p-0">
                <CardHeader className="flex flex-col items-center space-y-0 p-8 pb-2">
                  <div className="bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <CardTitle className="text-xl font-bold mb-2 text-gold-500">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-white text-base pb-8 pt-0 px-8">
                  {item.desc}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#101010] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            <div className="p-6">
              <div className="text-4xl font-bold text-gold-400 mb-2">500+</div>
              <p className="text-white font-medium">Tamamlanan Proje</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-gold-400 mb-2">25+</div>
              <p className="text-white font-medium">Yıllık Deneyim</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-gold-400 mb-2">150+</div>
              <p className="text-white font-medium">Uzman Ekip Üyesi</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-gold-400 mb-2">98%</div>
              <p className="text-white font-medium">Müşteri Memnuniyeti</p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gold-500 mb-4">Konumumuz</h2>
              <p className="text-white text-lg">21. Sokak Organize Sanayi Bölgesi Lefkoşa/KKTC</p>
            </div>
            <div className="bg-gray-800 h-[400px] rounded-2xl overflow-hidden relative gold-border">
              <iframe
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Tor+Yaşı,Lefkoşa,KKTC&zoom=16"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#181818] text-gold-400">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6 text-gold-500">Bizimle Çalışmaya Hazır mısınız?</h2>
          <p className="text-white mb-8 text-lg">Proje ihtiyaçlarınızı görüşmek için hemen iletişime geçin.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/iletisim">
              <Button size="lg" className="bg-white hover:bg-gray-200 text-black font-semibold px-8">
                İletişime Geçin
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/projeler">
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white/10 font-semibold px-8"
              >
                Projelerimizi Görün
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
import { Linkedin, Twitter, Facebook } from "lucide-react"
