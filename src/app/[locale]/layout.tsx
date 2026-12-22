import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Comfortaa } from "next/font/google";
import { hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { THEME_INITIALIZER, THEME_SETTINGS } from "@/lib/theme-initializer";
import { JsonLd, SiteFooter, SiteHeader } from "@/components/site";
import { getDynamicNavigation } from "@/lib/content";
import { SidebarAds, StickyAd } from "@/components/ads/SidebarAds";
import { routing, type Locale } from "@/i18n/routing";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Comfortaa({ weight: "400", subsets: ["latin"], variable: "--font-display" });

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CID = process.env.NEXT_PUBLIC_CLARITY_ID;
const AD_KEY = process.env.NEXT_PUBLIC_AD_NATIVE_BANNER;
const AD_HOST = process.env.NEXT_PUBLIC_ADSTERRA_HOST;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://beyondthesestarsgame.wiki";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const image = `${siteUrl}/images/hero.webp`;
  return {
    metadataBase: new URL(siteUrl),
    icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
    manifest: "/manifest.json",
    title: { default: "Beyond These Stars Wiki", template: "%s" },
    description: "Fan wiki for Beyond These Stars, the space-whale city builder by Balancing Monkey Games — beginner guides, city layout tips, resource and supply chain mechanics, Kewa the space whale and the 1.0 launch.",
    openGraph: { type: "website", locale, url: siteUrl, siteName: "Beyond These Stars Wiki", images: [{ url: image }] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Beyond These Stars Wiki",
    url: siteUrl,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    image: `${siteUrl}/images/hero.webp`,
  };

  return (
    <html lang={locale} className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script id="site-theme-initializer" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: THEME_INITIALIZER }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider {...THEME_SETTINGS} scriptProps={{ type: "text/plain" }}>
          <NextIntlClientProvider messages={messages}>
            <JsonLd data={organization} />
            <SiteHeader locale={locale} />
            <SidebarAds />
            <StickyAd />
            {children}
            <SiteFooter locale={locale} navGroups={getDynamicNavigation(locale as Locale)} />
          </NextIntlClientProvider>
        </ThemeProvider>

      {GA_ID && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" /><Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script></>}
      {CID && <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CID}");`}</Script>}
      {AD_KEY && <div id={`container-${AD_KEY}`} className="container max-w-2xl mx-auto my-6 min-h-[90px]" />}
      {AD_KEY && <Script id="ad-native" strategy="afterInteractive" src={`https://bauval.org/21/${AD_KEY}`} data-cfasync="false" />}
      {process.env.NEXT_PUBLIC_AD_SOCIALBAR && <Script id="ad-socialbar" strategy="afterInteractive" src={`https://bauval.org/14/${process.env.NEXT_PUBLIC_AD_SOCIALBAR}`} data-cfasync="false" />}
    </body>
    </html>
  );
}
