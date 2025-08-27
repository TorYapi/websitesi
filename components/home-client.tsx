"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle, ChevronRight, Eye, Lightbulb, HardHat, Hammer, Compass, Target, Home as HomeIcon, Ruler } from "lucide-react"
import { motion } from "framer-motion"
import { AnimatedButton } from "@/components/ui/animated-button"
import { HoverButton } from "@/components/ui/hover-button"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerIn } from "@/components/animations/stagger-in"
import { ScaleIn } from "@/components/animations/scale-in"
import { HoverCard } from "@/components/animations/hover-card"
import { CountUp } from "@/components/animations/count-up"
import { ScrollProgress } from "@/components/animations/scroll-progress"
import { ImageSlider } from "@/components/image-slider"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function HomeClient() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />

      {/* Hero Section with Slider */}
      <section className="relative w-full h-[90vh] m-0 p-0 pt-0 top-0 overflow-hidden z-0">
        {/* Slider */}
        <ImageSlider
          images={[
            { src: "/images/hero-1.png", alt: "TOR GROUP Proje 1" },
            { src: "/images/hero-2.png", alt: "TOR GROUP Proje 2" },
            { src: "/images/hero-3.png", alt: "TOR GROUP Proje 3" },
          ]}
          height="h-[90vh]"
          overlay="dark"
          animation="fade"
          indicatorType="dot"
          autoPlayInterval={5000}
        />
        {/* Metin ve butonlar slider üstünde tam ekran ortalanmış */}
        <div className="absolute inset-0 z-30 flex items-center justify-center w-full h-full pointer-events-none">
          <div className="w-full h-full flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl w-full text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block px-4 py-2 bg-gold-400 text-background rounded-full text-sm font-medium mb-4"
                style={{ pointerEvents: "auto" }}
              >
                TOR GROUP - Güvenle Yarınlara
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gold-500 mb-4 md:mb-6 drop-shadow-md">
                Yarınları <span className="text-gold-400">Birlikte</span> İnşa Ediyoruz
              </h1>
              <p className="text-white mb-8 text-lg">TOR GROUP olarak, güven ve kaliteyle geleceği inşa ediyoruz.</p>

              <p className="text-base sm:text-lg md:text-xl text-white mb-6 md:mb-10 max-w-xl md:max-w-2xl mx-auto drop-shadow-md">
                Konut, ticari ve endüstriyel projelerde yenilikçi çözümler, üst düzey kalite ve güvenle.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link href="/hizmetler" className="w-full sm:w-auto" style={{ pointerEvents: "auto" }}>
                  <AnimatedButton
                    size="lg"
                    className="rounded-full bg-gold-500 hover:bg-gold-400 text-black font-bold px-8 py-4 w-full sm:w-auto shadow-lg text-lg tracking-wide"
                    hoverEffect="shine"
                    iconAnimation={true}
                  >
                    Hizmetlerimizi Keşfet
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </AnimatedButton>
                </Link>
                <Link href="/projeler" className="w-full sm:w-auto" style={{ pointerEvents: "auto" }}>
                  <HoverButton
                    size="lg"
                    variant="outline"
                    className="rounded-full border-2 border-gold-500 text-gold-500 hover:bg-gold-100 hover:text-black font-bold px-8 py-4 w-full sm:w-auto shadow-lg text-lg tracking-wide"
                    hoverEffect="ripple"
                    rippleColor="#e6c97a"
                  >
                    Projelerimizi Gör
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </HoverButton>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hakkımızda (Our Story) Section */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                Hakkımızda
              </div>
              <h2 className="text-4xl font-bold mb-6 text-gold-500">Mükemmellik Mirası İnşa Ediyoruz</h2>
              <p className="text-white mb-8 text-lg">TOR Holding, yenilik ve kaliteli işçilikle sektörü dönüştürme vizyonuyla 2000 yılında kuruldu.</p>
              <p className="text-white mb-6">
                Son iki on yılda, konut, ticari ve endüstriyel sektörlerde 500'den fazla projeyi tamamlayarak önde gelen bir inşaat firması haline geldik. Başarımız mükemmellik, dürüstlük ve müşteri memnuniyetine olan bağlılığımıza dayanır.
              </p>
              <p className="text-white mb-6">
                Bugün TOR Holding, yeni teknolojileri ve sürdürülebilir uygulamaları benimseyerek müşterilerimiz için olağanüstü sonuçlar sunmaya devam ediyor.
              </p>
              <Link href="/hakkimizda">
                <AnimatedButton className="bg-gold-400 hover:bg-gold-500 text-black font-semibold">
                  Daha Fazla Bilgi
                  <ArrowRight className="ml-2 h-4 w-4" />
                </AnimatedButton>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/about-story.png" alt="Şirket tarihi" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Neler Sunuyoruz
            </div>
            <h2 className="text-4xl font-bold mb-6 text-gold-500">Konut Hizmetlerimiz</h2>
            <p className="text-white text-lg">
              Kapsamlı konut inşaat hizmetlerimizle her ihtiyaç için çözüm sunuyoruz.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <HomeIcon className="h-8 w-8 text-gray-300" />,
                title: "Özel Konut İnşaatı",
                desc: "İhtiyaçlarınıza ve zevkinize özel konutların tasarımı ve inşası.",
                features: ["Kişiye özel tasarım danışmanlığı", "Kaliteli malzeme ve işçilik", "Enerji verimli bina uygulamaları", "Kapsamlı proje yönetimi"]
              },
              {
                icon: <Hammer className="h-8 w-8 text-gray-300" />,
                title: "Konut Yenileme",
                desc: "Mevcut yaşam alanınızı kapsamlı yenileme hizmetlerimizle dönüştürün.",
                features: ["Mutfak ve banyo yenilemeleri", "Bodrum katı düzenlemeleri", "İç ve dış mekan yenilemeleri", "Yapısal değişiklikler"]
              },
              {
                icon: <Ruler className="h-8 w-8 text-gray-300" />,
                title: "Konut Eklemeleri",
                desc: "Yaşam alanınızı özenle planlanmış ve uygulanan eklemelerle genişletin.",
                features: ["Mevcut yapıyla bütünleşik çözümler", "Ek yatak odası veya yaşam alanları", "Genişletilmiş mutfak ve yemek alanları", "İkinci kat eklemeleri"]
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
                  <p className="mb-6">{item.desc}</p>
                  <ul className="space-y-3">
                    {item.features.map((feature, idx) => (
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

      {/* Mission & Vision Section */}
      <section className="py-20 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              Amacımız
            </div>
            <h2 className="text-4xl font-bold mb-6 text-gold-500">Misyon & Vizyon</h2>
            <p className="text-white text-lg">
              Sektörde öncü, yenilikçi ve güvenilir projelerle fark yaratıyoruz.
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
                Yapı sektöründe kaliteli, yenilikçi ve güvenilir çözümler sunmak. Müşterilerimizin ihtiyaçlarını en doğru şekilde analiz ederek; işlevsel, estetik ve sürdürülebilir projelere imza atmak.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Güvenli, sürdürülebilir ve fonksiyonel yaşam alanları oluşturmak
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Mükemmellik, sürekli gelişim ve profesyonel büyüme kültürünü teşvik etmek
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
                Türkiye'de ve uluslararası arenada yapı sektörünün öncü ve güvenilir markalarından biri olmak.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    İnşaat kalitesi, güvenliği ve müşteri memnuniyetinde yeni standartlar belirlemek
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Sürdürülebilir uygulamalarla çevresel etkiyi en aza indirmek
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold-400 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-white">
                    Sorumlu iş uygulamaları ve anlamlı etkileşimlerle topluma pozitif katkı sağlamak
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
                Başarılı inşaatın iş birliği, yenilik ve detaylara dikkat temeli üzerine kurulduğuna inanıyoruz. Geleneksel işçiliği modern teknolojiyle birleştirerek, zamana meydan okuyan projeler üretiyoruz.
              </p>
              <Link href="/iletisim">
                <AnimatedButton className="bg-gold-400 hover:bg-gold-500 text-black font-semibold">
                  Bizimle Çalışın
                  <ArrowRight className="ml-2 h-4 w-4" />
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#101010] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            <div className="p-6">
              <CountUp end={500} duration={2} className="text-4xl font-bold text-gold-400 mb-2" />
              <p className="text-white font-medium">Tamamlanan Proje</p>
            </div>
            <div className="p-6">
              <CountUp end={25} duration={2} className="text-4xl font-bold text-gold-400 mb-2" />
              <p className="text-white font-medium">Yıllık Deneyim</p>
            </div>
            <div className="p-6">
              <CountUp end={150} duration={2} className="text-4xl font-bold text-gold-400 mb-2" />
              <p className="text-white font-medium">Uzman Ekip Üyesi</p>
            </div>
            <div className="p-6">
              <CountUp end={98} duration={2} className="text-4xl font-bold text-gold-400 mb-2" />
              <p className="text-white font-medium">Müşteri Memnuniyeti</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#181818] text-gold-400">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6 text-gold-500">Hayalinizdeki Projeye Başlamak İster misiniz?</h2>
          <p className="text-white mb-8 text-lg">Hemen bizimle iletişime geçin, ücretsiz danışmanlık ve teklif alın. Ekibimiz vizyonunuzu hayata geçirmek için hazır.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/iletisim">
              <AnimatedButton size="lg" className="bg-white hover:bg-gray-200 text-black font-semibold px-8">
                Ekibimizle İletişime Geç
                <ArrowRight className="ml-2 h-4 w-4" />
              </AnimatedButton>
            </Link>
            <Link href="/projeler">
              <HoverButton
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white/10 font-semibold px-8"
              >
                Projelerimizi Görün
                <ArrowRight className="ml-2 h-4 w-4" />
              </HoverButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 