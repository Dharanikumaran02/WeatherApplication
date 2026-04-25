import { useState, useRef } from "react";
import { Search, MapPin } from "lucide-react";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const city = text.trim();
    if (!city) {
      inputRef.current?.focus();
      return;
    }

    onSearch(city);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 w-full"
    >
      {/* INPUT */}
      <div className="relative flex-1">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />

        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search city (e.g. Chennai)"
          className="w-full rounded-2xl bg-white border border-gray-300 pl-10 pr-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* BUTTON */}
      <button
        type="submit"
        className="rounded-2xl bg-blue-500 px-5 py-3 text-white font-semibold hover:bg-blue-600 transition flex items-center gap-2"
      >
        <Search className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}