import type { NextConfig } from "next"
import dotenv from "dotenv"
import { resolve } from "path"

dotenv.config({ path: resolve(__dirname, "../../.env") })

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    API_BASE_URL: process.env.API_BASE_URL,
  },
}

export default nextConfig
