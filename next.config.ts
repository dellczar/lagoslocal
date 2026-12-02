import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the dev badge: it sits on top of the bottom nav when testing on a phone.
  devIndicators: false,
  // Let phones on the same Wi-Fi load the dev server (npm run dev:phone).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
