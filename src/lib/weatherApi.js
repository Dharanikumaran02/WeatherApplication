// Open-Meteo API (no key needed)

export async function geocode(city) {
  const r = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );
  const j = await r.json();

  if (!j.results || !j.results.length) {
    throw new Error("City not found");
  }

  const g = j.results[0];
  return {
    lat: g.latitude,
    lon: g.longitude,
    name: g.name,
    country: g.country,
  };
}

export async function fetchWeather(city) {
  const g = await geocode(city);

  const r = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${g.lat}&longitude=${g.lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m` +
      `&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min` +
      `&timezone=auto&forecast_days=6`
  );

  const j = await r.json();

  return {
    city: g.name,
    country: g.country,
    temp: Math.round(j.current.temperature_2m),
    feels: Math.round(j.current.apparent_temperature),
    humidity: j.current.relative_humidity_2m,
    wind: Math.round(j.current.wind_speed_10m),
    code: j.current.weather_code,
    isDay: j.current.is_day === 1,
    hourly: j.hourly.time.slice(0, 12).map((t, i) => ({
      time: t,
      temp: Math.round(j.hourly.temperature_2m[i]),
      code: j.hourly.weather_code[i],
    })),
    daily: j.daily.time.map((d, i) => ({
      date: d,
      min: Math.round(j.daily.temperature_2m_min[i]),
      max: Math.round(j.daily.temperature_2m_max[i]),
      code: j.daily.weather_code[i],
    })),
  };
}

export function describe(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Showers";
  if (code <= 99) return "Thunderstorm";
  return "Unknown";
}