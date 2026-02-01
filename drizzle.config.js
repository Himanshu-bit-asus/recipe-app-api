import { env } from "./src/config/env.js";

export default {
  schema: "./src/Database/schema.js",
  out: "./src/Database/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URI,
  },
};
