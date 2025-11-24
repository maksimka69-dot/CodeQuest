# Programmer Simulator Game - Code Master

## Overview

This is an interactive coding game called "Код Мастер" (Code Master) that teaches programming through gamified challenges. Players solve coding problems, earn experience points (XP) and coins, level up, and progress through increasingly difficult challenges. The game features a code editor interface where users write JavaScript functions to pass test cases, with real-time feedback and a progression system similar to coding education platforms like CodeCombat.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Path aliases configured (`@/`, `@shared/`, `@assets/`) for clean imports

**UI Component System**
- Shadcn UI component library with Radix UI primitives for accessible, headless components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system supporting light/dark modes with CSS variables
- Gaming-focused design with monospace fonts (JetBrains Mono, Fira Code) for code elements
- Design guidelines emphasizing bold, energetic layouts inspired by coding games

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local state with React hooks for component-level state
- LocalStorage for persisting player ID client-side

**Key Features**
- Code editor interface using textarea with monospace font styling
- Real-time test execution and validation
- Progress tracking with XP bars and level-up animations
- Challenge cards displaying difficulty, rewards, and completion status
- Responsive design with mobile considerations

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Dual-mode setup: development (with Vite middleware) and production (serving static files)
- RESTful API design for player, challenge, and progress operations

**Code Execution Security**
- Isolated VM (isolated-vm) for secure server-side code evaluation
- Memory-limited sandboxed execution (8MB limit)
- Protection against malicious code execution
- Test case validation with input/output comparison

**API Endpoints**
- `/api/players` - Player CRUD operations (create, get by ID/username)
- `/api/challenges` - Challenge listing and retrieval (solutions excluded from client responses)
- `/api/progress` - Player progress tracking and updates
- `/api/submit` - Code submission and test execution

**Storage Layer**
- In-memory storage implementation (MemStorage) for development
- Interface-based design (IStorage) allowing easy database swap
- Drizzle ORM configured for PostgreSQL (prepared for production database)
- Schema defined with player progression, challenges, and completion tracking

### Data Storage Solutions

**Current Implementation**
- In-memory Map-based storage for rapid development
- Pre-seeded challenges with Russian-language content

**Production-Ready Setup**
- Drizzle ORM with PostgreSQL dialect configured
- Schema includes:
  - `players` table: id, username, level, xp, coins, createdAt
  - `challenges` table: id, title, description, difficulty, rewards, test cases, solutions
  - `progress` table: player-challenge relationship, completion status, attempts, best time
- Neon Database serverless PostgreSQL configured via DATABASE_URL
- Zod schemas for runtime validation using drizzle-zod

### Authentication and Authorization

**Current Implementation**
- Simple username-based player identification
- Client-side localStorage for player ID persistence
- No authentication layer (suitable for educational/demo purposes)

**Design Considerations**
- Player records created on first username submission
- Session management ready via connect-pg-simple (PostgreSQL session store)
- Architecture supports future OAuth or session-based auth implementation

### External Dependencies

**Database**
- Neon Database serverless PostgreSQL (@neondatabase/serverless)
- Connection pooling and serverless-optimized queries

**UI Libraries**
- Radix UI primitives for 25+ accessible components
- Lucide React for consistent iconography
- Embla Carousel for interactive carousels
- date-fns for date manipulation

**Development Tools**
- Replit-specific plugins (vite-plugin-cartographer, vite-plugin-dev-banner, vite-plugin-runtime-error-modal)
- ESBuild for fast production builds
- PostCSS with Autoprefixer for CSS processing

**Code Execution**
- isolated-vm for secure JavaScript sandboxing
- Server-side validation before client-side display

**Type Safety & Validation**
- Zod for schema validation
- React Hook Form with @hookform/resolvers for form handling
- TypeScript strict mode enabled across the stack