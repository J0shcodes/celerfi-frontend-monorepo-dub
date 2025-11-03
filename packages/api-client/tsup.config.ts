import { defineConfig } from "tsup"

import * as dotenv from "dotenv"

dotenv.config({ path: "../../.env" })

export default defineConfig({
  entry: ["src/index.ts"], // your entry file
  format: ["esm", "cjs"], // generate both ESM and CJS outputs
  dts: {
    resolve: true,
    compilerOptions: {
      composite: false,
      incremental: false,
    },
  },
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: false,
  treeshake: true,
  tsconfig: "./tsconfig.json",
  // watch: process.env.NODE_ENV === "development",
  define: {
    "process.env.API_BASE_URL": JSON.stringify(process.env.API_BASE_URL || ""),
    "process.env.NEXT_PUBLIC_API_BASE_URL": JSON.stringify(
      process.env.NEXT_PUBLIC_API_BASE_URL || ""
    ),
  },
})
