import { useState } from "react";
import SearchBar from "./Components/SearchBar/SearchBar";
import WeatherInfo from "./Components/WeatherInfo/WeatherInfo";
import useWeather from "./hooks/useWeather";

// Orquesta

function App() {
  const { weather, loading, error, searchWeather } = useWeather();
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (query) => {
    setHasSearched(true);
    searchWeather(query);
  };

  return (
    <>
      {/* Ingreso del estado de loading para control de UX */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* Estado inicial del input */}

      {!hasSearched && <p>Busca una ciudad para conocer su clima.</p>}

      {/* Estado de carga */}
      {loading && <p>Cargando clima...</p>}
      {/* Error humano */}
      {error && <p>{error}</p>}
      {/* Datos de la API */}
      {weather && <WeatherInfo data={weather} />}
    </>
  );
}

export default App;
