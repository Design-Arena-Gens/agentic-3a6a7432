/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["localhost:3000", "agentic-3a6a7432.vercel.app"]
    }
  },
  poweredByHeader: false,
  reactStrictMode: true
};

export default nextConfig;
