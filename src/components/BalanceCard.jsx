import { formatAmount } from "../data/utils";

function BalanceCard({ name, totalPaid, balance }) {
  const owed = balance > 0;
  const even = balance === 0;

  let colour = "text-red-600";
  let label = `Owes ${formatAmount(Math.abs(balance))}`;
  if (owed) {
    colour = "text-green-600";
    label = `Gets back ${formatAmount(balance)}`;
  } else if (even) {
    colour = "text-gray-500";
    label = "Settled up";
  }

  return (
    <div className="bg-white border rounded-xl p-4 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-semibold">
          {name.slice(0, 2)}
        </div>
        <span className="font-medium">{name}</span>
      </div>
      <span className="text-sm text-gray-600">Total paid {formatAmount(totalPaid)}</span>
      <span className={`text-sm font-semibold ${colour}`}>{label}</span>
    </div>
  );
}

export default BalanceCard;