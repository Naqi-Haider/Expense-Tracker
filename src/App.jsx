import React, { useState, useEffect } from 'react';

// Simple SVG Icons for visual flair (optional but nice)
const DeleteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18"></path>
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
  </svg>
);

export default function App() {
  // State for the transaction list with localStorage persistence
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  // State for the form inputs
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // --- Calculations ---
  const amounts = transactions.map(transaction => transaction.amount);

  // Calculate total balance
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

  // Calculate Income (only positive amounts)
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  // Calculate Expense (only negative amounts)
  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  // --- Handlers ---
  const addTransaction = (e) => {
    e.preventDefault();

    if (!text || !amount) {
      // In a real app, use a better UI alert, but this is simple logic
      return; 
    }

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      amount: +amount // Parse string to number
    };

    setTransactions([...transactions, newTransaction]);
    setText('');
    setAmount('');
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md">
        
        {/* Header */}
        <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
          Expense Tracker
        </h2>

        {/* Balance Display */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 uppercase">Your Balance</h4>
          <h1 className="text-3xl font-bold text-gray-900 tracking-wide">
            ${total}
          </h1>
        </div>

        {/* Income & Expense Summary Box */}
        <div className="bg-white shadow-md rounded-lg p-5 flex justify-between text-center mb-8 divide-x divide-gray-200">
          <div className="w-1/2">
            <h4 className="text-sm font-bold text-gray-700 uppercase">Income</h4>
            <p className="text-green-500 text-xl font-bold mt-1">
              +${income}
            </p>
          </div>
          <div className="w-1/2">
            <h4 className="text-sm font-bold text-gray-700 uppercase">Expense</h4>
            <p className="text-red-500 text-xl font-bold mt-1">
              -${expense}
            </p>
          </div>
        </div>

        {/* History Section */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
            History
          </h3>
          <ul className="space-y-3">
            {transactions.map(transaction => (
              <li 
                key={transaction.id} 
                className={`group relative bg-white shadow-sm p-3 flex justify-between items-center border-r-4 ${
                  transaction.amount < 0 ? 'border-red-500' : 'border-green-500'
                } hover:shadow-md transition-shadow`}
              >
                <span className="text-gray-700 font-medium">{transaction.text}</span>
                <span className="text-gray-700 font-medium">
                  {transaction.amount < 0 ? '-' : '+'}{Math.abs(transaction.amount)}
                </span>
                
                {/* Delete Button (appears on hover for desktop, always clickable area) */}
                <button 
                  onClick={() => deleteTransaction(transaction.id)}
                  className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete Transaction"
                >
                  <DeleteIcon />
                </button>
              </li>
            ))}
            {transactions.length === 0 && (
              <p className="text-gray-400 text-sm italic">No transactions yet.</p>
            )}
          </ul>
        </div>

        {/* Add Transaction Section */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">
            Add new transaction
          </h3>
          <form onSubmit={addTransaction}>
            
            {/* Text Input */}
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2" htmlFor="text">
                Text
              </label>
              <input 
                type="text" 
                id="text"
                value={text} 
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter text..." 
                className="w-full p-3 border border-gray-200 rounded focus:outline-none focus:border-purple-400 bg-white shadow-sm placeholder-gray-400 text-gray-700"
              />
            </div>

            {/* Amount Input */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-1" htmlFor="amount">
                Amount
              </label>
              <p className="text-sm text-gray-500 mb-2">
                (negative - expense, positive - income)
              </p>
              <input 
                type="number" 
                id="amount"
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount..." 
                className="w-full p-3 border border-gray-200 rounded focus:outline-none focus:border-purple-400 bg-white shadow-sm placeholder-gray-400 text-gray-700"
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded shadow transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50"
            >
              Add transaction
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}