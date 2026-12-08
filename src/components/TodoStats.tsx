import type { Todo } from '../types/todo';

interface TodoStatsProps {
  todos: Todo[];
  onClearCompleted: () => void;
}

export function TodoStats({ todos, onClearCompleted }: TodoStatsProps) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const remaining = total - completed;

  if (total === 0) return null;

  return (
    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
      <div className="flex gap-4 text-sm text-gray-500">
        <span>
          Всего: <strong className="text-gray-700">{total}</strong>
        </span>
        <span>
          Выполнено: <strong className="text-emerald-600">{completed}</strong>
        </span>
        <span>
          Осталось: <strong className="text-indigo-600">{remaining}</strong>
        </span>
      </div>

      {completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-red-400 hover:text-red-600 transition-colors"
        >
          Очистить выполненные
        </button>
      )}
    </div>
  );
}
