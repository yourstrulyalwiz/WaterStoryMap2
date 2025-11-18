# StoryMap - Universal Safely Managed Water

## Overview

StoryMap is an interactive data visualization application focused on global water access challenges. The application presents research findings from a Science study analyzing safely managed drinking water access across 135 low and middle-income countries. It combines household survey data with satellite-derived information and socioeconomic factors to provide comprehensive water access insights.

The application is designed as an immersive storytelling experience, drawing inspiration from ArcGIS StoryMaps and National Geographic interactive features. It presents complex water access data through engaging visuals, interactive maps, and narrative flow across multiple sections covering everything from global coverage gaps to policy implications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

**Frontend Architecture**
- React with TypeScript for the main application
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query for state management and data fetching
- Tailwind CSS for styling with custom design system
- shadcn/ui component library for consistent UI elements

**Component Structure**
- Modular section-based components (HeroSection, GlobalDataCoverage, SMDWCriteria, etc.)
- Reusable UI components following shadcn/ui patterns
- Interactive visualization components including maps and data displays
- Navigation system with scroll progress tracking and section jumping

**Design System**
- Custom color palette focused on water-themed blues and earth tones
- Typography hierarchy using Inter, Merriweather, and JetBrains Mono fonts
- Consistent spacing system based on Tailwind units
- Responsive design with mobile-first approach

**Backend Architecture**
- Express.js server for API endpoints and static file serving
- Modular route handling with dedicated storage interface
- Development-focused setup with hot module replacement
- In-memory storage implementation with extensible interface for future database integration

**Data Storage**
- Currently uses in-memory storage for development
- Drizzle ORM configured for PostgreSQL database integration
- Database schema defined in shared directory for type safety
- Migration system ready for production deployment

**Interactive Features**
- Leaflet integration for interactive mapping capabilities
- Country-specific data visualization and comparison tools
- Animated statistics and progress indicators
- Responsive navigation with section progress tracking

## External Dependencies

**UI and Styling**
- Radix UI primitives for accessible component foundation
- Tailwind CSS for utility-first styling approach
- Lucide React for consistent iconography
- Class Variance Authority for component variant management

**Data and State Management**
- TanStack React Query for server state management and caching
- React Hook Form with Zod validation for form handling
- Date-fns for date manipulation utilities

**Database and ORM**
- Drizzle ORM for type-safe database operations
- Neon Database serverless PostgreSQL for cloud hosting
- PostgreSQL as the primary database engine

**Development Tools**
- Vite with React plugin for fast development experience
- TypeScript for type safety across the application
- ESBuild for production bundling
- PostCSS with Autoprefixer for CSS processing

**Mapping and Visualization**
- Leaflet for interactive map functionality
- Custom chart components for data visualization
- SVG-based graphics for scalable data representations

**Fonts and Assets**
- Google Fonts (Inter, Merriweather) for typography
- Generated images stored in attached_assets directory
- Custom image optimization for web delivery