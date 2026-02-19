import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const onLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141414]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-lg font-extrabold tracking-tight text-[#E50914]">NETFLIX</span>
          <span className="hidden text-xs text-white/60 sm:inline">clone</span>
        </Link>

        <nav className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm transition ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:text-white'
                  }`
                }
              >
                Browse
              </NavLink>
              <span className="hidden text-sm text-white/60 sm:inline">Hi, {user?.name}</span>
              <button
                onClick={onLogout}
                className="rounded-md bg-[#E50914] px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-[#f6121d]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm transition ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:text-white'
                  }`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="rounded-md bg-[#E50914] px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-[#f6121d]"
              >
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

