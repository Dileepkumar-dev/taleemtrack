import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { ApplicationStatus, StudentProfile, TrackedApplication } from '../types'
import { useApplications, useProfile } from '../lib/storage'

interface AppContextValue {
  profile: StudentProfile
  setProfile: (p: StudentProfile) => void
  resetProfile: () => void
  applications: TrackedApplication[]
  addApplication: (scholarshipId: string, scholarshipName: string, provider: string, amount: string) => void
  updateStatus: (id: string, status: ApplicationStatus) => void
  updateNotes: (id: string, notes: string) => void
  removeApplication: (id: string) => void
  toast: string | null
  showToast: (msg: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const { profile, setProfile, resetProfile } = useProfile()
  const { applications, addApplication, updateStatus, updateNotes, removeApplication } = useApplications()
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    if (msg !== '') {
      window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2600)
    }
  }

  const value = useMemo(
    () => ({
      profile,
      setProfile,
      resetProfile,
      applications,
      addApplication,
      updateStatus,
      updateNotes,
      removeApplication,
      toast,
      showToast,
    }),
    [profile, applications, toast, setProfile, resetProfile, addApplication, updateStatus, updateNotes, removeApplication]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
