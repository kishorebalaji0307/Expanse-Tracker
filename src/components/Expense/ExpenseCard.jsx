import React from 'react';

export default function ExpenseCard({ expenses }) {
    const formatCurrency = (val) => `₹${Number(val).toLocaleString("en-IN")}`; ;

    return (
        <div className="stat-box">
            <p>Total Expenses</p>
            <h3>{formatCurrency(expenses)}</h3>
        </div>
    );
}