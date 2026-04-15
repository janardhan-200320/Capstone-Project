import React, { useState } from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import { ShiftTask } from '../../types/nurse.types';
import Badge from '../shared/Badge';
import { clsx } from 'clsx';

interface TaskChecklistProps {
  tasks: ShiftTask[];
  onToggle?: (id: string) => void;
}

const priorityVariant: Record<string, 'critical' | 'warning' | 'stable'> = {
  High: 'critical',
  Medium: 'warning',
  Low: 'stable',
};

export default function TaskChecklist({ tasks, onToggle }: TaskChecklistProps) {
  const [localTasks, setLocalTasks] = useState(tasks);
  const completed = localTasks.filter((t) => t.status === 'Completed').length;

  const toggle = (id: string) => {
    setLocalTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t
      )
    );
    onToggle?.(id);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h2 className="font-semibold text-gray-900">Shift Checklist</h2>
          <p className="text-xs text-gray-500 mt-0.5">{completed}/{localTasks.length} completed</p>
        </div>
        <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-500"
            style={{ width: `${(completed / localTasks.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {localTasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
            onClick={() => toggle(task.id)}
          >
            {task.status === 'Completed' ? (
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
            )}
            <div className="flex-1">
              <p className={clsx('text-sm', task.status === 'Completed' ? 'text-gray-400 line-through' : 'text-gray-800')}>
                {task.description}
              </p>
              {task.dueTime && (
                <p className="text-xs text-gray-400 mt-0.5">Due: {task.dueTime}</p>
              )}
            </div>
            <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
