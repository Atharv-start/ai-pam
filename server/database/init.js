import db from "./db.js";

/* TASKS */
db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    priority TEXT,
    status TEXT,
    created_at TEXT
  )
`).run();

/* CALENDAR EVENTS */
db.prepare(`
  CREATE TABLE IF NOT EXISTS calendar_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    start TEXT,
    end TEXT,
    source TEXT
  )
`).run();

/* LIFE UPDATES */
db.prepare(`
  CREATE TABLE IF NOT EXISTS life_updates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT,
    value TEXT,
    created_at TEXT
  )
`).run();

/* CONNECTED APPS */
db.prepare(`
  CREATE TABLE IF NOT EXISTS connected_apps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    app TEXT,
    connected INTEGER
  )
`).run();

console.log("SQLite tables ready");
