import Database from "better-sqlite3";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const dbPath = process.env.DATABASE_URL || "./data.sqlite";
const absoluteDbPath = path.isAbsolute(dbPath)
  ? dbPath
  : path.resolve(process.cwd(), dbPath);

export const db = new Database(absoluteDbPath);

// 启用外键约束
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
