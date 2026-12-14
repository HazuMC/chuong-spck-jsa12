import { useEffect, useRef, useState } from 'react'
import { ChevronDown, LoaderCircle, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { navigationLinks } from '../data/navigation'
import AuthDialog from './AuthDialog'
import GoogleMark from './GoogleMark'
import Logo from './Logo'
import UserAvatar from './UserAvatar'
import Button from './ui/Button'

export default function Header() {
  const { user, authReady, signingOut, signOutUser } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!profileOpen) return undefined

    const handlePointerDown = (event) => {
      if (!profileRef.current?.contains(event.target)) setProfileOpen(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setProfileOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [profileOpen])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [mobileOpen])

  const handleLogout = async () => {
    await signOutUser()
    setProfileOpen(false)
  }

  const closeMobile = () => setMobileOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'border-white/10 bg-ink/88 backdrop-blur-xl'
          : 'border-transparent bg-gradient-to-b from-ink/90 via-ink/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <Logo />

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Điều hướng chính">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-[13px] font-medium text-mist transition-colors hover:text-bone xl:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {!authReady ? (
            <span className="flex size-11 items-center justify-center text-mist" role="status">
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              <span className="sr-only">Đang kiểm tra trạng thái đăng nhập</span>
            </span>
          ) : user ? (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-3 pl-1.5 text-left transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                aria-haspopup="menu"
                aria-expanded={profileOpen}
              >
                <UserAvatar user={user} />
                <span className="hidden max-w-[150px] xl:block">
                  <span className="block truncate text-[13px] font-semibold text-bone">
                    {user.displayName || 'Khách Google'}
                  </span>
                  <span className="block truncate text-[11px] text-mist">{user.email}</span>
                </span>
                <ChevronDown
                  className={`size-4 text-mist transition-transform ${profileOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {profileOpen ? (
                <div
                  role="menu"
                  className="absolute top-[calc(100%+12px)] right-0 w-72 overflow-hidden rounded-[14px] border border-white/10 bg-[#0E0F15] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
                >
                  <div className="flex items-center gap-3 px-3 py-3">
                    <UserAvatar user={user} size="lg" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-bone">
                        {user.displayName || 'Khách Google'}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-mist">{user.email}</p>
                    </div>
                  </div>
                  <div className="my-1 h-px bg-white/10" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    disabled={signingOut}
                    className="flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2.5 text-left text-sm font-medium text-bone transition-colors hover:bg-white/[0.07] disabled:opacity-50"
                  >
                    {signingOut ? (
                      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <LogOut className="size-4" aria-hidden="true" />
                    )}
                    {signingOut ? 'Đang đăng xuất…' : 'Đăng xuất'}
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <Button
              variant="secondary"
              size="md"
              className="px-3 sm:px-4"
              onClick={() => setAuthOpen(true)}
              aria-label="Login with Google"
            >
              <GoogleMark className="size-[17px]" />
              <span className="hidden sm:inline">Login with Google</span>
              <span className="sm:hidden">Đăng nhập</span>
            </Button>
          )}

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-[4px] border border-white/10 text-bone transition-colors hover:border-white/25 hover:bg-white/[0.05] lg:hidden"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 bg-ink/97 px-5 py-5 backdrop-blur-xl sm:px-8 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Điều hướng trên thiết bị di động">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className="flex items-center justify-between border-b border-white/[0.07] py-4 text-base font-medium text-mist transition-colors hover:text-bone"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-5">
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <UserAvatar user={user} size="lg" />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-bone">{user.displayName || 'Khách Google'}</p>
                    <p className="mt-0.5 truncate text-sm text-mist">{user.email}</p>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={handleLogout}
                  disabled={signingOut}
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  {signingOut ? 'Đang đăng xuất…' : 'Đăng xuất'}
                </Button>
              </div>
            ) : (
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={() => {
                  closeMobile()
                  setAuthOpen(true)
                }}
              >
                <GoogleMark className="size-[18px]" />
                Login with Google
              </Button>
            )}
          </div>
        </div>
      ) : null}

      <AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  )
}
