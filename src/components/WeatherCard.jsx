import React from 'react';

const WeatherCard = ({ weather }) => {
  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 mt-8 text-center w-full max-w-md mx-auto transition-transform duration-300 hover:scale-[1.02]">
      {/* City & Country */}
      <h2 className="text-3xl font-extrabold mb-3 text-white drop-shadow">
        {weather.name}, {weather.sys.country}
      </h2>

      {/* Weather Condition */}
      <p className="text-lg text-cyan-100/90 font-medium tracking-wide mb-6">
        {weather.weather[0].main}
      </p>

      {/* Temperature */}
      <div className="text-6xl font-extrabold mb-6 text-cyan-200 drop-shadow-lg">
        {weather.main.temp}°C
      </div>

      {/* Extra Info */}
      <div className="flex justify-around text-white/90 mt-6">
        <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl shadow-inner hover:bg-white/20 transition">
          <p className="font-semibold text-sm">Humidity</p>
          <p className="text-xl font-bold">{weather.main.humidity}%</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl shadow-inner hover:bg-white/20 transition">
          <p className="font-semibold text-sm">Wind</p>
          <p className="text-xl font-bold">{weather.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
