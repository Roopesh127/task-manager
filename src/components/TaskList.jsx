import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";

export default function TaskList({ onEdit }) {
  const { tasks, search, filter, sortBy } = useSelector((s) => s.tasks);

  let filtered = [...tasks];

  // Search
  if (search.trim()) {
    filtered = filtered.filter((t) =>
      t.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Filter
  if (filter === "Pending") filtered = filtered.filter((t) => t.status === "Pending");
  else if (filter === "Completed") filtered = filtered.filter((t) => t.status === "Completed");
  else if (filter === "High Priority") filtered = filtered.filter((t) => t.priority === "High");
  else if (filter === "Medium Priority") filtered = filtered.filter((t) => t.priority === "Medium");
  else if (filter === "Low Priority") filtered = filtered.filter((t) => t.priority === "Low");

  // Sort
  const PRIO_ORDER = { High: 0, Medium: 1, Low: 2 };
  if (sortBy === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "priority") {
    filtered.sort((a, b) => PRIO_ORDER[a.priority] - PRIO_ORDER[b.priority]);
  } else {
    filtered.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
  }

  if (!filtered.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <p className="text-slate-600 dark:text-slate-400 font-medium">No tasks found</p>
        <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
          {search ? `No results for "${search}"` : "Try a different filter"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filtered.map((task) => (
        <TaskItem key={task.id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
}
