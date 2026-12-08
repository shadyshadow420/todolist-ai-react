import { CheckSquare } from 'lucide-react';

export function Header() {
  return (
    <header className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-2">
        <CheckSquare className="w-10 h-10 text-indigo-500" strokeWidth={2.5} />
        <h1 className="text-4xl font-bold text-gray-800 tracking-tight">
          Todo List
        </h1>
      </div>
      <p className="text-gray-500 text-sm">
        Организуйте свой день — добавляйте задачи и отмечайте выполненные
      </p>
    </header>
  );
}
