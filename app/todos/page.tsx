import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getTodos } from "@/lib/actions/todos";
import { logout } from "@/lib/actions/auth";
import { TodoForm } from "@/components/todo-form";
import { TodoItem } from "@/components/todo-item";

export default async function TodosPage() {
  const userId = await getSession();
  if (!userId) {
    redirect("/login");
  }

  const todos = await getTodos();

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            My Todos
          </h1>
          <form action={logout}>
            <button
              type="submit"
              className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8">
        <TodoForm />

        <div className="mt-6 space-y-2">
          {todos.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">
              No todos yet. Add one above!
            </p>
          ) : (
            todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          )}
        </div>
      </main>
    </div>
  );
}
