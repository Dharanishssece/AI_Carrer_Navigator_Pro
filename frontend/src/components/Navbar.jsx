import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import NotificationBell from './NotificationBell'

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/input', label: 'Analyze' },
  { path: '/dashboard', label: 'Dashboard' },
]

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        boxShadow: 'var(--shadow-xs)',
      }}
    >
      <div className="container" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div className="flex items-center justify-between" style={{ height: 60 }}>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 select-none">
            <div
              className="flex items-center justify-center font-bold text-sm text-white"
              style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                boxShadow: '0 2px 8px rgba(79,70,229,0.3)',
              }}
            >
              CN
            </div>
            <div className="leading-none">
              <span className="font-bold text-sm" style={{ color: 'var(--text-heading)', fontFamily: 'Poppins' }}>
                CareerNavigator
              </span>
              <span
                className="ml-1.5 text-xs font-semibold px-1.5 py-0.5 rounded"
                style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}
              >
                Pro
              </span>
            </div>
          </Link>

          {/* Center Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => {
              const active = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-sm font-medium transition-colors duration-200 hover:text-indigo-600 group"
                  style={{ color: active ? 'var(--primary)' : 'var(--text-sub)' }}
                >
                  {link.label}
                  {/* Underline indicator */}
                  <span
                    className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-200"
                    style={{
                      width: active ? '100%' : '0%',
                      background: 'var(--primary)',
                    }}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            <NotificationBell />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/input')}
              className="btn btn-primary hidden md:flex text-sm"
              style={{ padding: '8px 18px' }}
            >
              Get Started
            </motion.button>
            <button
              className="md:hidden btn btn-ghost"
              onClick={() => setMobileOpen(p => !p)}
              style={{ padding: '8px', borderRadius: 8, fontSize: 18 }}
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ borderTop: '1px solid var(--border)', background: '#fff' }}
          >
            {NAV_LINKS.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="block px-6 py-3 text-sm font-medium"
                style={{ color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-sub)' }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
