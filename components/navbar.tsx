"use client"

import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HardHat, ChevronDown, Menu, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { AnimatedButton } from "@/components/ui/animated-button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { MobileMenu } from "@/components/mobile-menu"
// useTranslation kaldırıldı

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<"up" | "down" | null>(null)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const prefersReducedMotion = useReducedMotion()
  // useTranslation kaldırıldı

  // After mounting, we can access the theme
  useEffect(() => {
    setMounted(true)

    // Add scroll event listener
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Determine scroll direction
      if (currentScrollY > lastScrollY + 5) {
        setScrollDirection("down")
      } else if (currentScrollY < lastScrollY - 5) {
        setScrollDirection("up")
      }

      // Update scroll state
      if (currentScrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      // Always show navbar at the top of the page
      if (currentScrollY < 50) {
        setScrollDirection("up")
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [lastScrollY])

  // Toggle mobile menu with useCallback to ensure consistent behavior
  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prevState) => !prevState)
  }, [])

  // Close mobile menu
  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false)
  }, [])

  // Navbar animation variants
  const navVariants = {
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: prefersReducedMotion ? ("tween" as const) : ("spring" as const),
        stiffness: 100,
        damping: 20,
        duration: prefersReducedMotion ? 0.1 : undefined,
      },
    },
    hidden: {
      y: -100,
      opacity: 0,
      transition: {
        type: prefersReducedMotion ? ("tween" as const) : ("spring" as const),
        stiffness: 100,
        damping: 20,
        duration: prefersReducedMotion ? 0.1 : undefined,
      },
    },
  }

  // Determine if navbar should be visible
  const shouldShowNavbar = scrollDirection === "up" || !scrolled || lastScrollY < 50

  return (
    <>
      <motion.header
        className={`sticky top-0 z-50 w-full backdrop-blur-sm transition-all duration-300 bg-[#111112] shadow-gold-500/20 shadow-md safe-top`}
        initial="visible"
        animate={shouldShowNavbar ? "visible" : "hidden"}
        variants={navVariants}
      >
        <div className="container mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 max-w-[1920px]">
          <div className="flex h-14 sm:h-16 md:h-18 lg:h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-1.5 sm:gap-2 group">
                {/* Sadece sade logo görseli */}
                <img src="/logo.jpg" alt="TOR Logo" className="h-12 md:h-16 lg:h-16 w-auto" />
                <div className="flex flex-col">
                  <motion.span
                    className="text-xl md:text-2xl lg:text-3xl font-bold text-gold-500 leading-none drop-shadow-gold"
                    initial={{ opacity: 1 }}
                    whileHover={{ scale: 1.03, color: "#FFD700" }}
                    transition={{ duration: 0.2 }}
                  >
                    TOR GROUP
                  </motion.span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center justify-center">
              <ul className="flex items-center space-x-0.5 sm:space-x-1 lg:space-x-2">
                <NavItem
                  href="/"
                  label="Ana Sayfa"
                  isActive={pathname === "/"}
                  onHover={() => setHoveredItem("home")}
                  onLeave={() => setHoveredItem(null)}
                  isHovered={hoveredItem === "home"}
                />

                            <DropdownNavItem
              label="Hizmetler"
              items={[
                { href: "/hizmetler/konteyner-uretimi", label: "Konteyner Üretimi" },
                { href: "/hizmetler/mimari-danismanlik", label: "Mimari Danışmanlık" },
                { href: "/hizmetler/devlet-ihaleleri", label: "Devlet İhaleleri" },
                { href: "/hizmetler/proje-yonetimi", label: "Proje Yönetimi" },
                { href: "/hizmetler/lojistik", label: "Lojistik" },
              ]}
              pathname={pathname}
              onHover={() => setHoveredItem("services")}
              onLeave={() => setHoveredItem(null)}
              isHovered={hoveredItem === "services"}
            />

                            <NavItem
              href="/projeler"
              label="Projeler"
              isActive={pathname === "/projeler"}
              onHover={() => setHoveredItem("projects")}
              onLeave={() => setHoveredItem(null)}
              isHovered={hoveredItem === "projects"}
            />

                            <NavItem
              href="/hakkimizda"
              label="Hakkımızda"
              isActive={pathname === "/hakkimizda"}
              onHover={() => setHoveredItem("about")}
              onLeave={() => setHoveredItem(null)}
              isHovered={hoveredItem === "about"}
            />
              </ul>
            </nav>

            {/* Sağ üstte iletişime geç butonu */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              <Link href="/iletisim">
                <button className="bg-gold-500 hover:bg-gold-400 text-white font-semibold px-5 py-2 rounded-lg shadow-gold-500/30 shadow transition-colors border border-gold-400">
                  İletişime Geç
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
              {/* Hamburger Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 sm:h-9 sm:w-9 border border-gold-400 flex items-center justify-center bg-transparent p-0"
                onClick={toggleMobileMenu}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle menu"
                type="button"
              >
                {/* Classic hamburger icon: 3 gold bars, always centered */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 block mx-auto">
                  <rect x="2" y="6" width="20" height="2" rx="1" fill="#C8B560" />
                  <rect x="2" y="11" width="20" height="2" rx="1" fill="#C8B560" />
                  <rect x="2" y="16" width="20" height="2" rx="1" fill="#C8B560" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu - Now using a separate component for better isolation */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={closeMobileMenu} />
    </>
  )
}

// Desktop Nav Item
function NavItem({
  href,
  label,
  isActive,
  onHover,
  onLeave,
  isHovered,
}: {
  href: string
  label: string
  isActive: boolean
  onHover: () => void
  onLeave: () => void
  isHovered: boolean
}) {
  return (
    <li>
      <Link
        href={href}
        className={`relative px-2 sm:px-3 py-1.5 sm:py-2 rounded-md text-sm sm:text-base font-medium transition-colors flex items-center focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 ${
          isActive
            ? "text-gold-500 dark:text-gold-400"
            : "text-foreground hover:text-gold-500 hover:bg-gold-50/50 dark:hover:bg-gold-900/10"
        }`}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
      >
        <motion.span
          animate={isHovered && !isActive ? { y: -2, color: "#FFD700" } : { y: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="inline-block"
        >
          {label}
        </motion.span>
        {isActive && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
            layoutId="navbar-underline"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </Link>
    </li>
  )
}

// Desktop Dropdown Nav Item
function DropdownNavItem({
  label,
  items,
  pathname,
  onHover,
  onLeave,
  isHovered,
}: {
  label: string
  items: { href: string; label: string }[]
  pathname: string
  onHover: () => void
  onLeave: () => void
  isHovered: boolean
}) {
  const isActive = items.some((item) => item.href === pathname)
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)
  const closeTimeout = useRef<NodeJS.Timeout | null>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      setIsOpen(!isOpen)
      e.preventDefault()
    } else if (e.key === "Escape" && isOpen) {
      setIsOpen(false)
    }
  }

  // Delayed close on mouse leave
  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => setIsOpen(false), 200)
    onLeave()
  }
  const handleMouseEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
    setIsOpen(true)
    onHover()
  }

  return (
    <li
      className="relative"
      ref={dropdownRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`relative px-2 sm:px-3 py-1.5 sm:py-2 rounded-md text-sm sm:text-base font-medium transition-colors flex items-center ${
          isActive
            ? "text-gold-500"
            : "text-foreground hover:text-gold-500 hover:bg-gold-50/50 dark:hover:bg-gold-900/10"
        }`}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="true"
        type="button"
      >
        <motion.span
          animate={isHovered && !isActive ? { y: -2, color: "#FFD700" } : { y: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="inline-flex items-center gap-1"
        >
          {label}
          <motion.div animate={isOpen ? { rotate: 180 } : { rotate: 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </motion.span>
        {isActive && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
            layoutId="navbar-underline"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </button>

      {isOpen && (
        <div
          className="absolute left-0 mt-1 w-48 sm:w-56 rounded-xl bg-white dark:bg-gray-800 shadow-lg p-1.5 sm:p-2 z-50"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className={`block cursor-pointer text-sm sm:text-base py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-lg transition-colors font-medium ${
                  pathname === item.href
                    ? "text-gold-500 bg-gold-50 dark:bg-gold-900/20"
                    : "text-black dark:text-white hover:text-gold-500 hover:bg-gold-50/50 dark:hover:bg-gold-900/10"
                }`}
                onClick={() => setIsOpen(false)}
                role="menuitem"
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </li>
  )
}
