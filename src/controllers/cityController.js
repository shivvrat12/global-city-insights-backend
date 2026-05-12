const CitySnapshot = require("../models/CitySnapshot");
const CITIES = require("../config/cities");

const getAllCities = async (req, res) => {
  try {

    const cityData = await Promise.all(
      CITIES.map(async (city) => {
        const latest = await CitySnapshot.findOne({ cityId: city.id })
          .sort({ fetchedAt: -1 })
          .lean(); 

        return {
          ...city,
          snapshot: latest || null,
        };
      })
    );

    res.json({ success: true, data: cityData });
  } catch (error) {
    console.error("getAllCities error:", error.message);
    res.status(500).json({ success: false, message: "Failed to fetch cities" });
  }
};

const getCityHistory = async (req, res) => {
  try {
    const { cityId } = req.params;
    const days = parseInt(req.query.days) || 7;

    const cityExists = CITIES.find((c) => c.id === cityId);
    if (!cityExists) {
      return res.status(404).json({ success: false, message: "City not found" });
    }

    const since = new Date();
    since.setDate(since.getDate() - days);

    const history = await CitySnapshot.find({
      cityId,
      fetchedAt: { $gte: since },
    })
      .sort({ fetchedAt: 1 }) 
      .lean()
      .select("weather.temp aqi.value fetchedAt"); 

    res.json({ success: true, data: history });
  } catch (error) {
    console.error("getCityHistory error:", error.message);
    res.status(500).json({ success: false, message: "Failed to fetch history" });
  }
};

module.exports = { getAllCities, getCityHistory };