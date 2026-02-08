import './globals.css'
import PageLayout from '@/components/layout/page-layout';
import { AuthProvider } from './providers/auth-provider';
import PageTransition from '@/components/layout/page-transition';

export const metadata = {
  title: 'Todo App',
  description: 'A multi-user todo application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <PageLayout>
            <PageTransition>
              {children}
            </PageTransition>
          </PageLayout>
        </AuthProvider>
      </body>
    </html>
  )
}