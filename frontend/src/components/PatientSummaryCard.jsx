import { WARDS } from '../flow/classifyWard.js'

function SummaryIcon({ children }) {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-slate-500 ring-1 ring-slate-200">
      {children}
    </span>
  )
}

function wardBadgeClass(ward) {
  if (ward === WARDS.EMERGENCY) {
    return 'bg-red-100 text-red-700 ring-1 ring-red-200'
  }
  if (ward === WARDS.MENTAL_HEALTH) {
    return 'bg-yellow-100 text-yellow-700 ring-1 ring-yellow-200'
  }
  if (ward === WARDS.GENERAL) {
    return 'bg-blue-100 text-blue-700 ring-1 ring-blue-200'
  }
  return 'bg-slate-100 text-slate-600 ring-1 ring-slate-200'
}

export function PatientSummaryCard({ patient, submissionStatus }) {
  const dash = (v) => (v && String(v).trim() ? v : '—')

  return (
    <aside className="flex h-full min-h-0 flex-col rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100">
      <div className="mb-4 border-b border-slate-100 pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          Patient summary
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Updates as the conversation progresses
        </p>
      </div>

      <dl className="flex flex-1 flex-col gap-4 text-sm">
        <div className="border-b border-slate-100 pb-3">
          <dt className="flex items-center gap-2 font-semibold text-slate-600">
            <SummaryIcon>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M6 19c0-3 2.7-5 6-5s6 2 6 5" />
              </svg>
            </SummaryIcon>
            <span>Name</span>
          </dt>
          <dd className="mt-1 text-base font-medium text-slate-900">
            {dash(patient.name)}
          </dd>
        </div>
        <div className="border-b border-slate-100 pb-3">
          <dt className="flex items-center gap-2 font-semibold text-slate-600">
            <SummaryIcon>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l3 2" />
              </svg>
            </SummaryIcon>
            <span>Age</span>
          </dt>
          <dd className="mt-1 text-base font-medium text-slate-900">
            {dash(patient.age)}
          </dd>
        </div>
        <div className="border-b border-slate-100 pb-3">
          <dt className="flex items-center gap-2 font-semibold text-slate-600">
            <SummaryIcon>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 8h12" />
                <path d="M6 12h8" />
                <path d="M6 16h6" />
              </svg>
            </SummaryIcon>
            <span>Query</span>
          </dt>
          <dd className="mt-1 whitespace-pre-wrap text-base font-medium text-slate-900">
            {dash(patient.query)}
          </dd>
        </div>
        <div>
          <dt className="mb-2 flex items-center gap-2 font-semibold text-slate-600">
            <SummaryIcon>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M4 21h16" />
                <path d="M6 21V7l6-4 6 4v14" />
              </svg>
            </SummaryIcon>
            <span>Assigned ward</span>
          </dt>
          <dd>
            {patient.ward ? (
              <span
                className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${wardBadgeClass(patient.ward)}`}
              >
                {patient.ward}
              </span>
            ) : (
              <span className="text-slate-400">—</span>
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-6 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
        <span className="font-medium text-slate-700">Submission: </span>
        {submissionStatus === 'idle' && 'Not sent yet'}
        {submissionStatus === 'sending' && 'Sending…'}
        {submissionStatus === 'success' && (
          <span className="text-emerald-700">Data sent successfully</span>
        )}
        {submissionStatus === 'error' && (
          <span className="text-red-700">Failed — use Retry in chat</span>
        )}
      </div>
    </aside>
  )
}
