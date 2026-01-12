'use client'

import React, { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { BaseEvent } from '@/types/base-event'

interface EventVirtualizedListProps {
  events: BaseEvent[]
  height?: number // container height in px
  estimateSize?: number // approximate row height
}

export function EventVirtualizedList({
  events,
  height = 500,
  estimateSize = 70,
}: EventVirtualizedListProps) {
  const parentRef = useRef<HTMLDivElement>(null)

  const rowVirtualizer = useVirtualizer({
    count: events.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateSize,
    overscan: 4,
  })

  if (events.length === 0) {
    return (
      <div className={`h-[${height}px] flex items-center justify-center`}>
        <p className="text-sm text-gray-300">No events found.</p>
      </div>
    )
  }

  return (
    <section
      ref={parentRef}
      className={`space-y-3 overflow-auto`}
      style={{ height: `${height}px` }}
    >
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const event = events[virtualRow.index]

          return (
            <article
              key={event.id}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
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
                <p className="text-sm text-gray-400">{event.body}</p>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
