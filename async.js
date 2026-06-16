function verifyFuel(rocketId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`[ Rocket ${rocketId}]  Fuel levels verified at 100%.`);
      resolve({ fuelReady: true });
    }, 1000);
  });
}
function checkWeather(fuelStatus) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("[ Rocket]  Weather radar is green for launch.");
      resolve({ weatherReady: true });
    }, 1000);
  });
}
function igniteThrusters(weatherStatus) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("[Rocket] Main engines ignited! Lift off!");
      resolve("LAUNCH SUCCESSFUL");
    }, 1000);
  });
}
async function launchSequence() {
  try {
    console.log("--- Starting Launch Sequence (Async/Await Version) ---");

    const fuelStatus = await verifyFuel("Falcon-X");
    const weatherStatus = await checkWeather(fuelStatus);
    const launchResult = await igniteThrusters(weatherStatus);

    console.log(`Mission Control: ${launchResult}`);

  } catch (err) {
    console.error("Abort:", err);
  }
}
launchSequence();