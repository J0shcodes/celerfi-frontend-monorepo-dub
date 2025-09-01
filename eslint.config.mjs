// import { defineConfig } from "eslint/config";

// export default defineConfig([
//   {
//     extends: [
//       "next/core-web-vitals",
//       "@typescript-eslint/recommended",
//       "prettier",
//       "plugin:tailwindcss/recommended",
//     ],
//     plugins: ["@typescript-eslint", "tailwindcss"],
//     languageOptions: {
//       parser: "@typescript-eslint/parser",
//     },
//     rules: {
//       "@typescript-eslint/no-unused-vars": "error",
//       "@typescript-eslint/no-explicit-any": "warn",
//       "@typescript-eslint/prefer-const": "error",
//       "@typescript-eslint/no-non-null-assertion": "warn",
//       "tailwindcss/no-custom-classname": "off",
//       "tailwindcss/classnames-order": "off",
//       "react/prop-types": "off",
//       "react/react-in-jsx-scope": "off",
//       "react-hooks/rules-of-hooks": "error",
//       "react-hooks/exhaustive-deps": "warn",
//     },
//   },
// ]);

// import { dirname } from "path"
// import { fileURLToPath } from "url"
// import { FlatCompat } from "@eslint/eslintrc"
// import tailwindcss from "eslint-plugin-tailwindcss"
// import typescript from "@typescript-eslint/eslint-plugin"
// import typescriptParser from "@typescript-eslint/parser"
// import react from "eslint-plugin-react"
// import reactHooks from "eslint-plugin-react-hooks"
// import importPlugin from "eslint-plugin-import"

// const __filename = fileURLToPath(import.meta.url)
// const __dirname = dirname(__filename)

// const compat = new FlatCompat({
//   baseDirectory: __dirname,
// })

// const eslintConfig = [
//   ...compat.extends(
//     "next/core-web-vitals",
//     "next/typescript",
//     "eslint:recommended",
//     "plugin:@typescript-eslint/recommended"
//   ),
//   {
//     ignores: [
//       "**/node_modules/**",
//       "**/.next/**",
//       "**/out/**",
//       "build/**",
//       "**/dist/**",
//       "**/.turbo/**",
//       "**/coverage/**",
//       "next-env.d.ts",
//       "**/playwright-report/**",
//       "**/test-results/**",
//     ],
//   },
//   {
//     files: ["**/*.{js,jsx,ts,tsx,mjs}"],
//     languageOptions: {
//       parser: typescriptParser,
//       parserOptions: {
//         ecmaVersion: 2022,
//         sourceType: "module",
//         ecmaFeatures: {
//           jsx: true,
//         },
//         project: true,
//       },
//       globals: {
//         React: "readonly",
//         JSX: "readonly",
//       },
//     },
//     plugins: {
//       tailwindcss,
//       "@typescript-eslint": typescript,
//       react: react,
//       "react-hooks": reactHooks,
//       import: importPlugin,
//     },
//     settings: {
//       react: {
//         version: "detect",
//       },
//       "import/resolver": {
//         typescript: {
//           alwaysTryTypes: true,
//           project: [
//             "apps/*/tsconfig.json",
//             "packages/*/tsconfig.json",
//             "libs/*/tsconfig.json",
//           ],
//         },
//       },
//     },
//     rules: {
//       "@typescript-eslint/no-unused-vars": [
//         "error",
//         {
//           argsIgnorePattern: "^_",
//           varsIgnorePattern: "^_",
//         },
//       ],
//       "@typescript-eslint/no-explicit-any": "warn",
//       // "@typescript-eslint/prefer-const": "error",
//       "@typescript-eslint/no-non-null-assertion": "warn",
//       "@typescript-eslint/consistent-type-assertions": [
//         "warn",
//         {
//           assertionStyle: "as",
//           objectLiteralTypeAssertions: "never",
//         },
//       ],
//       "@typescript-eslint/consistent-type-imports": [
//         "error",
//         {
//           prefer: "type-imports",
//           fixStyle: "inline-type-imports",
//         },
//       ],

//       // React rules
//       "react/prop-types": "off",
//       "react/react-in-jsx-scope": "off",
//       "react/display-name": "off",
//       "react-hooks/rules-of-hooks": "error",
//       "react-hooks/exhaustive-deps": "warn",

//       // Import rules
//       "import/order": [
//         "error",
//         {
//           groups: [
//             "builtin",
//             "external",
//             "internal",
//             ["sibling", "parent"],
//             "index",
//           ],
//           "newlines-between": "always",
//           alphabetize: {
//             order: "asc",
//             caseInsensitive: true,
//           },
//         },
//       ],
//       "import/no-duplicates": "error",

//       // Tailwind CSS rules
//       "tailwindcss/no-custom-classname": "off",
//       "tailwindcss/classnames-order": "warn",
//       "tailwindcss/no-contradicting-classname": "error",
//       "tailwindcss/enforces-negative-arbitrary-values": "warn",
//       "tailwindcss/enforces-shorthand": "warn",

//       // General rules
//       "prefer-const": "error",
//       "no-var": "error",
//       "no-console": ["warn", { allow: ["warn", "error"] }],
//       "no-debugger": "error",
//       "no-duplicate-imports": "error",
//     },
//   },
// ]

// export default eslintConfig

// eslint.config.mjs

// import eslint from "@eslint/js";
// import tseslint from "typescript-eslint";
// import prettierConfig from "eslint-config-prettier";

// import reactPlugin from "eslint-plugin-react";
// import reactHooksPlugin from "eslint-plugin-react-hooks";
// import tailwindcssPlugin from "eslint-plugin-tailwindcss";
// import importPlugin from "eslint-plugin-import";
// import typescriptParser from "@typescript-eslint/parser";

