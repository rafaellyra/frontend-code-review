# Research Platform Web Application

This repository contains the frontend web application for a research discovery platform.  
The application is built with **React + TypeScript** and organized around **domain-driven feature libraries**.

---

## Architectural Overview

The codebase follows a **domain-oriented structure**. Each major business domain lives in its own library under `libs/`.

### Domains

- **user** – Logged-in user, roles, preferences, and identity
- **authors** – Scientific authors and researcher profiles
- **documents** – Research outputs (articles, books, conference papers, etc.)
- **organizations** – Institutions such as universities and research centers

Each domain is treated as an independent feature area with clearly defined boundaries.

---
### Folder Structure

```
apps/
web/
src/
app/ # App shell, routing, providers
pages/ # Page-level components
shared/ # Cross-domain utilities and UI primitives

libs/
user/
authors/
documents/
organizations/
```

### Library Structure

Each library follows the same internal structure:

```
libs/<domain>/
src/
api/ # API clients and request contracts
components/ # Domain-specific UI components
hooks/ # React hooks encapsulating domain logic
types/ # Domain models and type definitions
utils/ # Domain-specific helpers
index.ts # Public exports only
```

Consistency across domains is intentional and enforced.

---

## Domain Boundaries (Very Important)

To keep the system scalable and maintainable, **domain boundaries must be respected**.

### Rules

✅ A domain **may**:
- Import from `apps/web/src/shared`
- Use primitive IDs (e.g. `authorId`, `organizationId`) to reference other domains

❌ A domain **must NOT**:
- Import directly from another domain library
- Access another domain’s internal types, hooks, or components

Example:
```ts
// ✅ allowed
Document {
  authorIds: string[];
}

// ❌ not allowed
import { Author } from "@/libs/authors";
```
Cross-domain composition happens at the application layer, not inside libraries.


## Code Style & Conventions
### General
- Use TypeScript strictly (no any)
- Prefer explicit types at domain boundaries
- Use named exports
- Keep files small and focused

### React
- Use function components and hooks
- Prefer controlled components
- Avoid logic-heavy JSX
- Keep side effects inside hooks

### Naming

- camelCase for variables and functions
- PascalCase for components and types
- File names match their primary export

## Accessibility

Accessibility is a first-class concern.
Minimum expectations:

- All inputs have associated labels
- Interactive elements are keyboard accessible
- Avoid clickable non-semantic elements (div, li) without proper roles
- Loading, empty, and error states are communicated clearly