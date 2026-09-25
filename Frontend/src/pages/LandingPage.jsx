import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';
import { LayoutDashboard, Wallet, CreditCard, PieChart, Users, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">
            <div className="logo-icon">M</div>
            <span>MoneyMap</span>
          </div>
          
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#how-it-works">How it works</a></li>
            <li><a href="#about">About</a></li>
          </ul>
          
          <div className="nav-actions">
            <Link to="/auth" className="btn btn-outline">Sign in</Link>
            <Link to="/auth" className="btn btn-primary">Get started</Link>
          </div>
        </div>
      </nav>

      <main className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Track Your Expenses.<br />
              <span className="text-gradient">Know Your Habits.</span>
            </h1>
            <p className="hero-subtitle">
              Track your daily expenses, understand your spending habits, manage your budget, and split expenses with friends.
            </p>
            <Link to="/auth" className="btn btn-primary hero-btn">
              Get started
            </Link>
          </div>
          
          <div className="hero-visual">
            <div className="phone-mockup">
              <div className="phone-header">
                <span className="time">6:20</span>
                <div className="status-icons">
                  <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
                  <div className="battery"></div>
                </div>
              </div>
              <div className="phone-content">
                <h2>Expenses</h2>
                <div className="tabs">
                  <span className="active">Overview</span>
                  <span>Budget</span>
                  <span>History</span>
                </div>
                
                <div className="spending-card">
                  <p className="label">SPENT THIS MONTH</p>
                  <h3 className="amount">₹18,600</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{width: '62%'}}></div>
                  </div>
                  <div className="budget-info">
                    <span>₹0</span>
                    <span>Budget ₹30,000</span>
                  </div>
                </div>
                
                <div className="expense-list">
                  <div className="expense-item">
                    <div className="icon bg-orange"><CreditCard size={14} /></div>
                    <div className="details">
                      <span className="name">Food & dining</span>
                    </div>
                    <span className="price">₹6,200</span>
                  </div>
                  <div className="expense-item">
                    <div className="icon bg-blue"><CreditCard size={14} /></div>
                    <div className="details">
                      <span className="name">Transport</span>
                    </div>
                    <span className="price">₹3,150</span>
                  </div>
                  <div className="expense-item">
                    <div className="icon bg-purple"><CreditCard size={14} /></div>
                    <div className="details">
                      <span className="name">Shopping</span>
                    </div>
                    <span className="price">₹5,400</span>
                  </div>
                  <div className="expense-item">
                    <div className="icon bg-green"><CreditCard size={14} /></div>
                    <div className="details">
                      <span className="name">Bills & rent</span>
                    </div>
                    <span className="price">₹3,850</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Cards */}
            <div className="floating-card budget-card">
              <h4>Monthly budget</h4>
              <p>62% used, 9 days left</p>
              <div className="chart-circle">
                <div className="inner-circle">
                  <span className="amount">₹18,600</span>
                  <span className="sub">of ₹30,000 spent</span>
                </div>
              </div>
              <span className="status-badge">On track</span>
            </div>
            
            <div className="floating-card split-card">
              <h4>Split with Friends</h4>
              <p>Dinner with Friends • ₹1,200</p>
              <div className="split-item self">
                <span>You paid</span>
                <span className="amount">₹1,200</span>
              </div>
              <div className="split-item other">
                <div className="avatar orange">R</div>
                <span>Rahul owes</span>
                <span className="amount positive">₹300</span>
              </div>
              <div className="split-item other">
                <div className="avatar blue">A</div>
                <span>Aman owes</span>
                <span className="amount positive">₹300</span>
              </div>
              <div className="split-item other">
                <div className="avatar purple">R</div>
                <span>Rohit owes</span>
                <span className="amount positive">₹300</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
