import type { Event } from "../types/Event";
import { Link } from "react-router-dom";
import "./EventCard.css";

type Props = {
    event: Event;
};

export function EventCard({ event }: Props) {
    const date = new Date(event.date).toLocaleDateString();
    const isFull = event.attendees.length >= event.capacity;

    return (
        <Link to={`/events/${event.id}`} className="event-card-link">
            <div className="event-card">
                <h2 className="event-title">{event.title}</h2>
                <p className="event-description">{event.description}</p>

                <p><strong>Date :</strong> {date}</p>
                <p><strong>Lieu :</strong> {event.location}</p>
                <p>
                    <strong>Capacité : </strong> {event.capacity}
                    {isFull && <span className="full"> Complet</span>}
                </p>

                <div className="event-tags">
                    {event.tags.map((tag) => (
                        <span key={tag} className="tag">
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    );
}