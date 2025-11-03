import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ["@celerfi-frontend-monorepo/ui", "@celerfi-frontend-monorepo/shared-auth"],
};

export default nextConfig;
