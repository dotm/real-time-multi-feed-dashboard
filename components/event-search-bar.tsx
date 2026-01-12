interface EventSearchBarProps {
  query: string
  onQueryChange: (newQuery: string) => void
}

export function EventSearchBar({ query, onQueryChange }: EventSearchBarProps) {
  return (
    <input
      type="search"
      placeholder="Search events..."
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      className="
        w-full
        rounded-md
        border
        border-gray-300
        px-3
        py-2
        text-sm
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
      "
    />
  )
}
