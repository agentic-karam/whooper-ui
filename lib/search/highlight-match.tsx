type HighlightMatchProps = {
  text: string
  query: string
  className?: string
}

export const HighlightMatch = ({ text, query, className }: HighlightMatchProps) => {
  const trimmedQuery = query.trim()

  if (!trimmedQuery) {
    return <span className={className}>{text}</span>
  }

  const lowerText = text.toLowerCase()
  const lowerQuery = trimmedQuery.toLowerCase()
  const parts: React.ReactNode[] = []
  let lastIndex = 0
  let matchIndex = lowerText.indexOf(lowerQuery, lastIndex)
  let key = 0

  while (matchIndex !== -1) {
    if (matchIndex > lastIndex) {
      parts.push(
        <span key={`text-${key++}`}>{text.slice(lastIndex, matchIndex)}</span>,
      )
    }

    parts.push(
      <mark
        key={`match-${key++}`}
        className="rounded-sm bg-[var(--whop-orange)]/20 font-medium text-[var(--whop-orange)]"
      >
        {text.slice(matchIndex, matchIndex + trimmedQuery.length)}
      </mark>,
    )

    lastIndex = matchIndex + trimmedQuery.length
    matchIndex = lowerText.indexOf(lowerQuery, lastIndex)
  }

  if (lastIndex < text.length) {
    parts.push(<span key={`text-${key++}`}>{text.slice(lastIndex)}</span>)
  }

  if (parts.length === 0) {
    return <span className={className}>{text}</span>
  }

  return <span className={className}>{parts}</span>
}
