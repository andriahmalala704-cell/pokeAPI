import { API_URL } from "./lib/config.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: import.meta.dirname },
  async rewrites() {
    return [{ source: "/api/pokemon/:id", destination: `${API_URL}/:id` }];
  },
};

export default nextConfig;