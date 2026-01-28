"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "../db";
import { initializeSchema } from "../db-schema";
import { getSession } from "../auth";

export type Todo = {
  id: number;
  title: string;
  completed: number;
  created_at: string;
};

async function requireAuth(): Promise<number> {
  const userId = await getSession();
  if (!userId) {
    redirect("/login");
  }
  return userId;
}

export async function getTodos(): Promise<Todo[]> {
  const userId = await requireAuth();
  initializeSchema();
  const db = getDb();

  const rows = db
    .prepare(
      "SELECT id, title, completed, created_at FROM todos WHERE user_id = ? ORDER BY created_at DESC"
    )
    .all(userId) as Todo[];

  return rows;
}

export async function createTodo(formData: FormData): Promise<void> {
  const userId = await requireAuth();
  const title = formData.get("title") as string;

  if (!title?.trim()) {
    return;
  }

  initializeSchema();
  const db = getDb();

  db.prepare("INSERT INTO todos (user_id, title) VALUES (?, ?)").run(
    userId,
    title.trim()
  );

  revalidatePath("/todos");
}

export async function toggleTodo(id: number): Promise<void> {
  const userId = await requireAuth();
  initializeSchema();
  const db = getDb();

  db.prepare(
    "UPDATE todos SET completed = NOT completed WHERE id = ? AND user_id = ?"
  ).run(id, userId);

  revalidatePath("/todos");
}

export async function deleteTodo(id: number): Promise<void> {
  const userId = await requireAuth();
  initializeSchema();
  const db = getDb();

  db.prepare("DELETE FROM todos WHERE id = ? AND user_id = ?").run(id, userId);

  revalidatePath("/todos");
}
