/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === "production" ? ".next" : ".next-dev",
  experimental: {
    serverComponentsExternalPackages: ["argon2"],
  },
};

export default nextConfig;
