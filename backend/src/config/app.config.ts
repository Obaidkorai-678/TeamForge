import { getEnv } from "../utils/get-env";

const appConfig = () => ({
  NODE_ENV: getEnv("NODE_ENV", "development"),

  PORT: getEnv("PORT", "5000"),

  BASE_PATH: getEnv("BASE_PATH", "/api"),

  MONGO_URI: getEnv("MONGO_URI", ""),

  SESSION_SECRET: getEnv("SESSION_SECRET"),

  SESSION_EXPIRES_IN: getEnv("SESSION_EXPIRES_IN"),

  FIREBASE_PROJECT_ID: getEnv("FIREBASE_PROJECT_ID"),

  FIREBASE_CLIENT_EMAIL: getEnv("FIREBASE_CLIENT_EMAIL"),

  FIREBASE_PRIVATE_KEY: getEnv("FIREBASE_PRIVATE_KEY"),

  FRONTEND_ORIGIN: getEnv(
    "FRONTEND_ORIGIN",
    "http://localhost:5173"
  ),
});

export const config = appConfig();