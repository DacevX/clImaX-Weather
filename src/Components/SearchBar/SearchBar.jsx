import { useState } from "react"; //
import Button from "../Button/Button"; // Import del botón reutilizable

export default function SearchBar({ onSearch, loading }) {
  // Estado que guarda lo que escribe el usuario
  const [query, setQuery] = useState("");

  // Maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita recarga de página

    // Evita búsquedas vacías
    if (!query.trim()) return;

    // Envía el texto al hook a través de App
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar ciudad o país"
        value={query} // Input controlado
        onChange={(e) => setQuery(e.target.value)} // Actualiza estado
        disabled={loading} //Bloqueamos el input mientras consulta
      />

      {/* Botón reutilizable */}
      <Button type="submit" disable={loading}>
        {/* Feedback en ui*/}
        {loading ? "Buscando..." : "Buscar"}
      </Button>
    </form>
  );
}
