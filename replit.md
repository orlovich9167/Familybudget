# Family Budget Management System

## Overview

This is a family budget management application built as a full-stack web application. The system allows users to track income and expenses, categorize transactions, and visualize financial data through charts and summaries. The application uses a modern tech stack with React on the frontend, Express on the backend, and is designed to work with PostgreSQL through Drizzle ORM (currently using in-memory storage for development).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component System**
- shadcn/ui component library (New York style variant) with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Design inspiration from Linear, Notion, and modern fintech dashboards
- Typography: Inter font for UI, JetBrains Mono for numerical data
- Responsive layout with mobile-first approach (breakpoint at 768px)

**State Management**
- TanStack Query (React Query) for server state management
- React Hook Form with Zod validation for form handling
- Local component state using React hooks

**Data Visualization**
- Recharts library for pie charts (category breakdown) and line charts (trends)
- Custom chart components wrapping Recharts primitives

**Design System Principles**
- 3-column grid layout on desktop for dashboard
- Spacing scale based on Tailwind units (2, 4, 6, 8, 12, 16)
- Color system using HSL CSS variables with light/dark mode support
- Consistent component hierarchy with defined typography scales

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- ESM module system (type: "module")
- Custom middleware for request logging with response time tracking

**API Design**
- RESTful API endpoints under `/api` prefix
- Transaction endpoints: GET all, GET single, POST create, DELETE remove
- JSON request/response format
- Zod schema validation for incoming data

**Data Layer**
- Storage abstraction through `IStorage` interface
- Current implementation: `MemStorage` (in-memory Map-based storage)
- Designed for easy migration to database-backed storage
- Transaction model with fields: id, type, amount, category, description, date

**Development Features**
- Vite middleware integration for HMR in development
- Separate build process for client and server
- Runtime error overlay plugin for development
- Replit-specific plugins (cartographer, dev-banner) when in Replit environment

### Data Storage Solutions

**Current Implementation**
- In-memory storage using JavaScript Map for rapid prototyping
- UUID-based transaction IDs using Node.js crypto module
- No persistence between server restarts

**Planned Database Architecture**
- PostgreSQL database through Neon serverless driver (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries
- Schema definition in `shared/schema.ts` using Drizzle's pgTable
- Migration support through drizzle-kit
- Connection pooling through Neon serverless

**Database Schema**
- `transactions` table with columns:
  - id (varchar, UUID primary key)
  - type (text enum: "income" or "expense")
  - amount (decimal with precision 10, scale 2)
  - category (text)
  - description (text)
  - date (timestamp with default to current time)

### External Dependencies

**Core Runtime Dependencies**
- @neondatabase/serverless: PostgreSQL serverless driver for Neon database
- drizzle-orm: TypeScript ORM for database operations
- drizzle-zod: Integration between Drizzle schemas and Zod validation
- express: Web server framework
- zod & zod-validation-error: Schema validation and error formatting

**Frontend Libraries**
- @tanstack/react-query: Server state management and caching
- react-hook-form: Form state management
- @hookform/resolvers: Integration with Zod for form validation
- recharts: Chart rendering library
- date-fns: Date formatting and manipulation with Russian locale support
- wouter: Lightweight routing
- lucide-react: Icon library

**UI Component Libraries (Radix UI)**
- Complete set of unstyled, accessible UI primitives including:
  - Dialog, Popover, Select, Dropdown Menu
  - Accordion, Tabs, Toast notifications
  - Form controls (Checkbox, Radio Group, Switch, Slider)
  - Navigation components (Navigation Menu, Menubar)

**Development Tools**
- TypeScript: Type safety across the stack
- Vite: Frontend build tool with React plugin
- tsx: TypeScript execution for development server
- esbuild: Production server bundling
- drizzle-kit: Database migration management
- Replit-specific development plugins

**Styling & Utilities**
- tailwindcss: Utility-first CSS framework
- tailwind-merge & clsx: Conditional class name utilities
- class-variance-authority: Component variant management
- PostCSS with Autoprefixer: CSS processing

**Predefined Categories**
- Expense categories: Food, Transport, Utilities, Entertainment, Health, Education, Shopping, Other
- Income categories: Salary, Freelance, Investment, Gift, Other
- Each category includes icon references from Lucide icon set
- Categories stored in shared schema for consistency between client and server

**Session Management**
- Currently no authentication implemented
- connect-pg-simple package included for future PostgreSQL session store integration