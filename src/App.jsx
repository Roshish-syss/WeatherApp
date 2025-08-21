import React, { useState } from 'react';
import axios from 'axios';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const apiKey = 'b94942c93c4a9b1074ec16f72326d62a';

  const getWeather = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      setWeather(response.data);
      setError('');
    } catch (err) {
      setWeather(null);
      setError('City not found!');
    }
    setLoading(false);
    setCity('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-cyan-600 to-blue-800 flex items-center justify-center p-6">
      <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-8 w-full max-w-md transition-transform duration-300 hover:scale-[1.02]">
        <h1 className="text-4xl font-extrabold text-center mb-6 text-white drop-shadow-lg tracking-tight">
          Weather App
        </h1>

        {/* Search Input */}
        <div className="flex items-center gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && getWeather()}
            className="flex-grow px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
          />
          <button
            onClick={getWeather}
            className="bg-gradient-to-r from-cyan-400 to-emerald-500 hover:from-emerald-500 hover:to-cyan-400 px-5 py-3 rounded-xl font-semibold text-white shadow-md hover:shadow-lg transition-all duration-300"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-lg text-white animate-pulse">Fetching weather...</p>
        )}

        {/* Error */}
        {error && <p className="text-center text-red-300 font-medium">{error}</p>}

        {/* Weather Result */}
        {weather && (
          <div className="mt-8 text-center space-y-4">
            <h2 className="text-2xl font-bold text-white drop-shadow">
              {weather.name}, {weather.sys.country}
            </h2>
            <p className="text-5xl font-extrabold text-cyan-200 drop-shadow-lg">
              {weather.main.temp}°C
            </p>
            <div className="flex justify-between text-sm mt-6 px-6 text-white/90">
              <p className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-lg shadow-inner">
                Humidity: <span className="font-semibold">{weather.main.humidity}%</span>
              </p>
              <p className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-lg shadow-inner">
                Wind: <span className="font-semibold">{weather.wind.speed} m/s</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
