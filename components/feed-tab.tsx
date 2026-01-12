interface FeedTabProps {
  feed: string
  isActive: boolean
  onClick: () => void
}

export function FeedTab({ feed, isActive, onClick }: FeedTabProps) {
  return (
    <button
      onClick={onClick}
      className={`
        rounded-md
        px-4
        py-2
        text-sm
        font-medium
        transition
        cursor-pointer
        ${isActive
          ? 'bg-blue-600 text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }
      `}
    >
      {feed}
    </button>
  )
}
