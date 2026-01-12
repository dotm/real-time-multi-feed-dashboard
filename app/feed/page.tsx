'use client'

import { ConnectionStatus } from '@/components/connection-status'
import { EventSearchBar } from '@/components/event-search-bar'
import { EventVirtualizedList } from '@/components/event-virtualized-list'
import { FeedTabs } from '@/components/feed-tabs'
import { Feed } from '@/constenum/feed'
import { BaseEvent, BaseEventSchema } from '@/types/base-event'
import { appendStoredEvent, getStoredEvents } from '@/utils/event-storage'
import { useEffect, useRef, useState } from 'react'

export default function FeedPage() {
  const [events, setEvents] = useState<BaseEvent[]>(() => getStoredEvents())
  const [connectionActive, setConnectionActive] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const retryTimeoutRef = useRef<number | null>(null)
  const retryCountRef = useRef(0)
  const MAX_RETRY_DELAY = 60000 // 60 seconds max
  const [activeFeed, setActiveFeed] = useState<Feed>('North Gate')
  const [query, setQuery] = useState('')

  const filteredEvents = events.filter(
    (event) =>
      event.feed === activeFeed &&
      (event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.body?.toLowerCase().includes(query.toLowerCase()))
  )

  function connectWebSocket() {
    const ws = new WebSocket('ws://localhost:4000')
    wsRef.current = ws

    ws.onopen = () => {
      console.log('WebSocket connected')
      setConnectionActive(true)
      retryCountRef.current = 0 // reset backoff
    }

    ws.onclose = () => {
      console.log('WebSocket disconnected')
      setConnectionActive(false)

      // Exponential backoff
      const delay = Math.min(1000 * 2 ** retryCountRef.current, MAX_RETRY_DELAY)
      console.log(`Reconnecting in ${delay / 1000}s...`)
      retryTimeoutRef.current = window.setTimeout(() => {
        retryCountRef.current += 1
        connectWebSocket()
      }, delay)
    }

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data)
        if (msg.type === 'event') {
          const parseResult = BaseEventSchema.safeParse(msg.data)

          if (parseResult.success) {
            const validEvent = parseResult.data
            appendStoredEvent(validEvent)
            setEvents(getStoredEvents())
          } else {
            // ignore invalid/malformed event
            console.warn('Received malformed event:', msg.data)
          }
        }
      } catch (err) {
        console.error('Failed to parse WebSocket message', err)
      }
    }
  }

  useEffect(() => {
    connectWebSocket()

    return () => {
      // Cleanup
      if (wsRef.current) wsRef.current.close()
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current)
    }
  }, [])

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 space-y-6">
      {/* Title */}
      <div className='flex justify-between'>
        <h1 className="text-2xl font-semibold tracking-tight">
          Mega-Mall Tracking
        </h1>
        <ConnectionStatus connectionActive={connectionActive} />
      </div>

      <EventSearchBar query={query} onQueryChange={setQuery} />

      <FeedTabs
        feeds={['North Gate', 'South Gate']}
        activeFeed={activeFeed}
        onSelect={setActiveFeed}
      />

      <EventVirtualizedList
        events={filteredEvents}
        height={500} // optional
        estimateSize={80} // optional
      />
    </main>
  )
}
