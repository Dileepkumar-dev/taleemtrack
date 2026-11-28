import { Link } from 'react-router-dom'
import {
  GraduationCap,
  ArrowRight,
  Search,
  ClipboardCheck,
  FileStack,
  CheckCircle2,
  Menu,
  X,
  Sparkles,
  BarChart3,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'

const FEATURES = [
  {
    icon: Search,
    title: 'Scholarship Finder',
    description:
      'Browse a curated set of demo scholarship opportunities with criteria, deadlines and required documents in one place.',
  },
  {
    icon: ClipboardCheck,
    title: 'Eligibility Checker',
    description:
      'Compare your academic profile against each opportunity and get a clear explanation of what matches and what is missing.',
  },
  {
    icon: FileStack,
    title: 'Application Tracker',
    description:
      'Keep every application organized with Applied, Pending and Completed statuses so nothing slips through the cracks.',
  },
  {
    icon: BarChart3,
    title: 'Progress Dashboard',
    description:
      'See your matching opportunities, application statistics and profile strength at a glance the moment you sign in to your dashboard.',
  },
]

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Taleem<span className="text-blue-600">Track</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700">
              Features
            </a>
            <a href="#how" className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700">
              How it works
            </a>
          </nav>

          <div className="hidden md:block">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
            <a
              href="#features"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Features
            </a>
            <a
              href="#how"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              How it works
            </a>
            <Link
              to="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.10),transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              Built for university students
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Find scholarships.
              <br />
              <span className="text-blue-600">Track every application.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              TaleemTrack helps university students discover scholarship opportunities, understand exactly why they
              qualify, and stay on top of every deadline — all in one calm, organized place.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/dashboard"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md sm:w-auto"
              >
                Get started free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700 sm:w-auto"
              >
                See how it works
              </a>
            </div>
            <p className="mt-6 text-xs text-slate-400">
              No sign-up needed — your profile and applications are saved privately on your own device.
            </p>
          </div>

          {/* Dashboard preview mock */}
          <div className="relative mx-auto mt-14 max-w-4xl">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-blue-900/10">
              <div className="flex items-center gap-1.5 border-b border-slate-100 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                <span className="ml-3 text-xs font-medium text-slate-400">TaleemTrack Dashboard</span>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-3">
                {[
                  { label: 'Scholarships available', value: '6', tint: 'bg-blue-50 text-blue-700' },
                  { label: 'Your matches', value: '4', tint: 'bg-emerald-50 text-emerald-700' },
                  { label: 'Applications in progress', value: '2', tint: 'bg-amber-50 text-amber-700' },
                ].map((c) => (
                  <div key={c.label} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <span className={`inline-flex rounded-lg px-2 py-1 text-xs font-bold ${c.tint}`}>{c.value}</span>
                    <p className="mt-2 text-xs font-medium text-slate-500">{c.label}</p>
                  </div>
                ))}
                <div className="rounded-xl border border-slate-100 p-4 sm:col-span-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="h-2.5 w-40 rounded-full bg-slate-200" />
                      <div className="mt-2 h-2 w-24 rounded-full bg-slate-100" />
                    </div>
                    <div className="h-2 w-16 rounded-full bg-blue-100" />
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
                    <div className="h-2 w-2/3 rounded-full bg-blue-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-slate-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Everything you need to stay ahead</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Four simple tools that work together, from discovering opportunities to celebrating your acceptances.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="card-hover rounded-xl border border-slate-200 bg-white p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">How it works</h2>
            <p className="mt-3 text-base text-slate-600">Three steps from a blank profile to an organized application season.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Build your profile',
                text: 'Enter your education level, degree, university, CGPA and family income once. It stays on your device.',
              },
              {
                step: '2',
                title: 'Check your matches',
                text: 'The eligibility checker compares your profile with each demo scholarship and explains every result in plain words.',
              },
              {
                step: '3',
                title: 'Track and complete',
                text: 'Add opportunities to your tracker, move them through Applied, Pending and Completed, and prepare documents from the checklist.',
              },
            ].map((s) => (
              <div key={s.step} className="relative rounded-xl border border-slate-200 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-slate-100 bg-blue-600 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 text-center sm:grid-cols-3 sm:px-6">
          {[
            { icon: ShieldCheck, text: 'Private by design — data saved locally on your device' },
            { icon: CheckCircle2, text: 'Clear eligibility results, not vague scores' },
            { icon: Sparkles, text: 'Clean, focused workflow with zero distractions' },
          ].map((t, i) => (
            <div key={i} className="flex items-center justify-center gap-3 text-white">
              <t.icon className="h-6 w-6 shrink-0 opacity-90" />
              <p className="text-sm font-medium leading-snug">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA + Footer */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Ready to get organized?</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
            Open the dashboard, complete your profile in two minutes, and see which demo opportunities fit you best.
          </p>
          <Link
            to="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Open Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold text-slate-900">
              Taleem<span className="text-blue-600">Track</span>
            </span>
          </div>
          <p className="text-xs text-slate-400">
            All scholarship listings shown in the app are clearly-labeled demo data, not verified offers.
          </p>
        </div>
      </footer>
    </div>
  )
}
