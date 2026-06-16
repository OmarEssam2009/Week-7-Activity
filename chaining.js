const express = require("express");
const app = express();
app.use(express.json());
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = "error";
  }
}
function verifyFuel(rocketId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`[ Rocket ${rocketId}]  Fuel levels verified at 100%`);
      resolve({ fuelReady: true });
    }, 1000);
  });
}
function checkWeather(fuelStatus) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("[ Rocket] Weather radar is green for launch");
      resolve({ weatherReady: true });
    }, 1000);
  });
}
function igniteThrusters(weatherStatus) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("[ Rocket]  Main engines ignited! Lift off!");
      resolve("LAUNCH SUCCESSFUL");
    }, 1000);
  });
}
console.log("--- Starting Launch Sequence (Promise Version) ---");
verifyFuel("Falcon-X")
  .then((fuelStatus) => {
    return checkWeather(fuelStatus);
  })
  .then((weatherStatus) => {
    return igniteThrusters(weatherStatus);
  })
  .then((launchResult) => {
    console.log(`Mission Control: ${launchResult}`);
  })
  .catch((err) => {
    console.error("Abort:", err);
  });
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Rocket system online"
  });
});
app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});
app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.status || "error",
    message: err.message
  });
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});