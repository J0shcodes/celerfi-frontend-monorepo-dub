import path from "path"

import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  test: {
    root: path.resolve(__dirname),
    globals: true,
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],

    // Coverage configuration
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/",
        "vitest.setup.ts",
        "**/*.d.ts",
        "**/*.test.{ts,tsx}",
        "**/__tests__/**",
        "**/coverage/**",
        "**/.next/**",
        "**/dist/**",
        "playwright-report/**",
      ],
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80,
        },
      },
    },

    // Include all test files from workspace
    include: [
      "apps/*/{src,__tests__}/**/*.{test,spec}.{js,ts,jsx,tsx}",
      "packages/*/{src,__tests__}/**/*.{test,spec}.{js,ts,jsx,tsx}",
      "libs/*/{src,__tests__}/**/*.{test,spec}.{js,ts,jsx,tsx}",
    ],

    // Exclude certain directories
    exclude: [
      "node_modules",
      "dist",
      ".next",
      "coverage",
      "e2e",
      "**/node_modules/**",
      "**/.next/**",
    ],
  },

  resolve: {
    alias: {
      // Global aliases for all packages
      "@": path.resolve(__dirname, "./src"),
      "@celerfi-frontend-monorepo/ui": path.resolve(
        __dirname,
        "./packages/ui/src"
      ),
      "@celerfi-frontend-monorepo/auth": path.resolve(
        __dirname,
        "./packages/auth/src"
      ),
      // "@celerfi-frontend-monorepo/api-client": path.resolve(
      //   __dirname,
      //   "./packages/api-client/src"
      // ),
      // "@celerfi/types": path.resolve(__dirname, "./packages/types/src"),
      // "@celerfi/utils": path.resolve(__dirname, "./packages/utils/src"),
      // "@celerfi/config": path.resolve(__dirname, "./packages/config/src"),
      // "@celerfi/analytics": path.resolve(__dirname, "./packages/analytics/src"),
      // "@celerfi/cross-domain": path.resolve(
      //   __dirname,
      //   "./packages/cross-domain/src"
      // ),
      // "@celerfi/charts": path.resolve(__dirname, "./libs/charts/src"),
      // "@celerfi/forms": path.resolve(__dirname, "./libs/forms/src"),
      // "@celerfi/security": path.resolve(__dirname, "./libs/security/src"),
    },
  },
})
