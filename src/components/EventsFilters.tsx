import "./EventsFilters.css";

type Props = {
  search: string;
  selectedTag: string;
  tags: string[];

  onSearchChange: (value: string) => void;
  onTagChange: (value: string) => void;
  onReset: () => void;
};

export const EventsFilters = ({
  search,
  selectedTag,
  tags,
  onSearchChange,
  onTagChange,
  onReset,
}: Props) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        value={selectedTag}
        onChange={(e) => onTagChange(e.target.value)}
      >
        <option value="">Tous les tags</option>
        {tags.map((tag) => (
          <option key={tag} value={tag}>
            {tag}
          </option>
        ))}
      </select>

      <button onClick={onReset}>Reset</button>
    </div>
  );
}