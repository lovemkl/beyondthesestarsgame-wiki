import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

function localizePath(path: string, locale: string): string {
  return locale === routing.defaultLocale && true ? path : `/${locale}${path}`;
}

function languageAlternates(path: string): Record<string, string> {
  const base = "https://beyondthesestarsgame.wiki";
  return { ...Object.fromEntries(routing.locales.map((locale) => [locale, base + localizePath(path, locale)])), "x-default": base + localizePath(path, routing.defaultLocale) };
} 

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const canonical = localizePath("/about", locale);
  return {
    title: "About | Beyond These Stars Wiki",
    description: "Learn about this independent fan wiki, its community contributors, and its informational game guides.",
    alternates: {
      canonical,
      languages: languageAlternates("/about"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>Beyond These Stars Wiki is an independent fan-built wiki covering the space-whale city builder from Balancing Monkey Games and Hooded Horse — beginner guides, supply chain mechanics, city layout tips and Kewa the space whale, written from play and updated as the game evolves.</p>
      <p>From the landing site to the far side of the whale, this wiki follows the game from its October 2026 1.0 launch so every builder's first city thrives.</p>
    </LegalPage>
  );
}
