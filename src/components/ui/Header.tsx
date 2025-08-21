"use client";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwicher";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/routing";
import { ApkType } from "@/types/ResponseTypes";
import ApkDownload from "./ApkDownlaoad";

export default function Header({ apks }: { apks: ApkType[] }) {
  const t = useTranslations("Header");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();

  const navRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { href: `/`, label: t("home") },
    { href: "/online-payment", label: t("onlinePayment") },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 w-full bg-header h-16 backdrop-blur-md shadow-md z-50">
      <nav className="px-8 py-4 flex justify-between items-center h-full">
        <div className="flex items-center gap-6">
          <Link
            locale={locale}
            href="/"
            className="text-2xl font-bold text-primary"
          >
            <Image src="/alemtvlogo.png" width={100} height={60} alt="logo" />
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  locale={locale}
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={`transition-colors hover:text-primary ${
                    isActive ? "text-text-primary font-semibold" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={t("toggleMenu")}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
          <ApkDownload className="hidden md:flex" url={apks?.[0]?.file} />
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </nav>

      {isMenuOpen && (
        <motion.div
          ref={navRef}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-card dark:bg-card p-4"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                locale={locale}
                key={item.href}
                href={item.href}
                prefetch
                className={`block py-3 px-3 transition-colors hover:text-primary ${
                  isActive ? "text-text-primary font-semibold" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <ApkDownload className="mt-3" url={apks[0]?.file} />
        </motion.div>
      )}
    </header>
  );
}
