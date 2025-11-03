// commitlint.config.mjs
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Type enum - allowed commit types
    "type-enum": [
      2,
      "always",
      [
        "feat", // New features
        "fix", // Bug fixes
        "docs", // Documentation changes
        "style", // Code style changes (formatting, etc.)
        "refactor", // Code refactoring
        "perf", // Performance improvements
        "test", // Test changes
        "build", // Build system changes
        "ci", // CI/CD changes
        "chore", // Maintenance tasks
        "revert", // Revert previous commit
        "wip", // Work in progress (use sparingly)
        "ui", // UI implementation, changes, or improvements
      ],
    ],

    // Subject case - allow sentence case and lower case
    "subject-empty": [2, "never"],
    "type-empty": [2, "never"],
    "header-max-length": [2, "always", 120],

    "subject-case": [2, "always", ["sentence-case", "lower-case"]],

    // Subject length
    "subject-max-length": [2, "always", 100],
    "subject-min-length": [2, "always", 3],

    // Body and footer
    "body-max-line-length": [2, "always", 100],
    "footer-max-line-length": [2, "always", 100],

    // Scope enum - CelerFi specific scopes
    "scope-enum": [
      1,
      "always",
      [
        // Apps
        "main",
        "developer-console",
        // 'indexer-dashboard',
        // 'portal-dashboard',
        // 'shield-dashboard',
        // 'developer-console',
        // 'browser-extension',

        // Packages
        "ui",
        "auth",
        'api-client',
        // 'types',
        // 'utils',
        // 'config',
        // 'analytics',
        // 'cross-domain',

        // Libraries
        // 'charts',
        // 'forms',
        // 'security',
        // 'design-system',

        // Infrastructure
        // 'ci',
        // 'deps',
        // 'tooling',
        // 'docs',
        // 'config',
      ],
    ],
  },
}

// Example valid commit messages:
// feat(ui): add new Button component with variants
// fix(auth): resolve login redirect issue
// docs(api-client): update RPC client documentation
// refactor(portal-dashboard): improve transaction flow UX
// chore(deps): update Next.js to v14.0.4
