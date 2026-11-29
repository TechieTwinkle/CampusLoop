import Sidebar from './Sidebar'
import MobileNav from './MobileNav'
import RightPanel from './RightPanel'
import Logo from './Logo'
import { Link, navigate } from '../router'
import { Icon } from './Icons'
import { useAuth } from '../context/AuthContext'

export default function AppShell({ path, showRight = false, wide = false, children }) {
  const { signOut } = useAuth()
  return (
    <div className="min-h-screen bg-ink text-paper">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-lime focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[1400px]">
        <Sidebar path={path} />
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 px-4 pb-24 pt-4 outline-none sm:px-6 lg:pb-10 lg:pt-8">
          <div className={`mx-auto flex flex-col gap-5 ${wide ? 'max-w-4xl' : 'max-w-2xl'}`}>
            <div className="flex items-center justify-between lg:hidden">
              <Link to="/" aria-label="CampusLoop home page">
                <Logo />
              </Link>
              <button
                onClick={() => {
                  signOut()
                  navigate('/')
                }}
                className="flex items-center gap-1.5 border border-paper/20 px-2.5 py-1 text-xs font-semibold text-muted"
              >
                <Icon name="logout" size={14} /> Sign out
              </button>
            </div>
            {children}
          </div>
        </main>
        {showRight && <RightPanel />}
      </div>
      <MobileNav path={path} />
    </div>
  )
}
