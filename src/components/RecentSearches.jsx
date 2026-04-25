export default function RecentSearches({ items, onPick, onClear }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-4 flex items-center gap-2 flex-wrap text-white">
      <span className="text-sm opacity-70">Recent:</span>

      {items.map((city, i) => (
        <button
          key={i}
          onClick={() => onPick(city)}
          className="px-3 py-1 bg-white/20 rounded-full text-sm hover:bg-white/30 transition"
        >
          {city}
        </button>
      ))}

      <button
        onClick={onClear}
        className="text-xs underline opacity-70 hover:opacity-100"
      >
        clear
      </button>
    </div>
  );
}