import { defineConfig, mergeConfig } from "vitest/config"

import rootConfig from "../../vitest.config.js"

export default mergeConfig(
  rootConfig,
  defineConfig({
    test: {
      // UI package specific settings
      environment: "jsdom",
      setupFiles: ["./src/test-setup.ts"],

      // Only run tests in this package
      include: ["src/**/*.{test,spec}.{ts,tsx}"],

      // Package-specific coverage thresholds
      coverage: {
        thresholds: {
          global: {
            branches: 90, // Higher threshold for UI components
            functions: 90,
            lines: 90,
            statements: 90,
          },
        },
      },
    },
  })
)
