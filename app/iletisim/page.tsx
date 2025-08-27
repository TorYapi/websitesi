import Image from "next/image"
import { Mail, MapPin, Phone, Clock, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export const metadata = {
  title: "İletişim",
  description: "TOR Group ile iletişime geçin. Lefkoşa Organize Sanayi Bölgesi'nde konumlu, KKTC'nin güvenilir inşaat şirketi. Telefon: +90 548 847 10 13",
  keywords: ["TOR Group iletişim", "KKTC inşaat şirketi iletişim", "Lefkoşa inşaat", "Organize Sanayi Bölgesi", "Kuzey Kıbrıs inşaat iletişim"],
  openGraph: {
    title: "İletişim | TOR Group",
    description: "TOR Group ile iletişime geçin. Lefkoşa Organize Sanayi Bölgesi'nde konumlu, KKTC'nin güvenilir inşaat şirketi.",
    url: "https://torgroupcy.com/contact",
  },
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image src="/banner.png" alt="TOR Holding İletişim" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold-500 mb-4">İletişim</h1>
          <p className="text-xl text-white max-w-2xl">
            Proje ihtiyaçlarınızı görüşmek veya teklif almak için ekibimizle iletişime geçin.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
                İletişime Geçin
              </div>
              <h2 className="text-4xl font-bold mb-6 text-gold-500">Bizimle İletişime Geçin</h2>
              <p className="text-white mb-10 text-lg">
                Hizmetlerimiz hakkında soru sorunuz, teklif almak veya projenizi başlatmak için hazırız.
              </p>
              <div className="space-y-8">
                {[{
                  icon: <MapPin className="h-6 w-6 text-gold-600" />, title: "Konumumuz", value: "21.sokak Organize sanayi bölgesi Lefkoşa/KKTC"
                },{
                  icon: <Phone className="h-6 w-6 text-gold-600" />, title: "Telefon Numarası", value: "+90 548 847 10 13"
                },{
                  icon: <Mail className="h-6 w-6 text-gold-600" />, title: "E-posta Adresi", value: "suat.ak@torgroupcy.com"
                },{
                  icon: <Clock className="h-6 w-6 text-gold-600" />, title: "Çalışma Saatleri", value: "Pazartesi - Cumartesi: 08:00 - 18:00"
                }].map((item, i) => (
                  <Card key={i} className="flex flex-row items-start bg-black gold-border p-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-200">
                    <div className="bg-gold-100 p-3 rounded-full mr-4 flex-shrink-0 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <CardHeader className="p-0 pb-1">
                        <CardTitle className="text-lg font-semibold text-gold-500">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-white p-0 text-base">{item.value}</CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            <div className="w-full">
              <div id="quote-form" className="scroll-mt-24">
                <h3 className="text-2xl font-bold mb-4 text-gold-500">Ücretsiz Teklif Alın</h3>
                <p className="text-white mb-6">
                  Projeniz için detaylı, zorunlu olmayan bir teklif almak için bu formu doldurun. Ekibimiz,
                  projenizin gereksinimlerini analiz edecek ve kapsamlı bir tahmin sunacaktır.
                </p>
                <form className="bg-black gold-border p-6 md:p-10 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 w-full">
                  <CardHeader className="p-0 pb-4">
                    <CardTitle className="text-xl md:text-2xl font-bold text-gold-500">Bizimle İletişime Geçin</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <Label htmlFor="firstName" className="text-white text-sm font-medium">Ad *</Label>
                          <Input
                            id="firstName"
                            type="text"
                            placeholder="Adınız"
                            className="mt-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName" className="text-white text-sm font-medium">Soyad *</Label>
                          <Input
                            id="lastName"
                            type="text"
                            placeholder="Soyadınız"
                            className="mt-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-white text-sm font-medium">E-posta *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="ornek@email.com"
                          className="mt-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-white text-sm font-medium">Telefon</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+90 5XX XXX XX XX"
                          className="mt-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="service" className="text-white text-sm font-medium">Hizmet Türü</Label>
                        <select
                          id="service"
                          className="mt-1 w-full bg-gray-800 border border-gray-600 text-white rounded-md px-3 py-2 focus:border-gold-500 focus:ring-gold-500"
                        >
                          <option value="">Hizmet seçiniz</option>
                          <option value="container">Konteyner Üretimi</option>
                          <option value="architectural">Mimari Danışmanlık</option>
                          <option value="tenders">Devlet İhaleleri</option>
                          <option value="management">Proje Yönetimi</option>
                          <option value="logistics">Lojistik</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="message" className="text-white text-sm font-medium">Mesaj *</Label>
                        <Textarea
                          id="message"
                          placeholder="Projeniz hakkında detayları buraya yazın..."
                          rows={4}
                          className="mt-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                  <Button className="w-full bg-gold-500 hover:bg-gold-600 text-black font-medium py-3 mt-6 text-sm md:text-base">
                    Mesaj Gönder
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-10 bg-[#232323] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gold-500 mb-4">Konumumuz</h2>
              <p className="text-white text-lg">Ofisimizi ziyaret etmek için haritayı kullanabilirsiniz</p>
            </div>
            <div className="bg-gray-800 h-[400px] rounded-2xl overflow-hidden relative gold-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3267.933588932462!2d33.364722215237!3d35.1963889803525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14de1a4cb4b6b6d3%3A0x6c2e8b1e4a0a4b6f!2sLefko%C5%9Fa%20Organize%20Sanayi%20B%C3%B6lgesi!5e0!3m2!1str!2s!4v1627886868516!5m2!1str!2s"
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

      {/* FAQ Section */}
      <section className="py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-4">
              SSS
            </div>
            <h2 className="text-4xl font-bold mb-6 text-gold-500">Sıkça Sorulan Sorular</h2>
            <p className="text-white text-lg">Hizmetlerimiz ve süreçlerimiz hakkında sık sorulan soruları bulun.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="bg-black gold-border p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-200">
                  <CardTitle className="text-xl font-bold mb-3 text-gold-500">{faq.question}</CardTitle>
                  <CardContent className="text-white p-0">{faq.answer}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Sample data
const faqs = [
  {
    question: "Hangi projeleri ele alıyorsunuz?",
    answer:
      "Tüm projelerimizi ele alıyoruz, yani evler, ticari binalar, endüstriyel tesisler, yeniden düzenlemeler ve mimari tasarım hizmetleri. Herhangi bir proje büyük veya küçük olmasına rağmen, ekibimiz burada size yardımcı olacaktır.",
  },
  {
    question: "Projeniz için teklif almak nasıl?",
    answer:
      "Projeniz için teklif almak için iletişim formumuzu doldurabilir, ofisimize arayabilir veya e-posta gönderebilirsiniz. Projenizin gereksinimlerini ve kapsamlı bir tahmin sunmak için bir danışmanızı planlayacağız.",
  },
  {
    question: "Tipik bir inşaat projesinin süresi nedir?",
    answer:
      "Proje süreleri kapsamına ve karmaşıklığına bağlıdır. Küçük bir yeniden düzenleme birkaç hafta sürebilir, büyük bir ticari bina birkaç ay sürebilir. Başlangıçtan itibaren, belirli bir projeniz için bir tahmini süre sağlayacağız.",
  },
  {
    question: "İzinler ve onayları ele alıyor musunuz?",
    answer:
      "Evet, tüm gerekli izinleri ve düzenleyici onayları kapsamlı hizmetimizin bir parçası olarak ele alıyoruz. Ekibimiz, yerel bina kodlarına ve düzenlemelere hakim olarak, onaylama sürecini sorunsuz hale getirmek için çalışıyor.",
  },
  {
    question: "TOR Holding'in diğer inşaat şirketlerinden farkı nedir?",
    answer:
      "TOR Holding, kaliteye, şeffaf iletişime, yenilikçi çözümlere ve zamanında teslime olan bağlılığıyla öne çıkıyor. Müşteri beklentilerini aşan olağanüstü sonuçlar sunmak için geleneksel işçiliği modern teknolojilerle birleştiriyoruz.",
  },
]
