import { useRef, useState } from "react";
import { fetchWeather } from "../services/weatherApi";

/**
 * Hook central de dominio para manejo del clima
 *
 * Responsabilidades:
 * - Orquestar llamadas a la API de clima
 * - Normalizar la respuesta externa
 * - Implementar cache en memoria con TTL
 * - Exponer una interfaz limpia a la UI
 */
export default function useWeather() {
  // Estado de carga (UX)
  const [loading, setLoading] = useState(false);

  // Estado del clima normalizado
  const [weather, setWeather] = useState(null);

  // Mensaje de error para el usuario
  const [error, setError] = useState(null);

  // Memoria de eventos (cache en memoria)
  const memoryRef = useRef({});

  // Tiempo de vida del cache: 7 minutos
  const CACHE_TTL = 7 * 60 * 1000;

  const searchWeather = async (query) => {
    const key = query.trim().toLowerCase();
    if (!key) return;

    const now = Date.now();
    const cached = memoryRef.current[key];

    // Cache hit
    if (cached) {
      const isExpired = now - cached.timestamp > CACHE_TTL;

      if (!isExpired) {
        if (cached.status === "SUCCESS") {
          setWeather(cached.data);
          setError(null);
          return;
        }

        if (cached.status === "ERROR") {
          setWeather(null);
          setError(cached.error);
          return;
        }
      }

      // Cache expirado
      delete memoryRef.current[key];
    }

    try {
      setLoading(true);
      setError(null);

      const rawData = await fetchWeather(query);

      const normalizedWeather = {
        city: rawData.name,
        country: rawData.sys.country,
        temperature: rawData.main.temp,
        feelsLike: rawData.main.feels_like,
        humidity: rawData.main.humidity,
        description: rawData.weather[0].description,
      };

      // Guardar resultado exitoso en cache
      memoryRef.current[key] = {
        status: "SUCCESS",
        data: normalizedWeather,
        timestamp: now,
      };

      setWeather(normalizedWeather);
    } catch (err) {
      const message = err.message.includes("404")
        ? "No se encontró la ciudad. Verifica el nombre"
        : "Ocurrió un error. Intenta nuevamente";

      // Guardar error en cache
      memoryRef.current[key] = {
        status: "ERROR",
        error: message,
        timestamp: now,
      };

      setWeather(null);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    loading,
    error,
    searchWeather,
  };
}
