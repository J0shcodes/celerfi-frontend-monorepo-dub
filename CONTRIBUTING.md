# Contributing to CelerFi Platform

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

- **Node.js** 18.17.0+ installed
- **pnpm** 8.0.0+ installed
- **Git** configured with your name and email
- **VS Code** with recommended extensions (optional but recommended)

### Initial Setup

```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/celerfi-platform.git
cd celerfi-platform

# Add upstream remote
git remote add upstream https://github.com/celerfi/platform.git

# Install dependencies
pnpm install

# Set up Git hooks
pnpm prepare

# Create your development branch
git checkout -b feature/your-feature-name
```

### VS Code Setup

Install recommended extensions:

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Language support
- **Tailwind CSS IntelliSense** - CSS utilities
- **Playwright Test** - E2E testing
- **GitLens** - Git integration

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
5. **Push to your fork** and create a pull request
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

### React Component Guidelines

#### Component Structure

```tsx
// ✅ Good component structure
import type { ReactNode } from "react"
import { useState, useEffect } from "react"
import { Button } from "@celerfi/ui"
import type { User } from "@celerfi/types"

interface DashboardProps {
  user: User
  children?: ReactNode
  onUserUpdate?: (user: User) => void
}

export default function Dashboard({
  user,
  children,
  onUserUpdate,
}: DashboardProps) {
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Effect logic
  }, [user.id])

  const handleUpdate = async () => {
    setLoading(true)
    try {
      // Update logic
      onUserUpdate?.(updatedUser)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Welcome, {user.email}</h1>
      </header>

      <main className="dashboard-content">{children}</main>

      <Button
        onClick={handleUpdate}
        disabled={loading}
        data-testid="update-button"
      >
        {loading ? "Updating..." : "Update Profile"}
      </Button>
    </div>
  )
}
```

#### Hooks Guidelines

```tsx
// ✅ Good - Custom hook with proper dependencies
export function useRPCMetrics(chainId: string) {
  const { data, error, isLoading } = useQuery({
    queryKey: ["rpc-metrics", chainId],
    queryFn: () => rpcClient.getMetrics(chainId),
    refetchInterval: 5000,
    enabled: Boolean(chainId),
  })

  return {
    metrics: data,
    error,
    isLoading,
  }
}

// ❌ Bad - Missing dependencies
useEffect(() => {
  fetchData(user.id)
}, []) // Missing user.id dependency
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

### API Integration Guidelines

#### Error Handling

```tsx
// ✅ Good - Comprehensive error handling
export async function fetchUserProfile(userId: string): Promise<User> {
  try {
    const response = await apiClient.get(`/users/${userId}`)

    if (!response.ok) {
      throw new APIError(`Failed to fetch user: ${response.status}`, {
        status: response.status,
        userId,
      })
    }

    const data = await response.json()
    return userSchema.parse(data) // Validate with Zod
  } catch (error) {
    if (error instanceof APIError) {
      throw error
    }

    throw new APIError("Network error occurred", {
      originalError: error,
      userId,
    })
  }
}

// ✅ Good - Using in components with React Query
function UserProfile({ userId }: { userId: string }) {
  const {
    data: user,
    error,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUserProfile(userId),
    retry: (failureCount, error) => {
      // Don't retry on 404s
      return (
        error instanceof APIError && error.status !== 404 && failureCount < 3
      )
    },
  })

  if (isLoading) return <UserProfileSkeleton />
  if (error) return <ErrorMessage error={error} onRetry={refetch} />
  if (!user) return <UserNotFound userId={userId} />

  return <UserDetails user={user} />
}
```

#### Form Handling

```tsx
// ✅ Good - Form with validation
const schema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["admin", "user", "developer"]),
})

type FormData = z.infer<typeof schema>

export function UserForm({
  onSubmit,
}: {
  onSubmit: (data: FormData) => Promise<void>
}) {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: "",
      role: "user",
    },
  })

  const handleSubmit = async (data: FormData) => {
    try {
      await onSubmit(data)
      form.reset()
      toast.success("User created successfully")
    } catch (error) {
      toast.error("Failed to create user")
    }
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <Input {...field} type="email" data-testid="email-input" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Creating..." : "Create User"}
      </Button>
    </form>
  )
}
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

### Scopes

Use the app or package name as the scope:

- **main-platform**: Main website changes
- **rpc-dashboard**: RPC dashboard changes
- **ui**: UI component library changes
- **auth**: Authentication package changes
- **api-client**: API client changes
- **types**: Type definition changes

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

1. **Sync with upstream**:

   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

2. **Run quality checks**:

   ```bash
   pnpm lint
   pnpm type-check
   pnpm test
   pnpm build
   ```

3. **Test your changes** thoroughly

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
apps/service-dashboard/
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

#### React Query Integration

