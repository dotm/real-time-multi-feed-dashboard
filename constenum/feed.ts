export const FEEDS = ['North Gate', 'South Gate'] as const
export type Feed = typeof FEEDS[number]