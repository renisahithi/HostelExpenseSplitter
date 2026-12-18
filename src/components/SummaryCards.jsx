import BalanceCard from "./BalanceCard";
import EmergencyPool from "./EmergencyPool";
import { Roommates } from "../data/constants";

function SummaryCards({ balances, totalPaid, poolAmount, onAddToPool }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {Roommates.map((name) => (
        <BalanceCard
          key={name}
          name={name}
          totalPaid={totalPaid[name]}
          balance={balances[name]}
        />
      ))}
      <EmergencyPool amount={poolAmount} onAdd={onAddToPool} />
    </div>
  );
}

export default SummaryCards;