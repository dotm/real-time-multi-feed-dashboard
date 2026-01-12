import { FEEDS } from "@/constenum/feed";
import { z } from 'zod'

export const BaseEventSchema = z.object({
  id: z.string(),
  feed: z.enum(FEEDS),
  ts: z.number(),
  title: z.string(),
  body: z.string().optional(),
})

export type BaseEvent = z.infer<typeof BaseEventSchema>