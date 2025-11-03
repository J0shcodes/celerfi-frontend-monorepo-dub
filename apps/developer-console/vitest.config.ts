import { defineConfig, mergeConfig } from "vitest/config"
import path from "path"
import react from "@vitejs/plugin-react"

import rootConfig from "../../vitest.config"

console.log("Resolved @ alias to:", path.resolve(__dirname, "./src"))

export default mergeConfig(
  rootConfig,
  defineConfig({
    plugins: [react()],
    test: {
      root: path.resolve(__dirname),
      include: [
        "src/**/*.{test,spec}.{ts,tsx}",
        "__tests__/**/*.{test,spec}.{ts,tsx}",
      ],
      environment: "jsdom",
      globals: true,

      // Mock Next.js specific modules
      setupFiles: ["./src/test-setup.ts"],

      // App-specific environment variables
      env: {
        NEXT_PUBLIC_API_URL: "http://localhost:3000/api",
        NODE_ENV: "test",
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@components": path.resolve(__dirname, "./src/components"),
        "@hooks": path.resolve(__dirname, "src/hooks"),
      },
    },
  })
)
