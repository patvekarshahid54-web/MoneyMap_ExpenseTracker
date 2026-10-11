import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPage.css';
import { Eye } from 'lucide-react';

const AuthPage = () => {
    const [isSignUp, setIsSignUp] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const endpoint = isSignUp
            ? 'http://localhost:5000/api/auth/signup'
            : 'http://localhost:5000/api/auth/login';

        const data = isSignUp
            ? { name, email, password }
            : { email, password };

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            if (!response.ok) {
                alert(result.message);
                return;
            }

            alert(result.message);
            //save login user's details
            if (!isSignUp && result.user) {
                localStorage.setItem('user', JSON.stringify(result.user));
            }
            navigate('/dashboard');

        } catch (error) {
            console.error('Connectio error', error);
            alert('Cannot connect to backend');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-left">
                <div className="auth-header">
                    <Link to="/" className="logo">
                        <div className="logo-icon">M</div>
                        <span>MoneyMap</span>
                    </Link>
                </div>

                <div className="auth-content">
                    <h2>{isSignUp ? 'Create your account' : 'Welcome back'}</h2>
                    <p className="subtitle">
                        {isSignUp ? 'Start tracking your money today.' : 'Sign in to continue to MoneyMap.'}
                    </p>

                    <div className="toggle-container">
                        <button
                            className={`toggle-btn ${!isSignUp ? 'active' : ''}`}
                            onClick={() => setIsSignUp(false)}
                        >
                            Sign in
                        </button>
                        <button
                            className={`toggle-btn ${isSignUp ? 'active' : ''}`}
                            onClick={() => setIsSignUp(true)}
                        >
                            Sign up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {isSignUp && (
                            <div className="form-group">
                                <label>Full name</label>
                                <input type="text" placeholder="Rahul Sharma"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required />
                            </div>
                        )}

                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="rahul@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <div className="password-input">
                                <input type={showPassword ? "text" : "password"} placeholder="Min. 8 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required />
                                <button type="button" className="icon-btn" onClick={() => setShowPassword(!showPassword)}><Eye size={18} /></button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary full-width">
                            {isSignUp ? 'Create Account' : 'Sign In'}
                        </button>
                    </form>

                    <p className="auth-footer">
                        {isSignUp ? 'Already have an account? ' : 'Don\'t have an account? '}
                        <button className="text-link" onClick={() => setIsSignUp(!isSignUp)}>
                            {isSignUp ? 'Sign in' : 'Sign up'}
                        </button>
                    </p>
                </div>
            </div>

            <div className="auth-right">
                <div className="visual-content">
                    <h2 className="visual-title">
                        Track your money.<br />
                        Understand your habits.
                    </h2>
                    <p className="visual-subtitle">
                        See where every rupee goes — and make smarter spending decisions.
                    </p>

                    <div className="dashboard-preview">
                        <div className="preview-card main-card">
                            <p className="label">MONTHLY SPENDING</p>
                            <h3 className="amount">₹18,600</h3>
                            <p className="subtext">62% of ₹30,000 budget used</p>
                            <div className="progress-bar">
                                <div className="progress" style={{ width: '62%' }}></div>
                            </div>
                            <div className="budget-info">
                                <span>₹0</span>
                                <span>Budget ₹30,000</span>
                            </div>
                        </div>

                        <div className="preview-row">
                            <div className="preview-card small-card">
                                <div className="icon-wrap">💰</div>
                                <p className="label">You saved</p>
                                <h4 className="amount-small">₹2,400</h4>
                                <p className="trend positive">▲ this month</p>
                            </div>
                            <div className="preview-card small-card">
                                <div className="icon-wrap">🎯</div>
                                <p className="label">Budget left</p>
                                <h4 className="amount-small">₹11,400</h4>
                                <p className="trend info">9 days left</p>
                            </div>
                        </div>

                        <div className="preview-card categories-card">
                            <p className="label">TOP CATEGORIES</p>
                            <div className="category-item">
                                <div className="cat-icon bg-orange">🍔</div>
                                <span>Food & Dining</span>
                                <div className="cat-bar"><div className="fill bg-orange" style={{ width: '60%' }}></div></div>
                                <span className="cat-amount">₹6,200</span>
                            </div>
                            <div className="category-item">
                                <div className="cat-icon bg-blue">🚗</div>
                                <span>Transport</span>
                                <div className="cat-bar"><div className="fill bg-blue" style={{ width: '30%' }}></div></div>
                                <span className="cat-amount">₹3,150</span>
                            </div>
                            <div className="category-item">
                                <div className="cat-icon bg-purple">🛍️</div>
                                <span>Shopping</span>
                                <div className="cat-bar"><div className="fill bg-purple" style={{ width: '50%' }}></div></div>
                                <span className="cat-amount">₹5,400</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
