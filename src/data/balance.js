import { Roommates } from "./constants";



export function calculateBalances(expenses) {

  const balances = {};
  for (const name of Roommates) {
    balances[name] = 0;
  }

  for (const expense of expenses) {
    if (expense.settled) continue;

    const share = expense.amount / Roommates.length;

    for (const name of Roommates) {
      balances[name] -= share;
    }
    balances[expense.paidBy] += expense.amount;
  }

  for (const name of Roommates) {
    balances[name] = Math.round(balances[name] * 100) / 100;
  }

  return balances;
}

export function unsettledTotal(expenses) {
     
  let total = 0;
  for (const expense of expenses) {
    if (!expense.settled) total += expense.amount;
  }
  return total;


}