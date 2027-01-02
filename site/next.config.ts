import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { storeOpen } from "./src/content/store-status";

initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  experimental: {
    // Import only the Phosphor icons we use. Without this every page compiles the whole icon set
    // (~13,000 modules), which made dev compiles take minutes.
    optimizePackageImports: ["@phosphor-icons/react", "@phosphor-icons/react/dist/ssr"],
  },
  // Cloudflare Workers can't run Next's on-demand image optimizer. Photos in public/photos are
  // pre-sized (max 1920px wide), so they're served as plain static files.
  images: { unoptimized: true },
  // Old URLs from before the business lines and product categories were restructured.
  async redirects() {
    return [
      { source: "/business/supply-trading", destination: "/business/oil-gas-trading", permanent: true },
      { source: "/business/gas", destination: "/business/oil-gas-trading", permanent: true },
      { source: "/business/technology", destination: "/senergy", permanent: true },
      { source: "/products/petroleum", destination: "/products/fuels", permanent: true },
      { source: "/products/gas", destination: "/products/fuels", permanent: true },
      // Temporary, so browsers don't remember it once the store opens.
      ...(storeOpen ? [] : ["/store/:path+", "/cart"].map((source) => ({ source, destination: "/store", permanent: false }))),
    ];
  },
};

export default nextConfig;
