import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Transactions.css";

export default function Transactions() {
    const navigate = useNavigate();
    const [type, setType] = useState('expense'); 
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [category, setCategory] = useState('Food');

    const categoryOptions = {
        income: ['Salary', 'Freelance', 'Investments', 'Other'],
        expense: ['Food', 'Travel', 'Bills', 'Shopping', 'Other']
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!amount || amount <= 0 || !note) {
            alert('Please enter a valid amount and note.');
            return;
        }

        const newTransaction = {
            id: Date.now(),
            type: type,
            amount: Number(amount),
            note: note,
            category: category,
            date: new Date().toLocaleDateString('en-GB')
        };

        const savedData = localStorage.getItem('my_transactions');
        const existingTransactions = savedData ? JSON.parse(savedData) : [];

        const updatedList = [newTransaction, ...existingTransactions];
        localStorage.setItem('my_transactions', JSON.stringify(updatedList));

        alert('Transaction added successfully!');
        navigate('/dashboard');
    };

    return (
  <main className="board">
    <header className="top-header">
        <div>
            <h1>Transactions</h1>
            <p>Add your new income or expense here</p>
        </div>
    </header>

    <div className="form-wrapper">
        <div className="transactions-container">
            <form onSubmit={handleSubmit} className="form">

                    <div className="type-buttons">
                        <button 
                            type="button" 
                            onClick={() => { setType('expense'); setCategory('Food'); }}
                            className={`type-btn ${type === 'expense' ? 'active-expense' : ''}`}
                        >
                            Expense (-)
                        </button>

                        <button 
                            type="button" 
                            onClick={() => { setType('income'); setCategory('Salary'); }}
                            className={`type-btn ${type === 'income' ? 'active-income' : ''}`}
                        >
                            Income (+)
                        </button>
                    </div>

                    <div className="input-group">
                        <label>Amount</label>
                        <input 
                            type="number" 
                            placeholder="e.g., 5000" 
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label>Category</label>
                        <select 
                            value={category} 
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {categoryOptions[type].map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Note / Description</label>
                        <input 
                            type="text" 
                            placeholder="e.g., Team Lunch, Monthly Rent" 
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        Save Transaction
                    </button>

                </form>
                </div>
            </div>
        </main>
    );
}