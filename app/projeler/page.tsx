import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { projects, type Project } from "@/lib/projects-data"

export const metadata = {
  title: "Projelerimiz",
  description: "TOR Group'un KKTC'de tamamladığı konut, ticari ve sanayi projeleri. Lefkoşa'da kaliteli inşaat projeleri portföyü. Başarılı projelerimizi keşfedin.",
  keywords: ["TOR Group projeleri", "KKTC inşaat projeleri", "Lefkoşa inşaat", "konut projeleri", "ticari projeler", "sanayi projeleri", "Kuzey Kıbrıs inşaat portföyü"],
  openGraph: {
    title: "Projelerimiz | TOR Group",
    description: "TOR Group'un KKTC'de tamamladığı başarılı inşaat projeleri portföyü. Konut, ticari ve sanayi projeleri.",
    url: "https://torgroupcy.com/projects",
  },
  alternates: {
    canonical: "/projects",
  },
}

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <Image
          src="/banner.png"
          alt="TOR Holding Projeleri"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gold-500 mb-3 md:mb-4">Projelerimiz</h1>
          <p className="text-base text-white sm:text-lg md:text-xl text-gold-400 max-w-xl sm:max-w-2xl">
            Uzmanlığımızı ve kaliteye olan bağlılığımızı gösteren projeler portföyümüzü keşfedin.
          </p>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="py-12 md:py-20 bg-[#181818] border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-3 md:mb-4">
              Portföyümüz
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-gold-500">Öne Çıkan Projeler</h2>
            <p className="text-base md:text-lg text-gold-400">
              Tamamlanan projelerimizi inceleyin ve farklı sektörlerdeki başarılarımızı görün.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="all" className="mb-8 md:mb-12">
              <div className="flex justify-center overflow-x-auto pb-2 -mx-4 px-4">
                <TabsList className="flex space-x-2 p-1 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <TabsTrigger value="all" className="px-4 py-2 text-sm rounded-md">
                    Tümü
                  </TabsTrigger>
                  <TabsTrigger value="Konut" className="px-4 py-2 text-sm rounded-md">
                    Konut
                  </TabsTrigger>
                  <TabsTrigger value="Ticari" className="px-4 py-2 text-sm rounded-md">
                    Ticari
                  </TabsTrigger>
                  <TabsTrigger value="Sanayi" className="px-4 py-2 text-sm rounded-md">
                    Sanayi
                  </TabsTrigger>
                  <TabsTrigger value="Yenileme" className="px-4 py-2 text-sm rounded-md">
                    Yenileme
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="all" className="mt-6 md:mt-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="Konut" className="mt-6 md:mt-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {projects
                    .filter((project) => project.category === "Konut")
                    .map((project, index) => (
                      <ProjectCard key={index} project={project} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="Ticari" className="mt-6 md:mt-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {projects
                    .filter((project) => project.category === "Ticari")
                    .map((project, index) => (
                      <ProjectCard key={index} project={project} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="Sanayi" className="mt-6 md:mt-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {projects
                    .filter((project) => project.category === "Sanayi")
                    .map((project, index) => (
                      <ProjectCard key={index} project={project} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="Yenileme" className="mt-6 md:mt-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {projects
                    .filter((project) => project.category === "Yenileme")
                    .map((project, index) => (
                      <ProjectCard key={index} project={project} />
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 md:py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-medium mb-3 md:mb-4">
                Yöntemimiz
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gold-500">Nasıl İş Yapıyoruz</h2>
              <p className="text-base md:text-lg text-white mb-6">
                Her projemiz, kalite, zamanlama ve müşteri memnuniyetini sağlamak için sıkı bir süreç izler.
              </p>
              <div className="space-y-4 md:space-y-6">
                <div className="flex items-start">
                  <div className="bg-gold-100 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                    <span className="text-gold-700 font-bold text-sm md:text-base">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-base md:text-lg text-gold-500">Detaylı Planlama</h3>
                    <p className="text-white text-sm md:text-base">
                      Hedeflerimizi, zaman çizelgelerimizi ve bütçelerimizi belirlemek için detaylı bir planlama yaparız.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-gold-100 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                    <span className="text-gold-700 font-bold text-sm md:text-base">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-base md:text-lg text-gold-500">Kaliteli Malzemeler</h3>
                    <p className="text-white text-sm md:text-base">
                      Sürdürülebilirlik ve uzun ömürlülük için sadece en yüksek kaliteli malzemeleri kullanırız.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-gold-100 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                    <span className="text-gold-700 font-bold text-sm md:text-base">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-base md:text-lg text-gold-500">Uzman Uygulama</h3>
                    <p className="text-white text-sm md:text-base">
                      Uzman ekibimiz her aşamada hassaslik ve dikkatle çalışır.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-gold-100 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                    <span className="text-gold-700 font-bold text-sm md:text-base">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-base md:text-lg text-gold-500">Sıkı Kalite Kontrolü</h3>
                    <p className="text-white text-sm md:text-base">
                      Her aşamada yüksek standartlarımızı korumak için sürekli kontroller yapıyoruz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl mt-8 md:mt-0">
              <Image
                src="/images/process.png"
                alt="Construction process"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gold-500">Projenize Başlamak İstersiniz?</h2>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl md:max-w-2xl mx-auto mb-6 md:mb-10">
            Portföyümüzde gösterilen aynı kaliteyle, vizyonunuzu hayata geçirebiliriz.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/iletisim">
              <Button
                size="lg"
                className="bg-gold-500 hover:bg-gold-600 text-black font-semibold px-6 md:px-8 w-full sm:w-auto"
              >
                İletişime Geçin
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Project Card Component
function ProjectCard({ project }: { project: Project }) {
  return (
    <Card
      className="overflow-hidden group flex flex-col h-full border-2 border-gold-500 bg-black text-white rounded-3xl shadow-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:border-gold-400 min-h-[480px]"
    >
      <div className="relative h-56 sm:h-64 md:h-72 w-full">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Overlay başlık ve kategori */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
          <div className="backdrop-blur-sm bg-black/40 rounded-2xl p-4 mb-2 shadow-md">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-1 drop-shadow-lg">{project.title}</h3>
            <span className="inline-block text-gold-400 text-sm font-medium tracking-wide mb-1 uppercase drop-shadow">{project.category}</span>
          </div>
        </div>
      </div>
      <CardContent className="flex flex-col flex-1 justify-between gap-4 p-6 pt-4 text-center">
        <div className="flex-1 flex items-center justify-center">
          <p className="text-white text-base sm:text-lg font-medium min-h-[56px] mb-2 line-clamp-4">
            {project.summary}
          </p>
        </div>
        <div className="mt-4 flex-shrink-0">
          <Link href={`/projects/${project.id}`} className="w-full flex justify-center">
            <Button
              variant="outline"
              className="border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black font-semibold px-6 py-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg text-base w-full"
            >
              Detayları Görüntüle
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
