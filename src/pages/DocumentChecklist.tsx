import { Link } from 'react-router-dom'
import { FileText, CheckCircle2, ArrowRight, Info } from 'lucide-react'
import { PageHeader, DemoBadge } from '../components/ui'
import { useApp } from '../context/AppContext'

const CHECKLIST = [
  {
    title: 'Academic transcripts',
    description:
      'Official records of your grades from your university or previous institution. Request copies early — issuing can take weeks.',
    tip: 'Usually required for every scholarship.',
  },
  {
    title: 'Enrollment certificate',
    description:
      'A letter from your university registrar confirming you are currently enrolled, your program and expected graduation date.',
    tip: 'Request from your registrar or student portal.',
  },
  {
    title: 'CNIC / national ID copy',
    description:
      'A clear copy of your computerized national identity card (or passport for some international awards).',
    tip: 'Keep both original and photocopy ready.',
  },
  {
    title: 'Family income certificate or proof',
    description:
      'Salary slips, an income affidavit, or a certificate issued by a local authority showing your household income.',
    tip: 'Need-based scholarships almost always require this.',
  },
  {
    title: 'Utility bills (recent)',
    description:
      'Electricity or gas bills from the last 2-3 months, sometimes used to verify residence and financial need.',
    tip: 'Check whether originals or copies are expected.',
  },
  {
    title: 'Personal statement',
    description:
      'A short essay about your goals, achievements and why you deserve support. Tailor it to each scholarship — never send the same text everywhere.',
    tip: '300-500 words is a common expectation.',
  },
  {
    title: 'Recommendation letters',
    description:
      'One or two letters from teachers, professors or employers who know your work well. Give referees at least two weeks of notice.',
    tip: 'Ask early and share your CV with them.',
  },
  {
    title: 'CV / Resume',
    description:
      'A one-page summary of your education, projects, volunteer work and achievements, formatted cleanly.',
    tip: 'Keep it updated even when not applying.',
  },
  {
    title: 'Passport-size photographs',
    description:
      'Recent formal photographs with a plain background, in both print and digital form.',
    tip: 'Digital copies should be under the size each portal requests.',
  },
  {
    title: 'Portfolio or project summaries',
    description:
      'For field-specific awards (design, tech, research), a sample of relevant work or a short project summary.',
    tip: 'Only needed for field-specific scholarships.',
  },
]

export default function DocumentChecklist() {
  const { showToast } = useApp()

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Document Checklist"
        subtitle="The documents most scholarship applications ask for. Prepare them once and reuse them across applications to save weeks of waiting."
      />

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
        <p className="text-xs leading-relaxed text-blue-800">
          This is a general guidance checklist, not an official requirement list. Always confirm exact document
          requirements with the scholarship provider itself — the demo listings in this app are illustrative.
        </p>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Common documents</h2>
        <DemoBadge />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {CHECKLIST.map((doc) => (
          <div
            key={doc.title}
            className="card-hover flex gap-4 rounded-xl border border-slate-200 bg-white p-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">{doc.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{doc.description}</p>
              <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {doc.tip}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-blue-600 px-6 py-8 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="text-lg font-bold text-white">Documents ready?</h2>
          <p className="mt-1 text-sm text-blue-100">
            Head to the Scholarship Finder and add matching opportunities to your tracker.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <Link
            to="/dashboard/finder"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Open finder
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            onClick={() => showToast('Checklist reminder: prepare transcripts, ID and income proof first')}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Remind me
          </button>
        </div>
      </div>
    </div>
  )
}
