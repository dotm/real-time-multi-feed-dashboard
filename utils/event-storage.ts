import { EVENTS_KEY, MAX_EVENTS } from '@/constenum/event-storage'
import { BaseEventSchema, type BaseEvent } from '@/types/base-event'

export function getStoredEvents(): BaseEvent[] {
  try {
    const raw = localStorage.getItem(EVENTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Validate each item
    return parsed
      .map((item) => BaseEventSchema.safeParse(item))
      .filter((res) => res.success)
      .map((res) => (res as any).data) // safeParse returns success typed
  } catch {
    return []
  }
}

function setStoredEvents(events: BaseEvent[]) {
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events))
}

export function appendStoredEvent(newEvent: BaseEvent) {
  const currentEvents = getStoredEvents()

  // Prevent duplicates
  const exists = currentEvents.some((e) => e.id === newEvent.id)
  if (exists) return currentEvents

  // Add new event at start
  const updated = [newEvent, ...currentEvents]

  // Trim oldest if over threshold
  if (updated.length > MAX_EVENTS) {
    updated.length = MAX_EVENTS
  }

  setStoredEvents(updated)
  return updated
}
