const cron = require("node-cron");
const CITIES = require("../config/cities");
const CitySnapshot = require("../models/CitySnapshot");
const { fetchWeather } = require("../services/weatherService");
const { fetchAQI } = require("../services/aqiService");
const { fetchExchangeRates, getRateToINR } = require("../services/currencyService");



const fetchAndStoreAllCities = async () => {
  console.log(`[CRON] Starting data fetch at ${new Date().toISOString()}`);

  const exchangeRates = await fetchExchangeRates();

  const results = await Promise.allSettled(
    CITIES.map(async (city) => {
      const [weather, aqi] = await Promise.allSettled([
        fetchWeather(city.lat, city.lon),
        fetchAQI(city.lat, city.lon),
      ]);

      const snapshot = new CitySnapshot({
        cityId: city.id,
        weather: weather.status === "fulfilled" ? weather.value : null,
        aqi: aqi.status === "fulfilled" ? aqi.value : null,
        currency: {
          code: city.currency,
          rateToINR: getRateToINR(city.currency, exchangeRates),
        },
        fetchedAt: new Date(),
      });

      await snapshot.save();
      return city.id;
    })
  );

  const succeeded = results.filter((r) => r.status === "fulfilled").length;
  console.log(`[CRON] Done. ${succeeded}/${CITIES.length} cities updated.`);
};

const startCronJob = () => {
  cron.schedule("*/30 * * * *", fetchAndStoreAllCities);
  console.log("[CRON] Scheduler started — runs every 30 minutes");

  fetchAndStoreAllCities();
};

module.exports = { startCronJob, fetchAndStoreAllCities };