const { app } = require("electron");
const path = require("node:path");
const fs = require("node:fs");
const Database = require("better-sqlite3");

// Фиксируем имя, чтобы app.getPath('userData') вел строго в .../AppData/Roaming/slk-utils
app.setName("slk-utils");

app.whenReady().then(() => {
  try {
    const userDataPath = app.getPath("userData");
    fs.mkdirSync(userDataPath, { recursive: true });

    const dbPath = path.join(userDataPath, "app.db");
    console.log(`[DB:INIT] Путь к базе данных: ${dbPath}`);

    const db = new Database(dbPath);

    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    db.pragma("synchronous = NORMAL");

    db.exec(`
      CREATE TABLE IF NOT EXISTS banned_authors (
        login TEXT PRIMARY KEY NOT NULL
      ) WITHOUT ROWID;

      CREATE TABLE IF NOT EXISTS prompt_categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        description TEXT
      );

      CREATE TABLE IF NOT EXISTS model_presets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category_id INTEGER,
        name TEXT NOT NULL UNIQUE,
        prompt TEXT NOT NULL,
        base_model TEXT,
        system_prompt TEXT,
        temperature REAL,
        top_p REAL,
        top_k INTEGER,
        repeat_penalty,
        num_ctx INTEGER,
        num_predict INTEGER,
        seed INTEGER,
        stop_sequences TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES prompt_categories(id) ON DELETE SET NULL
      );

      CREATE INDEX IF NOT EXISTS idx_model_presets_category_id ON model_presets(category_id);
    `);

    db.close();
    console.log("[DB:INIT] Все таблицы успешно инициализированы.");
    app.exit(0);
  } catch (error) {
    console.error("[DB:INIT] Критическая ошибка:", error);
    app.exit(1);
  }
});
