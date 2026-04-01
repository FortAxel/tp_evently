import type { Attendee } from "../types/Attendee"
import { initialEvents } from "./fakeDb";
import type { Event } from "../types/Event";

type HolidayDto = {
	date: string // "2026-05-01"
	localName: string
	name: string
	countryCode: string
	types: string[]
}

export type EventAPI = {
	id: string
	title: string
	description: string
	date: string // ISO
	location: string
	capacity: number
	tags: string[]
}

const URL = "https://date.nager.at/api/v3/PublicHolidays/2026/FR"

function toEvent(h: HolidayDto): Event {
	// on convertit la date YYYY-MM-DD en ISO (à minuit locale)
	const iso = new Date(`${h.date}T00:00:00`).toISOString()

	return {
		id: h.date,
		title: h.localName,
		description: `${h.name} (jour férié)` ,
		date: iso,
		location: "France (national)",
		capacity: 50,
		tags: h.types,
    attendees: [],
	}
}

export async function getEvents(): Promise<Event[]> {
  const res = await fetch(URL);
  if (!res.ok) throw new Error("Erreur API");

  const holidays: HolidayDto[] = await res.json();
  const apiEvents = holidays.map(toEvent);

  const customEvents: Event[] = JSON.parse(localStorage.getItem("custom-events") || "[]");
  const allEvents = [...apiEvents, ...customEvents, ...initialEvents];

  const attendeesMap = JSON.parse(
    localStorage.getItem("event-attendees") || "{}"
  );

  return allEvents.map(e => ({
    ...e,
    attendees: attendeesMap[e.id] || e.attendees
  }));
}

export async function getEvent(id: string): Promise<Event> {
  const events = await getEvents();

  const event = events.find((e) => e.id === id);

  if (!event) throw new Error("Événement introuvable");

  return event;
}

export const toggleRegistration = (
  attendees: Attendee[],
  user: Attendee,
  capacity: number
): Attendee[] => {
  const isRegistered = attendees.some((a) => a.id === user.id);

  if (isRegistered) {
    return attendees.filter((a) => a.id !== user.id);
  }

  if (attendees.length >= capacity) {
    return attendees; 
  }

  return [...attendees, user];
}

export const createEvent = async (event: Omit<Event, "id">): Promise<EventAPI> => {
  await new Promise((res) => setTimeout(res, 800));

  const newEvent = {
    ...event,
    id: String(Date.now()),
  };

  const existing = JSON.parse(localStorage.getItem("custom-events") || "[]");
  localStorage.setItem(
    "custom-events",
    JSON.stringify([...existing, newEvent])
  );

  return newEvent;
};