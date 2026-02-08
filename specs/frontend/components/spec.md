# Frontend Component Specifications

## Component Architecture Overview

All components follow Next.js App Router conventions with Server Components as default and Client Components only when interactivity is required. All styling uses Tailwind CSS classes exclusively.

## Core Components

### TaskCard Component
- **Responsibility**: Display individual task information with action controls
- **Props**: task object (id, title, description, completed, createdAt), callbacks (toggle, edit, delete)
- **Visual Behavior**: Clean card layout with clear visual distinction for completed tasks, hover effects on interactive elements
- **Tailwind Usage**: Card styling with shadow, padding, and responsive layout; completion state indicated through opacity/text decoration
- **Component Type**: Client Component (requires interactivity for completion toggle)

### TaskForm Component
- **Responsibility**: Handle task creation and editing functionality
- **Props**: initialData (optional for editing), onSubmit callback, onCancel callback, isLoading boolean
- **Visual Behavior**: Collapsible/expansible form with validation feedback, loading states, and clear submit/cancel buttons
- **Tailwind Usage**: Form layout with proper spacing, input styling, and responsive grid
- **Component Type**: Client Component (form handling and state management required)

### Navbar Component
- **Responsibility**: Provide consistent navigation across all pages with user context
- **Props**: user object (optional when not authenticated), onLogout callback
- **Visual Behavior**: Fixed header with logo, navigation links, and user menu that adapts based on authentication state
- **Tailwind Usage**: Flexbox layout, responsive design with hamburger menu on mobile
- **Component Type**: Client Component (user context and logout functionality)

### LoadingSpinner Component
- **Responsibility**: Provide consistent loading state visualization
- **Props**: size (small, medium, large), color variant
- **Visual Behavior**: Animated spinner with appropriate size and color for context
- **Tailwind Usage**: Animated classes with duration and easing properties
- **Component Type**: Server Component (purely visual, no interactivity)

## Authentication Components

### LoginForm Component
- **Responsibility**: Handle user authentication with email/password
- **Props**: onLogin callback, isLoading boolean, error string
- **Visual Behavior**: Clean form with email and password fields, submit button, and error messaging
- **Tailwind Usage**: Form styling with proper spacing, input variants, and error state styling
- **Component Type**: Client Component (form state and submission handling)

### SignupForm Component
- **Responsibility**: Handle new user registration
- **Props**: onSignup callback, isLoading boolean, error string
- **Visual Behavior**: Extended form with email, password, and confirm password fields
- **Tailwind Usage**: Multi-field form layout with validation indicators
- **Component Type**: Client Component (form state and validation required)

### AuthProvider Component
- **Responsibility**: Manage authentication state throughout the application
- **Props**: children nodes
- **Visual Behavior**: Invisible wrapper that provides context to child components
- **Tailwind Usage**: No visual styling required
- **Component Type**: Client Component (state management required)

## Layout Components

### PageLayout Component
- **Responsibility**: Provide consistent page structure with header and main content area
- **Props**: children nodes, title string, showNavbar boolean
- **Visual Behavior**: Responsive layout with sidebar navigation on desktop, collapsed on mobile
- **Tailwind Usage**: Grid or flexbox layout with responsive breakpoints
- **Component Type**: Server Component (structure and composition)

### Container Component
- **Responsibility**: Provide consistent content width and padding
- **Props**: children nodes, maxWidth variant, padding variant
- **Visual Behavior**: Centered content with appropriate maximum width and spacing
- **Tailwind Usage**: Width constraints and padding utilities
- **Component Type**: Server Component (layout structure)

## Utility Components

### Modal Component
- **Responsibility**: Display overlay content with backdrop and close functionality
- **Props**: isOpen boolean, onClose callback, children nodes, title string
- **Visual Behavior**: Centered modal with backdrop overlay and smooth animations
- **Tailwind Usage**: Fixed positioning, backdrop filters, and transition effects
- **Component Type**: Client Component (visibility state and event handling)

### Alert Component
- **Responsibility**: Display important messages with appropriate severity styling
- **Props**: type (success, error, warning, info), message string, closable boolean
- **Visual Behavior**: Noticeable banner with appropriate colors and icons for severity
- **Tailwind Usage**: Color variants and icon integration
- **Component Type**: Server Component (visual presentation)

### EmptyState Component
- **Responsibility**: Display helpful message when no content is available
- **Props**: title string, description string, actionText string, onAction callback
- **Visual Behavior**: Centered content with icon, descriptive text, and call-to-action
- **Tailwind Usage**: Flexbox centering and icon integration
- **Component Type**: Server Component (visual presentation)

## Component Interaction Patterns

### Server-Client Component Boundaries
- Server Components pass data down to Client Components as props
- Client Components emit events upward through callback functions
- Context providers wrap Client Components that need shared state
- Server Components handle initial data fetching and pass to Client Components

### Styling Consistency
- All components use Tailwind's design system (spacing, colors, typography)
- Component variants follow consistent naming conventions
- Responsive behavior implemented with Tailwind's breakpoint modifiers
- Dark mode support built-in using Tailwind's dark: modifier