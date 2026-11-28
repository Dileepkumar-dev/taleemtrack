import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ClipboardCheck, CheckCircle2, XCircle, UserRound, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SCHOLARSHIPS } from '../data/scholarships'
import { checkEligibility } from '../lib/eligibility'
import { PageHeader, EmptyState } from '../components/ui'

export default function EligibilityChecker() {
  const { profile } = useApp()
  const [params] = useSearchParams()
  const highlightedId = params.get('s')

  const hasProfile =
    profile.educationLevel !== '' && profile.cgpa !== '' && profile.familyIncome !== ''

  const results = useMemo(() => {
    return SCHOLARSHIPS.map((s) => ({ scholarship: s, check: checkEligibility(s, profile) }))
  }, [profile])

  const sorted = useMemo(() => {
    const eligibleFirst = [...results].sort((a, b) => Number(b.check.eligible) - Number(a.check.eligible))
    return eligibleFirst
  }, [results])

  if (!hasProfile) {
    return (
      <div className="animate-fade-up">
        <PageHeader
          title="Eligibility Checker"
          subtitle="See exactly why you match or don't match each scholarship."
        />
        <EmptyState
          icon={UserRound}
          title="Complete your profile first"
          description="The checker compares your education level, CGPA, family income and degree with each scholarship's requirements. Fill in your profile to see personalized results."
          action={
            <Link
              to="/dashboard/profile"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Complete my profile
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Eligibility Checker"
        subtitle={`Comparing your profile with all ${SCHOLARSHIPS.length} demo scholarships. Each result explains what matched and what is missing.`}
      />

      {/* Profile summary */}
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm">
        <span className="flex items-center gap-2 font-semibold text-slate-900">
          <UserRound className="h-4 w-4 text-blue-600" />
          Your profile:
        </span>
        <span className="text-slate-600">{profile.educationLevel}</span>
        <span className="text-slate-600">CGPA {parseFloat(profile.cgpa).toFixed(2)}</span>
        <span className="text-slate-600">
          Income {Number(profile.familyIncome).toLocaleString()} / month
        </span>
        {profile.degree.trim() && <span className="text-slate-600">{profile.degree}</span>}
        <Link to="/dashboard/profile" className="ml-auto font-semibold text-blue-600 hover:text-blue-800 hover:underline">
          Edit
        </Link>
      </div>

      <div className="space-y-5">
        {sorted.map(({ scholarship: s, check }) => (
          <article
            key={s.id}
            className={`rounded-xl border bg-white p-6 transition-all ${
              check.eligible ? 'border-emerald-200' : 'border-slate-200'
            } ${s.id === highlightedId ? 'ring-2 ring-blue-300' : ''}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-slate-900">{s.name}</h2>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                      check.eligible
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-100'
                        : 'bg-red-50 text-red-600 ring-red-100'
                    }`}
                  >
                    {check.eligible ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                    {check.eligible ? 'Eligible' : 'Not eligible'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {s.provider} · {s.amount} · Deadline (demo): {s.deadline}
                </p>
              </div>
            </div>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {check.reasons.map((r) => (
                <li
                  key={r.label}
                  className={`flex items-start gap-2.5 rounded-lg px-3.5 py-3 ${
                    r.ok ? 'bg-emerald-50/60' : 'bg-red-50/60'
                  }`}
                >
                  {r.ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                  )}
                  <div>
                    <p className={`text-sm font-semibold ${r.ok ? 'text-emerald-800' : 'text-red-700'}`}>{r.label}</p>
                    <p className={`mt-0.5 text-xs leading-relaxed ${r.ok ? 'text-emerald-700' : 'text-red-600'}`}>
                      {r.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/dashboard/finder"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700"
              >
                View in finder
              </Link>
              <Link
                to="/dashboard/tracker"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50"
              >
                Go to tracker
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p className="text-xs leading-relaxed text-amber-800">
          These results are based on clearly-labeled demo data with fictional criteria. They are illustrative only and
          do not represent real scholarship offers or verified requirements.
        </p>
      </div>
    </div>
  )
}
