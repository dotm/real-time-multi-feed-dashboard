import { Feed } from "@/constenum/feed";

export type BaseEvent = {
  id: string;
  feed: Feed; // which feed it belongs to
  ts: number; // unix ms
  title: string;
  body?: string;
};