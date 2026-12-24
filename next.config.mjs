/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  // Lets a production build be tested in its own folder while localhost keeps running.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  images: {
    // Vercel's image optimiser has a monthly quota; once it is used up every new photo answers
    // "402 Payment Required" and shows as a broken image. Photos are already resized on upload
    // (and the site's own are small), so they are served as they are instead.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    // Photos uploaded through the admin live in Convex storage.
    remotePatterns: [
      { protocol: "https", hostname: "**.convex.cloud" },
      { protocol: "http", hostname: "127.0.0.1", port: "3210" },
      { protocol: "http", hostname: "localhost", port: "3210" },
    ],
  },
  async headers() {
    // Photos and logos are kept by the visitor's browser for 30 days instead of being checked on
    // every visit. To replace one, give the new file a new name.
    const keep = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: keep },
      { source: "/brand/:path*", headers: keep },
    ];
  },
};

export default nextConfig;
