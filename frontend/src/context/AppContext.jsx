import React, { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext()

const INITIAL_NOTIFICATIONS = [
  { id: 1, type: 'reminder', message: '📅 Time to study! Complete today\'s roadmap task.', read: false, time: '2 min ago' },
  { id: 2, type: 'suggestion', message: '🎯 Learning Python increases your success by 18%', read: false, time: '1 hr ago' },
  { id: 3, type: 'warning', message: '⚠️ Your study streak is at risk. Study today!', read: false, time: '3 hr ago' },
]

export function AppProvider({ children }) {
  const [userProfile, setUserProfile] = useState(null)
  const [assessmentResults, setAssessmentResults] = useState({})
  const [predictionData, setPredictionData] = useState(null)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [progress, setProgress] = useState([])
  const [roadmapData, setRoadmapData] = useState(null)

  const addNotification = useCallback((notif) => {
    setNotifications(prev => [{ id: Date.now(), ...notif, read: false, time: 'Just now' }, ...prev])
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const saveProgress = useCallback((entry) => {
    setProgress(prev => [...prev, { ...entry, date: new Date().toLocaleDateString() }])
    addNotification({ type: 'success', message: '🔥 Great! Study session logged successfully.' })
  }, [addNotification])

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <AppContext.Provider value={{
      userProfile, setUserProfile,
      assessmentResults, setAssessmentResults,
      predictionData, setPredictionData,
      notifications, addNotification, markAllRead, unreadCount,
      progress, saveProgress,
      roadmapData, setRoadmapData
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
