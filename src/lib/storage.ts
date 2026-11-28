import { useCallback, useEffect, useState } from 'react'
import type { ApplicationStatus, StudentProfile, TrackedApplication } from '../types'

const PROFILE_KEY = 'taleemtrack.profile'
const APPLICATIONS_KEY = 'taleemtrack.applications'

export const EMPTY_PROFILE: StudentProfile = {
  fullName: '',
  email: '',
  educationLevel: '',
  degree: '',
  university: '',
  cgpa: '',
  familyIncome: '',
  country: 'Pakistan',
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage unavailable (private mode) - data just won't persist
  }
}

export function loadProfile(): StudentProfile {
  return { ...EMPTY_PROFILE, ...readJSON<Partial<StudentProfile>>(PROFILE_KEY, {}) }
}

export function loadApplications(): TrackedApplication[] {
  return readJSON<TrackedApplication[]>(APPLICATIONS_KEY, [])
}

export function useProfile() {
  const [profile, setProfile] = useState<StudentProfile>(loadProfile)

  useEffect(() => {
    writeJSON(PROFILE_KEY, profile)
  }, [profile])

  const resetProfile = useCallback(() => setProfile(EMPTY_PROFILE), [])

  return { profile, setProfile, resetProfile }
}

export function useApplications() {
  const [applications, setApplications] = useState<TrackedApplication[]>(loadApplications)

  useEffect(() => {
    writeJSON(APPLICATIONS_KEY, applications)
  }, [applications])

  const addApplication = useCallback((scholarshipId: string, scholarshipName: string, provider: string, amount: string) => {
    setApplications((prev) => {
      if (prev.some((a) => a.scholarshipId === scholarshipId)) return prev
      const next: TrackedApplication = {
        id: `${scholarshipId}-${Date.now()}`,
        scholarshipId,
        scholarshipName,
        provider,
        amount,
        status: 'applied',
        notes: '',
        updatedAt: new Date().toISOString(),
      }
      return [next, ...prev]
    })
  }, [])

  const updateStatus = useCallback((id: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, updatedAt: new Date().toISOString() } : a))
    )
  }, [])

  const updateNotes = useCallback((id: string, notes: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, notes, updatedAt: new Date().toISOString() } : a))
    )
  }, [])

  const removeApplication = useCallback((id: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== id))
  }, [])

  return { applications, addApplication, updateStatus, updateNotes, removeApplication }
}
