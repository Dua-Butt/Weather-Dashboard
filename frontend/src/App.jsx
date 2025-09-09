import React, { useState } from "react";
import getWeather from "./services/api";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const data = await getWeather(city);
    setWeather(data);
  };

  return (
    <div className="container">
      <h1>🌤 Weather Dashboard</h1>
      <input
        type="text"
        value={city}
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {weather && !weather.error && (
        <div className="result">
          <h2>{weather.city}</h2>
          <p>🌡 {weather.temperature}</p>
          <p>💧 {weather.humidity}</p>
          <p>🌬 {weather.wind}</p>
          <p>☁ {weather.condition}</p>
        </div>
      )}

      {weather && weather.error && (
        <p style={{ color: "red" }}>{weather.error}</p>
      )}
    </div>
  );
}

export default App;
