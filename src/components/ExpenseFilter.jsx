import { useState } from "react";
import ExpenseRow from "./ExpenseRow";
import { STATUS_OPTIONS } from "../data/constants";

function ExpenseFilter({ expenses, onToggle, onDelete }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const query = search.trim().toLowerCase();

  const filtered = expenses.filter((item) => {
    const matchesStatus =
      status === "all" ||
      (status === "unsettled" && !item.settled) ||
      (status === "settled" && item.settled);

    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.paidBy.toLowerCase().includes(query);

    return matchesStatus && matchesQuery;
  });

  return (
    <div className="bg-white border rounded-xl p-4 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          placeholder="Search by title or roommate..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 flex-1 min-w-[200px]"
        />

        <div className="flex gap-2">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setStatus(opt)}
              className={`px-3 py-1.5 rounded-full text-sm capitalize border ${
                status === opt
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-6">No expenses found.</p>
      ) : (
        <div className="flex flex-col">
          {filtered.map((item) => (
            <ExpenseRow
              key={item.id}
              expense={item}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseFilter;