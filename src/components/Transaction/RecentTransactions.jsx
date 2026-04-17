import React, { useState } from 'react';
import "../Style/Style.css";

export default function RecentTransactions({ transactions }) {

    // ✅ inside component
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({});

    const recent = transactions.slice(0, 5);

    const handleEdit = (tx) => {
        setEditId(tx.id);
        setEditData(tx);
    };

    const handleCancel = () => {
        setEditId(null);
        setEditData({});
    };

    const handleSave = () => {
        const saved = JSON.parse(localStorage.getItem("my_transactions")) || [];

        const updated = saved.map(tx =>
            tx.id === editId ? { ...tx, ...editData } : tx
        );

        localStorage.setItem("my_transactions", JSON.stringify(updated));

        setEditId(null);
        setEditData({});
        window.location.reload();
    };

    const handleDelete = (id) => {
        const updated = transactions.filter(tx => tx.id !== id);
        localStorage.setItem("my_transactions", JSON.stringify(updated));
        window.location.reload();
    };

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

                            {editId === tx.id ? (
                                <>
                                    <input
                                        value={editData.note}
                                        onChange={(e) =>
                                            setEditData({ ...editData, note: e.target.value })
                                        }
                                    />

                                    <input
                                        type="number"
                                        value={editData.amount}
                                        onChange={(e) =>
                                            setEditData({ ...editData, amount: Number(e.target.value) })
                                        }
                                    />

                                    <button onClick={handleSave}>save</button>
                                    <button onClick={handleCancel}>Cancel</button>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <span className="tx-note">{tx.note}</span>
                                        <span className="tx-date">{tx.date}</span>
                                    </div>

                                    <div className="tx-right">
                                        <div className={`tx-amount ${tx.type}`}>
                                            {tx.type === 'income' ? '+' : '-'} ₹{Number(tx.amount).toLocaleString("en-IN")}
                                        </div>

                                        <div className="tx-actions">
                                            <button onClick={() => handleEdit(tx)}>Edit/</button>
                                            <button onClick={() => handleDelete(tx.id)}>Delete</button>
                                        </div>
                                    </div>
                                </>
                            )}

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}