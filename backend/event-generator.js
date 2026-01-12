function generateEventId() {
  const timeHex = Date.now().toString(16) // unix ms → hex
  const randomHex = Math.floor(Math.random() * 0xfffff) // 5 hex digits
    .toString(16)
    .padStart(5, '0')

  return `${timeHex}${randomHex}`
}

function getRandomFeed() {
  const FEEDS = ['North Gate', 'South Gate']
  const index = Math.floor(Math.random() * FEEDS.length)
  return FEEDS[index]
}

function getRandomAction() {
  const actions = ["entered", "exited"]
  const index = Math.floor(Math.random() * actions.length)
  return actions[index]
}

function getRandomName() {
  const names = ['Melissa', 'Rudy', 'Andreas', 'Catherine', 'Daniel', 'Evelyn', 'Frank', 'Grace', 'Hannah', 'Ivan', 'Julia', 'Kevin', 'Laura', 'Michael', 'Nina', 'Oscar', 'Paula', 'Quentin', 'Rachel', 'Thomas']
  const index = Math.floor(Math.random() * names.length)
  return names[index]
}

function getRandomBody() {
  const bodies = [undefined, "With car", "With motorcycle", "On foot"]
  const index = Math.floor(Math.random() * bodies.length)
  return bodies[index]
}

function generateEvent() {
  const feed = getRandomFeed()
  return {
    id: generateEventId(),
    feed: feed,
    ts: Date.now(),
    title: `${getRandomName()} ${getRandomAction()} ${feed}`,
    body: getRandomBody(),
  }
}

export function generateEvents(numberOfEvents) {
  if (numberOfEvents <= 0) return []

  return Array.from({ length: numberOfEvents }, generateEvent)
}