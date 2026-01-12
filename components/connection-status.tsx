interface ConnectionStatusProps {
  connectionActive: boolean
}

export function ConnectionStatus({ connectionActive }: ConnectionStatusProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1">
      <span
        className={`h-2 w-2 rounded-full ${
          connectionActive ? 'bg-green-500' : 'bg-red-500'
        }`}
      />
      <span className="text-sm font-medium text-gray-800">
        {connectionActive ? 'Feed Connected' : 'Feed Disconnected'}
      </span>
    </div>
  )
}
