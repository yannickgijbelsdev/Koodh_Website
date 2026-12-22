import type { NextConfig } from "next";

import { testUrl } from "./lib/websiteTest";

const isDev = process.env.NODE_ENV !== "production";

// Content Security Policy. Clara serves images and audio from Hetzner object storage;
// article bodies may embed YouTube/Vimeo players.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' https://nbg1.your-objectstorage.com",
  "font-src 'self'",
  `connect-src 'self' ${new URL(testUrl).origin}`, // the website test runs on 127.be
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 92],
    remotePatterns: [
      { protocol: "https", hostname: "nbg1.your-objectstorage.com", pathname: "/koodh-clara/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Dutch pages have no prefix: /pricing is served by app/[lang]/pricing with lang = nl. English lives under /en.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/nl" },
        { source: "/:path((?!nl$|nl/|en$|en/|api/|_next/|img/)(?!.*\\.[a-z0-9]+$).*)", destination: "/nl/:path" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/nl", destination: "/", permanent: true },
      { source: "/nl/:path*", destination: "/:path*", permanent: true },
      // Old anchors and pages from the previous site
      { source: "/news", destination: "/nieuws", permanent: true },
      { source: "/Koodh.html", destination: "/", permanent: true },
      { source: "/Koodh.md", destination: "/llms.txt", permanent: true },
    ];
  },
};

export default nextConfig;
