import eslint from "@eslint/js"
import typescriptParser from "@typescript-eslint/parser"
import prettierConfig from "eslint-config-prettier"
import importPlugin from "eslint-plugin-import"
import reactPlugin from "eslint-plugin-react"
import reactHooksPlugin from "eslint-plugin-react-hooks"
import tailwind from "eslint-plugin-tailwindcss"
import tseslint from "typescript-eslint"
import nextPlugin from "@next/eslint-plugin-next"

export default [
  {
    ignores: [
      "**/dist/**",
      "**/coverage/",
      "**/.next/**",
      "**/node_modules/**",
      "**/out/**",
      "**/next-env.d.ts",
    ],
  },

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

  {
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      ...nextPlugin.configs["core-web-vitals"].rules,
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off"
    },
  },

  // Tailwind recommended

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
            // "libs/*/tsconfig.json",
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
      // "@typescript-eslint/consistent-type-imports": [
      //   "error",
      //   { prefer: "type-imports", fixStyle: "inline-type-imports" },
      // ],

      // Imports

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
    files: ["**/*.spec.ts", "**/*.test.ts", "**/*.test.tsx"],
    languageOptions: {
      parserOptions: {
        project: null, // disables type-aware linting for test files
      },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },

  // Prettier integration
  prettierConfig,
]
