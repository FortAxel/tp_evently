import { useState } from "react";
import { createEvent } from "../services/eventApi";
import type { Event } from "../types/Event";
import { useNavigate } from "react-router-dom";

export function CreateEventPage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [capacity, setCapacity] = useState(10);
    const [tags, setTags] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const navigate = useNavigate();

    const validate = () => {
        if (!title.trim()) return "Le titre est requis";
        if (!description.trim()) return "La description est requise";
        if (!date) return "La date est requise";
        if (!location.trim()) return "Le lieu est requis";
        if (capacity <= 0) return "Capacité invalide";
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError(null);
        setSuccess(false);

        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            const newEvent: Omit<Event, "id"> = {
                title,
                description,
                date,
                location,
                capacity,
                tags: tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                attendees: []
            };

            await createEvent(newEvent);

            setSuccess(true);

            navigate("/")

            setTitle("");
            setDescription("");
            setDate("");
            setLocation("");
            setCapacity(10);
            setTags("");
        } catch {
            setError("Erreur lors de la création");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>Créer un événement</h1>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Titre"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    type="datetime-local"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <input
                    placeholder="Lieu"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                />

                <input
                    placeholder="Tags (séparés par des virgules)"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Création..." : "Créer"}
                </button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>Événement créé !</p>}
        </div>
    );
}