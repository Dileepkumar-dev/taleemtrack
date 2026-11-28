export type EducationLevel =
  | ''
  | 'Intermediate / A-Levels'
  | 'Bachelor ( pursuing )'
  | "Bachelor's Degree"
  | 'Master ( pursuing )'
  | "Master's Degree"
  | 'PhD'

export type ApplicationStatus = 'applied' | 'pending' | 'completed'

export interface StudentProfile {
  fullName: string
  email: string
  educationLevel: EducationLevel
  degree: string
  university: string
  cgpa: string
  familyIncome: string
  country: string
}

export interface ScholarshipCriteria {
  educationLevels: EducationLevel[]
  minCgpa: number
  maxFamilyIncome: number
  fields?: string[]
}

export interface Scholarship {
  id: string
  name: string
  provider: string
  description: string
  amount: string
  deadline: string
  category: string
  country: string
  criteria: ScholarshipCriteria
  documents: string[]
}

export interface TrackedApplication {
  id: string
  scholarshipId: string
  scholarshipName: string
  provider: string
  amount: string
  status: ApplicationStatus
  notes: string
  updatedAt: string
}

export interface EligibilityCheck {
  eligible: boolean
  reasons: { label: string; ok: boolean; detail: string }[]
}
