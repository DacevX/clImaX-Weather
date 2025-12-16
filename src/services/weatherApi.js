const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function fetchWeather(city) {
  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(
      city.trim()
    )}&appid=${API_KEY}&units=metric&lang=es`
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.mesage || "Error en la API");
  }

  return response.json();
}
