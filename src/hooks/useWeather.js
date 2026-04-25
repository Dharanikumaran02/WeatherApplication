import { useEffect, useState } from "react";
import { fetchWeather } from "../lib/weatherApi";

export function useWeather(city) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) return;

    setLoading(true);

    fetchWeather(city)
      .then(setData)
      .finally(() => setLoading(false));
  }, [city]);

  return { data, loading };
}