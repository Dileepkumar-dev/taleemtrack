import { X, CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Toast() {
  const { toast, showToast } = useApp()
  if (!toast) return null
  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[90%] max-w-sm -translate-x-1/2 animate-fade-up">
      <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
        <span className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          {toast}
        </span>
        <button
          onClick={() => showToast('')}
          aria-label="Dismiss notification"
          className="text-slate-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
