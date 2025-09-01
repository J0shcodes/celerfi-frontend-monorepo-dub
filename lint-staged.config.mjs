// // lint-staged.config.mjs - Advanced configuration
// export default {
//   // JavaScript/TypeScript files
//   "*.{js,jsx,ts,tsx,mjs}": [
//     // 1. ESLint with auto-fix
//     "eslint --fix --max-warnings 0",

//     // 2. Prettier formatting
//     "prettier --write",

//     // 3. Add files back to staging (in case ESLint/Prettier changed them)
//     "git add",
//   ],

//   // TypeScript files - additional type checking
//   "*.{ts,tsx}": [
//     // Run type checking only on TypeScript files
//     () => "pnpm type-check",
//   ],

//   // Test files - run related tests
//   "*.{test,spec}.{js,jsx,ts,tsx}": [
//     // Run tests for changed test files
//     "vitest run --passWithNoTests",
//   ],

//   // Component files - run tests for related components
//   "apps/**/src/components/**/*.{ts,tsx}": [
//     // Run tests for changed components
//     "vitest run --passWithNoTests",
//   ],

//   // Package.json files - format and sort
//   "**/package.json": ["prettier --write", "git add"],

//   // Configuration files
//   "*.{json,yml,yaml}": ["prettier --write", "git add"],

//   // Markdown files
//   "*.md": ["prettier --write", "git add"],

//   // Tailwind config changes - rebuild CSS
//   "tailwind.config.{js,ts,mjs}": [
//     () => "pnpm build:css", // If you have a CSS build step
//   ],

//   // Environment files - validate format
//   ".env*": [
//     filenames => {
//       // Custom validation for env files
//       const envValidator = filenames.map(
//         filename =>
//           `node -e "
//           const fs = require('fs');
//           const content = fs.readFileSync('${filename}', 'utf8');
//           const lines = content.split('\\n').filter(line => line.trim());
//           const invalid = lines.filter(line =>
//             line && !line.startsWith('#') && !line.includes('=')
//           );
//           if (invalid.length) {
//             console.error('Invalid env file format in ${filename}:', invalid);
//             process.exit(1);
//           }
//         "`
//       )
//       return envValidator
//     },
//   ],

//   // Schema files - validate JSON schema
//   "**/*.schema.json": [
//     filenames => filenames.map(filename => `ajv compile -s ${filename}`),
//   ],
// }

// export default {
//   "*.{js,jsx,ts,tsx,mjs}": [
//     "eslint --fix --max-warnings 0",
//     "prettier --write"
//   ],

//   "*.{test,spec}.{js,jsx,ts,tsx}": ["vitest run --passWithNoTests"],

//   "**/package.json": ["prettier --write"],
//   "*.{json,yml,yaml,md}": ["prettier --write"],

//   "tailwind.config.{js,ts,mjs}": ["pnpm build:css"],

//   ".env*": filenames =>
//     filenames.map(filename => `node scripts/validate-env.js ${filename}`),

//   "**/*.schema.json": filenames =>
//     filenames.map(filename => `ajv compile -s ${filename}`),
// }

// export default {
//   "*.{js,jsx,ts,tsx,mjs}": [
//     "eslint --fix --max-warnings 0",
//     "prettier --write"
//   ],

//   "*.{test,spec}.{js,jsx,ts,tsx}": ["vitest run --passWithNoTests"],

//   "**/package.json": ["prettier --write"],

//   // Skip lockfiles to avoid SIGKILL
//   "*.{json,yml,yaml,md}": filenames =>
//     filenames.filter(f => !/pnpm-lock\.yaml|package-lock\.json/.test(f))
//              .map(f => `prettier --write ${f}`),

//   "tailwind.config.{js,ts,mjs}": ["pnpm build:css"],

//   ".env*": filenames =>
//     filenames.map(filename => `node scripts/validate-env.js ${filename}`),

//   "**/*.schema.json": filenames =>
//     filenames.map(filename => `ajv compile -s ${filename}`),
// }

export default {
  "*.{js,jsx,ts,tsx,mjs}": [
    "eslint --fix --max-warnings 0",
    "prettier --write",
  ],

  "*.{test,spec}.{js,jsx,ts,tsx}": ["vitest run --passWithNoTests"],

  "**/package.json": ["prettier --write"],

  // Format JSON/YAML/Markdown but skip lockfiles
  "*.{json,yml,yaml,md}": filenames =>
    filenames
      .filter(f => !/pnpm-lock\.yaml|package-lock\.json/.test(f))
      .map(f => `prettier --write ${f}`),

  // Ensure Tailwind builds update when config changes
  "tailwind.config.{js,ts,mjs}": ["pnpm build:css"],

  // Validate env files
  ".env*": filenames =>
    filenames.map(filename => `node scripts/validate-env.js ${filename}`),

  // Validate JSON schemas
  "**/*.schema.json": filenames =>
    filenames.map(filename => `ajv compile -s ${filename}`),
}
