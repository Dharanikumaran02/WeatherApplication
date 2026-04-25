import { useUnit } from "../context/UnitContext";

export default function HourlyForecast({ data }) {
  const { convert } = useUnit();

  if (!data || !data.hourly) return null;

  return (
    <div className="p-4 bg-white/20 backdrop-blur rounded-2xl text-white">
      <h2 className="text-xl font-bold mb-3">Hourly Forecast</h2>

      <div className="flex gap-3 overflow-x-auto">
        {data.hourly.map((h, i) => (
          <div
            key={i}
            className="min-w-[80px] bg-white/10 p-3 rounded-xl text-center"
          >
            <p className="text-xs">
              {new Date(h.time).getHours()}:00
            </p>

            <p className="text-lg font-bold">
              {convert(h.temp)}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}