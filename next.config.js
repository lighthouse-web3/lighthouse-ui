const path = require("path");
/** @type {import('next').NextConfig} */
const withTM = require("next-transpile-modules")(["@rainbow-me/rainbowkit"]);

const markdownAcceptHeader = {
  type: "header",
  key: "accept",
  value: ".*text/markdown.*",
};

const nextConfig = {
  reactStrictMode: false,
  swcMinify: false, // Disable SWC minification to avoid BigInt issues
  images: {
    dangerouslyAllowSVG: false,
    domains: [
      "images.unsplash.com",
      "gateway.lighthouse.storage",
      "cms.lighthouse.storage",
    ],
  },
  webpack: (config, { isServer }) => {
    config.resolve.fallback = { fs: false, net: false, tls: false };

    // Don't transpile viem and wagmi - they need BigInt support
    config.module.rules.push({
      test: /node_modules\/(viem|wagmi|@wagmi)/,
      use: [],
    });

    // Hand-written markdown served at /index.md and /faq.md. Imported as raw
    // strings so the files stay plain markdown the team can edit directly.
    config.module.rules.push({
      test: /\.md$/,
      include: path.join(__dirname, "lib/content"),
      type: "asset/source",
    });

    return config;
  },
  // Exclude problematic packages from SWC
  experimental: {
    externalDir: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // HSTS for 2 years on every subdomain. Lowering max-age costs scanner points.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // Report-only: the browser logs violations to the console but
          // blocks nothing. Once the console stays clean, rename the key to
          // Content-Security-Policy to enforce it.
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.clarity.ms https://*.clarity.ms https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https: wss:",
              "frame-src 'self' https:",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [markdownAcceptHeader],
          destination: "/index.md",
        },
        {
          source: "/storage",
          has: [markdownAcceptHeader],
          destination: "/storage.md",
        },
        {
          source: "/pricing",
          has: [markdownAcceptHeader],
          destination: "/pricing.md",
        },
        {
          source: "/documentation",
          has: [markdownAcceptHeader],
          destination: "/documentation.md",
        },
        {
          source: "/faq",
          has: [markdownAcceptHeader],
          destination: "/faq.md",
        },
        {
          source: "/ecosystem",
          has: [markdownAcceptHeader],
          destination: "/ecosystem.md",
        },
        {
          source: "/terms-condition",
          has: [markdownAcceptHeader],
          destination: "/terms-condition.md",
        },
        {
          source: "/turby",
          has: [markdownAcceptHeader],
          destination: "/turby.md",
        },
        {
          source: "/turby_mint",
          has: [markdownAcceptHeader],
          destination: "/turby_mint.md",
        },
        {
          source: "/blogs",
          has: [markdownAcceptHeader],
          destination: "/blogs.md",
        },
        {
          source: "/blogs/:path*",
          has: [markdownAcceptHeader],
          destination: "/blogs/:path*.md",
        },
        {
          source: "/use-cases",
          has: [markdownAcceptHeader],
          destination: "/use-cases.md",
        },
        {
          source: "/token",
          has: [markdownAcceptHeader],
          destination: "/token.md",
        },
        {
          source: "/use-cases/:path*",
          has: [markdownAcceptHeader],
          destination: "/use-cases/:path*.md",
        },
        {
          source: "/turby_mint/:path*",
          has: [markdownAcceptHeader],
          destination: "/turby_mint/:path*.md",
        },
        {
          source: "/index.md",
          destination: "/api/markdown",
        },
        {
          source: "/storage.md",
          destination: "/api/markdown/storage",
        },
        {
          source: "/pricing.md",
          destination: "/api/markdown/pricing",
        },
        {
          source: "/documentation.md",
          destination: "/api/markdown/documentation",
        },
        {
          source: "/faq.md",
          destination: "/api/markdown/faq",
        },
        {
          source: "/ecosystem.md",
          destination: "/api/markdown/ecosystem",
        },
        {
          source: "/terms-condition.md",
          destination: "/api/markdown/terms-condition",
        },
        {
          source: "/turby.md",
          destination: "/api/markdown/turby",
        },
        {
          source: "/turby_mint.md",
          destination: "/api/markdown/turby_mint",
        },
        {
          source: "/blogs.md",
          destination: "/api/markdown/blogs",
        },
        {
          source: "/blogs/:path*.md",
          destination: "/api/markdown/blogs/:path*",
        },
        {
          source: "/use-cases.md",
          destination: "/api/markdown/use-cases",
        },
        {
          source: "/token.md",
          destination: "/api/markdown/token",
        },
        {
          source: "/use-cases/:path*.md",
          destination: "/api/markdown/use-cases/:path*",
        },
        {
          source: "/turby_mint/:path*.md",
          destination: "/api/markdown/turby_mint/:path*",
        },
        {
          source: "/sitemap.md",
          destination: "/api/markdown/sitemap",
        },
      ],
    };
  },
};

module.exports = withTM(nextConfig);
