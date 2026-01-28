"use server";

import { redirect } from "next/navigation";
import { getDb } from "../db";
import { initializeSchema } from "../db-schema";
import {
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
} from "../auth";

export type AuthState = {
  error?: string;
};

type UserRow = {
  id: number;
  password_hash: string;
};

export async function register(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters" };
  }

  initializeSchema();
  const db = getDb();

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return { error: "Email already registered" };
  }

  const passwordHash = await hashPassword(password);
  const result = db
    .prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)")
    .run(email, passwordHash);

  await createSession(Number(result.lastInsertRowid));
  redirect("/todos");
}

export async function login(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  initializeSchema();
  const db = getDb();

  const user = db
    .prepare("SELECT id, password_hash FROM users WHERE email = ?")
    .get(email) as UserRow | undefined;

  if (!user) {
    return { error: "Invalid email or password" };
  }

  const valid = await verifyPassword(password, user.password_hash);

  if (!valid) {
    return { error: "Invalid email or password" };
  }

  await createSession(user.id);
  redirect("/todos");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/login");
}
