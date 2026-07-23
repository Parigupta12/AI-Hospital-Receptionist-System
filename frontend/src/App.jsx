import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { submitPatient } from './api/submitPatient.js'
import { BotMessageText } from './components/BotMessageText.jsx'
import { PatientSummaryCard } from './components/PatientSummaryCard.jsx'
import {
  WELCOME_MESSAGE,
  advanceConversation,
  createInitialFlowState,
} from './flow/conversationEngine.js'
import { WARDS } from './flow/classifyWard.js'
import { downloadPatientReport } from './utils/downloadPatientReport.js'

let msgSeq = 0
function nextId() {
  msgSeq += 1
  return `m-${msgSeq}`
}

export default function App() {
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const endRef = useRef(null)
  const typingTimerRef = useRef(null)
  const formId = useId()

  const [messages, setMessages] = useState(() => [
    { id: 'welcome', role: 'bot', text: WELCOME_MESSAGE },
  ])
  const [flowState, setFlowState] = useState(createInitialFlowState)
  const [input, setInput] = useState('')
  const [submissionStatus, setSubmissionStatus] = useState('idle')
  const [botTyping, setBotTyping] = useState(false)
  const [reportTimestamp, setReportTimestamp] = useState('')

  useEffect(() => {
    // Smoothly follow new messages (demo-friendly UX).
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages])

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current)
      }
    }
  }, [])

  const submitFlow = useCallback(async (patient) => {
    setSubmissionStatus('sending')
    try {
      const response = await submitPatient({
        patient_name: patient.name,
        patient_age: patient.age,
        patient_query: patient.query,
        ward: patient.ward,
      })
      setSubmissionStatus('success')
      setReportTimestamp(response?.server_time || new Date().toISOString())
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: 'bot',
          text: '✔ Patient data submitted successfully.',
        },
      ])
    } catch (e) {
      setSubmissionStatus('error')
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: 'bot',
          text: `Sorry, submission failed: ${e.message}. You can retry below.`,
        },
      ])
    }
  }, [])

  const resetSession = useCallback(() => {
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current)
      typingTimerRef.current = null
    }
    setBotTyping(false)
    setSubmissionStatus('idle')
    setReportTimestamp('')
    setInput('')
    setFlowState(createInitialFlowState())
    setMessages([{ id: 'welcome', role: 'bot', text: WELCOME_MESSAGE }])
    // Put focus back for quick demos.
    setTimeout(() => inputRef.current?.focus(), 0)
  }, [])

  const handleSend = (e) => {
    e.preventDefault()
    if (
      flowState.step === 'complete' ||
      submissionStatus === 'sending' ||
      botTyping
    )
      return
    const text = input.trim()
    if (!text) return

    const userMsg = { id: nextId(), role: 'user', text }
    const wasAwaitingSymptoms = flowState.step === 'awaiting_symptoms'
    const { nextState, botReplies, shouldSubmit } = advanceConversation(
      flowState,
      text,
    )

    setInput('')
    setMessages((prev) => [
      ...prev,
      userMsg,
      ...(botReplies.length ? [{ id: 'typing', role: 'bot', text: 'Typing…' }] : []),
    ])

    if (!botReplies.length) return

    setBotTyping(true)
    let repliesToSend = [...botReplies]

    // UI-only enrichment: combine classification + severity + next step into one clear message.
    if (wasAwaitingSymptoms && nextState?.patient?.ward) {
      let combinedMessage = ''
      if (nextState.patient.ward === WARDS.EMERGENCY) {
        combinedMessage =
          'Based on your symptoms, you are assigned to **Emergency Ward**.\n' +
          'Immediate medical attention is recommended.\n\n' +
          '**To proceed, please tell me your full name.**'
      } else if (nextState.patient.ward === WARDS.MENTAL_HEALTH) {
        combinedMessage =
          'You are assigned to **Mental Health Ward**.\n' +
          'Support from a specialist is recommended.\n\n' +
          '**Please tell me your full name.**'
      } else {
        combinedMessage =
          'You are assigned to **General Ward**.\n' +
          'A standard consultation is sufficient.\n\n' +
          '**Please tell me your full name.**'
      }
      repliesToSend = [combinedMessage]
    }

    const typingDelay = 800 + Math.floor(Math.random() * 401)
    typingTimerRef.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== 'typing'),
        ...repliesToSend.map((t) => ({ id: nextId(), role: 'bot', text: t })),
      ])
      // Keep summary synchronized with visible bot output.
      setTimeout(() => setFlowState(nextState), 40)
      setBotTyping(false)
      typingTimerRef.current = null

      if (shouldSubmit) {
        void submitFlow(nextState.patient)
      }
    }, typingDelay)
  }

  const handleRetry = () => {
    if (flowState.step !== 'complete') return
    void submitFlow(flowState.patient)
  }

  const inputLocked =
    submissionStatus === 'sending' || flowState.step === 'complete' || botTyping

  const handleDownloadReport = () => {
    if (submissionStatus !== 'success') return
    downloadPatientReport({
      patient: flowState.patient,
      timestamp: reportTimestamp,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50">
      <header className="border-b border-sky-100/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 ring-1 ring-sky-200">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M4 21h16" />
                <path d="M6 21V7l6-4 6 4v14" />
                <path d="M9 11h6" />
                <path d="M12 8v6" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                AI Hospital Receptionist
              </h1>
              <p className="text-sm text-slate-600">
                Triage, intake, and simulated handoff to records
              </p>
            </div>
          </div>
          <div className="text-xs text-slate-400">
            AI-powered patient triage and smart hospital intake system
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_340px] lg:items-stretch lg:gap-8">
        <section className="flex min-h-[480px] flex-col rounded-2xl bg-white shadow-xl shadow-sky-200/60 ring-1 ring-sky-100">
          <div className="border-b border-slate-100 px-4 py-3">
            <h2 className="text-sm font-semibold text-slate-800">Conversation</h2>
            <p className="text-xs text-slate-500">One question at a time</p>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            role="log"
            aria-live="polite"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`message-enter flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={
                    m.role === 'user'
                      ? 'max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-gradient-to-r from-sky-600 to-blue-600 px-5 py-3 text-sm leading-relaxed text-white shadow-md shadow-sky-600/25'
                      : 'max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-md bg-slate-100 px-5 py-3 text-sm leading-relaxed text-slate-800 ring-1 ring-slate-200/80'
                  }
                >
                  {m.role === 'user' ? (
                    m.text
                  ) : (
                    <BotMessageText text={m.text} />
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form
            id={formId}
            onSubmit={handleSend}
            className="border-t border-slate-100 p-4"
          >
            {submissionStatus === 'success' && (
              <div className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">
                ✔ Patient data submitted successfully
              </div>
            )}
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor={`${formId}-input`} className="sr-only">
                Your message
              </label>
              <input
                id={`${formId}-input`}
                ref={inputRef}
                type="text"
                autoComplete="off"
                placeholder={
                  inputLocked
                    ? 'Session complete'
                    : 'Type your answer…'
                }
                disabled={inputLocked}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 disabled:cursor-not-allowed disabled:bg-slate-50"
              />
              <button
                type="submit"
                disabled={inputLocked || !input.trim()}
                className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-sky-600/25 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Send
              </button>
            </div>
            {flowState.step === 'complete' && submissionStatus === 'error' && (
              <button
                type="button"
                onClick={handleRetry}
                className="mt-2 w-full rounded-xl border border-sky-200 bg-sky-50 py-2 text-sm font-medium text-sky-800 hover:bg-sky-100 sm:w-auto"
              >
                Retry submission
              </button>
            )}
            {flowState.step === 'complete' && (
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                {submissionStatus === 'success' && (
                  <button
                    type="button"
                    onClick={handleDownloadReport}
                    className="w-full rounded-xl border border-sky-200 bg-sky-50 py-2 text-sm font-semibold text-sky-800 shadow-sm transition hover:bg-sky-100 sm:w-auto"
                  >
                    Download Report (PDF)
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetSession}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 sm:w-auto"
                >
                  Start New Patient
                </button>
              </div>
            )}
          </form>
        </section>

        <PatientSummaryCard
          patient={flowState.patient}
          submissionStatus={submissionStatus}
        />
      </main>
    </div>
  )
}
