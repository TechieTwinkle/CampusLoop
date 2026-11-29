import { useEffect } from 'react'
import { useRoute, navigate, currentPath, Link } from './router'
import { AuthProvider, useAuth } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import AppShell from './components/AppShell'
import Landing from './pages/Landing'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Events from './pages/Events'
import Communities from './pages/Communities'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'

const appPages = [
  { to: '/app/home', Page: Home, showRight: true },
  { to: '/app/explore', Page: Explore },
  { to: '/app/events', Page: Events, wide: true },
  { to: '/app/communities', Page: Communities, wide: true },
  { to: '/app/notifications', Page: Notifications },
  { to: '/app/profile', Page: Profile, wide: true },
]

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink p-6 text-center text-paper">
      <p className="poster-title text-7xl">404</p>
      <p className="text-muted">That page is not in the loop.</p>
      <Link to="/" className="link-underline font-semibold text-lime">Back to CampusLoop</Link>
    </div>
  )
}

function Router() {
  const path = useRoute()
  const { user, authLoading } = useAuth()
  const inApp = path.startsWith('/app')
  const isAuthPage = path === '/signin' || path === '/signup'

  useEffect(() => {
  if (authLoading) return

  const live = currentPath()

  if (inApp && !user && live.startsWith('/app')) {
    navigate('/signin')
  } else if (isAuthPage && user) {
    navigate('/app/home')
  } else if (path === '/app') {
    navigate('/app/home')
  }

  window.scrollTo(0, 0)
}, [path, inApp, isAuthPage, user, authLoading])

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink text-paper">
        <p className="font-display text-lg font-bold uppercase">
          Loading CampusLoop...
        </p>
      </div>
    )
  }
  if (path === '/') return <Landing />
  if (path === '/signin') return user ? null : <SignIn />
  if (path === '/signup') return user ? null : <SignUp />

  if (inApp) {
    if (!user) return null
    const page = appPages.find((p) => path === p.to)
    if (!page) return path === '/app' ? null : <NotFound />
    const { Page, showRight, wide } = page
    return (
      <AppShell path={path} showRight={showRight} wide={wide}>
        <Page />
      </AppShell>
    )
  }
  return <NotFound />
}

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router />
      </DataProvider>
    </AuthProvider>
  )
}
