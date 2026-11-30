import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "../../drizzle/schema";

const createDatabase = (url: string) =>
  drizzle(postgres(url, { max: 1, idle_timeout: 20, connect_timeout: 10 }), {
    schema,
  });

type Database = ReturnType<typeof createDatabase>;

let database: Database | undefined;

export function getDatabase(): Database {
  if (database) return database;

  const url = process.env["DATABASE_URL"];
  if (!url) {
    throw new Error(
      "DATABASE_URL is required to connect to the PostgreSQL database.",
    );
  }

  database = createDatabase(url);
  return database;
}
