# Temple POS System

## Overview

This is a React-based Point of Sale (POS) system designed specifically for temple donation management. The application provides a modern, dark-themed interface for handling four types of donations: recurring donations, seva bookings, material donations, and custom donations. Built with TypeScript, the system features keyboard shortcuts for quick navigation and a mobile-responsive design using shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing with support for keyboard shortcuts
- **UI Framework**: shadcn/ui component library built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS variables for theming, defaulting to dark mode
- **State Management**: React Hook Form with Zod validation for form handling
- **Data Fetching**: TanStack Query for server state management and caching

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development Server**: Vite for fast development builds and hot module replacement
- **Build System**: ESBuild for production bundling with external package handling

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Session Storage**: PostgreSQL session store with connect-pg-simple

### Database Schema Design
- **Users Table**: Basic authentication with username/password
- **Donations Table**: Comprehensive donation tracking with polymorphic design supporting:
  - Recurring donations with amount and duration
  - Seva bookings with service type and dates
  - Material donations with items and quantities
  - Custom donations with flexible amounts
- **Audit Fields**: Transaction IDs, receipt numbers, and status tracking

### Authentication and Authorization
- **In-Memory Storage**: Development-focused user management with UUID generation
- **Session Management**: Express sessions with PostgreSQL backing store
- **Password Security**: Basic password storage (production would require hashing)

### Form Validation and Data Flow
- **Client-Side Validation**: Zod schemas for type-safe form validation
- **Shared Schemas**: Common validation logic between client and server
- **Error Handling**: Comprehensive error boundaries and user feedback
- **Success Flows**: Receipt generation and transaction confirmation

### User Experience Features
- **Keyboard Navigation**: Number key shortcuts (1-4) for donation type selection
- **Accessibility**: ARIA labels and semantic HTML structure
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Loading States**: Visual feedback during payment processing
- **Toast Notifications**: User feedback for actions and errors

### Payment Integration
- **Mock Payment System**: Simulated Razorpay integration for development
- **Transaction Tracking**: Unique transaction ID generation and receipt numbers
- **Payment Flow**: Three-second simulated processing with success confirmation

## External Dependencies

### UI and Styling
- **@radix-ui/react-***: Comprehensive component primitives for accessibility
- **tailwindcss**: Utility-first CSS framework with custom design system
- **class-variance-authority**: Type-safe component variant management
- **lucide-react**: Consistent icon library with tree-shaking support

### Database and ORM
- **drizzle-orm**: Type-safe SQL query builder with PostgreSQL support
- **@neondatabase/serverless**: Serverless PostgreSQL connection driver
- **drizzle-zod**: Automatic Zod schema generation from database schemas

### Form Management
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Zod integration for form validation
- **zod**: Runtime type validation and schema definition

### Development Tools
- **vite**: Fast build tool with HMR and TypeScript support
- **@vitejs/plugin-react**: React support for Vite development
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast JavaScript bundler for production builds

### Routing and State
- **wouter**: Lightweight React router with hooks-based API
- **@tanstack/react-query**: Server state management with caching and synchronization

### Utilities
- **date-fns**: Modern date utility library for formatting and manipulation
- **clsx**: Conditional className utility for dynamic styling
- **nanoid**: URL-safe unique ID generator for client-side operations