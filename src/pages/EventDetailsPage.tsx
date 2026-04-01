import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    getEvent,
    toggleRegistration
} from "../services/eventApi";
import type { Event } from "../types/Event";
import type { Attendee } from "../types/Attendee";

const CURRENT_USER: Attendee = {
    id: "me",
    fullName: "Moi",
    team: "Frontend",
};

export function EventDetailsPage() {
    const { id } = useParams<{ id: string }>();

    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        setLoading(true);

        getEvent(id)
            .then((e) => {
                setEvent(e);
            })
            .catch(() => setError("Erreur"))
            .finally(() => setLoading(false));
    }, [id]);


    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            setMessage(null);;
        }, 2000);

        return () => clearTimeout(timer);
    }, [message]);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur de chargement</p>;
    if (!event) return <p>Événement introuvable</p>;

    const isRegistered = event.attendees.some((a) => a.id === CURRENT_USER.id);

    const placesLeft = event.capacity - event.attendees.length;
    const isFull = placesLeft === 0;

    const handleToggle = () => {
        const updated = toggleRegistration(
            event.attendees,
            CURRENT_USER,
            event.capacity
        );

        setEvent({ ...event, attendees: updated });

        const map = JSON.parse(
            localStorage.getItem("event-attendees") || "{}"
        );

        map[event.id] = updated;

        localStorage.setItem("event-attendees", JSON.stringify(map));

        const isNowRegistered = updated.some(a => a.id === CURRENT_USER.id);

        setMessage(
            isNowRegistered
            ? "Inscription réussie"
            : "Désinscription réussie"
        );
    };

    return (
        <div>
            <h1>{event.title}</h1>
            <p>{event.description}</p>

            <p>{new Date(event.date).toLocaleString()}</p>
            <p>{event.location}</p>

            <button onClick={handleToggle} disabled={!isRegistered && isFull}>
                {isRegistered ? "Se désinscrire" : "S’inscrire"}
            </button>

            {message && <p className="feedback">{message}</p>}

            {placesLeft > 0 ? (
                <p>
                    {placesLeft} place{placesLeft > 1 ? "s" : ""} restante{placesLeft > 1 ? "s" : ""}
                </p>
                ) : (
                <p>Complet</p>
            )}

            <ul>
                {event.attendees.map((a) => (
                <li key={a.id}>
                    {a.fullName} ({a.team})
                </li>
                ))}
            </ul>
        </div>
    );
}