import type { Metadata } from "next";
import { locales, localePath, type Locale } from "./config";

export const SITE_URL = "https://saruapps.com";

/** Every public page, as its Spanish (unprefixed) path */
export const PAGE_PATHS = [
  "/",
  "/precios",
  "/producto",
  "/producto/editor",
  "/producto/app-nativa",
  "/producto/notificaciones-push",
  "/producto/reels",
  "/producto/engagement",
  "/producto/programa-de-puntos",
  "/producto/sincronizacion",
  "/producto/analytics",
  "/integraciones",
  "/sectores",
  "/partners",
  "/faq",
  "/blog",
  "/biblioteca-de-ayuda",
  "/biblioteca-de-ayuda/que-es",
  "/biblioteca-de-ayuda/planes",
  "/biblioteca-de-ayuda/registro",
  "/biblioteca-de-ayuda/tiendanube",
  "/biblioteca-de-ayuda/configurar",
  "/biblioteca-de-ayuda/editor",
  "/biblioteca-de-ayuda/productos",
  "/biblioteca-de-ayuda/notificaciones",
  "/biblioteca-de-ayuda/analitica",
  "/biblioteca-de-ayuda/app-nativa",
  "/biblioteca-de-ayuda/publicar-tu-app",
  "/biblioteca-de-ayuda/numero-duns",
  "/biblioteca-de-ayuda/cuenta-de-apple",
  "/biblioteca-de-ayuda/cuenta-de-google-play",
  "/biblioteca-de-ayuda/credenciales",
  "/biblioteca-de-ayuda/ficha-de-la-app",
  "/biblioteca-de-ayuda/construir-y-publicar",
  "/biblioteca-de-ayuda/panel",
  "/biblioteca-de-ayuda/conexiones-con-ia",
  "/biblioteca-de-ayuda/seguridad",
  "/biblioteca-de-ayuda/faq",
  "/terminos",
  "/privacidad",
] as const;

const hreflang: Record<Locale, string> = { es: "es", pt: "pt-BR" };

function url(locale: Locale, path: string) {
  const p = localePath(locale, path);
  return p === "/" ? SITE_URL : `${SITE_URL}${p.replace(/\/$/, "")}`;
}

/** Absolute ES/PT URLs of a page, keyed by hreflang code (plus x-default) */
export function languageUrls(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[hreflang[l]] = url(l, path);
  languages["x-default"] = url("es", path);
  return languages;
}

/** Canonical and hreflang alternates for a page */
export function pageAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return { canonical: url(locale, path), languages: languageUrls(path) };
}
