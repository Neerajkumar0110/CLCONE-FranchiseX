import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/errors.js";
import { globalLimiter } from "./middleware/limits.js";
import crmRoutes from "./routes/crmRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    next();
  });

  // CORS: only the frontend origin(s) from CLIENT_URL (tools like Postman send no Origin and are fine).
  app.use(
    cors({
      origin: (origin, callback) =>
        callback(null, !origin || env.clientUrls.includes(origin)),
      methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  );
  app.use(express.json({ limit: "200kb" }));
  app.use(globalLimiter);

  app.get("/", (req, res) =>
    res.json({
      success: true,
      result: { service: "FranchiseX API" },
      message: "ok",
    }),
  );
  app.use("/api/franchisex-public", publicRoutes);
  app.use("/api/franchisex", crmRoutes);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
