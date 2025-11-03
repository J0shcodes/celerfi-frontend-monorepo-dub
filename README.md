# CelerFi Frontend Monorepo

<div align="center">

![CelerFi Logo](https://via.placeholder.com/300x120/6366f1/ffffff?text=CelerFi)

**Universal Multi-Chain Infrastructure Platform**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-blue)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-^4-38B2AC)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-10.11.1-orange)](https://pnpm.io/)
[![Turborepo](https://img.shields.io/badge/Turborepo-^2.5.6-red)](https://turbo.build/)

</div>

## 🚀 Overview

CelerFi is building the world's first **unified multi-chain infrastructure platform**, consolidating four essential Web3 services into a single, seamlessly integrated ecosystem. This monorepo contains all frontend applications and shared packages for the CelerFi platform.

### 🏗️ Architecture

```
CelerFi Platform Ecosystem
┌─────────────────────────────────────────────────────────────┐
│                    Frontend Monorepo                        │
├─────────────────────────────────────────────────────────────┤
│  🌐 Main Platform     │  📊 Developer Dashboard            │
│  (www.celerfi.network) │  (developer.celerfi.network)       │
├─────────────────────────────────────────────────────────────┤
│  🛡️ CelerFi Shield │   💰 CelerFi Portal                │
│  (shield.celerfi.network) │  (portal.celerfi.network)       │
├─────────────────────────────────────────────────────────────┤
```

## 🎯 Services

| Service                 | Domain                      | Description                    | Tech Stack                                    |
| ----------------------- | --------------------------- | ------------------------------ | --------------------------------------------- |
| **Main Platform**       | `www.celerfi.network`       | Marketing site & unified auth  | Next.js, React, Tailwind                      |
| **CelerFi Portal**      | `portal.celerfi.network`    | Web3 infrastructure platform   | Next.js, Wallet Integration                   |
| **CelerFi Shield**      | `shield.celerfi.network`    | Security monitoring & alerts   | Next.js, Real-time Updates                    |
| **Developer Dashboard** | `developer.celerfi.network` | API management & documentation | Next.js, Real-time Updates, Charts, Analytics |

## 🛠️ Tech Stack

### **Core Technologies**

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript 5.9+
- **Styling**: Tailwind CSS 4+
- **Package Manager**: pnpm 10+
- **Monorepo**: Turborepo

### **State & Data**

- **State Management**: Zustand
- **Server State**: TanStack Query (React Query)
<!-- - **Forms**: React Hook Form + Zod validation -->

### **UI & Design**

- **Components**: Radix UI primitives + custom components
- **Icons**: Lucide React
- **Charts**: Recharts
<!-- - **Animation**: Framer Motion -->

### **Development Tools**

- **Linting**: ESLint + TypeScript ESLint
- **Formatting**: Prettier + Tailwind plugin
- **Testing**: Vitest + React Testing Library + Playwright
- **Git Hooks**: Husky + lint-staged

## 🏁 Quick Start

### Prerequisites

Ensure you have the following installed:

- **Node.js** 18.17.0 or higher ([Download](https://nodejs.org/))
- **pnpm** 8.0.0 or higher
- **Git** latest version

```bash
# Check versions
node --version  # Should be v18.17.0+
pnpm --version  # Should be 8.0.0+
```

### Installation

```bash
# Clone the repository
git clone https://github.com/dephalabs/celerfi-frontend-monorepo
cd celerfi-frontend-monorepo

# Install pnpm globally (if not already installed)
npm install -g pnpm

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local

# Run all services in development mode
pnpm dev
```

### 🌐 Development URLs

Once running, you can access the services at:

| Service             | URL                   | Port |
| ------------------- | --------------------- | ---- |
| Main Platform       | http://localhost:3000 | 3000 |
| Developer Dashboard | http://localhost:3001 | 3001 |
| CelerFi Portal      | http://localhost:3003 | 3002 |
| CelerFi Shield      | http://localhost:3004 | 3003 |

## 📁 Repository Structure

```
celerfi-platform/
├── apps/                           # Frontend applications
│   ├── main-platform/             # Main website & auth
│   ├── developer-console/         # RPC service interface, Developer tools & docs
│   ├── celerfi-portal/            # Portal service interface
│   ├── celerfi-shield/            # Shield security interface
│
├── packages/                      # Shared packages
│   ├── ui/                       # UI component library
│   ├── auth/                     # Authentication logic
│
├── libs/                         # Specialized libraries
│
├── e2e/                          # End-to-end tests
└── scripts/                      # Development scripts
```

## 🧪 Development

### Available Scripts

```bash
# Development
pnpm dev                            # Start all services
pnpm dev --filter=main              # Start specific app service
pnpm dev --filter=@celerfi/ui       # start specific package
pnpm build                          # Build all applications
pnpm build --filter=@celerfi/ui     # Build specific package

# Code Quality
pnpm lint                           # Lint and fix all code
pnpm lint:check                     # Check linting without fixing
pnpm format                         # Format code with Prettier
pnpm type-check                     # TypeScript type checking

# Testing
pnpm test                           # Run unit tests
pnpm test:watch                     # Run tests in watch mode
pnpm test:e2e                       # Run end-to-end tests
pnpm test:coverage                  # Run tests with coverage

# Package Management
pnpm clean                          # Clean build artifacts
pnpm update                         # Update dependencies
```

### Working with Packages

```bash
# Add dependency to specific app
pnpm add react-query --filter=developer-console

# Add dependency to root (workspace-wide)
pnpm add -w eslint

# Add shared package to an app
pnpm add @celerfi/ui --filter=main

# Run command in specific package
pnpm --filter=@celerfi/ui build
```

### Environment Variables

Each app requires environment variables. Copy `.env.example` to `.env.local` in each app directory and configure:

<!-- ```bash
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.celerfi.network
NEXT_PUBLIC_WS_BASE_URL=wss://ws.celerfi.network

# Service-specific endpoints
NEXT_PUBLIC_RPC_API_URL=https://api.celerfi.network/rpc
NEXT_PUBLIC_INDEXER_API_URL=https://api.celerfi.network/indexer
NEXT_PUBLIC_PORTAL_API_URL=https://api.celerfi.network/portal
NEXT_PUBLIC_SHIELD_API_URL=https://api.celerfi.network/shield

# Authentication
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
``` -->

## 🎨 UI Development

### Component Library

The `@celerfi/ui` package provides a comprehensive component library:

```tsx
import { Button, Card, DataTable } from "@celerfi/ui"

export function Dashboard() {
  return (
    <Card>
      <DataTable data={metrics} />
      <Button variant="primary">View Details</Button>
    </Card>
  )
}
```

### Service Theming

Each service has its own color theme:

```tsx
// Brand-specific colors are available in Tailwind
<div className="bg-brand-purple">RPC Service</div>
<div className="bg-brand-dark">Indexer</div>
```

### Adding New Components

```bash
# Create new component in UI package
cd packages/ui/src/components
mkdir MyComponent
touch MyComponent/index.ts MyComponent/MyComponent.tsx MyComponent/MyComponent.test.tsx

# Export from UI package
echo "export { MyComponent } from './MyComponent';" >> ../index.ts

# Use in any app
import { MyComponent } from '@celerfi/ui';
```

## 🔐 Authentication Flow

CelerFi uses a unified authentication system:

1. **User accesses any service** (e.g., `rpc.celerfi.network`)
2. **Redirect to main platform** (`www.celerfi.network/login`)
3. **User logs in** on main platform
4. **Redirect back** to intended service with session
5. **Cross-domain session** established across all services

<!-- ```tsx
// Using auth in components
import { useAuth } from "@celerfi/auth"

export function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth()

  if (!isAuthenticated) {
    return <LoginRedirect />
  }

  return <DashboardContent user={user} />
}
``` -->

<!-- ## 📊 API Integration

### API Clients

Each service has a dedicated API client:

```tsx
import { useRPCClient, usePortalClient } from "@celerfi/api-client"

export function RPCMetrics() {
  const rpc = useRPCClient()

  const { data: metrics } = useQuery({
    queryKey: ["rpc-metrics"],
    queryFn: () => rpc.getMetrics(),
  })

  return <MetricsChart data={metrics} />
}
``` -->

<!-- ### Cross-Service Communication

Services can share context and navigate between each other:

```tsx
import { useServiceNavigation } from "@celerfi/cross-domain"

export function BridgeTransaction() {
  const navigation = useServiceNavigation()

  const handleMonitorSecurity = (txHash: string) => {
    navigation.navigateToService("shield", "/monitor", {
      transactionHash: txHash,
      returnTo: "portal",
    })
  }
}
``` -->

## 🧪 Testing

### 🎯 Key Testing Priorities

1. Foundation Components (70% of effort)

   UI Component Library - Test all shared components thoroughly since they're used across services
   Authentication System - Critical for security and cross-service functionality
   API Clients - Test all service integrations and error handling
   Utility Functions - High value, easy to test pure functions

2. Cross-Service Integration (20% of effort)

   Authentication flows between services
   Navigation with context between subdomains
   State management across service boundaries
   Real-time data synchronization

3. End-to-End Workflows (10% of effort)

   Complete user journeys spanning multiple services
   Critical business flows (bridge transactions, security monitoring)
   Performance and accessibility testing

### 🔧 What to Test By Component Type

#### Components (packages/ui/)

- Rendering with different props
- User interactions (clicks, form inputs)
- Accessibility (keyboard navigation, screen readers)
- Edge cases (loading states, errors, empty data)

#### Hooks (packages/auth/, API clients)

- Success and error scenarios
- Loading states and race conditions
- Cleanup and memory management
- Real-time updates and WebSocket connections

#### Utilities (packages/utils/)

- Pure function behavior with various inputs
- Edge cases and error handling
- Type guards and validation functions
- Performance with large datasets

#### Pages & User Flows

- Authentication redirects between services
- Data loading and error states
- Form submissions and validations
- Cross-service navigation with context

### Unit Testing

```bash
# Run all tests
pnpm test

# Run tests for specific package
pnpm test --filter=@celerfi/ui

# Run tests in watch mode
pnpm test:watch
```

Example test:

```tsx
import { render, screen } from "@testing-library/react"
import { Button } from "./Button"

test("renders button with correct text", () => {
  render(<Button>Click me</Button>)
  expect(screen.getByRole("button")).toHaveTextContent("Click me")
})
```

### E2E Testing

```bash
# Run all E2E tests
pnpm test:e2e

# Run cross-service flow tests
pnpm test:e2e:flows

# Run tests in UI mode
pnpm test:e2e:ui
```

E2E tests cover:

- ✅ Authentication flows across services
- ✅ Cross-service navigation
- ✅ Complete user journeys
- ✅ Service-specific functionality

<!-- ## 📱 Browser Extension

The CelerFi browser extension provides real-time security monitoring:

```bash
# Build extension
pnpm build --filter=browser-extension

# Load in Chrome
# 1. Open chrome://extensions/
# 2. Enable Developer mode
# 3. Click "Load unpacked"
# 4. Select apps/browser-extension/dist
``` -->

## 🚀 Deployment

### Building for Production

```bash
# Build all applications
pnpm build

# Build specific application
pnpm build --filter=main

# Build all packages first, then apps
pnpm build:packages
pnpm build:apps
```

<!-- ### Environment-Specific Builds

```bash
# Staging build
NODE_ENV=staging pnpm build

# Production build
NODE_ENV=production pnpm build
``` -->

<!-- ### Docker Deployment

Each app includes a Dockerfile for containerized deployment:

```bash
# Build Docker image for specific app
docker build -f apps/main-platform/Dockerfile -t celerfi-main-platform .

# Run container
docker run -p 3000:3000 celerfi-main-platform
``` -->

## 📈 Performance

### Bundle Analysis

```bash
# Analyze bundle size
pnpm build --filter=main
cd apps/main
npm run analyze
```

### Performance Monitoring

- **Web Vitals** tracking built-in
- **Real User Monitoring** via analytics
- **Bundle size** monitoring in CI
- **Performance budgets** enforced

## 🔧 Troubleshooting

### Common Issues

**"Module not found" errors:**

```bash
# Clear cache and reinstall
pnpm clean
rm -rf node_modules
pnpm install
```

**TypeScript errors:**

```bash
# Check types across monorepo
pnpm type-check

# Rebuild type definitions
pnpm build:packages
```

<!-- **Port conflicts:**

```bash
# Kill processes on ports 3000-3005
lsof -ti:3000 | xargs kill -9
```

**Git hooks not running:**

```bash
# Reinstall Husky
pnpm exec husky install
chmod +x .husky/*
``` -->

### Development Tips

1. **Use workspace commands** - Always use `--filter` for package-specific commands
2. **Check type safety** - Run `pnpm type-check` frequently
3. **Test cross-service flows** - Use E2E tests for integration testing
4. **Monitor bundle sizes** - Keep an eye on application bundle sizes
5. **Follow naming conventions** - Use consistent naming across services

## 🤝 Contributing

Please read [CONTRIBUTING.md](https://github.com/dephalabs/celerfi-frontend-monorepo/blob/main/CONTRIBUTING.md) for detailed information on our development process, code standards, and how to submit contributions.

## 📄 License

This project is proprietary software. All rights reserved.

## 🆘 Support

- **Documentation**: [docs.celerfi.network](https://docs.celerfi.network)
- **Developer Chat**: [Discord](https://discord.com/invite/Ac2NCRQG)
- **Issues**: [GitHub Issues](https://github.com/dephalabs/celerfi-frontend-monorepo/issues)
<!-- - **Email**: dev-support@celerfi.network -->

---

<div align="center">
Built with ❤️ by the CelerFi team
</div>
