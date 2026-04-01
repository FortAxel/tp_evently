import { useEffect, useMemo, useState } from "react";
import { getEvents } from "../services/eventApi";
import type { Event } from "../types/Event";
import { EventCard } from "../components/EventCard";
import { EventsFilters } from "../components/EventsFilters";
import "./EventsListPage.css";

export function EventsListPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState(() => {
      const saved = localStorage.getItem("filters");
      return saved ? JSON.parse(saved).search || "" : "";
    });

    const [selectedTag, setSelectedTag] = useState(() => {
      const saved = localStorage.getItem("filters");
      return saved ? JSON.parse(saved).selectedTag || "" : "";
    });

    useEffect(() => {
      setLoading(true);

      getEvents()
        .then((apiEvents) => {
          setEvents(apiEvents); 
        })
        .catch(() => setError("Erreur"))
        .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
      localStorage.setItem("filters", JSON.stringify({ search, selectedTag }));
    }, [search, selectedTag]);

    const tags = useMemo(() => {
      const allTags = events.flatMap((e) => e.tags);
      return Array.from(new Set(allTags));
    }, [events]);

    const filteredEvents = useMemo(() => {
      return events.filter((event) => {
        const matchSearch =
          event.title.toLowerCase().includes(search.toLowerCase()) ||
          event.description.toLowerCase().includes(search.toLowerCase());

        const matchTag =
        selectedTag === "" || event.tags.includes(selectedTag);

        return matchSearch && matchTag;
      });
    }, [events, search, selectedTag]);

    const sortedEvents = [...filteredEvents].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const handleReset = () => {
      setSearch("");
      setSelectedTag("");
    };

    const handleSearchChange = (value: string) => {
      setSearch(value);
    };

    const handleTagChange = (value: string) => {
      setSelectedTag(value);
    };

  if (loading) return <p className="status">Chargement...</p>;
  if (error) return <p className="status error">{error}</p>;
  if (events.length === 0) return <p>Aucun événement</p>;

  return (
    <div className="events-page">
      <h1>Événements</h1>

      <EventsFilters
        search={search}
        selectedTag={selectedTag}
        tags={tags}
        onSearchChange={handleSearchChange}
        onTagChange={handleTagChange}
        onReset={handleReset}
      />

      {sortedEvents.length === 0 ? (
        <p className="status">Aucun résultat</p>
      ) : (
        <>
          <p>
            {sortedEvents.length} affichés / {events.length} total
          </p>
          <div className="events-grid">
            {sortedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}