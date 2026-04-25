import { useUnit } from "../context/UnitContext";
import { describe } from "../lib/weatherApi";

export default function CurrentWeather({ data }) {
  const { convert, unit } = useUnit();

  return (
    <div className="p-4 bg-white/20 rounded">
      <h2>{data.city}</h2>
      <h1>
        {convert(data.temp)}°{unit}
      </h1>
      <p>{describe(data.code)}</p>
    </div>
  );
}