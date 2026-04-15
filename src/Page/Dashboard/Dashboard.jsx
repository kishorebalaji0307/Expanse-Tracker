import React, { useState, useEffect ,} from 'react';
import './Dashboard.css';
import BalanceCard from "../../components/BalanceCard/BalanceCard";
import IncomeCard from "../../components/Income/IncomeCard"; 
import ExpenseCard from "../../components/Expense/ExpenseCard";
import RecentTransactions from "../../components/Transaction/RecentTransactions";
import Chart from "../../components/Chart/Chart";

export default function Dashboard() {
    const [transactions, setTransactions] = useState([]);
  
   

    useEffect(() => {
        const savedData = localStorage.getItem('my_transactions');
        if (savedData) {
            setTransactions(JSON.parse(savedData));
        }
    }, []);

    const income = transactions.filter(tx => tx.type === 'income').reduce((total, tx) => total + tx.amount, 0);
    const expenses = transactions.filter(tx => tx.type === 'expense').reduce((total, tx) => total + tx.amount, 0);
    const balance = income - expenses;
    localStorage.setItem("balance", balance);

    
    return (
        <main className="main-board">
            <header className="top-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Overview of financial data</p>
                </div>
            </header>

          
            <div className="stats-grid">
                <BalanceCard balance={balance} />
                <IncomeCard income={income} />
                <ExpenseCard expenses={expenses} />
            </div>
            <Chart income={income} expenses={expenses} />
            <RecentTransactions transactions={transactions} />
            
        </main>
    );
}