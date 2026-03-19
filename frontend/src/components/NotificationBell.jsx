import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'

const TYPE_ICON = { reminder: '📅', suggestion: '🎯', warning: '⚠️', success: '✅', default: '🔔' }
const TYPE_COLOR = {
  reminder: 'var(--primary)',
  suggestion: 'var(--accent)',
  warning: 'var(--warning)',
  success: 'var(--success)',
  default: 'var(--secondary)',
}

export default function NotificationBell() {
  const { notifications, markAllRead, unreadCount } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => { setOpen(o => !o); if (!open && unreadCount > 0) markAllRead() }}
        className="relative flex items-center justify-center"
        style={{
          width: 36, height: 36, borderRadius: 8,
          background: unreadCount > 0 ? 'var(--primary-light)' : 'var(--bg-alt)',
          border: '1px solid var(--border)',
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
      >
        <span style={{ fontSize: 16 }}>🔔</span>
        {unreadCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 flex items-center justify-center text-white font-bold"
            style={{
              width: 16, height: 16, borderRadius: '50%',
              background: 'var(--danger)', fontSize: 9,
              border: '2px solid #fff',
            }}
          >
            {unreadCount}
          </motion.div>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 overflow-hidden"
            style={{
              width: 320,
              background: '#fff',
              border: '1px solid var(--border)',
              borderRadius: 14,
              boxShadow: 'var(--shadow-xl)',
              top: '100%',
              zIndex: 200,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
              <span className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>Notifications</span>
              <button
                onClick={markAllRead}
                className="text-xs font-medium transition-colors"
                style={{ color: 'var(--primary)', cursor: 'pointer' }}
              >
                Mark all read
              </button>
            </div>

            {/* Items */}
            <div style={{ maxHeight: 300, overflowY: 'auto' }}>
              {notifications.length === 0 ? (
                <div className="py-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                  No notifications
                </div>
              ) : (
                notifications.map((n, i) => (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="notif-item flex items-start gap-3"
                  >
                    <div
                      className="icon-wrap flex-shrink-0"
                      style={{
                        width: 32, height: 32, borderRadius: 8, fontSize: 14,
                        background: `${TYPE_COLOR[n.type] || TYPE_COLOR.default}12`,
                        color: TYPE_COLOR[n.type] || TYPE_COLOR.default,
                      }}
                    >
                      {TYPE_ICON[n.type] || TYPE_ICON.default}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm" style={{ color: 'var(--text-body)', lineHeight: 1.4 }}>{n.message}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{n.time}</p>
                    </div>
                    {!n.read && (
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 6 }} />
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
