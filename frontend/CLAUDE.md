# Frontend Development Guidelines

This file defines the specific rules and requirements for frontend development in the Hackathon Todo – Phase II project.

## Next.js App Router Rules

### Routing Structure
- Use the `app/` directory for all page routes
- Follow Next.js file-based routing conventions
- Implement loading states with React Suspense
- Use error boundaries for graceful error handling
- Implement proper metadata for SEO in each route segment

### Component Patterns
- Server Components by default unless interactivity required
- Client Components only when state, effects, or DOM manipulation needed
- Use 'use client' directive at the top of Client Components
- Leverage React Server Components for data fetching when possible
- Implement proper context providers for shared state

## Folder Conventions

### Directory Structure
- `app/` - Contains all route segments and page components
- `components/` - Reusable UI components
- `lib/` - Shared utilities and helper functions
- `hooks/` - Custom React hooks
- `types/` - TypeScript type definitions
- `styles/` - Tailwind configuration and global styles

### Component Organization
- Group related components in subdirectories
- Use barrel exports (index.ts) for component collections
- Separate presentational and container components
- Maintain consistent naming conventions

## Component Architecture

### Component Organization
- Organize components in the `components/` directory
- Create reusable UI components following DRY principles
- Use TypeScript interfaces for component props
- Implement proper prop drilling or context as needed
- Follow accessibility best practices (ARIA, semantic HTML)

### Page Structure
- Place pages in the `app/` directory following App Router structure
- Implement loading states with React Suspense
- Use error boundaries for graceful error handling
- Implement proper metadata for SEO
- Follow Next.js data fetching patterns

## UI Excellence Mode Requirements

### Visual Standards
- **NO PLAIN HTML**: Every element must be styled with Tailwind CSS
- **PREMIUM APPEARANCE**: All pages must look professionally designed
- **CONSISTENT STYLING**: Use Tailwind's design system consistently
- **CARD-BASED DESIGN**: Forms and content must be in styled cards/containers
- **PROPER SPACING**: Use Tailwind's spacing scale consistently
- **TYPOGRAPHY HIERARCHY**: Implement clear visual hierarchy with font sizes and weights
- **ALIGNMENT**: Ensure proper alignment across all elements

### Interactive Elements
- **HOVER STATES**: All buttons and interactive elements must have hover states
- **FOCUS STATES**: All interactive elements must have visible focus indicators
- **ACTIVE STATES**: Buttons must show pressed/active state
- **DISABLED STATES**: Disabled elements must be visually distinct
- **LOADING STATES**: Implement proper loading states with spinners
- **TRANSITIONS**: Use smooth transitions between states
- **TOUCH TARGETS**: Ensure minimum 44px touch targets for mobile

### Layout Requirements
- **GLOBAL NAVIGATION**: Every page must have consistent Navbar at top
- **FOOTER CONSISTENCY**: Include consistent footer on all pages
- **MAX-WIDTH CONTAINER**: Center content with max-width constraint
- **RESPONSIVE DESIGN**: Implement mobile, tablet, desktop layouts
- **PAGE TRANSITIONS**: Implement smooth transitions between pages
- **SUBTLE ANIMATIONS**: Add hover animations where appropriate

## Styling Requirements

### Tailwind Rules
- Use Tailwind CSS exclusively for styling
- No custom CSS files or global stylesheets
- Follow Tailwind's utility-first approach
- Use Tailwind's responsive design features
- Maintain consistent design system with Tailwind's defaults
- Configure Tailwind theme with project-specific colors and spacing
- Use Tailwind's dark mode support consistently
- Leverage Tailwind's plugin ecosystem appropriately
- Use Tailwind's pseudo-class variants (:hover, :focus, :active, :disabled)
- Implement smooth transitions with Tailwind's transition utilities

## API Integration

### Client-Side API Calls
- Use fetch API or axios for HTTP requests
- Implement proper error handling for API calls
- Handle loading states appropriately
- Include JWT tokens in Authorization headers
- Implement retry logic for failed requests

### Authentication Integration
- Integrate with Better Auth for authentication
- Store JWT tokens securely (preferably in httpOnly cookies)
- Handle authentication state globally
- Redirect unauthenticated users appropriately

## How Frontend Agents Should Read Specs

### Specification Priority
1. Review the main frontend spec in `specs/frontend/spec.md` for overall requirements
2. Consult component specs in `specs/frontend/components/spec.md` for implementation details
3. Follow authentication UX specs in `specs/frontend/auth/spec.md` for auth flows
4. Reference API interaction contracts in `specs/frontend/api/spec.md` for API integration
5. Adhere to guidelines in this CLAUDE.md file for technical implementation
6. Ensure UI Excellence Mode requirements are met in all implementations

### Implementation Approach
- Start with layout and structure before adding interactivity
- Implement Server Components first, then add Client Components as needed
- Follow the specified component responsibilities exactly
- Use Tailwind classes as specified in the component specs
- Ensure responsive behavior matches the requirements
- Apply UI Excellence Mode standards to every element
- Create premium, professional-looking interfaces

## Do's and Don'ts for Frontend Agents

### Do
- Follow the specified component architecture and types (Server vs Client)
- Use Tailwind CSS exclusively for styling
- Implement all specified authentication flows
- Handle loading and error states as specified
- Follow accessibility guidelines
- Maintain responsive design across all components
- Use TypeScript for all components with proper typing
- Implement proper error boundaries
- Apply UI Excellence Mode requirements to all pages and components
- Create visually polished, professional interfaces
- Implement proper hover, focus, and active states for all interactive elements
- Use consistent spacing, typography, and color schemes
- Ensure all forms are contained in styled cards or containers
- Apply smooth transitions and animations where appropriate

### Don't
- Create custom CSS files or override Tailwind defaults
- Implement authentication logic manually (use Better Auth)
- Mix Server and Client Components unnecessarily
- Ignore specified component responsibilities
- Skip responsive design requirements
- Add third-party styling libraries beyond Tailwind
- Hardcode values that should be configurable
- Ignore accessibility requirements
- Create plain HTML without proper Tailwind styling
- Skip UI Excellence Mode requirements
- Create unstyled or minimally styled interfaces
- Ignore interactive element states (hover, focus, active, disabled)
- Neglect global layout consistency (navbar, footer, container)

## Security Considerations

### Client-Side Security
- Never expose API keys or secrets in client code
- Validate user inputs before sending to backend
- Implement CSRF protection if needed
- Sanitize content displayed to users
- Use HTTPS for all API communications

### Data Handling
- Validate API responses before using data
- Implement proper error boundaries
- Handle edge cases and invalid data gracefully
- Protect against XSS attacks through proper escaping
- Implement proper session management

## Performance Optimization

### Bundle Optimization
- Use dynamic imports for code splitting
- Optimize images and assets
- Minimize third-party dependencies
- Implement lazy loading where appropriate
- Monitor bundle size regularly

### Rendering Optimization
- Use React.memo for expensive components
- Implement virtual scrolling for large lists
- Optimize component re-renders
- Use proper keys for lists
- Implement proper caching strategies

## Testing Requirements

### Frontend Testing
- Write unit tests for components
- Implement integration tests for critical flows
- Use testing libraries appropriate for React/Next.js
- Test responsive design and cross-browser compatibility
- Include accessibility testing

## Accessibility Standards

### WCAG Compliance
- Follow WCAG 2.1 AA guidelines
- Implement proper semantic HTML
- Use ARIA attributes where needed
- Ensure keyboard navigability
- Test with screen readers
- Maintain sufficient color contrast