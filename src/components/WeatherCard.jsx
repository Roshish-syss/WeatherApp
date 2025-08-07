import React from 'react';

const WeatherCard = ({ weather }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mt-6 text-center w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-2">{weather.name}, {weather.sys.country}</h2>
      <p className="text-gray-600 mb-4">{weather.weather[0].main}</p>
      <div className="text-4xl font-bold mb-2">{weather.main.temp}°C</div>
      <div className="flex justify-around text-gray-700 mt-4">
        <div>
          <p className="font-semibold">Humidity</p>
          <p>{weather.main.humidity}%</p>
        </div>
        <div>
          <p className="font-semibold">Wind</p>
          <p>{weather.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
