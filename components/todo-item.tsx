"use client";

import { toggleTodo, deleteTodo, type Todo } from "@/lib/actions/todos";

export function TodoItem({ todo }: { todo: Todo }) {
  const isCompleted = Boolean(todo.completed);

  return (
    <div className="flex items-center gap-3 rounded-md border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
      <button
        onClick={() => toggleTodo(todo.id)}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
          isCompleted
            ? "border-zinc-400 bg-zinc-400 dark:border-zinc-500 dark:bg-zinc-500"
            : "border-zinc-300 dark:border-zinc-600"
        }`}
        aria-label={isCompleted ? "Mark as incomplete" : "Mark as complete"}
      >
        {isCompleted && (
          <svg
            className="h-3 w-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>

      <span
        className={`flex-1 text-sm ${
          isCompleted
            ? "text-zinc-400 line-through dark:text-zinc-500"
            : "text-zinc-900 dark:text-zinc-100"
        }`}
      >
        {todo.title}
      </span>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-zinc-400 hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400"
        aria-label="Delete todo"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}
