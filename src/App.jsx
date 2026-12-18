import { useState } from "react";
import { calculateBalances, unsettledTotal } from "./data/balance";
import { ALERT_LIMIT, POOL_STEP, Roommates } from "./data/constants";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseFilter from "./components/ExpenseFilter";
import SummaryCards from "./components/SummaryCards";
import AlertBanner from "./components/AlertBanner";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [poolAmount, setPoolAmount] = useState(0);

  function handleAdd(data) {
    const newExpense = {
      ...data,
      id: crypto.randomUUID(),
      settled: false,
      createdAt: Date.now(),
    };
    setExpenses((prev) => [...prev, newExpense]);
  }

  function handleToggle(id) {
    setExpenses((prev) =>
      prev.map((e) => (e.id === id ? { ...e, settled: !e.settled } : e))
    );
  }

  function handleDelete(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function addToPool() {
    setPoolAmount((prev) => prev + POOL_STEP);
  }

  const balances = calculateBalances(expenses);
  const unsettled = unsettledTotal(expenses);

  const totalPaid = {};
  for (const name of Roommates) {
    totalPaid[name] = expenses
      .filter((e) => e.paidBy === name)
      .reduce((sum, e) => sum + e.amount, 0);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col gap-4">
      <SummaryCards
        balances={balances}
        totalPaid={totalPaid}
        poolAmount={poolAmount}
        onAddToPool={addToPool}
      />

      {unsettled > ALERT_LIMIT && <AlertBanner total={unsettled} />}

      <div className="grid gap-4 md:grid-cols-[35%_65%]">
        <ExpenseForm onAdd={handleAdd} />
        <ExpenseFilter
          expenses={expenses}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;















