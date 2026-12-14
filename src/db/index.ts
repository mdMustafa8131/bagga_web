import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;

export const db: PostgresJsDatabase<typeof schema> | null = url
  ? drizzle(postgres(url, { max: 1, prepare: false }), { schema })
  : null;