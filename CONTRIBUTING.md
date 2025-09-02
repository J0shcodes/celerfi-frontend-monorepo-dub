# Contributing to CelerFi Frontend Monorepo

Thank you for your interest in contributing to CelerFi! This guide will help you understand our development process and standards.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Code Standards](#code-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Convention](#commit-convention)
- [Pull Request Process](#pull-request-process)
- [Architecture Guidelines](#architecture-guidelines)
- [Performance Guidelines](#performance-guidelines)
- [Security Guidelines](#security-guidelines)

## 🤝 Code of Conduct

This project adheres to a code of conduct that we expect all contributors to follow:

- **Be respectful** and inclusive in all communications
- **Be collaborative** and help others learn and grow
- **Be constructive** in feedback and code reviews
- **Be professional** in all project-related activities

## 🚀 Getting Started

### Prerequisites

Before contributing, ensure you have:

- **Node.js** 20+ installed
- **pnpm** 8.0.0+ installed
- **VS Code** with recommended extensions (optional but recommended)

### Initial Setup

```bash
# Clone the repository on GitHub
git clone https://github.com/dephalabs/celerfi-frontend-monorepo
cd celerfi-frontend-monorepo

# Install dependencies
pnpm install

# Set up Git hooks
pnpm prepare

# Create your development branch
git checkout -b feature/your-feature-name
```

## 🔄 Development Workflow

### Branch Naming Convention

Use descriptive branch names with prefixes:

```bash
# Feature branches
feature/auth-improvements
feature/rpc-dashboard-metrics
feature/ui-component-library

# Bug fixes
fix/login-redirect-issue
fix/performance-bottleneck

# Chores (maintenance, deps, etc.)
chore/upgrade-nextjs
chore/improve-ci-pipeline

# Documentation
docs/api-client-examples
docs/deployment-guide
```

### Development Process

1. **Create a new branch** from `dev`
2. **Make your changes** following code standards
3. **Test your changes** thoroughly
4. **Commit your changes** following commit convention
5. **Push to your work** and create a pull request
6. **Address review feedback** promptly

## 📝 Code Standards

### TypeScript Guidelines

#### Type Safety

```tsx
// ✅ Good - Explicit types
interface UserProfile {
  id: string
  email: string
  role: "admin" | "user" | "developer"
  createdAt: Date
}

const user: UserProfile = {
  id: "123",
  email: "user@celerfi.com",
  role: "developer",
  createdAt: new Date(),
}

// ❌ Bad - Using any
const user: any = {
  /* ... */
}

// ✅ Good - Type assertions with validation
const apiResponse = response.data as ApiResponse
if (!isValidApiResponse(apiResponse)) {
  throw new Error("Invalid API response")
}

// ❌ Bad - Unsafe type assertion
const apiResponse = response.data as ApiResponse
```

#### Import/Export Conventions

```tsx
// ✅ Good - Type imports
import type { User } from "@celerfi/types"
import type { ComponentProps } from "react"

// ✅ Good - Named exports for utilities
export const formatCurrency = (amount: number) => {
  /* ... */
}
export const validateEmail = (email: string) => {
  /* ... */
}

// ✅ Good - Default exports for components
export default function Dashboard() {
  /* ... */
}

// ✅ Good - Barrel exports in index files
export { Button } from "./Button"
export { Card } from "./Card"
export type { ButtonProps, CardProps } from "./types"
```

### CSS/Tailwind Guidelines

#### Class Organization

```tsx
// ✅ Good - Organized Tailwind classes
<div className={cn(
  // Layout
  'flex flex-col items-center justify-between',
  // Spacing
  'p-6 m-4 gap-4',
  // Styling
  'bg-white border border-gray-200 rounded-lg shadow-sm',
  // Interactive states
  'hover:shadow-md focus:ring-2 focus:ring-blue-500',
  // Responsive
  'md:flex-row md:p-8',
  // Conditional
  isActive && 'bg-blue-50 border-blue-300'
)}>
```

#### Component Variants

```tsx
// ✅ Good - Using class-variance-authority
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

## 🧪 Testing Guidelines

### Unit Testing

#### Component Testing

```tsx
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { vi } from "vitest"

import { UserProfile } from "./UserProfile"
import * as apiClient from "@celerfi/api-client"

// Mock API client
vi.mock("@celerfi/api-client", () => ({
  fetchUserProfile: vi.fn(),
}))

const mockFetchUserProfile = vi.mocked(apiClient.fetchUserProfile)

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  )
}

describe("UserProfile", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("displays user information when loaded successfully", async () => {
    const mockUser = {
      id: "123",
      email: "test@celerfi.com",
      role: "developer" as const,
      createdAt: new Date(),
    }

    mockFetchUserProfile.mockResolvedValue(mockUser)

    renderWithProviders(<UserProfile userId="123" />)

    expect(screen.getByText("Loading...")).toBeInTheDocument()

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.metrics).toEqual(mockMetrics)
    expect(mockRPCClient.getMetrics).toHaveBeenCalledWith("ethereum")
  })
})
```

### E2E Testing

#### Cross-Service Flow Testing

```tsx
import { test, expect } from "@playwright/test"

test.describe("Cross-Service Authentication Flow", () => {
  test("should redirect to main platform for authentication", async ({
    page,
  }) => {
    // Try to access protected RPC dashboard
    await page.goto("http://localhost:3001/dashboard")

    // Should redirect to main platform login
    await expect(page).toHaveURL(/localhost:3000\/login/)
    await expect(page.url()).toContain("returnUrl=")

    // Login on main platform
    await page.fill("[data-testid=email]", "test@celerfi.com")
    await page.fill("[data-testid=password]", "password123")
    await page.click("[data-testid=login-button]")

    // Should redirect back to RPC dashboard
    await expect(page).toHaveURL("http://localhost:3001/dashboard")
    await expect(page.locator("[data-testid=user-menu]")).toBeVisible()
  })

  test("should maintain session across services", async ({ page }) => {
    // Login on main platform
    await page.goto("http://localhost:3000/login")
    await page.fill("[data-testid=email]", "test@celerfi.com")
    await page.fill("[data-testid=password]", "password123")
    await page.click("[data-testid=login-button]")

    // Navigate to different services
    const services = [
      "http://localhost:3001", // RPC
      "http://localhost:3003", // Portal
      "http://localhost:3004", // Shield
    ]

    for (const serviceUrl of services) {
      await page.goto(serviceUrl)
      await expect(page.locator("[data-testid=user-menu]")).toBeVisible()
    }
  })
})
```

### Testing Best Practices

1. **Test IDs**: Always use `data-testid` for test selectors
2. **User Events**: Use `@testing-library/user-event` for interactions
3. **Async Testing**: Properly handle async operations with `waitFor`
4. **Mocking**: Mock external dependencies and API calls
5. **Accessibility**: Test with screen readers and keyboard navigation

## 📝 Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/) with the following format:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Commit Types

- **feat**: New features
- **fix**: Bug fixes
- **docs**: Documentation changes
- **style**: Code formatting (no logic changes)
- **refactor**: Code refactoring
- **perf**: Performance improvements
- **test**: Test changes
- **build**: Build system changes
- **ci**: CI/CD changes
- **chore**: Maintenance tasks

### Examples

```bash
# Feature commits
feat(ui): add new Button component with variants
feat(auth): implement OAuth2 login flow
feat(rpc-dashboard): add real-time metrics visualization

# Bug fixes
fix(portal-dashboard): resolve wallet connection issue
fix(api-client): handle network timeout errors properly

# Documentation
docs(contributing): add testing guidelines
docs(readme): update installation instructions

# Refactoring
refactor(ui): extract common button logic to hook
refactor(auth): simplify session management

# Performance
perf(charts): optimize rendering for large datasets

# Chores
chore(deps): update Next.js to v14.0.4
chore(ci): add bundle size analysis
```

## 🔄 Pull Request Process

### Before Submitting

1. **Run quality checks**:

   ```bash
   pnpm lint
   pnpm type-check
   pnpm test
   pnpm build
   ```

2. **Test your changes** thoroughly

### PR Template

Use this template for your pull request:

```markdown
## 📝 Description

Brief description of the changes made.

## 🎯 Type of Change

- [ ] 🐛 Bug fix
- [ ] ✨ New feature
- [ ] 🔄 Refactoring
- [ ] 📚 Documentation
- [ ] 🎨 Style/UI changes
- [ ] ⚡ Performance improvement

## 🧪 Testing

- [ ] Unit tests pass
- [ ] E2E tests pass (if applicable)
- [ ] Manual testing completed

## 📱 Screenshots (if applicable)

Include screenshots for UI changes.

## 🔗 Related Issues

Closes #issue-number

## ✅ Checklist

- [ ] Code follows the style guidelines
- [ ] Self-review completed
- [ ] Code is commented where necessary
- [ ] Documentation updated (if needed)
- [ ] No breaking changes (or marked as such)
```

### Review Process

1. **Automated Checks**: All CI checks must pass
2. **Code Review**: At least one approving review required
3. **Testing**: Verify functionality works as expected
4. **Documentation**: Ensure docs are updated if needed

## 🏗️ Architecture Guidelines

### Folder Structure

Follow consistent folder structure across apps:

```
apps/developer-console/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Route groups
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # App-specific components
│   │   ├── ui/               # Local UI components
│   │   └── features/         # Feature-specific components
│   ├── hooks/                # Custom hooks
│   ├── lib/                  # Utilities and configurations
│   │   ├── auth.ts          # Auth configuration
│   │   ├── api.ts           # API configuration
│   │   └── utils.ts         # Utility functions
│   ├── providers/           # Context providers
│   ├── stores/             # Zustand stores
│   └── types/              # App-specific types
├── public/                 # Static assets
├── __tests__/             # Test files
├── next.config.js         # Next.js configuration
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

### Component Architecture

#### Atomic Design Principles

Organize components using atomic design:

```
packages/ui/src/components/
├── atoms/              # Basic building blocks
│   ├── Button/
│   ├── Input/
│   └── Icon/
├── molecules/          # Groups of atoms
│   ├── SearchBox/
│   ├── FormField/
│   └── Card/
├── organisms/          # Groups of molecules
│   ├── Header/
│   ├── DataTable/
│   └── NavigationMenu/
└── templates/          # Page layouts
    ├── DashboardLayout/
    └── AuthLayout/
```

#### Component Composition

```tsx
// ✅ Good - Composable components
export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground rounded-lg border shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className, ...props }: CardHeaderProps) {
  return (
    <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props}>
      {children}
    </div>
  )
}

// Usage
;<Card>
  <CardHeader>
    <CardTitle>Analytics</CardTitle>
  </CardHeader>
  <CardContent>
    <MetricsChart />
  </CardContent>
</Card>
```

### State Management

#### Zustand Store Structure

```tsx
// ✅ Good - Organized Zustand store
interface AuthState {
  // State
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean

  // Actions
  login: (credentials: Credentials) => Promise<void>
  logout: () => void
  refreshToken: () => Promise<void>

  // Computed values
  userRole: string | null
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isLoading: false,

  // Actions
  login: async credentials => {
    set({ isLoading: true })
    try {
      const user = await authAPI.login(credentials)
      set({ user, isAuthenticated: true, isLoading: false })
    } catch (error) {
      set({ isLoading: false })
      throw error
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
    authAPI.logout()
  },

  refreshToken: async () => {
    try {
      const user = await authAPI.refreshToken()
      set({ user })
    } catch (error) {
      set({ user: null, isAuthenticated: false })
      throw error
    }
  },

  // Computed values
  get userRole() {
    return get().user?.role ?? null
  },
}))
```

## 🔍 Code Review Guidelines

### What to Look For

**Functionality**

- [ ] Code works as intended
- [ ] Edge cases are handled
- [ ] Error handling is comprehensive
- [ ] Performance implications considered

**Code Quality**

- [ ] Follows TypeScript best practices
- [ ] Consistent with existing codebase
- [ ] Proper error handling
- [ ] No console.log statements in production code

**Testing**

- [ ] Unit tests cover new functionality
- [ ] E2E tests cover user workflows
- [ ] Tests are meaningful and not just for coverage

**Security**

- [ ] Input validation present
- [ ] No hardcoded secrets
- [ ] Proper authentication checks
- [ ] XSS prevention measures

**Performance**

- [ ] No unnecessary re-renders
- [ ] Proper memoization where needed
- [ ] Bundle size impact considered
- [ ] Images optimized
