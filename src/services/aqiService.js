const axios = require("axios");

const getAQICategory = (aqi) => {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for Sensitive Groups";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
};

const fetchAQI = async (lat, lon) => {
  try {
    const response = await axios.get(
      `https://api.waqi.info/feed/geo:${lat};${lon}/`,
      {
        params: { token: process.env.WAQI_API_KEY },
        timeout: 8000,
      }
    );

    const data = response.data;

    if (data.status !== "ok" || !data.data) return null;

    const aqi = data.data.aqi;
    const pm25 = data.data.iaqi?.pm25?.v ?? null;
    const pm10 = data.data.iaqi?.pm10?.v ?? null;

    return {
      value: typeof aqi === "number" ? Math.round(aqi) : null,
      category: typeof aqi === "number" ? getAQICategory(aqi) : "Unknown",
      pm25: pm25 !== null ? Math.round(pm25) : null,
      pm10: pm10 !== null ? Math.round(pm10) : null,
    };
  } catch (error) {
    console.error(`AQI fetch failed for (${lat}, ${lon}):`, error.message);
    return null;
  }
};

module.exports = { fetchAQI };