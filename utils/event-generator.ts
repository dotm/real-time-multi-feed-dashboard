import { Feed, FEEDS } from '@/constenum/feed'
import { BaseEvent } from "@/types/base-event";

function generateEventId(): string {
  const timeHex = Date.now().toString(16) // unix ms → hex
  const randomHex = Math.floor(Math.random() * 0xfffff) // 5 hex digits
    .toString(16)
    .padStart(5, '0')

  return `${timeHex}${randomHex}`
}

function getRandomFeed(): Feed {
  const index = Math.floor(Math.random() * FEEDS.length)
  return FEEDS[index]
}

function getRandomAction(): string {
  const actions = ["entered", "exited"] as const
  const index = Math.floor(Math.random() * actions.length)
  return actions[index]
}

function getRandomName(): string {
  const names = ['Melissa', 'Rudy', 'Andreas', 'Catherine', 'Daniel', 'Evelyn', 'Frank', 'Grace', 'Hannah', 'Ivan', 'Julia', 'Kevin', 'Laura', 'Michael', 'Nina', 'Oscar', 'Paula', 'Quentin', 'Rachel', 'Thomas'] as const
  const index = Math.floor(Math.random() * names.length)
  return names[index]
}

function getRandomBody(): string | undefined {
  const bodies = [undefined, "With car", "With motorcycle", "On foot"] as const
  const index = Math.floor(Math.random() * bodies.length)
  return bodies[index]
}

function generateEvent(): BaseEvent {
  const feed = getRandomFeed()
  return {
    id: generateEventId(),
    feed: feed,
    ts: Date.now(),
    title: `${getRandomName()} ${getRandomAction()} ${feed}`,
    body: getRandomBody(),
  }
}

export function generateEvents(numberOfEvents: number): BaseEvent[] {
  if (numberOfEvents <= 0) return []

  return Array.from({ length: numberOfEvents }, generateEvent)
}