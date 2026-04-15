import React from 'react';


export default function BalanceCard({ balance }) {
    const formatCurrency = (val) => `₹${Number(val).toLocaleString("en-IN")}`; ;

    return (
        <div className="stat-box blue-box">
            <p>Current Balance</p>
            <h3>{formatCurrency(balance)}</h3>
        </div>
    );
}