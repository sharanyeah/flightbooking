# Backpack Travel Demo

## Overview

A responsive travel booking dashboard built with React that demonstrates Skyscanner's Backpack Design System. The application simulates a travel booking platform for flights, hotels, car rentals, and activities using dummy data. It features a modern card-based interface with filtering, search capabilities, and interactive booking flows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, built using Vite for fast development and optimized builds
- **UI Library**: Radix UI primitives with shadcn/ui components for consistent, accessible interface elements
- **Design System**: Inspired by Skyscanner's Backpack Design System with travel-focused UX patterns
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: React Query (@tanstack/react-query) for server state and local React state for UI interactions
- **Routing**: Wouter for lightweight client-side routing

### Component Architecture
- **Atomic Design**: Modular component structure with reusable UI primitives
- **Travel Components**: Specialized components like TravelCard, CategoryFilter, and FlightSearch
- **Layout System**: Responsive grid layouts using Tailwind's flexbox and grid utilities
- **Theme Support**: CSS variables with light/dark mode toggle capability

### Data Layer
- **Dummy Data**: Comprehensive travel data simulation in `shared/travel-data.ts` with 25+ flight routes, hotels, cars, and activities
- **Type Safety**: Full TypeScript coverage with shared interfaces for travel options and booking data
- **Search & Filtering**: Client-side filtering by category, destination, price, and provider

### Backend Architecture
- **Server Framework**: Express.js with TypeScript for API development
- **Database ORM**: Drizzle ORM configured for PostgreSQL with migration support
- **Database Provider**: Neon Database (serverless PostgreSQL) for production deployment
- **Development Setup**: Hot reloading with Vite integration and error overlay for development

### Authentication & Session Management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **User Schema**: Basic user model with username/password authentication structure
- **Security**: Prepared for secure authentication implementation with hashed passwords

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, TypeScript for component development
- **Build Tools**: Vite for development server and production builds, ESBuild for server bundling
- **Database**: Neon Database (serverless PostgreSQL), Drizzle ORM for database operations

### UI Component Library
- **Radix UI**: Complete set of primitives (Dialog, Popover, Select, etc.) for accessible components
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer for responsive design
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx and tailwind-merge for conditional styling, class-variance-authority for component variants

### Development & Deployment
- **Type Checking**: TypeScript with strict configuration for type safety
- **Development Tools**: @replit/vite-plugin-runtime-error-modal and @replit/vite-plugin-cartographer for Replit integration
- **Date Handling**: date-fns for date manipulation and formatting
- **Validation**: Zod with drizzle-zod for schema validation

### Additional Features
- **Search**: cmdk for command palette and search functionality
- **Carousels**: embla-carousel-react for image galleries and content carousels
- **Forms**: React Hook Form with Hookform resolvers for form management
- **Toast Notifications**: Built-in toast system for user feedback