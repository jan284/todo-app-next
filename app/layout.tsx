import '@/app/globals.css'
import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata: Metadata = {
  title: 'ToDo',
  description: 'A whimsical task manager'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-whimsy">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
