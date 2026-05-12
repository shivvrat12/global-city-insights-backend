const axios = require("axios");

const fetchWeather = async (lat, lon) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          lat,
          lon,
          appid: process.env.OPENWEATHER_API_KEY,
          units: "metric", 
        },
        timeout: 8000, 
      }
    );

    const d = response.data;

    return {
      temp: d.main.temp,
      feels_like: d.main.feels_like,
      humidity: d.main.humidity,
      description: d.weather[0].description,
      icon: d.weather[0].icon,
      wind_speed: d.wind.speed,
    };
  } catch (error) {
    console.error(`Weather fetch failed for (${lat}, ${lon}):`, error.message);
    return null;
  }
};

module.exports = { fetchWeather };