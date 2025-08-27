import type React from "react"
import ClientLayout from "./client-layout"
import './globals.css'

export const metadata = {
  title: {
    default: "TOR Group | KKTC'nin Önde Gelen İnşaat Şirketi",
    template: "%s | TOR Group"
  },
  description: "TOR Group - KKTC'nin güvenilir inşaat şirketi. Konteyner üretimi, mimari danışmanlık, devlet ihaleleri, proje yönetimi ve lojistik hizmetleri. Lefkoşa'da kaliteli inşaat çözümleri.",
  keywords: ["TOR Group", "KKTC inşaat", "Lefkoşa inşaat", "konteyner üretimi", "mimari danışmanlık", "devlet ihaleleri", "proje yönetimi", "lojistik", "Kuzey Kıbrıs"],
  authors: [{ name: "TOR Group" }],
  creator: "TOR Group",
  publisher: "TOR Group",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://torgroupcy.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://torgroupcy.com',
    title: 'TOR Group | KKTC\'nin Önde Gelen İnşaat Şirketi',
    description: 'TOR Group - KKTC\'nin güvenilir inşaat şirketi. Konteyner üretimi, mimari danışmanlık, devlet ihaleleri, proje yönetimi ve lojistik hizmetleri.',
    siteName: 'TOR Group',
    images: [
      {
        url: '/logo.jpg',
        width: 1200,
        height: 630,
        alt: 'TOR Group Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOR Group | KKTC\'nin Önde Gelen İnşaat Şirketi',
    description: 'TOR Group - KKTC\'nin güvenilir inşaat şirketi. Kaliteli inşaat çözümleri.',
    images: ['/logo.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ClientLayout>{children}</ClientLayout>
}
