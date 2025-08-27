import { Metadata } from 'next'
import HomeClient from '@/components/home-client'

export const metadata: Metadata = {
  title: "TOR Group | KKTC'nin Önde Gelen İnşaat Şirketi",
  description: "TOR Group - KKTC'nin güvenilir inşaat şirketi. Konteyner üretimi, mimari danışmanlık, devlet ihaleleri, proje yönetimi ve lojistik hizmetleri. Lefkoşa'da kaliteli inşaat çözümleri.",
  keywords: ["TOR Group", "KKTC inşaat", "Lefkoşa inşaat", "konteyner üretimi", "mimari danışmanlık", "devlet ihaleleri", "proje yönetimi", "lojistik", "Kuzey Kıbrıs", "inşaat şirketi"],
  openGraph: {
    title: "TOR Group | KKTC'nin Önde Gelen İnşaat Şirketi",
    description: "TOR Group - KKTC'nin güvenilir inşaat şirketi. Kaliteli inşaat çözümleri ve profesyonel hizmetler.",
    url: "https://torgroupcy.com",
    siteName: "TOR Group",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "TOR Group Logo",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TOR Group | KKTC'nin Önde Gelen İnşaat Şirketi",
    description: "TOR Group - KKTC'nin güvenilir inşaat şirketi. Kaliteli inşaat çözümleri.",
    images: ["/logo.jpg"],
  },
  alternates: {
    canonical: "/",
  },
}

export default function Home() {
  return <HomeClient />
}
