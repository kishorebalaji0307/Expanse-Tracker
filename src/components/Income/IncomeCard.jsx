import React from 'react';

export default function IncomeCard({ income }) {
    const formatCurrency = (val) => 
     `₹${Number(val).toLocaleString("en-IN")}`; 

    return (
        <div className="stat-box">
            <p>Total Income</p>
            <h3>{formatCurrency(income)}</h3>
        </div>
    );
}