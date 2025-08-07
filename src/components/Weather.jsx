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
    <div className="min-h-screen bg-emerald-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-4 drop-shadow"> Weather App</h1>

        <div className="flex items-center gap-2 mb-4">
        <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && getWeather()}
            className="flex-grow px-4 py-2 rounded-lg text-black outline-none"
        />
        <button
            onClick={getWeather}
            className="bg-emerald-200 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold"
        >
            Search
        </button>
        </div>

        {loading && <p className="text-center text-lg animate-pulse">Fetching weather...</p>}

        {error && <p className="text-center text-red-200">{error}</p>}

        {weather && (
        <div className="mt-6 text-center space-y-2">
            <h2 className="text-2xl font-semibold">{weather.name}, {weather.sys.country}</h2>
            <p className="text-4xl font-bold">{weather.main.temp}°C</p>
            <div className="flex justify-between text-sm mt-4 px-4">
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} m/s</p>
            </div>
        </div>
        )}
    </div>
    </div>
);
};

export default Weather;