```tsx
// ✅ Good - React Query with proper keys and error handling
export function useRPCMetrics(chainId: string, interval = 5000) {
  return useQuery({
    queryKey: ["rpc-metrics", chainId],
    queryFn: async () => {
      const metrics = await rpcClient.getMetrics(chainId)
      return metricsSchema.parse(metrics) // Validate response
    },
    refetchInterval: interval,
    enabled: Boolean(chainId),
    staleTime: 30000, // Consider data stale after 30 seconds
    retry: (failureCount, error) => {
      // Don't retry on client errors
      if (
        error instanceof APIError &&
        error.status >= 400 &&
        error.status < 500
      ) {
        return false
      }
      return failureCount < 3
    },
  })
}

// Mutation with optimistic updates
export function useUpdateUserProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateUserProfile,
    onMutate: async newProfile => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["user-profile"] })

      // Snapshot previous value
      const previousProfile = queryClient.getQueryData(["user-profile"])

      // Optimistically update
      queryClient.setQueryData(["user-profile"], newProfile)

      return { previousProfile }
    },
    onError: (err, newProfile, context) => {
      // Rollback on error
      if (context?.previousProfile) {
        queryClient.setQueryData(["user-profile"], context.previousProfile)
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ["user-profile"] })
    },
  })
}
```

## ⚡ Performance Guidelines

### Bundle Optimization

```tsx
// ✅ Good - Dynamic imports for code splitting
const HeavyChart = lazy(() => import("./HeavyChart"))
const AdminPanel = lazy(() => import("./AdminPanel"))

function Dashboard() {
  const [showChart, setShowChart] = useState(false)
  const { isAdmin } = useAuth()

  return (
    <div>
      <DashboardHeader />

      {showChart && (
        <Suspense fallback={<ChartSkeleton />}>
          <HeavyChart />
        </Suspense>
      )}

      {isAdmin && (
        <Suspense fallback={<div>Loading admin panel...</div>}>
          <AdminPanel />
        </Suspense>
      )}
    </div>
  )
}
```

### Image Optimization

```tsx
// ✅ Good - Optimized images with Next.js
import Image from "next/image"

function UserAvatar({ user }: { user: User }) {
  return (
    <Image
      src={user.avatarUrl}
      alt={`${user.name}'s avatar`}
      width={40}
      height={40}
      className="rounded-full"
      priority={false} // Don't prioritize unless above the fold
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
    />
  )
}
```

### Performance Monitoring

```tsx
// ✅ Good - Performance monitoring
import { getCLS, getFID, getFCP, getLCP, getTTFB } from "web-vitals"

function sendToAnalytics({ name, value, id }: Metric) {
  // Send to your analytics provider
  analytics.track("Web Vital", {
    metric_name: name,
    metric_value: value,
    metric_id: id,
  })
}

// Monitor Core Web Vitals
getCLS(sendToAnalytics)
getFID(sendToAnalytics)
getFCP(sendToAnalytics)
getLCP(sendToAnalytics)
getTTFB(sendToAnalytics)
```

## 🔒 Security Guidelines

### Authentication & Authorization

```tsx
// ✅ Good - Secure route protection
function ProtectedRoute({
  children,
  requiredRole,
}: {
  children: React.ReactNode
  requiredRole?: UserRole
}) {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <AuthLoadingSkeleton />
  }

  if (!isAuthenticated) {
    redirect("/login")
    return null
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <UnauthorizedAccess />
  }

  return <>{children}</>
}

// Usage in layout
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminDashboard>{children}</AdminDashboard>
    </ProtectedRoute>
  )
}
```

### Input Sanitization

```tsx
// ✅ Good - Input validation and sanitization
import DOMPurify from "isomorphic-dompurify"
import { z } from "zod"

const userInputSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-zA-Z\s]+$/, "Only letters and spaces allowed"),
  email: z.string().email(),
  bio: z.string().max(500),
})

function UserProfileForm() {
  const form = useForm<z.infer<typeof userInputSchema>>({
    resolver: zodResolver(userInputSchema),
  })

  const handleSubmit = (data: z.infer<typeof userInputSchema>) => {
    // Sanitize HTML content
    const sanitizedData = {
      ...data,
      bio: DOMPurify.sanitize(data.bio),
    }

    // Submit sanitized data
    submitUserProfile(sanitizedData)
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)}>{/* Form fields */}</form>
  )
}
```

### Environment Variables

```tsx
// ✅ Good - Environment variable validation
import { z } from "zod"

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url(),
  NEXT_PUBLIC_WS_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
})

export const env = envSchema.parse(process.env)

