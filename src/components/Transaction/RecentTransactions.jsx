import React from 'react';
import "../Style/Style.css";

export default function RecentTransactions({ transactions }) {
    const recent = transactions.slice(0, 5);

    return (
        <div className="transactions-container">
            <div className="section-title">
                <h3>Recent Transactions</h3>
            </div>
            
            {recent.length === 0 ? (
                <p className="no-data">No transactions yet.</p>
            ) : (
                <div className="tx-list">
                    {recent.map(tx => (
                        <div key={tx.id} className="tx-item">
                            <div>
                                <span className="tx-note">{tx.note}</span>
                                <span className="tx-date">{tx.date}</span>
                            </div>

                            <div className={`tx-amount ${tx.type}`}>
                                {tx.type === 'income' ? '+' : '-'} ₹{Number(tx.amount).toLocaleString("en-IN")}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}