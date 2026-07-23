/**
 * Renders bot copy with optional **bold** segments (e.g. ward name).
 */
export function BotMessageText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/)
    if (bold) {
      return (
        <strong key={i} className="font-semibold text-slate-800">
          {bold[1]}
        </strong>
      )
    }
    return <span key={i}>{part}</span>
  })
}
