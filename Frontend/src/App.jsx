import { useState } from "react";
import axios from "axios";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lat, setLat] = useState("52.520551");
  const [lon, setLon] = useState("13.461804");

  const getWeather = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`http://localhost:5000/api/weather?lat=${lat}&lon=${lon}`);
      setWeather(res.data);
    } catch (err) {
      setError("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  const extractValue = (parameter) => {
    const item = weather?.data.find((d) => d.parameter === parameter);
    return item?.coordinates[0]?.dates[0]?.value ?? "--";
  };

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h1>🌤️ Meteomatics Weather Dashboard</h1>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={lat}
          onChange={(e) => setLat(e.target.value)}
          placeholder="Latitude"
          style={{ marginRight: "10px" }}
        />
        <input
          type="text"
          value={lon}
          onChange={(e) => setLon(e.target.value)}
          placeholder="Longitude"
          style={{ marginRight: "10px" }}
        />
        <button onClick={getWeather}>Get Weather</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>Weather at ({lat}, {lon})</h2>
          <p>🌡️ Temperature: {extractValue("t_2m:C")} °C</p>
          <p>💨 Wind Speed: {extractValue("wind_speed_10m:ms")} m/s</p>
          <p>🌧️ Precipitation: {extractValue("precip_1h:mm")} mm</p>
        </div>
      )}
    </div>
  );
}

export default App;
