"use client";

import Image from "next/image";
import { useDictionary } from "@/i18n/DictionaryProvider";

export function Footer() {
  const { dict, localePath } = useDictionary();
  const t = dict.footer;

  const footerLinks = {
    [t.producto]: [
      { label: t.editor, href: localePath("/producto/editor") },
      { label: t.appNativa, href: localePath("/producto/app-nativa") },
      { label: t.push, href: localePath("/producto/notificaciones-push") },
      { label: t.reels, href: localePath("/producto/reels") },
      { label: t.engagement, href: localePath("/producto/engagement") },
      { label: t.puntos, href: localePath("/producto/programa-de-puntos") },
      { label: t.sincronizacion, href: localePath("/producto/sincronizacion") },
      { label: t.analytics, href: localePath("/producto/analytics") },
      { label: t.integraciones, href: localePath("/integraciones") },
    ],
    [t.empresa]: [
      { label: t.precios, href: localePath("/precios") },
      { label: t.sectores, href: localePath("/sectores") },
      { label: t.partners, href: localePath("/partners") },
    ],
    [t.recursos]: [
      { label: t.guia, href: localePath("/biblioteca-de-ayuda") },
      { label: t.faq, href: localePath("/faq") },
      { label: t.blog, href: localePath("/blog") },
    ],
    [t.legal]: [
      { label: t.privacidad, href: localePath("/privacidad") },
      { label: t.terminos, href: localePath("/terminos") },
    ],
  };

  return (
    <footer className="bg-ink text-white pt-20 pb-8">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-16 border-b border-line-dark">
          <div className="col-span-2">
            <a href={localePath("/")}>
              <Image
                src="/logo-white.png"
                alt="Saru Apps"
                width={137}
                height={36}
                className="h-9 w-auto"
              />
            </a>
            <p className="mt-4 text-[15px] text-white max-w-xs leading-relaxed">
              {t.description}
            </p>
            <div className="mt-6">
              <h2 className="text-sm font-semibold text-white mb-3">
                {t.contacto}
              </h2>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:hola@saruapps.com"
                    className="text-[15px] font-medium text-white underline-offset-4 decoration-accent decoration-2 hover:underline"
                  >
                    hola@saruapps.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/5492804976213"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-medium text-white underline-offset-4 decoration-accent decoration-2 hover:underline"
                  >
                    +54 9280 497 6213
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h2 className="text-sm font-semibold text-white mb-4">
                {category}
              </h2>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[15px] font-medium text-white underline-offset-4 decoration-accent decoration-2 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} {t.copyright}
          </p>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/saruapps/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white hover:text-accent-light transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="https://www.linkedin.com/company/saru-apps" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white hover:text-accent-light transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://x.com/saruapps" target="_blank" rel="noopener noreferrer" aria-label="X" className="text-white hover:text-accent-light transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://www.youtube.com/@SaruApps" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-white hover:text-accent-light transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@saruapps" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-white hover:text-accent-light transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
