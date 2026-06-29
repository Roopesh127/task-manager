import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Navbar from "./Navbar";
import StatsCards from "./StatsCards";
import SearchBar from "./SearchBar";
import Filter from "./Filter";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { setSortBy } from "../store/slices/tasksSlice";

export default function Dashboard() {
  const role = useSelector((s) => s.auth.user?.role);
  const sortBy = useSelector((s) => s.tasks.sortBy);
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);

  function handleEdit(task) {
    setEditTask(task);
    setShowForm(true);
  }

  function handleClose() {
    setShowForm(false);
    setEditTask(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {role === "Admin" ? "Full access — manage all tasks." : "View tasks and update their status."}
            </p>
          </div>
          {role === "Admin" && (
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold rounded-xl transition-all shadow-sm shadow-blue-600/30"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              New Task
            </button>
          )}
        </div>

        {/* Stats */}
        <StatsCards />

        {/* Controls */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-4">
          {/* Search + Sort */}
          <div className="flex flex-col sm:flex-row gap-3">
            <SearchBar />
            <select
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="sm:w-44 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="createdDate">Sort: Newest</option>
              <option value="name">Sort: Name A-Z</option>
              <option value="priority">Sort: Priority</option>
            </select>
          </div>

          {/* Filters */}
          <Filter />
        </div>

        {/* Task List */}
        <TaskList onEdit={handleEdit} />
      </main>

      {/* Task Form Modal */}
      {showForm && <TaskForm editTask={editTask} onClose={handleClose} />}
    </div>
  );
}
