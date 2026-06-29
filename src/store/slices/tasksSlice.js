import { createSlice } from "@reduxjs/toolkit";

const SAMPLE_TASKS = [
  {
    id: "1",
    name: "Design System Setup",
    description: "Create base design tokens, color palette, and component library structure.",
    priority: "High",
    status: "Completed",
    createdDate: "2026-06-20",
  },
  {
    id: "2",
    name: "API Integration",
    description: "Integrate REST APIs for user authentication and task management endpoints.",
    priority: "High",
    status: "Pending",
    createdDate: "2026-06-22",
  },
  {
    id: "3",
    name: "Write Unit Tests",
    description: "Write unit tests for all utility functions and Redux slices using Vitest.",
    priority: "Medium",
    status: "Pending",
    createdDate: "2026-06-24",
  },
  {
    id: "4",
    name: "Documentation",
    description: "Document component APIs and usage patterns in the README.",
    priority: "Low",
    status: "Pending",
    createdDate: "2026-06-25",
  },
  {
    id: "5",
    name: "Performance Audit",
    description: "Run Lighthouse audit and fix performance bottlenecks in the dashboard.",
    priority: "Medium",
    status: "Completed",
    createdDate: "2026-06-26",
  },
];

const storedTasks = localStorage.getItem("tasks");

const initialState = {
  tasks: storedTasks ? JSON.parse(storedTasks) : SAMPLE_TASKS,
  search: "",
  filter: "All",
  sortBy: "createdDate",
};

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action) {
      state.tasks.push(action.payload);
      saveTasks(state.tasks);
    },
    updateTask(state, action) {
      const idx = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.tasks[idx] = action.payload;
      saveTasks(state.tasks);
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      saveTasks(state.tasks);
    },
    toggleStatus(state, action) {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.status = task.status === "Pending" ? "Completed" : "Pending";
      }
      saveTasks(state.tasks);
    },
    setSearch(state, action) {
      state.search = action.payload;
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
  },
});

export const { addTask, updateTask, deleteTask, toggleStatus, setSearch, setFilter, setSortBy } = tasksSlice.actions;
export default tasksSlice.reducer;
