import type { Attendee } from "./Attendee";

export type Event = {
  id: string
  title: string
  description: string
  date: string
  location: string
  capacity: number
  tags: string[]
  attendees: Attendee[] 
}