import { useState } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchWeather = async () => {
    if (city == "") {
      setError("Please Enter City First");
      return;
    }
    const apiKey = import.meta.env.VITE_API_KEY;
    setLoading(true);
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
    );
    if (!response.ok) {
      setError("City Not Found");
      setWeather(null);
      setLoading(false);
      return;
    }
    const data = await response.json();
    setError("");
    setWeather({
      temp: data.main.temp,
      humidity: data.main.humidity,
      condition: data.weather[0].main,
      icon: data.weather[0].icon,
    });
    setLoading(false);
  };
  return (
    <div className="container">
      <h2>Weather Dashboard</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter City"
      />
      <button type="submit" onClick={searchWeather}>
        Search
      </button>
      {loading && <p>Loading...</p>}
      <p className="error">{error}</p>
      {weather ? (
        <div className="card">
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.condition}
          />
          <p>Temperature: {weather.temp}</p>
          <p>Humidity: {weather.humidity}</p>
          <p>Condition: {weather.condition}</p>
        </div>
      ) : (
        <div>
          <p>Temperature:</p>
          <p>Humidity:</p>
          <p>Condition: </p>
        </div>
      )}
    </div>
  );
};

export default App;
