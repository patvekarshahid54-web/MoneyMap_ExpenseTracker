import React, { useState, useEffect } from 'react';
import {
    Search,
    Bell,
    Plus,
    ArrowUpRight,
    ArrowDownRight,
    Target,
    Wallet,
    Coffee,
    ShoppingBag,
    Car,
    Home,
    MonitorPlay,
    Pill,
    CreditCard
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

// Mock Data
const lineChartData = [
    { name: 'Apr', income: 40000, expense: 24000 },
    { name: 'May', income: 30000, expense: 13980 },
    { name: 'Jun', income: 40000, expense: 38000 },
    { name: 'Jul', income: 27800, expense: 39080 },
    { name: 'Aug', income: 58900, expense: 48000 },
    { name: 'Sep', income: 68000, expense: 38000 },
];

const pieData = [
    { name: 'Food & Dining', value: 6200, color: '#F59E0B' },
    { name: 'Transport', value: 3150, color: '#3B82F6' },
    { name: 'Shopping', value: 5400, color: '#EF4444' },
    { name: 'Housing', value: 14500, color: '#6B46FF' },
    { name: 'Entertainment', value: 1800, color: '#EC4899' },
];



const budgetData = [
    { category: 'Food & Dining', spent: 6200, total: 8000, color: '#F59E0B', icon: '🍔' },
    { category: 'Transport', spent: 3150, total: 4000, color: '#3B82F6', icon: '🚕' },
    { category: 'Shopping', spent: 5400, total: 5000, color: '#EF4444', icon: '🛍️', warning: true },
    { category: 'Housing', spent: 14500, total: 15000, color: '#6B46FF', icon: '🏠' },
    { category: 'Entertainment', spent: 1800, total: 3000, color: '#EC4899', icon: '🎬' },
];

const pendingSplits = [
    { id: 1, name: 'Rahul Sharma', desc: 'Dinner with Friends', date: 'Sep 20', amount: 300, avatar: 'R', color: '#F59E0B' },
    { id: 2, name: 'Rohit Singh', desc: 'Dinner with Friends', date: 'Sep 20', amount: 300, avatar: 'R', color: '#6B46FF' },
    { id: 3, name: 'Priya Gupta', desc: 'Goa Trip', date: 'Sep 10', amount: 2000, avatar: 'P', color: '#EC4899' },
];

const Dashboard = () => {

    // Controls whether the Add Expense form is visible
    const [showAddExpense, setShowAddExpense] = useState(false);

    // Stores transactions received from the backend
    const [recentTransactions, setRecentTransactions] = useState([]);

    // Runs when the Dashboard component loads
    useEffect(() => {

        // Fetches transactions belonging to the logged-in user
        const fetchTransactions = async () => {
            try {

                // Get the logged-in user's details from localStorage
                const user = JSON.parse(localStorage.getItem('user'));

                // Stop if the user is not logged in or their ID is missing
                if (!user?.id) {
                    console.error('User ID not found. Please sign in again.');
                    return;
                }

                // Send a GET request to the backend API
                // The user ID helps fetch only this user's transactions
                const response = await fetch(
                    `http://localhost:5000/api/transactions?user_id=${user.id}`
                );

                // Stop if the backend returns an error
                if (!response.ok) {
                    throw new Error('Failed to fetch transactions');
                }

                // Convert the API response into a JavaScript array
                const data = await response.json();

                // Convert database fields into the format used by the UI
                const formattedTransactions = data.map((tx) => ({

                    // Keep the original database fields, including id and category
                    ...tx,

                    // The database uses "title", but the UI displays "name"
                    name: tx.title,

                    // Convert amount from a string to a number
                    amount: Number(tx.amount),

                    // Convert the transaction date into a readable format
                    date: new Date(tx.transaction_date).toLocaleDateString(
                        'en-IN',
                        {
                            day: '2-digit',
                            month: 'short'
                        }
                    ),

                    // Payment method is not stored in our current database table
                    method: '',

                    // Select an icon based on the transaction type or category
                    icon:
                        tx.type === 'income' ? (

                            // Show a wallet icon for income
                            <Wallet size={20} className="tx-icon-income" />

                        ) : tx.category?.toLowerCase().includes('food') ? (

                            // Show a coffee icon for food expenses
                            <Coffee size={20} className="tx-icon-food" />

                        ) : tx.category?.toLowerCase().includes('transport') ? (

                            // Show a car icon for transport expenses
                            <Car size={20} className="tx-icon-transport" />

                        ) : (

                            // Use a default icon for other expenses
                            <CreditCard size={20} className="tx-icon-shopping" />
                        ),
                }));

                // Save the formatted transactions in React state
                setRecentTransactions(formattedTransactions);

            } catch (error) {

                // Display API or network errors in the browser console
                console.error('Transaction fetch error:', error);
            }
        };

        // Start fetching transactions
        fetchTransactions();

    }, []); // Empty array means this effect runs when the component mounts

    

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="header-greeting">
                        <h1>Good morning, Rahul 👋</h1>
                        <p>Sunday, 27 September 2026</p>
                    </div>

                    <div className="header-actions">
                        <div className="search-bar">
                            <Search size={18} className="search-icon" />
                            <input type="text" placeholder="Search transactions..." />
                        </div>

                        <button className="notification-btn">
                            <Bell size={20} />
                            <span className="badge"></span>
                        </button>

                        <button
                            className="btn btn-primary add-btn"
                            onClick={() => setShowAddExpense(!showAddExpense)}
                        >
                            <Plus size={18} />
                            Add Expense
                        </button>
                    </div>
                </header>

                <div className="dashboard-content">
                    {/* Summary Cards */}
                    <div className="summary-cards">
                        <div className="card summary-card">
                            <div className="summary-icon balance-icon"><Wallet size={20} /></div>
                            <p className="summary-title">Total Balance</p>
                            <h2 className="summary-amount">₹42,500</h2>
                            <p className="summary-meta"><span className="text-success"><ArrowUpRight size={14} /> +2.4%</span> vs last month</p>
                        </div>
                        <div className="card summary-card">
                            <div className="summary-icon income-icon"><ArrowUpRight size={20} /></div>
                            <p className="summary-title">Monthly Income</p>
                            <h2 className="summary-amount">₹68,000</h2>
                            <p className="summary-meta">Current month</p>
                        </div>
                        <div className="card summary-card">
                            <div className="summary-icon expense-icon"><ArrowDownRight size={20} /></div>
                            <p className="summary-title">Monthly Expenses</p>
                            <h2 className="summary-amount">₹32,600</h2>
                            <p className="summary-meta"><span className="text-danger"><ArrowUpRight size={14} /> +4.1%</span> vs last month</p>
                        </div>
                        <div className="card summary-card">
                            <div className="summary-icon savings-icon"><Target size={20} /></div>
                            <p className="summary-title">Savings This Month</p>
                            <h2 className="summary-amount">₹35,400</h2>
                            <p className="summary-meta">9 days left</p>
                        </div>
                    </div>

                    {/* Monthly Spending - Full Width */}
                    <div className="card monthly-spending-card" style={{ width: '100%', boxSizing: 'border-box' }}>
                        <h3 className="card-title" style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Monthly Spending</h3>
                        <div className="budget-summary" style={{ marginBottom: 0, alignItems: 'flex-end' }}>
                            <div style={{ flex: 1 }}>
                                <h2 className="stat-amount" style={{ color: 'var(--text-dark)', fontSize: '32px', marginBottom: '8px' }}>₹32,600</h2>
                                <p className="stat-meta">
                                    <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>81.5%</span> of budget used
                                    <span style={{ marginLeft: '12px' }}>9 days left</span>
                                </p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p className="stat-label" style={{ marginBottom: '4px' }}>Current budget</p>
                                <h2 className="stat-amount" style={{ fontSize: '20px', color: 'var(--text-muted)' }}>₹40,000</h2>
                            </div>
                        </div>
                        <div className="progress-bar-bg" style={{ height: '8px', marginTop: '16px', backgroundColor: '#E5E7EB' }}>
                            <div className="progress-bar-fill" style={{ width: '81.5%', backgroundColor: 'var(--primary)', height: '100%', borderRadius: '4px' }}></div>
                        </div>
                    </div>

                    <div className="dashboard-grid">
                        {/* Left Column */}
                        <div className="grid-left">
                            {/* Chart Card */}
                            <div className="card chart-card">
                                <h3 className="card-title">Income vs Expenses</h3>
                                <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={300}>
                                        <LineChart data={lineChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `₹${value / 1000}k`} />
                                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                            <Line type="monotone" dataKey="income" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                            <Line type="monotone" dataKey="expense" stroke="#6B46FF" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>


                            {/* Recent Transactions */}
                            <div className="card recent-tx-card">
                                <div className="card-header">
                                    <h3 className="card-title">Recent Transactions</h3>
                                    <a href="#all" className="view-all">View all &gt;</a>
                                </div>

                                <div className="tx-list">
                                    {recentTransactions.map(tx => (
                                        <div key={tx.id} className="tx-item">
                                            <div className="tx-left">
                                                <div className={`tx-icon-bg`}>
                                                    {tx.icon}
                                                </div>
                                                <div className="tx-details">
                                                    <h4 className="tx-name">{tx.name}</h4>
                                                    <p className="tx-category">
                                                        {tx.category}
                                                        {tx.method && <span className="tx-method">{tx.method}</span>}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="tx-right">
                                                <p className={`tx-amount ${tx.type === 'income' ? 'text-success' : 'text-danger'}`}>
                                                    {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                                                </p>
                                                <p className="tx-date">{tx.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="grid-right">
                            {/* Top Categories */}
                            <div className="card categories-card">
                                <h3 className="card-title">Top Categories</h3>
                                <div className="pie-container" style={{ height: '200px', display: 'flex', justifyContent: 'center' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                                stroke="none"
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip formatter={(value) => `₹${value}`} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="category-legend">
                                    {pieData.map((entry, index) => (
                                        <div key={index} className="legend-item">
                                            <div className="legend-color" style={{ backgroundColor: entry.color }}></div>
                                            <span className="legend-name">{entry.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Budget Tracker */}
                            <div className="card budget-card">
                                <div className="card-header">
                                    <h3 className="card-title">Budget Tracker</h3>
                                    <button className="btn btn-primary btn-sm">+ New</button>
                                </div>

                                <div className="budget-summary">
                                    <div className="budget-stat saved">
                                        <p className="stat-label">YOU SAVED</p>
                                        <h2 className="stat-amount">₹2,400</h2>
                                        <p className="stat-meta"><ArrowUpRight size={14} /> this month</p>
                                    </div>
                                    <div className="budget-stat left">
                                        <p className="stat-label">BUDGET LEFT</p>
                                        <h2 className="stat-amount text-primary">₹11,400</h2>
                                        <p className="stat-meta">9 days left</p>
                                    </div>
                                </div>

                                <div className="budget-list">
                                    {budgetData.map((item, index) => (
                                        <div key={index} className="budget-item">
                                            <div className="budget-item-header">
                                                <div className="budget-item-name">
                                                    <span className="budget-emoji">{item.icon}</span>
                                                    <span>{item.category}</span>
                                                </div>
                                                <div className="budget-item-amounts">
                                                    <span className={item.warning ? 'text-danger fw-600' : ''}>₹{item.spent.toLocaleString()}</span>
                                                    <span className="text-muted"> / ₹{item.total.toLocaleString()}</span>
                                                    {item.warning && <span className="warning-icon text-danger">▲</span>}
                                                </div>
                                            </div>
                                            <div className="progress-bar-bg">
                                                <div
                                                    className={`progress-bar-fill ${item.warning ? 'danger' : ''}`}
                                                    style={{
                                                        width: `${Math.min((item.spent / item.total) * 100, 100)}%`,
                                                        backgroundColor: item.color
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Pending Splits */}
                            <div className="card splits-card">
                                <div className="card-header">
                                    <h3 className="card-title">Pending Splits</h3>
                                    <a href="#all" className="view-all">View all &gt;</a>
                                </div>

                                <div className="splits-list">
                                    {pendingSplits.map(split => (
                                        <div key={split.id} className="split-item">
                                            <div className="split-left">
                                                <div className="split-avatar" style={{ backgroundColor: split.color }}>
                                                    {split.avatar}
                                                </div>
                                                <div className="split-details">
                                                    <h4 className="split-name">{split.name}</h4>
                                                    <p className="split-desc">{split.desc} · {split.date}</p>
                                                </div>
                                            </div>
                                            <div className="split-right">
                                                <span className="split-amount text-primary">₹{split.amount.toLocaleString()}</span>
                                                <button className="remind-btn">Remind</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
