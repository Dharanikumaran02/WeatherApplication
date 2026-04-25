import { describe } from "../lib/weatherApi";
import { useUnit } from "../context/UnitContext";

export default function DailyForecast({ data }) {
  const { convert } = useUnit();

  if (!data || !data.daily) return null;

  return (
    <div className="p-4 bg-white/20 backdrop-blur rounded-2xl text-white">
      <h2 className="text-xl font-bold mb-3">6-Day Forecast</h2>

      <div className="space-y-2">
        {data.daily.map((day, i) => (
          <div
            key={day.date}
            className="flex justify-between items-center bg-white/10 p-3 rounded-xl"
          >
            <span className="w-20 font-medium">
              {i === 0 ? "Today" : new Date(day.date).toLocaleDateString()}
            </span>

            <span className="flex-1 text-sm text-white/80 ml-4">
              {describe(day.code)}
            </span>

            <span className="font-semibold">
              {convert(day.min)}° / {convert(day.max)}°
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}