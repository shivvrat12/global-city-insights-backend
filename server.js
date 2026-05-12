require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");
const { startCronJob } = require("./src/jobs/fetchJob");

const PORT = process.env.PORT || 8080;

(async () => {
  await connectDB();       
  startCronJob();         
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();