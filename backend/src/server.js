import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { createApp } from "./app.js";

async function start() {
  try {
    await connectDb();
  } catch (error) {
    console.error(
      `[db] could not connect to ${env.mongoUri}\n      ${error.message}`,
    );
    console.error(
      "      Start MongoDB (or fix MONGO_URI in backend/.env) and run again.",
    );
    process.exit(1);
  }
  createApp().listen(env.port, () => {
    console.log(
      `FranchiseX backend running on http://localhost:${env.port}`,
    );
    console.log(
      `health Check: GET http://localhost:${env.port}/api/franchisex-public/ping`,
    );
  });
}

start();