// ❌ Bad - Direct process.env usage without validation
const API_URL = process.env.NEXT_PUBLIC_API_URL // Could be undefined
```

## 📚 Documentation Guidelines

### Code Documentation

````tsx
/**
 * Hook for managing RPC metrics data with real-time updates
 *
 * @param chainId - The blockchain network identifier
 * @param interval - Refresh interval in milliseconds (default: 5000)
 * @returns Object containing metrics data, loading state, and error
 *
 * @example
 * ```tsx
 * function RPCDashboard() {
 *   const { metrics, isLoading, error } = useRPCMetrics('ethereum', 10000);
 *
 *   if (isLoading) return <Skeleton />;
 *   if (error) return <ErrorMessage />;
 *
 *   return <MetricsChart data={metrics} />;
 * }
 * ```
 */
export function useRPCMetrics(chainId: string, interval = 5000) {
  // Implementation...
}
````

### API Documentation

````tsx
/**
 * RPC API Client for blockchain network operations
 */
export class RPCClient {
  /**
   * Retrieves real-time metrics for a specific blockchain network
   *
   * @param chainId - Network identifier (e.g., 'ethereum', 'polygon')
   * @returns Promise resolving to current network metrics
   *
   * @throws {APIError} When network request fails or returns invalid data
   * @throws {ValidationError} When response doesn't match expected schema
   *
   * @example
   * ```typescript
   * const rpc = new RPCClient({ apiKey: 'your-key' });
   * const metrics = await rpc.getMetrics('ethereum');
   * console.log(`RPS: ${metrics.requestsPerSecond}`);
   * ```
   */
  async getMetrics(chainId: string): Promise<RPCMetrics> {
    // Implementation...
  }
}
````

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

### Review Feedback

**Constructive Feedback**

```markdown
// ✅ Good feedback
Consider using `useMemo` here to avoid recalculating expensive operations on every render:

\`\`\`tsx
const expensiveValue = useMemo(() => {
return heavyCalculation(data);
}, [data]);
\`\`\`

This will improve performance when `data` hasn't changed.
```

```markdown
// ❌ Poor feedback  
This is wrong.
```

**Approval Guidelines**

- **Approve**: Code meets standards and works correctly
- **Request Changes**: Issues that must be fixed before merge
- **Comment**: Suggestions for improvement (non-blocking)

## 🚀 Release Process

### Version Numbering

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes
- **MINOR**: New features (backwards compatible)
- **PATCH**: Bug fixes (backwards compatible)

### Changelog

All notable changes are documented in [CHANGELOG.md](./CHANGELOG.md) following [Keep a Changelog](https://keepachangelog.com/) format.

```markdown
## [1.2.0] - 2024-01-15

### Added

- New RPC metrics visualization in dashboard
- Cross-service navigation component
- Support for Polygon network

### Fixed

- Authentication redirect loop in Safari
- Memory leak in chart components

### Changed

- Updated API client to v2.0
- Improved error handling across all services

### Deprecated

- Legacy authentication method (will be removed in v2.0)
```

## 🤝 Getting Help

- **Slack**: #frontend-team channel
- **Documentation**: [Internal Wiki](https://wiki.celerfi.internal)
- **Office Hours**: Fridays 2-4 PM EST
- **Code Reviews**: Tag @frontend-leads for urgent reviews

## 🎉 Recognition

We appreciate all contributions! Contributors will be:

- **Mentioned** in release notes
- **Featured** in team updates
- **Eligible** for quarterly recognition awards
- **Invited** to technical talks and workshops

---

Thank you for contributing to CelerFi! Your efforts help build the future of Web3 infrastructure. 🚀 => {
expect(screen.getByText('test@celerfi.com')).toBeInTheDocument();
expect(screen.getByText('developer')).toBeInTheDocument();
});

    expect(mockFetchUserProfile).toHaveBeenCalledWith('123');

});

it('displays error message when fetch fails', async () => {
mockFetchUserProfile.mockRejectedValue(new Error('Network error'));

    renderWithProviders(<UserProfile userId="123" />);

    await waitFor(() => {
      expect(screen.getByText(/error occurred/i)).toBeInTheDocument();
    });

    const retryButton = screen.getByRole('button', { name: /retry/i });
    await userEvent.click(retryButton);

    expect(mockFetchUserProfile).toHaveBeenCalledTimes(2);

});
});

````

#### Hook Testing
```tsx
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi } from 'vitest';

import { useRPCMetrics } from './useRPCMetrics';
import * as rpcClient from '@celerfi/api-client/rpc';

vi.mock('@celerfi/api-client/rpc');
const mockRPCClient = vi.mocked(rpcClient);

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

describe('useRPCMetrics', () => {
  it('fetches metrics for given chain', async () => {
    const mockMetrics = { requestsPerSecond: 100, averageLatency: 50 };
    mockRPCClient.getMetrics.mockResolvedValue(mockMetrics);

    const { result } = renderHook(
      () => useRPCMetrics('ethereum'),
      { wrapper: createWrapper() }
    );

    expect(result.current.isLoading).toBe(true);

    await waitFor(()
````
