# Todo App Frontend

This is the frontend implementation of the Todo App, built with Next.js 16+, TypeScript, and Tailwind CSS.

## Features

- User authentication (login/signup)
- Task management (create, read, update, delete)
- Task completion tracking
- Responsive design for all device sizes
- Modern UI with Tailwind CSS
- TypeScript for type safety

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom built with Tailwind CSS
- **State Management**: React Hooks and Context API
- **API Communication**: Built-in fetch API

## Project Structure

```
frontend/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with global providers
│   ├── page.tsx            # Landing page
│   ├── login/page.tsx      # Login page
│   ├── signup/page.tsx     # Signup page
│   ├── dashboard/page.tsx  # Dashboard page
│   ├── tasks/
│   │   ├── page.tsx        # Tasks listing page
│   │   ├── [id]/page.tsx   # Task detail page
│   │   └── new/page.tsx    # Task creation page
│   ├── globals.css         # Global styles
│   ├── not-found.tsx       # 404 error page
│   └── error.tsx           # 500 error page
├── components/             # Reusable UI components
│   ├── ui/                 # Basic UI components
│   ├── layout/             # Layout components
│   ├── auth/               # Authentication components
│   └── task/               # Task management components
├── lib/                    # Utility functions
│   ├── api.ts              # API client
│   ├── auth.ts             # Authentication helpers
│   ├── utils.ts            # Utility functions
│   └── constants.ts        # Constants
├── hooks/                  # Custom React hooks
│   ├── use-auth.ts         # Authentication hook
│   └── use-task.ts         # Task management hook
├── types/                  # TypeScript type definitions
│   ├── index.ts            # Common types
│   └── api.ts              # API-related types
└── public/                 # Static assets
    └── images/             # Image assets
```

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create a `.env.local` file in the frontend directory and add the following:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Building for Production

To build the app for production:

```bash
npm run build
```

Then, run the production server:

```bash
npm run start
```

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run start` - Start the production server
- `npm run lint` - Run the linter

## API Integration

The frontend communicates with the backend API located at `NEXT_PUBLIC_API_URL`. The API endpoints are defined in the `lib/api.ts` file.

## UI Components

The application includes a variety of reusable UI components:

- Buttons (primary, secondary, icon)
- Form inputs (text, textarea)
- Cards and layout components
- Modals and dialogs
- Loading spinners and skeletons
- Error messages and alerts
- Tooltips and popovers

## Authentication

The application uses a token-based authentication system. Authentication state is stored in localStorage and managed through the `useAuth` hook and `authHelpers`.

## Responsive Design

The application is fully responsive and works on mobile, tablet, and desktop devices. Tailwind CSS is used to implement responsive design patterns.