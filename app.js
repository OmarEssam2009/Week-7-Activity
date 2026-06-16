const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;

    this.status = `${statusCode}`.startsWith("4")
      ? "fail"
      : "error";

    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

const verifyFuel = (id) =>
  new Promise((res) =>
    setTimeout(() => res(id === "Falcon-X"), 500)
  );
const checkWeather = () =>
  new Promise((res) =>
    setTimeout(() => res(true), 500)
  );

app.use((req, res, next) => {

  console.log(`[LOG] ${req.method} request to ${req.url}`);

  next();

});

app.get("/api/launch/:rocketId", async (req, res, next) => {

  const { rocketId } = req.params;
  try {
    const isFuelReady = await verifyFuel(rocketId);
    if (!isFuelReady) {
      return next(
        new AppError(
          `Rocket designator '${rocketId}' not found.`,
          404
        )
      );

    }
    const isWeatherReady = await checkWeather();
    res.status(200).json({
      status: "success",
      telemetry: {
        rocket: rocketId,
        status: "GO FOR LAUNCH"
      }
    });
  } catch (err) {
    next(err);
  }
});
app.use((req, res, next) => {
  next(
    new AppError(
      `Cannot find ${req.originalUrl}`,
      404
    )
  );
});
app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.status || "error",
    message: err.message,
    isOperational: err.isOperational || false
  });
});
app.listen(PORT, () => {
  console.log(
    `🚀 Student Launch Server running on port ${PORT}`
  );
  console.log(
    `👉 Test: http://localhost:${PORT}/api/launch/Falcon-X`
  );
});