import createNextIntlPlugin from "next-intl/plugin";
import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www\\.beyondthesestarsgame\\.wiki" }], destination: "https://beyondthesestarsgame.wiki/:path*", permanent: true },
      { source: "/es", destination: "/", permanent: true },
      { source: "/pt", destination: "/", permanent: true },
      { source: "/de", destination: "/", permanent: true },
      { source: "/es/:path*", destination: "/:path*", permanent: true },
      { source: "/pt/:path*", destination: "/:path*", permanent: true },
      { source: "/de/:path*", destination: "/:path*", permanent: true },
      { source: "/faq", destination: "/faq/faq", permanent: true },
      { source: "/catalog", destination: "/guide", permanent: true },
    ];
  },
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
  },
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  allowedDevOrigins: ["*.preview.same-app.com"],
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "source.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "ext.same-assets.com", pathname: "/**" },
      { protocol: "https", hostname: "ugc.same-assets.com", pathname: "/**" },
      { protocol: "https", hostname: "img.youtube.com", pathname: "/**" },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/**" },
    ],
  },
};

export default withNextIntl(withMDX(nextConfig));
