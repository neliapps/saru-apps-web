import type { NextConfig } from "next";

// The help library moved to /biblioteca-de-ayuda on Dec 14, 2026: the guides were at /guia/<slug> and
// the help articles at /ayuda/<slug>. Old links (the panel, emails, search engines) keep working.
// A slug is letters, digits and dashes only, so the guides' images (/guia/x.png) aren't redirected.
const SLUG = ":slug([a-z0-9-]+)";
const moved = (from: string, to: string) => [
  { source: from, destination: to, permanent: true },
  { source: `/es${from}`, destination: to, permanent: true },
  { source: `/pt${from}`, destination: `/pt${to}`, permanent: true },
];

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      // "Publicar la app" was a guide before it became the help article
      ...moved("/guia/publicar", "/biblioteca-de-ayuda/publicar-tu-app"),
      ...moved("/guia", "/biblioteca-de-ayuda"),
      ...moved(`/guia/${SLUG}`, "/biblioteca-de-ayuda/:slug"),
      ...moved("/ayuda", "/biblioteca-de-ayuda"),
      ...moved(`/ayuda/${SLUG}`, "/biblioteca-de-ayuda/:slug"),
    ];
  },
};

export default nextConfig;
