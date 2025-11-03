import { defineConfig, mergeConfig } from "vitest/config"
import rootConfig from "../../vitest.config.js"

export default mergeConfig(
  rootConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test-setup.ts"],
      include: ["src/**/*.{test,spec}.{ts,tsx}"],
      deps: {
        // Important: prevents “Failed to resolve entry” for local packages
        inline: [/@celerfi\/ui/],
      },
      coverage: {
        thresholds: {
          global: {
            branches: 90,
            functions: 90,
            lines: 90,
            statements: 90,
          },
        },
      },
    },
  })
)
