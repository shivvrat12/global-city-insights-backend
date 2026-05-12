const express = require("express");
const router = express.Router();
const { getAllCities, getCityHistory } = require("../controllers/cityController");


router.get("/", getAllCities);              
router.get("/:cityId/history", getCityHistory); 

module.exports = router;