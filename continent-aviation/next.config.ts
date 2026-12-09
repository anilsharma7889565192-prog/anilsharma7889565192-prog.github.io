import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  serverExternalPackages: ["@electric-sql/pglite", "postgres"],
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 82] },
  async redirects() {
    // The separate jet and helicopter pages are now one Fleet page.
    return [
      { source: "/private-jets", destination: "/fleet", permanent: true },
      { source: "/helicopter-charters", destination: "/fleet", permanent: true },
      { source: "/operators", destination: "/fleet", permanent: true },
      { source: "/charter-solutions", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
