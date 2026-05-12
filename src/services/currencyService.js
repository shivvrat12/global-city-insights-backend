const axios = require("axios");

const fetchExchangeRates = async () => {
  try {
    const response = await axios.get(
      `https://v6.exchangerate-api.com/v6/${process.env.EXCHANGE_API_KEY}/latest/INR`,
      { timeout: 8000 }
    );

    return response.data.conversion_rates;
  } catch (error) {
    console.error("Currency fetch failed:", error.message);
    return null;
  }
};

const getRateToINR = (currencyCode, rates) => {
  if (!rates || currencyCode === "INR") return 1;
  const rate = rates[currencyCode];
  if (!rate || rate === 0) return null;
  return parseFloat((1 / rate).toFixed(2));
};

module.exports = { fetchExchangeRates, getRateToINR };