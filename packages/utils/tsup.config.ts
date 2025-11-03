import { defineConfig } from "tsup"
import path from "path"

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
  tsconfig: path.resolve(__dirname, "tsconfig.json"),
  external: ["@celerfi/api-client"],
})
