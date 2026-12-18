import { useState } from "react";
import { Roommates, Categories } from "../data/constants";

function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(Roommates[0]);
  const [category, setCategory] = useState(Categories[0]);
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const cleanTitle = title.trim();
    const numAmount = Number(amount);

    if (!cleanTitle) {
      setErrorMessage("Please enter an expense title");
      return;
    }
    if (!Number.isFinite(numAmount) || numAmount <= 0) {
      setErrorMessage("Please enter a valid amount");
      return;
    }

    onAdd({ title: cleanTitle, amount: numAmount, paidBy, category });

    setTitle("");
    setAmount("");
    setPaidBy(Roommates[0]);
    setCategory(Categories[0]);
    setErrorMessage("");
  }

  return (
    <div className="bg-gray-50  flex flex-col   items-center p-6 gap-4 ">
    <form onSubmit={handleSubmit} className="border rounded-xl shadow-white  p-10  max-w-sm w-full flex flex-col  gap-2">
      
      <div className="flex flex-col font-medium">
        <label htmlFor="title">Expense title</label>
        <input
          id="title"
          type="text"
          placeholder="Enter your expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded-lg"
        />
           
      </div>

      <div className="flex flex-col   font-medium">
        <label htmlFor="amount">Amount (₹)</label>
        <input
          id="amount"
          type="text"
          placeholder="Enter your amount to pay"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded-lg w-full p-2"
        />
      </div>

      <div className="flex flex-col font-medium">
        <label htmlFor="paidBy">Paid by</label>
        <select
         id="paidBy" 
        value={paidBy}
         onChange={(e) => setPaidBy(e.target.value)}
         className="border rounded-lg w-full p-2">
          {Roommates.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col font-medium gap-2">
        <label htmlFor="category">Category</label>
        <select 
        id="category"
         value={category} 
         onChange={(e) => setCategory(e.target.value)}
         className="border rounded-lg w-full p-2">
          {Categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      {errorMessage && <p className="text-red-600 text-sm">{errorMessage}</p>}

      <button type="submit"
               className="border rounded-lg hover:bg-indigo-100 w-full p-2 gap-2"
                >Add expense</button>
                
    </form>
    </div>
  );
}

export default ExpenseForm;