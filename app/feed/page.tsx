'use client'

import { ConnectionStatus } from '@/components/connection-status'
import { EventSearchBar } from '@/components/event-search-bar'
import { EventVirtualizedList } from '@/components/event-virtualized-list'
import { FeedTabs } from '@/components/feed-tabs'
import { Feed } from '@/constenum/feed'
import { BaseEvent } from '@/types/base-event'
import { generateEvents } from '@/utils/event-generator'
import { useState } from 'react'

const MOCK_EVENTS: BaseEvent[] = generateEvents(1000)

export default function FeedPage() {
  const [activeFeed, setActiveFeed] = useState<Feed>('North Gate')
  const [query, setQuery] = useState('')
  const [connectionActive, setConnectionActive] = useState(false)

  const filteredEvents = MOCK_EVENTS.filter(
    (event) =>
      event.feed === activeFeed &&
      (event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.body?.toLowerCase().includes(query.toLowerCase()))
  )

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
