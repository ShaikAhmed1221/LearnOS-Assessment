/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // App Router is stable in Next 14; no flag needed
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
};

export default nextConfig;
