/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Fixes "Cannot find module './vendor-chunks/framer-motion.js'" + chunk 404s after stale .next */
  transpilePackages: ["framer-motion"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.picsum.photos",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "fastly.picsum.photos",
        pathname: "/**",
      },
    ],
  },
  webpack: (config) => {
    config.ignoreWarnings = [
      ...(config.ignoreWarnings ?? []),
      { message: /Serializing big strings/ },
    ];
    /* Quieter dev/build logs: PackFileCacheStrategy “big strings” is a known webpack 5 + Next quirk */
    config.infrastructureLogging = {
      ...config.infrastructureLogging,
      level: "error",
    };
    return config;
  },
};

export default nextConfig;
