import { jsPDF } from 'jspdf'

function safeValue(value) {
  return value && String(value).trim() ? String(value) : '-'
}

function formatTimestamp(value) {
  const date = value ? new Date(value) : new Date()
  if (Number.isNaN(date.getTime())) return safeValue(value)
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export function downloadPatientReport({ patient, timestamp }) {
  const doc = new jsPDF()
  const generatedAt = formatTimestamp(timestamp)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.text('Patient Intake Report', 20, 22)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.text(`Generated at: ${generatedAt}`, 20, 30)

  doc.setDrawColor(210, 220, 235)
  doc.line(20, 35, 190, 35)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.text('Patient Details', 20, 45)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.text(`Name: ${safeValue(patient?.name)}`, 20, 55)
  doc.text(`Age: ${safeValue(patient?.age)}`, 20, 64)
  doc.text(`Ward: ${safeValue(patient?.ward)}`, 20, 73)

  doc.setFont('helvetica', 'bold')
  doc.text('Query:', 20, 84)
  doc.setFont('helvetica', 'normal')
  doc.text(doc.splitTextToSize(safeValue(patient?.query), 165), 20, 92)

  doc.save('patient-intake-report.pdf')
}
