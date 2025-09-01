import { defineConfig, mergeConfig } from "vitest/config"

import rootConfig from "../../vitest.config"

export default mergeConfig(
  rootConfig,
  defineConfig({
    test: {
      // App-specific test configuration
      include: ["src/**/*.{test,spec}.{ts,tsx}"],

      // Mock Next.js specific modules
      setupFiles: ["./src/test-setup.ts"],

      // App-specific environment variables
      env: {
        NEXT_PUBLIC_API_URL: "http://localhost:3000/api",
        NODE_ENV: "test",
      },
    },
  })
)
