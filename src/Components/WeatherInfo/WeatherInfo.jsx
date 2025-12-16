function WeatherInfo({ data }) {
  return (
    <div>
      <h2>
        {data.city}, {data.country}
      </h2>

      <p>Temperatura local: {data.temperature}</p>
      <p>Sensacion termica: {data.feelsLike}</p>
      <p>Humedad en el Hambiente: {data.humidity}</p>

      <p>Clima: {data.description}</p>
    </div>
  );
}

export default WeatherInfo;
