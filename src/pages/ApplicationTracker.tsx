import { Link } from 'react-router-dom'
import { FileStack, Trash2, FileText, Plus, ClipboardCheck } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PageHeader, EmptyState } from '../components/ui'
import type { ApplicationStatus } from '../types'

const COLUMNS: { status: ApplicationStatus; label: string; dot: string; ring: string }[] = [
  { status: 'applied', label: 'Applied', dot: 'bg-blue-500', ring: 'ring-blue-100 bg-blue-50/40' },
  { status: 'pending', label: 'Pending', dot: 'bg-amber-500', ring: 'ring-amber-100 bg-amber-50/40' },
  { status: 'completed', label: 'Completed', dot: 'bg-emerald-500', ring: 'ring-emerald-100 bg-emerald-50/40' },
]

const STATUS_OPTIONS: ApplicationStatus[] = ['applied', 'pending', 'completed']

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  applied: 'Applied',
  pending: 'Pending',
  completed: 'Completed',
}

const STATUS_TEXT: Record<ApplicationStatus, string> = {
  applied: 'text-blue-700',
  pending: 'text-amber-700',
  completed: 'text-emerald-700',
}

export default function ApplicationTracker() {
  const { applications, updateStatus, updateNotes, removeApplication, showToast } = useApp()

  const handleRemove = (id: string, name: string) => {
    removeApplication(id)
    showToast(`"${name}" removed from tracker`)
  }

  const handleStatusChange = (id: string, name: string, status: ApplicationStatus) => {
    updateStatus(id, status)
    showToast(`"${name}" moved to ${STATUS_LABELS[status]}`)
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Application Tracker"
        subtitle="Move each scholarship through Applied, Pending and Completed. Add private notes to remember what you submitted and when."
      />

      {applications.length === 0 ? (
        <EmptyState
          icon={FileStack}
          title="Nothing tracked yet"
          description="When you find a scholarship you like, add it from the Scholarship Finder and it will show up here with its own status column workflow."
          action={
            <Link
              to="/dashboard/finder"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Browse scholarships
            </Link>
          }
        />
      ) : (
        <>
          {/* Mobile: stacked cards */}
          <div className="space-y-4 lg:hidden">
            {applications.map((a) => (
              <div key={a.id} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{a.scholarshipName}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {a.provider} · {a.amount}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemove(a.id, a.scholarshipName)}
                    className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    aria-label={`Remove ${a.scholarshipName} from tracker`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <label className="mt-3 block">
                  <span className="mb-1 block text-xs font-semibold text-slate-500">Application status</span>
                  <select
                    value={a.status}
                    onChange={(e) => handleStatusChange(a.id, a.scholarshipName, e.target.value as ApplicationStatus)}
                    className={`w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${STATUS_TEXT[a.status]}`}
                    aria-label={`Change status for ${a.scholarshipName}`}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s} className="text-slate-800">
                        {STATUS_LABELS[s]}
                      </option>
                    ))}
                  </select>
                </label>
                <textarea
                  value={a.notes}
                  onChange={(e) => updateNotes(a.id, e.target.value)}
                  placeholder="Notes (documents sent, follow-ups…)"
                  rows={2}
                  className="mt-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-2 text-[11px] text-slate-400">
                  Last updated {new Date(a.updatedAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop: kanban columns */}
          <div className="hidden gap-5 lg:grid lg:grid-cols-3">
            {COLUMNS.map((col) => {
              const items = applications.filter((a) => a.status === col.status)
              return (
                <div key={col.status} className={`rounded-xl p-4 ring-1 ${col.ring}`}>
                  <div className="mb-4 flex items-center justify-between px-1">
                    <h2 className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <span className={`h-2.5 w-2.5 rounded-full ${col.dot}`} />
                      {col.label}
                    </h2>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
                      {items.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {items.map((a) => (
                      <div key={a.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold leading-snug text-slate-900">{a.scholarshipName}</h3>
                            <p className="mt-0.5 truncate text-xs text-slate-400">{a.provider}</p>
                          </div>
                          <button
                            onClick={() => handleRemove(a.id, a.scholarshipName)}
                            className="shrink-0 rounded-md p-1.5 text-slate-300 transition-colors hover:bg-red-50 hover:text-red-500"
                            aria-label={`Remove ${a.scholarshipName}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-2 text-xs font-semibold text-emerald-600">{a.amount}</p>
                        <label className="mt-3 block">
                          <span className="mb-1 block text-xs font-semibold text-slate-500">Application status</span>
                          <select
                            value={a.status}
                            onChange={(e) => handleStatusChange(a.id, a.scholarshipName, e.target.value as ApplicationStatus)}
                            className={`w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 ${STATUS_TEXT[a.status]}`}
                            aria-label={`Change status for ${a.scholarshipName}`}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s} className="text-slate-800">
                                {STATUS_LABELS[s]}
                              </option>
                            ))}
                          </select>
                        </label>
                        <textarea
                          value={a.notes}
                          onChange={(e) => updateNotes(a.id, e.target.value)}
                          placeholder="Add a note…"
                          rows={2}
                          className="mt-2 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                        />
                        <p className="mt-1.5 text-[10px] text-slate-400">
                          Updated {new Date(a.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}

                    {items.length === 0 && (
                      <div className="flex flex-col items-center rounded-lg border border-dashed border-slate-200 px-3 py-8 text-center">
                        <FileText className="h-5 w-5 text-slate-300" />
                        <p className="mt-2 text-xs text-slate-400">Nothing here yet</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p className="text-xs leading-relaxed text-amber-800">
              Tracker entries reference demo scholarships. Statuses are for your personal organization only and do
              not connect to any real scholarship provider.
            </p>
          </div>
        </>
      )}
    </div>
  )
}
