import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../store/slices/tasksSlice";

const FILTERS = ["All", "Pending", "Completed", "High Priority", "Medium Priority", "Low Priority"];

export default function Filter() {
  const dispatch = useDispatch();
  const current = useSelector((s) => s.tasks.filter);

  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap
            ${current === f
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
