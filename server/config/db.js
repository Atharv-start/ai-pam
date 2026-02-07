import Database from "better-sqlite3";
import path from "path";

const dbPath = path.resolve("server/database/ai_pam.db");
const db = new Database(dbPath);

// Create tasks table if not exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending',
    priority TEXT DEFAULT 'medium',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
    updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
  )
`).run();

console.log("SQLite database connected");

export default db;
