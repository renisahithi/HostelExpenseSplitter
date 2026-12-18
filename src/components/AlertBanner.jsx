import { formatAmount } from "../data/utils";
import { ALERT_LIMIT } from "../data/constants";

function AlertBanner({ total }) {
  return (
    <div
      role="alert"
      className="bg-amber-100 border border-amber-400 text-amber-900 rounded-lg px-4 py-3 text-sm"
    >
      Unsettled expenses total {formatAmount(total)}, above the {formatAmount(ALERT_LIMIT)} limit.
    </div>
  );
}

export default AlertBanner;