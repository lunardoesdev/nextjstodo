import Database from "better-sqlite3";
import { join } from "path";
import { mkdirSync } from "fs";

const DB_DIR = join(process.cwd(), ".cache");
const DB_PATH = join(DB_DIR, "todos.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    mkdirSync(DB_DIR, { recursive: true });
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
  }
  return db;
}

export { db };
