import { useState } from 'react'
import { Link } from 'react-router-dom'
import { UserRound, Save, RotateCcw, TrendingUp, Info } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PageHeader } from '../components/ui'
import type { EducationLevel, StudentProfile } from '../types'

const EDUCATION_LEVELS: EducationLevel[] = [
  'Intermediate / A-Levels',
  'Bachelor ( pursuing )',
  "Bachelor's Degree",
  'Master ( pursuing )',
  "Master's Degree",
  'PhD',
]

const inputClasses =
  'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100'

const labelClasses = 'block text-sm font-medium text-slate-700'

export default function ProfilePage() {
  const { profile, setProfile, showToast } = useApp()
  const [draft, setDraft] = useState<StudentProfile>(profile)

  const update = (field: keyof StudentProfile, value: string) =>
    setDraft((d) => ({ ...d, [field]: value }))

  const handleSave = () => {
    setProfile(draft)
    showToast('Profile saved on this device')
  }

  const handleReset = () => {
    setDraft({
      fullName: '',
      email: '',
      educationLevel: '',
      degree: '',
      university: '',
      cgpa: '',
      familyIncome: '',
      country: 'Pakistan',
    })
    setProfile({
      fullName: '',
      email: '',
      educationLevel: '',
      degree: '',
      university: '',
      cgpa: '',
      familyIncome: '',
      country: 'Pakistan',
    })
    showToast('Profile cleared')
  }

  return (
    <div className="animate-fade-up max-w-3xl">
      <PageHeader
        title="Student Profile"
        subtitle="Fill this in once — the eligibility checker uses these details to match you with scholarships. Everything is saved privately in your browser."
      />

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
        <p className="text-xs leading-relaxed text-blue-800">
          These details never leave your device — they are stored in your browser only. The CGPA and income fields
          are used purely for demo eligibility comparisons.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSave()
        }}
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
          <UserRound className="h-5 w-5 text-blue-600" />
          <h2 className="text-base font-semibold text-slate-900">Personal details</h2>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={labelClasses}>Full name</label>
            <input
              id="fullName"
              type="text"
              value={draft.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              placeholder="e.g. Ayesha Khan"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClasses}>Email</label>
            <input
              id="email"
              type="email"
              value={draft.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="e.g. ayesha@university.edu"
              className={inputClasses}
            />
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2 border-b border-slate-100 pb-4">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          <h2 className="text-base font-semibold text-slate-900">Education details</h2>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="educationLevel" className={labelClasses}>
              Education level <span className="text-red-500">*</span>
            </label>
            <select
              id="educationLevel"
              value={draft.educationLevel}
              onChange={(e) => update('educationLevel', e.target.value)}
              className={inputClasses}
            >
              <option value="">Select your level</option>
              {EDUCATION_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="degree" className={labelClasses}>
              Degree / field of study <span className="text-red-500">*</span>
            </label>
            <input
              id="degree"
              type="text"
              value={draft.degree}
              onChange={(e) => update('degree', e.target.value)}
              placeholder="e.g. Computer Science"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="university" className={labelClasses}>University / institution</label>
            <input
              id="university"
              type="text"
              value={draft.university}
              onChange={(e) => update('university', e.target.value)}
              placeholder="e.g. University of the Punjab"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="cgpa" className={labelClasses}>
              CGPA <span className="text-red-500">*</span>
            </label>
            <input
              id="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="4"
              value={draft.cgpa}
              onChange={(e) => update('cgpa', e.target.value)}
              placeholder="e.g. 3.40"
              className={inputClasses}
            />
            <p className="mt-1 text-xs text-slate-400">On a 4.0 scale</p>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2 border-b border-slate-100 pb-4">
          <Info className="h-5 w-5 text-blue-600" />
          <h2 className="text-base font-semibold text-slate-900">Financial & location</h2>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="familyIncome" className={labelClasses}>
              Monthly family income (PKR) <span className="text-red-500">*</span>
            </label>
            <input
              id="familyIncome"
              type="number"
              min="0"
              value={draft.familyIncome}
              onChange={(e) => update('familyIncome', e.target.value)}
              placeholder="e.g. 85000"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="country" className={labelClasses}>Country</label>
            <input
              id="country"
              type="text"
              value={draft.country}
              onChange={(e) => update('country', e.target.value)}
              className={inputClasses}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            <Save className="h-4 w-4" />
            Save profile
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            Clear profile
          </button>
          <Link
            to="/dashboard/eligibility"
            className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50"
          >
            Check eligibility →
          </Link>
        </div>
      </form>
    </div>
  )
}
