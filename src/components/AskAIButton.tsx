'use client'

/**
 * Client Component for "Ask AI" button
 * Dispatches custom event to open ChatWidget
 */
export default function AskAIButton({ text = 'Ask AI' }: { text?: string }) {
  const handleClick = () => {
    const event = new CustomEvent('open-chat')
    window.dispatchEvent(event)
  }

  return (
    <button 
      onClick={handleClick}
      className="btn-primary"
    >
      {text}
    </button>
  )
}
