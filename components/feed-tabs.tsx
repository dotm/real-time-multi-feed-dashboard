import { Feed } from '@/constenum/feed'
import { FeedTab } from './feed-tab'

interface FeedTabsProps {
  feeds: Feed[]
  activeFeed: Feed
  onSelect: (feed: Feed) => void
}

export function FeedTabs({ feeds, activeFeed, onSelect }: FeedTabsProps) {
  return (
    <div className="flex gap-2">
      {feeds.map((feed) => (
        <FeedTab
          key={feed}
          feed={feed}
          isActive={activeFeed === feed}
          onClick={() => onSelect(feed)}
        />
      ))}
    </div>
  )
}
