import dotenv from "dotenv";
import type { SignOptions } from "jsonwebtoken";

dotenv.config();

export const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-change-me";
export const JWT_EXPIRES_IN: SignOptions["expiresIn"] = (
  process.env.JWT_EXPIRES_IN || "7d"
) as SignOptions["expiresIn"];
