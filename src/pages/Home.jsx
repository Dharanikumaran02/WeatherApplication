import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import CurrentWeather from "../components/CurrentWeather";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";
import RecentSearches from "../components/RecentSearches";
import { useWeather } from "../hooks/useWeather";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useUnit } from "../context/UnitContext";

export default function Home() {
  const [city, setCity] = useState("London");
  const { data, loading } = useWeather(city);

  const [recent, setRecent] = useLocalStorage("recent", []);

  const { toggleTheme, theme } = useUnit();

  // Save recent searches
  useEffect(() => {
    if (!data?.city) return;

    setRecent((prev) => {
      const updated = [
        data.city,
        ...prev.filter((c) => c !== data.city),
      ];
      return updated.slice(0, 5);
    });
  }, [data]);

  return (
    <div className="min-h-screen text-white p-6">

      {/* HEADER */}
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">🌤 Skycast</h1>

        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-xl bg-white/30 backdrop-blur hover:bg-white/40 transition"
        >
          Theme: {theme}
        </button>
      </header>

      {/* SEARCH */}
      <SearchBar onSearch={setCity} />

      {/* RECENT SEARCHES */}
      <div className="mt-3">
        <RecentSearches
          items={recent}
          onPick={setCity}
          onClear={() => setRecent([])}
        />
      </div>

      {/* LOADING */}
      {loading && (
        <p className="mt-6 text-white/80">Loading weather...</p>
      )}

      {/* WEATHER DATA */}
      {data && !loading && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">

          <CurrentWeather data={data} />

          <HourlyForecast data={data} />

          <div className="lg:col-span-2">
            <DailyForecast data={data} />
          </div>

        </div>
      )}
    </div>
  );
}