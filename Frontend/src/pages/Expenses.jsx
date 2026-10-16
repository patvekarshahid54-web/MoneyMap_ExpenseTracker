import React, { useState, useEffect } from 'react';
import {
    Search,
    Bell,
    Plus,
    ArrowUpRight,
    ArrowDownRight,
    X,
    IndianRupee
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { getTransactions, createTransaction } from '../services/transactionService';
import { mockUser } from '../data/mockUser';
import { TRANSACTION_CATEGORIES, PAYMENT_METHODS } from '../data/categories';
import { formatCurrency } from '../utils/formatCurrency';
import { getFullFormattedDate } from '../utils/formatDate';
import './Expenses.css';

const DATES = ['All Dates', 'This Week', 'This Month', 'Last Month'];

const Expenses = () => {
    const [transactions, setTransactions] = useState([]);
    const [activeTab, setActiveTab] = useState('expenses'); // 'expenses' | 'income'
    const [categoryFilter, setCategoryFilter] = useState('All Categories');
    const [dateFilter, setDateFilter] = useState('All Dates');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        amount: '',
        category: 'Food & Dining',
        date: '',
        note: '',
        method: 'UPI'
    });

    // Load transactions from service
    useEffect(() => {
        let isMounted = true;
        getTransactions().then((txs) => {
            if (isMounted && txs) {
                setTransactions(txs);
            }
        });
        return () => {
            isMounted = false;
        };
    }, []);

    // Derived Stats
    const totalSpent = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const netBalance = totalIncome - totalSpent;

    // Filtered List
    const filteredTransactions = transactions.filter(t => {
        // 1. Tab Match
        if (activeTab === 'expenses' && t.type !== 'expense') return false;
        if (activeTab === 'income' && t.type !== 'income') return false;

        // 2. Category Match
        if (categoryFilter !== 'All Categories' && t.category !== categoryFilter) return false;

        // Date filter placeholder for future filtering
        return true;
    });

    const displayTotal = filteredTransactions.reduce((acc, curr) => acc + curr.amount, 0);

    // Handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddExpense = async (e) => {
        e.preventDefault();
        if (!formData.amount || !formData.note) return;

        const newTx = await createTransaction({
            title: formData.note,
            description: formData.note,
            note: formData.note,
            category: formData.category,
            type: activeTab === 'expenses' ? 'expense' : 'income',
            amount: parseFloat(formData.amount),
            date: formData.date || 'Today',
            paymentMethod: formData.method,
            method: formData.method,
        });

        setTransactions(prev => [newTx, ...prev]);
        setIsModalOpen(false);
        setFormData({ amount: '', category: 'Food & Dining', date: '', note: '', method: 'UPI' });
    };

    return (
        <div className="expenses-layout">
            <Sidebar user={mockUser} />

            <main className="expenses-main">
                {/* Header */}
                <header className="expenses-header">
                    <div className="header-greeting">
                        <h1>Expenses</h1>
                        <p>{getFullFormattedDate()}</p>
                    </div>

                    <div className="header-actions">
                        <div className="search-bar">
                            <Search size={16} className="search-icon" />
                            <input type="text" placeholder="Search transactions…" />
                        </div>
                        <button className="notification-btn" aria-label="Notifications">
                            <Bell size={18} />
                            <span className="badge" />
                        </button>
                        <button
                            className="btn btn-primary add-btn"
                            onClick={() => setIsModalOpen(true)}
                        >
                            <Plus size={16} />
                            Add Expense
                        </button>
                    </div>
                </header>

                <div className="expenses-content">
                    {/* Summary Cards */}
                    <div className="expenses-summary">
                        <div className="summary-card">
                            <div className="summary-card-left">
                                <p className="summary-title">TOTAL SPENT</p>
                                <h2 className="summary-amount spent">−{formatCurrency(totalSpent)}</h2>
                            </div>
                            <div className="summary-icon-small spent"><ArrowDownRight size={20} /></div>
                        </div>

                        <div className="summary-card">
                            <div className="summary-card-left">
                                <p className="summary-title">TOTAL INCOME</p>
                                <h2 className="summary-amount income">+{formatCurrency(totalIncome)}</h2>
                            </div>
                            <div className="summary-icon-small income"><ArrowUpRight size={20} /></div>
                        </div>

                        <div className="summary-card">
                            <div className="summary-card-left">
                                <p className="summary-title">NET BALANCE</p>
                                <h2 className="summary-amount net">+{formatCurrency(netBalance)}</h2>
                            </div>
                            <div className="summary-icon-small net"><IndianRupee size={20} /></div>
                        </div>
                    </div>

                    {/* Controls & List */}
                    <div className="expenses-controls">
                        <div className="expenses-tabs-header">
                            <button
                                className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`}
                                onClick={() => { setActiveTab('expenses'); setCategoryFilter('All Categories'); }}
                            >
                                Expenses
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'income' ? 'active' : ''}`}
                                onClick={() => { setActiveTab('income'); setCategoryFilter('All Categories'); }}
                            >
                                Income
                            </button>
                        </div>

                        <div className="expenses-filters">
                            <select
                                className="filter-select"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                {TRANSACTION_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>

                            <select
                                className="filter-select"
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                            >
                                {DATES.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>

                        <div className={`transaction-list-header ${activeTab === 'income' ? 'income-mode' : ''}`}>
                            <div className="tx-header-title">{filteredTransactions.length} transactions</div>
                            <div className="tx-header-title hide-mobile">CATEGORY</div>
                            <div className="tx-header-title hide-mobile">DATE</div>
                            <div className="tx-header-total">
                                {activeTab === 'expenses' ? '−' : '+'}{formatCurrency(displayTotal)} total
                            </div>
                        </div>

                        <div className="transaction-list">
                            {filteredTransactions.map(tx => (
                                <div key={tx.id} className="transaction-row">
                                    <div className="tx-cell tx-cell-main">
                                        <div className="tx-icon-bg">
                                            <tx.Icon size={20} className={tx.iconClass} />
                                        </div>
                                        <div className="tx-details-col">
                                            <div className="tx-name-row">
                                                <span className="tx-name">{tx.title || tx.name}</span>
                                                {(tx.paymentMethod || tx.method) && (
                                                    <span className={`tx-method ${(tx.paymentMethod || tx.method).replace(/\s+/g, '')}`}>
                                                        {tx.paymentMethod || tx.method}
                                                    </span>
                                                )}
                                            </div>
                                            <span className="tx-desc">{tx.description || tx.desc}</span>
                                        </div>
                                    </div>

                                    <div className="tx-cell hide-mobile">
                                        <span className="tx-cell-category">{tx.category}</span>
                                    </div>

                                    <div className="tx-cell hide-mobile">
                                        <span className="tx-cell-date">{tx.date}</span>
                                    </div>

                                    <div className={`tx-cell tx-cell-amount ${tx.type === 'expense' ? 'spent' : 'income'}`}>
                                        {tx.type === 'expense' ? '−' : '+'}{formatCurrency(tx.amount)}
                                    </div>
                                </div>
                            ))}

                            {filteredTransactions.length === 0 && (
                                <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    No transactions found for these filters.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Add Expense Modal */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Add {activeTab === 'expenses' ? 'Expense' : 'Income'}</h2>
                            <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleAddExpense}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label>Amount (₹)</label>
                                    <input
                                        type="number"
                                        name="amount"
                                        className="form-control"
                                        placeholder="e.g. 500"
                                        value={formData.amount}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Title/Note</label>
                                    <input
                                        type="text"
                                        name="note"
                                        className="form-control"
                                        placeholder="e.g. Lunch at Cafe"
                                        value={formData.note}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        name="category"
                                        className="form-control"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                    >
                                        {TRANSACTION_CATEGORIES.filter(c => c !== 'All Categories').map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div className="form-group">
                                        <label>Date</label>
                                        <input
                                            type="text"
                                            name="date"
                                            className="form-control"
                                            placeholder="e.g. 1 Oct"
                                            value={formData.date}
                                            onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Payment Method</label>
                                        <select
                                            name="method"
                                            className="form-control"
                                            value={formData.method}
                                            onChange={handleInputChange}
                                        >
                                            {PAYMENT_METHODS.map(m => (
                                                <option key={m} value={m}>{m}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Save {activeTab === 'expenses' ? 'Expense' : 'Income'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Expenses;
