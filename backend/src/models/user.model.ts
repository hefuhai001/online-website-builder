import bcrypt from "bcryptjs";
import { db } from "../config/database.js";
import type { PublicUser, User } from "../types/index.js";

const SALT_ROUNDS = 10;

export function findUserByUsername(username: string): User | undefined {
  const stmt = db.prepare<[string], User>(
    "SELECT * FROM users WHERE username = ?"
  );
  return stmt.get(username);
}

export function findUserById(id: number): User | undefined {
  const stmt = db.prepare<[number], User>("SELECT * FROM users WHERE id = ?");
  return stmt.get(id);
}

export function createUser(
  username: string,
  password: string
): PublicUser {
  const passwordHash = bcrypt.hashSync(password, SALT_ROUNDS);
  const stmt = db.prepare<
    [string, string],
    { id: number; username: string; created_at: string }
  >(
    "INSERT INTO users (username, password_hash) VALUES (?, ?) RETURNING id, username, created_at"
  );
  const result = stmt.get(username, passwordHash);
  if (!result) {
    throw new Error("Failed to create user");
  }
  return result;
}

export function verifyPassword(
  password: string,
  passwordHash: string
): boolean {
  return bcrypt.compareSync(password, passwordHash);
}

export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    username: user.username,
    created_at: user.created_at,
  };
}
