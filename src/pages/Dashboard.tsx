import { Link } from 'react-router-dom'
import {
  Award,
  Target,
  FileStack,
  CheckCircle2,
  ArrowRight,
  UserRound,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SCHOLARSHIPS, DEMO_NOTICE } from '../data/scholarships'
import { checkEligibility, profileCompletion } from '../lib/eligibility'
import { PageHeader, StatCard, DemoBadge, EmptyState } from '../components/ui'
import type { ApplicationStatus } from '../types'

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  applied: 'Applied',
  pending: 'Pending',
  completed: 'Completed',
}

const STATUS_TINTS: Record<ApplicationStatus, string> = {
  applied: 'bg-blue-50 text-blue-700 ring-blue-100',
  pending: 'bg-amber-50 text-amber-700 ring-amber-100',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
}

export default function Dashboard() {
  const { profile, applications } = useApp()
  const completion = profileCompletion(profile)
  const hasProfile = completion >= 50

  const matches = SCHOLARSHIPS.filter((s) => checkEligibility(s, profile).eligible)
  const appliedCount = applications.filter((a) => a.status === 'applied').length
  const pendingCount = applications.filter((a) => a.status === 'pending').length
  const completedCount = applications.filter((a) => a.status === 'completed').length

  return (
    <div className="animate-fade-up">
      <PageHeader
        title={`Welcome back${profile.fullName.trim() ? `, ${profile.fullName.trim().split(' ')[0]}` : ''}`}
        subtitle="Your scholarship command center — matches, deadlines and application progress in one view."
      />

      {/* Demo notice */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p className="text-xs leading-relaxed text-amber-800">
          {DEMO_NOTICE}
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Award} label="Demo scholarships available" value={SCHOLARSHIPS.length} tint="bg-blue-50 text-blue-600" />
        <StatCard icon={Target} label="Your profile matches" value={matches.length} tint="bg-emerald-50 text-emerald-600" />
        <StatCard icon={FileStack} label="Applications in tracker" value={applications.length} tint="bg-amber-50 text-amber-600" />
        <StatCard icon={CheckCircle2} label="Completed applications" value={completedCount} tint="bg-sky-50 text-sky-600" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Profile strength */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Profile strength</h2>
            <span className="text-sm font-bold text-blue-600">{completion}%</span>
          </div>
          <div className="mt-3 h-2.5 w-full rounded-full bg-slate-100">
            <div
              className="h-2.5 rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${completion}%` }}
            />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            {completion === 100
              ? 'Your profile is complete — the eligibility checker can now give accurate results.'
              : 'Complete your student profile so the eligibility checker can match you accurately.'}
          </p>
          <Link
            to="/dashboard/profile"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <UserRound className="h-4 w-4" />
            {completion > 0 ? 'Update profile' : 'Complete profile'}
          </Link>
        </div>

        {/* Application status breakdown */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Application status</h2>
            <Link to="/dashboard/tracker" className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline">
              Open tracker →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {(['applied', 'pending', 'completed'] as ApplicationStatus[]).map((status) => {
              const count =
                status === 'applied' ? appliedCount : status === 'pending' ? pendingCount : completedCount
              return (
                <div key={status} className={`rounded-lg px-4 py-4 ring-1 ${STATUS_TINTS[status]}`}>
                  <p className="text-2xl font-bold">{count}</p>
                  <p className="mt-0.5 text-xs font-medium">{STATUS_LABELS[status]}</p>
                </div>
              )
            })}
          </div>
          {applications.length === 0 ? (
            <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-500">
              No applications yet. Find a matching scholarship and add it to your tracker to get started.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {applications.slice(0, 3).map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">{a.scholarshipName}</p>
                    <p className="text-xs text-slate-400">{a.provider}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${STATUS_TINTS[a.status]}`}>
                    {STATUS_LABELS[a.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Matches */}
      <div className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {hasProfile ? 'Your top matches' : 'Featured demo scholarships'}
          </h2>
          <Link to="/dashboard/finder" className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline">
            View all →
          </Link>
        </div>

        {hasProfile && matches.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="No matches yet"
            description="None of the demo scholarships match your current profile. Try updating your profile details or browse all opportunities."
            action={
              <Link
                to="/dashboard/finder"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-200 hover:text-blue-700"
              >
                Browse all scholarships
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(hasProfile && matches.length > 0 ? matches : SCHOLARSHIPS).slice(0, 3).map((s) => (
              <Link
                key={s.id}
                to="/dashboard/finder"
                className="card-hover flex flex-col rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                    {s.category}
                  </span>
                  <DemoBadge />
                </div>
                <h3 className="mt-3 text-base font-semibold leading-snug text-slate-900">{s.name}</h3>
                <p className="mt-1 text-xs text-slate-400">{s.provider}</p>
                <p className="mt-3 text-sm font-semibold text-emerald-600">{s.amount}</p>
                <div className="mt-auto pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                    View details
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
