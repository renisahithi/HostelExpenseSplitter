import { formatAmount } from "../data/utils";
import { POOL_STEP } from "../data/constants";

function EmergencyPool({ amount, onAdd }) {
  return (
    <div className="bg-white border rounded-xl p-4 flex flex-col gap-2">
      <span className="font-medium">Emergency pool</span>
      <span className="text-lg font-semibold">{formatAmount(amount)}</span>
      <button
        type="button"
        onClick={onAdd}
        className="border rounded-lg px-2 py-1 hover:bg-indigo-100"
      >
        + ₹{POOL_STEP}
      </button>
    </div>
  );
}

export default EmergencyPool;