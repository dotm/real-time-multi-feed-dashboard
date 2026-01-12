'use client'

import { Feed } from '@/constenum/feed'
import { BaseEvent } from '@/types/base-event'
import { useState } from 'react'

const MOCK_EVENTS: BaseEvent[] = [
  {
    id: '1',
    feed: 'North Gate',
    ts: Date.now(),
    title: 'Melissa entered North Gate',
    body: 'Car with license plate B2451',
  },
  {
    id: '2',
    feed: 'South Gate',
    ts: Date.now(),
    title: 'Rudy exited South Gate',
  },
]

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
        <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1">
          <span className={`h-2 w-2 rounded-full ${connectionActive ? "bg-green-500" : "bg-red-500"}`} />
          <span className="text-sm font-medium text-gray-800">
            {connectionActive ? "Feed Connected" : "Feed Disconnected"}
          </span>
        </div>
      </div>

      {/* Search */}
      <input
        type="search"
        placeholder="Search events..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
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

      {/* Feed Tabs */}
      <div className="flex gap-2">
        {(['North Gate', 'South Gate'] as Feed[]).map((feed) => {
          const isActive = activeFeed === feed

          return (
            <button
              key={feed}
              onClick={() => setActiveFeed(feed)}
              className={`
                rounded-md
                px-4
                py-2
                text-sm
                font-medium
                transition
                cursor-pointer
                ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {feed}
            </button>
          )
        })}
      </div>

      {/* Event List */}
      <section className="space-y-3">
        {filteredEvents.length === 0 && (
          <p className="text-sm text-gray-300">No events found.</p>
        )}

        {filteredEvents.map((event) => (
          <article
            key={event.id}
            className="
              rounded-md
              border
              border-gray-200
              px-4
              py-3
              space-y-1
            "
          >
            <div className="flex justify-between items-start">
              <h3 className="text-sm font-medium text-gray-300">
                {event.title}
              </h3>
              <time className="text-xs text-gray-400">
                {new Date(event.ts).toLocaleString()}
              </time>
            </div>

            {event.body && (
              <p className="text-sm text-gray-400">
                {event.body}
              </p>
            )}
          </article>
        ))}
      </section>
    </main>
  )
}