// export default [
//   // Core JS rules
//   eslint.configs.recommended,

//   // TypeScript recommended rules
//   ...tseslint.configs.recommended,

//   // React rules
//   {
//     plugins: {
//       react: reactPlugin,
//       "react-hooks": reactHooksPlugin,
//     },
//     rules: {
//       ...reactPlugin.configs["jsx-runtime"].rules,
//       ...reactHooksPlugin.configs.recommended.rules,
//     },
//   },

//   // TypeScript-parsing and plugin setup
//   {
//     languageOptions: {
//       parser: typescriptParser,
//       parserOptions: {
//         ecmaVersion: 2022,
//         sourceType: "module",
//         ecmaFeatures: { jsx: true },
//         project: true,
//       },
//       globals: { React: "readonly", JSX: "readonly" },
//     },
//     plugins: {
//       tailwindcss: tailwindcssPlugin,
//       import: importPlugin,
//       "@typescript-eslint": tseslint.plugin,
//     },
//     settings: {
//       react: { version: "detect" },
//       "import/resolver": {
//         typescript: {
//           alwaysTryTypes: true,
//           project: [
//             "apps/*/tsconfig.json",
//             "packages/*/tsconfig.json",
//             "libs/*/tsconfig.json",
//           ],
//         },
//       },
//     },
//     rules: {
//       // Your existing overrides here, e.g.:
//       "@typescript-eslint/no-unused-vars": [
//         "error",
//         { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
//       ],
//       "@typescript-eslint/no-explicit-any": "warn",
//       "@typescript-eslint/no-non-null-assertion": "warn",
//       "@typescript-eslint/consistent-type-assertions": [
//         "warn",
//         { assertionStyle: "as", objectLiteralTypeAssertions: "never" },
//       ],
//       "@typescript-eslint/consistent-type-imports": [
//         "error",
//         { prefer: "type-imports", fixStyle: "inline-type-imports" },
//       ],
//       "import/order": [
//         "error",
//         {
//           groups: ["builtin", "external", "internal", ["sibling", "parent"], "index"],
//           "newlines-between": "always",
//           alphabetize: { order: "asc", caseInsensitive: true },
//         },
//       ],
//       "import/no-duplicates": "error",
//       "tailwindcss/no-custom-classname": "off",
//       "tailwindcss/classnames-order": "warn",
//       "tailwindcss/no-contradicting-classname": "error",
//       "tailwindcss/enforces-negative-arbitrary-values": "warn",
//       "tailwindcss/enforces-shorthand": "warn",
//       "prefer-const": "error",
//       "no-var": "error",
//       "no-console": ["warn", { allow: ["warn", "error"] }],
//       "no-debugger": "error",
//       "no-duplicate-imports": "error",
//     },
//   },

//   // Prettier integration (if needed)
//   prettierConfig,
// ];

import eslint from "@eslint/js"
import typescriptParser from "@typescript-eslint/parser"
import prettierConfig from "eslint-config-prettier"
import importPlugin from "eslint-plugin-import"
import reactPlugin from "eslint-plugin-react"
import reactHooksPlugin from "eslint-plugin-react-hooks"
import tailwind from "eslint-plugin-tailwindcss"
import tseslint from "typescript-eslint"

export default [
  // Core JS rules
  eslint.configs.recommended,

  // TypeScript recommended rules
  ...tseslint.configs.recommended,

  // React + React Hooks
  {
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooksPlugin,
    },
    rules: {
      ...reactPlugin.configs["jsx-runtime"].rules,
      ...reactHooksPlugin.configs.recommended.rules,
    },
  },

  // Tailwind recommended
  // {
  //   plugins: { tailwindcss: tailwindcssPlugin },
  //   ...tailwindcssPlugin.configs.recommended,
  //   rules: {
  //     ...tailwindcssPlugin.configs.recommended.rules,
  //     // overrides
  //     "tailwindcss/no-custom-classname": "off",
  //   },
  // },
  {
    files: ["**/src/**/*.{js,ts,tsx}"],
    plugins: {
      tailwindcss: tailwind,
    },
    rules: {
      ...tailwind.configs["flat/recommended"].rules,
      "tailwindcss/no-custom-classname": "off",
    },
  },

  // Custom project config
  {
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
        project: true,
      },
      globals: { React: "readonly", JSX: "readonly" },
    },
    plugins: {
      import: importPlugin,
      "@typescript-eslint": tseslint.plugin,
    },
    settings: {
      react: { version: "detect" },
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
          project: [
            "apps/*/tsconfig.json",
            "packages/*/tsconfig.json",
            "libs/*/tsconfig.json",
          ],
        },
      },
      tailwindcss: {
        config: false,
      },
    },
    rules: {
      // TypeScript
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-non-null-assertion": "warn",
      "@typescript-eslint/consistent-type-assertions": [
        "warn",
        { assertionStyle: "as", objectLiteralTypeAssertions: "never" },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],

      // Imports
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["sibling", "parent"],
            "index",
          ],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
      "import/no-duplicates": "error",

      // General best practices
      "prefer-const": "error",
      "no-var": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",
      "no-duplicate-imports": "error",
    },
  },

  {
    files: ["**/*.config.mjs", "**/postcss.config.mjs", "**/eslint.config.mjs"],
    languageOptions: {
      parserOptions: {
        project: false,
      },
    },
  },

  {
    files: ["**/*config.{js,ts,mjs,cjs}"],
    languageOptions: {
      parserOptions: {
        project: null, // disables type-aware linting
      },
    },
  },

  {
    files: ["**/*.spec.ts", "**/*.test.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },

  // Prettier integration
  prettierConfig,
]
