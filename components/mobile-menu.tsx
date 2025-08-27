"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ChevronRight, X, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDivElement>(null)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node) && isOpen) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen, onClose])

  const serviceLinks = [
    { href: "/hizmetler/konteyner-uretimi", label: "Konteyner Üretimi" },
    { href: "/hizmetler/mimari-danismanlik", label: "Mimari Danışmanlık" },
    { href: "/hizmetler/devlet-ihaleleri", label: "Devlet İhaleleri" },
    { href: "/hizmetler/proje-yonetimi", label: "Proje Yönetimi" },
    { href: "/hizmetler/lojistik", label: "Lojistik" },
  ]

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 250 }}
            className="fixed top-0 right-0 bottom-0 w-[85vw] sm:w-[350px] bg-[#111112] border-l border-gold-800 z-50 md:hidden overflow-y-auto flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-gold-800">
              <Link href="/" className="flex items-center gap-3" onClick={onClose}>
                <Image src="/logo.jpg" alt="TOR GROUP Logo" width={40} height={40} className="rounded-md" />
                <span className="text-lg font-bold text-gold-500">TOR GROUP</span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-9 w-9 text-gold-500 hover:bg-gold-900/20"
                type="button"
              >
                <X className="h-5 w-5" />
                <span className="sr-only">Menüyü Kapat</span>
              </Button>
            </div>

            <nav className="flex-1 py-6 px-4 space-y-2">
              <MobileNavItem href="/" label="Ana Sayfa" isActive={pathname === "/"} onClick={onClose} />
              
              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-white hover:bg-gold-900/10 transition-colors duration-150"
                >
                  <span>Hizmetler</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 mt-2 space-y-2"
                    >
                      {serviceLinks.map((link) => (
                        <MobileSubNavItem
                          key={link.href}
                          href={link.href}
                          label={link.label}
                          isActive={pathname === link.href}
                          onClick={onClose}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <MobileNavItem href="/projeler" label="Projeler" isActive={pathname === "/projeler"} onClick={onClose} />
              <MobileNavItem href="/hakkimizda" label="Hakkımızda" isActive={pathname === "/hakkimizda"} onClick={onClose} />

              <div className="pt-4 flex justify-center">
                <Link href="/iletisim" onClick={onClose}>
                  <Button className="bg-gold-500 hover:bg-gold-600 text-black font-bold py-3 px-12 text-base">
                    İletişime Geç
                  </Button>
                </Link>
              </div>
            </nav>

            <div className="p-4 mt-auto">
              {/* Bu alan isteğe bağlı olarak sosyal medya ikonları veya diğer alt bilgiler için kullanılabilir */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function MobileNavItem({
  href,
  label,
  isActive,
  onClick,
}: {
  href: string
  label: string
  isActive: boolean
  onClick: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block w-full rounded-lg px-4 py-3 text-base font-semibold transition-colors duration-150
        ${isActive ? "text-gold-500 bg-gold-900/20" : "text-white hover:text-gold-400 hover:bg-gold-900/10"}
      `}
    >
      {label}
    </Link>
  )
}

function MobileSubNavItem({
  href,
  label,
  isActive,
  onClick,
}: {
  href: string
  label: string
  isActive: boolean
  onClick: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block w-full rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150
        ${isActive ? "text-gold-500 bg-gold-900/20" : "text-gray-300 hover:text-gold-400 hover:bg-gold-900/10"}
      `}
    >
      {label}
    </Link>
  )
}
