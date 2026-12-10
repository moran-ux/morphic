// GENERATED WRAPPER — Spring canvas auth exemption for the ROOT layout.
// The original layout is preserved verbatim below and runs UNCHANGED unless the
// process-local env marker SPRING_CANVAS_EXEMPT is set (throwaway canvas dev server
// ONLY, never committed). Under that marker we return the styled <html> shell WITHOUT
// the app's auth check so the reserved /__spring_canvas__ route renders.
/* eslint-disable */
import type { Metadata, Viewport } from 'next'
import { Inter as FontSans } from 'next/font/google'
import { cookies } from 'next/headers'

import { Analytics } from '@vercel/analytics/next'

import { getCurrentUser, getCurrentUserId } from '@/lib/auth/get-current-user'
import { getAuthProvider, withShareOptIn } from '@/lib/auth/provider'
import { AppUserProvider } from '@/lib/contexts/app-user-context'
import { UserProvider } from '@/lib/contexts/user-context'
import {
  ENFORCEMENT,
  getUsageBudget,
  isUsageBudgetAvailable,
  UI_ENABLED
} from '@/lib/usage-budget'
import { cn } from '@/lib/utils'

import { SidebarProvider } from '@/components/ui/sidebar'
import { Toaster } from '@/components/ui/sonner'

import AppSidebar from '@/components/app-sidebar'
import ArtifactRoot from '@/components/artifact/artifact-root'
import Header from '@/components/header'
import { KeyboardShortcutHandler } from '@/components/keyboard-shortcut-handler'
import { LibraryProvider } from '@/components/library/library-context'
import { PostHogProvider } from '@/components/posthog-provider'
import { SPACE_COLOR_COOKIE } from '@/components/spaces/space-colors'
import { SpacesProvider } from '@/components/spaces/spaces-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { UsageBudgetProvider } from '@/components/usage-budget-provider'

import './globals.css'

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans'
})

const title = 'Morphic'
const description =
  'A fully open-source AI-powered answer engine with a generative UI.'

export const metadata: Metadata = {
  metadataBase: new URL('https://morphic.sh'),
  title,
  description,
  openGraph: {
    title,
    description
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    creator: '@miiura'
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  // Match the address bar to the page background in either system theme.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcfcfc' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ]
}

async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const user = await getCurrentUser()
  // Sharing is opt-in for Better Auth (ENABLE_SHARE=true); the flag is
  // folded into the capabilities on the server so a prebuilt image can
  // still toggle it at runtime. Supabase shares without the flag, as it
  // always has. shareChat enforces the same rule again.
  const authProvider = getAuthProvider()
  const capabilities = withShareOptIn(
    authProvider.capabilities,
    authProvider.name
  )

  const userId = user?.id ?? (await getCurrentUserId())
  const isCloudDeployment = process.env.MORPHIC_CLOUD_DEPLOYMENT === 'true'
  const usageBudgetEnabled = Boolean(
    user &&
      isCloudDeployment &&
      isUsageBudgetAvailable() &&
      ENFORCEMENT === 'on' &&
      UI_ENABLED
  )
  const usageSnapshot =
    usageBudgetEnabled && user
      ? await getUsageBudget({
          userId: user.id,
          userCreatedAt: user.createdAt
        })
      : null
  const initialUsage = usageSnapshot
    ? {
        remaining: usageSnapshot.remaining,
        limit: usageSnapshot.limit,
        costs: usageSnapshot.costs,
        resetAt: new Date(usageSnapshot.resetAt).toISOString(),
        ...(usageSnapshot.refreshAt && {
          refreshAt: new Date(usageSnapshot.refreshAt).toISOString()
        })
      }
    : null

  // Read on the server so the home logo renders in the selected color.
  const initialSpaceColor = userId
    ? (await cookies()).get(SPACE_COLOR_COOKIE)?.value
    : undefined

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'fixed inset-0 flex flex-col font-sans antialiased overflow-hidden',
          fontSans.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PostHogProvider userId={user?.id ?? null}>
            <AppUserProvider user={user} capabilities={capabilities}>
              <UserProvider hasUser={!!userId}>
                <SidebarProvider defaultOpen={false}>
                  <LibraryProvider>
                    <UsageBudgetProvider
                      key={user?.id ?? 'guest'}
                      initialUsage={initialUsage}
                      enabled={usageBudgetEnabled}
                    >
                      {userId && <AppSidebar user={user} />}
                      <KeyboardShortcutHandler />
                      <div className="flex flex-col flex-1 min-w-0">
                        <Header user={user} />
                        <main className="flex flex-1 min-h-0 min-w-0 overflow-hidden">
                          <SpacesProvider
                            key={userId ?? 'guest'}
                            enabled={!!userId}
                            initialColor={initialSpaceColor}
                          >
                            <ArtifactRoot>{children}</ArtifactRoot>
                          </SpacesProvider>
                        </main>
                      </div>
                    </UsageBudgetProvider>
                  </LibraryProvider>
                </SidebarProvider>
              </UserProvider>
            </AppUserProvider>
          </PostHogProvider>
          <Toaster />
          {isCloudDeployment && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}

const __SpringCanvasOriginalRootLayout = RootLayout;

// --- Spring canvas exemption wrapper (appended) ---
const __springCanvasThemeScript =
  "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();";

// Declared async so an original async layout (the common App-Router shape, which awaits
// headers()) is awaited correctly on the non-exempt path. Next supports an async layout.
export default async function __SpringCanvasRootLayout(props) {
  if (process.env.SPRING_CANVAS_EXEMPT) {
    // Env-marker short-circuit: styled shell, NO auth check. Re-emit font vars + theme.
    return (
      <html lang="en" suppressHydrationWarning className="__variable_geist __variable_geist_mono h-full antialiased">
        <head>
          <script dangerouslySetInnerHTML={{ __html: __springCanvasThemeScript }} />
        </head>
        <body className="h-full bg-background text-foreground">{props && props.children}</body>
      </html>
    );
  }
  // Non-exempt path: the app's original layout, unchanged (awaited in case it is async).
  return await __SpringCanvasOriginalRootLayout(props);
}
