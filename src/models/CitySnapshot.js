const mongoose = require("mongoose");


const CitySnapshotSchema = new mongoose.Schema({
  cityId: {
    type: String,
    required: true,
    index: true,
  },

  weather: {
    temp: Number,          
    feels_like: Number,
    humidity: Number,      
    description: String,  
    icon: String,          
    wind_speed: Number,    
  },

  aqi: {
    value: Number,         
    category: String,      
    pm25: Number,         
    pm10: Number,
  },

  currency: {
    code: String,          
    rateToINR: Number,     
  },

  fetchedAt: {
    type: Date,
    default: Date.now,
    index: true,           
  },
});


CitySnapshotSchema.index({ cityId: 1, fetchedAt: -1 });

module.exports = mongoose.model("CitySnapshot", CitySnapshotSchema);