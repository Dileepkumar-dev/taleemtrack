import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, CalendarDays, Building2, Plus, CheckCircle2, XCircle, Award, Wallet } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SCHOLARSHIPS, DEMO_NOTICE } from '../data/scholarships'
import { checkEligibility } from '../lib/eligibility'
import { PageHeader, DemoBadge } from '../components/ui'

const CATEGORIES = ['All categories', 'Merit-based', 'Need-based', 'Field-specific', 'Fellowship']

export default function ScholarshipFinder() {
  const { profile, addApplication, applications, showToast } = useApp()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [matchedOnly, setMatchedOnly] = useState(false)

  const hasProfile = profile.educationLevel !== '' && profile.cgpa !== '' && profile.familyIncome !== ''

  const results = useMemo(() => {
    return SCHOLARSHIPS.filter((s) => {
      const q = query.trim().toLowerCase()
      if (q && !`${s.name} ${s.provider} ${s.description} ${s.category}`.toLowerCase().includes(q)) return false
      if (category !== CATEGORIES[0] && s.category !== category) return false
      if (matchedOnly && hasProfile && !checkEligibility(s, profile).eligible) return false
      return true
    })
  }, [query, category, matchedOnly, profile, hasProfile])

  const isTracked = (id: string) => applications.some((a) => a.scholarshipId === id)

  const handleTrack = (id: string, name: string, provider: string, amount: string) => {
    if (isTracked(id)) return
    addApplication(id, name, provider, amount)
    showToast(`"${name}" added to your tracker`)
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Scholarship Finder"
        subtitle="Browse demo scholarship opportunities, review their criteria and add the ones you like to your application tracker."
      />

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p className="text-xs leading-relaxed text-amber-800">{DEMO_NOTICE}</p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, provider or keyword…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {hasProfile && (
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600">
            <input
              type="checkbox"
              checked={matchedOnly}
              onChange={(e) => setMatchedOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            Matches only
          </label>
        )}
      </div>

      {!hasProfile && (
        <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-blue-900">
            Complete your student profile to see which of these opportunities you match.
          </p>
          <Link
            to="/dashboard/profile"
            className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Complete profile
          </Link>
        </div>
      )}

      <p className="mb-4 text-sm text-slate-500">
        Showing <span className="font-semibold text-slate-700">{results.length}</span> of {SCHOLARSHIPS.length} demo scholarships
      </p>

      <div className="grid gap-5 lg:grid-cols-2">
        {results.map((s) => {
          const check = hasProfile ? checkEligibility(s, profile) : null
          const tracked = isTracked(s.id)
          return (
            <article key={s.id} className="card-hover flex flex-col rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                  {s.category}
                </span>
                <div className="flex items-center gap-2">
                  {check && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                        check.eligible
                          ? 'bg-emerald-50 text-emerald-700 ring-emerald-100'
                          : 'bg-red-50 text-red-600 ring-red-100'
                      }`}
                    >
                      {check.eligible ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {check.eligible ? 'You match' : 'Not a match'}
                    </span>
                  )}
                  <DemoBadge />
                </div>
              </div>

              <h2 className="mt-3 text-lg font-semibold leading-snug text-slate-900">{s.name}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                <Building2 className="h-3.5 w-3.5" />
                {s.provider}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.description}</p>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-4 text-sm">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <Wallet className="h-3.5 w-3.5" />
                    Amount
                  </dt>
                  <dd className="mt-0.5 font-semibold text-emerald-600">{s.amount}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Deadline (demo)
                  </dt>
                  <dd className="mt-0.5 font-semibold text-slate-700">{s.deadline}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs font-medium text-slate-400">Requirements</dt>
                  <dd className="mt-0.5 text-slate-700">
                    {s.criteria.educationLevels.join(', ')} · CGPA {s.criteria.minCgpa.toFixed(1)}+ · income ≤{' '}
                    {s.criteria.maxFamilyIncome.toLocaleString()}
                    {s.criteria.fields ? ` · fields: ${s.criteria.fields.join(', ')}` : ''}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs font-medium text-slate-400">Typical documents</dt>
                  <dd className="mt-0.5 text-slate-700">{s.documents.join(' · ')}</dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleTrack(s.id, s.name, s.provider, s.amount)}
                  disabled={tracked}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    tracked
                      ? 'cursor-default bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {tracked ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      In your tracker
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Add to tracker
                    </>
                  )}
                </button>
                <Link
                  to={`/dashboard/eligibility?s=${s.id}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700"
                >
                  Why this match?
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      {results.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <Search className="mx-auto h-8 w-8 text-slate-300" />
          <h3 className="mt-3 text-base font-semibold text-slate-900">No scholarships found</h3>
          <p className="mt-1 text-sm text-slate-500">Try a different keyword or clear the filters above.</p>
          <button
            onClick={() => {
              setQuery('')
              setCategory(CATEGORIES[0])
              setMatchedOnly(false)
            }}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
