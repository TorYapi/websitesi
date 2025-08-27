"use client"

import Link from "next/link"
import Image from "next/image" // Image bileşenini import et
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import { motion } from "framer-motion"
// useTranslation kaldırıldı

export function Footer() {
  // useTranslation kaldırıldı

  const footerLinks = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/hakkimizda", label: "Hakkımızda" },
    { href: "/projeler", label: "Projeler" },
    { href: "/iletisim", label: "İletişim" },
  ]

  const services = [
    { href: "/hizmetler/konteyner-uretimi", label: "Konteyner Üretimi" },
    { href: "/hizmetler/mimari-danismanlik", label: "Mimari Danışmanlık" },
    { href: "/hizmetler/devlet-ihaleleri", label: "Devlet İhaleleri" },
    { href: "/hizmetler/proje-yonetimi", label: "Proje Yönetimi" },
    { href: "/hizmetler/lojistik", label: "Lojistik" },
  ]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ]

  return (
    <footer className="bg-[#111112] text-gold-500 border-t-2 border-gold-500">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 flex flex-col items-center text-center md:items-start md:text-left"
          >
            <Link href="/" className="flex items-center gap-4">
              <Image
                src="/logo.jpg"
                alt="TOR GROUP Logo"
                width={80} // Genişliği artırıldı
                height={80} // Yüksekliği artırıldı
                className="rounded-full object-cover" // Kenarları yuvarlatıldı ve aspect ratio korundu
              />
              <div>
                <h3 className="text-xl font-bold text-gold-500">TOR GROUP</h3>
                <p className="text-sm text-gray-400">Geleceği İnşa Ediyoruz</p>
              </div>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">20 yılı aşkın inşaat deneyimi ile mükemmellik inşa ediyoruz.</p>
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="text-gray-400 hover:text-gold-500 transition-colors"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4 text-center md:text-left"
          >
            <h4 className="text-lg font-semibold text-gold-500">Hızlı Bağlantılar</h4>
            <ul className="space-y-2">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-gold-500 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4 text-center md:text-left"
          >
            <h4 className="text-lg font-semibold text-gold-500">Hizmetler</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href={service.href} className="text-gray-300 hover:text-gold-500 transition-colors text-sm">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-gold-500 text-center md:text-left">İletişim Bilgileri</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <MapPin className="h-4 w-4 text-gold-500 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  21.sokak Organize sanayi bölgesi Lefkoşa/KKTC
                </p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <Phone className="h-4 w-4 text-gold-500 flex-shrink-0" />
                <p className="text-gray-300 text-sm">+90 548 847 10 13</p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <Mail className="h-4 w-4 text-gold-500 flex-shrink-0" />
                <p className="text-gray-300 text-sm">suat.ak@torgroupcy.com</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t-2 border-gold-500 mt-8 pt-8 text-center"
        >
          <div className="mb-4 text-sm text-gray-400">
            <a
              href="https://gradienth.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform hover:scale-105"
            >
              <span className="font-semibold text-xl bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                Gradienth
              </span>
            </a>
            <span> tarafından yapılmıştır.</span>
          </div>
          <p className="text-gold-500 text-sm">
            © {new Date().getFullYear()} TOR GROUP. Tüm hakları saklıdır.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
