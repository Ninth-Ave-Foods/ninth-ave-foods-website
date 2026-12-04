const config = require("./src/config/config.json");
const pdfkitFonts = ["./node_modules/pdfkit/js/standard-fonts/**/*"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "**",
      },
    ],
  },
  basePath: config.base_path !== "/" ? config.base_path : "",
  trailingSlash: config.site.trailing_slash,
  env: {
    SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID || "",
    SANITY_DATASET: process.env.SANITY_DATASET || "",
  },

  experimental: {
    serverComponentsExternalPackages: ["pdfkit"],
    outputFileTracingIncludes: {
      "/api/send-employee-application": pdfkitFonts,
      "/studio": pdfkitFonts,
      "/studio/**": pdfkitFonts,
    },
  },

  webpack: (config, { dev }) => {
    config.devtool = dev ? "eval-source-map" : "source-map";
    return config;
  },

  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

module.exports = nextConfig;
