import React, { useEffect, useState } from "react";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

  const formatDate = (date) =>
    date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 transition-all duration-300 
      ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`absolute top-6 right-6 p-2 rounded-full shadow-md transition 
        ${darkMode ? "bg-gray-800 text-yellow-400" : "bg-white text-gray-700"}`}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      {/* Clock Card */}
      <div
        className={`w-full max-w-lg shadow-2xl rounded-3xl p-6 sm:p-10 text-center transition duration-300 
        ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
      >
        <h2 className="text-xs sm:text-sm uppercase tracking-widest mb-4 opacity-70">
          Digital Clock
        </h2>

        <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-wide break-words">
          {formatTime(time)}
        </div>

        <div className="mt-4 sm:mt-6 text-sm opacity-70">
          {formatDate(time)}
        </div>
      </div>
    </div>
  );
};

export default DigitalClock;
