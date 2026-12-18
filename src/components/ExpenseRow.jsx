import { formatAmount } from "../data/utils";

function ExpenseRow({ expense, onToggle, onDelete }) {
  return (
    <div className={`flex items-center gap-3 border-b py-2 ${expense.settled ? "opacity-60" : ""}`}>
      <input
        type="checkbox"
        checked={expense.settled}
        onChange={() => onToggle(expense.id)}
      />

      <div className="flex-1 flex flex-col">
        <span className="font-medium">{expense.title}</span>
        <span className="text-sm text-gray-600">
          Paid by {expense.paidBy} · {expense.category}
        </span>
      </div>

      <span className="font-medium">{formatAmount(expense.amount)}</span>

      <button
        onClick={() => onDelete(expense.id)}
        aria-label="Delete expense"
        className="border rounded-lg px-2 py-1 hover:bg-red-100"
      >
        Delete
      </button>
    </div>
  );
}

export default ExpenseRow;