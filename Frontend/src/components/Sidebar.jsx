import React from 'react';
import "./Sidebar.css"
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ReceiptText, 
  Wallet, 
  BarChart3, 
  Target, 
  PieChart, 
  Users,
  Settings,
  User,
  LogOut
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">M</div>
        <span className="logo-text">MoneyMap</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <LayoutDashboard size={20} className="nav-icon text-primary" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/expenses" className="nav-item">
            <ReceiptText size={20} className="nav-icon text-success" />
            <span>Expenses</span>
          </NavLink>
          <NavLink to="/income" className="nav-item">
            <Wallet size={20} className="nav-icon text-warning" />
            <span>Income</span>
          </NavLink>
          <NavLink to="/analytics" className="nav-item">
            <BarChart3 size={20} className="nav-icon text-info" />
            <span>Analytics</span>
          </NavLink>
          <NavLink to="/budget" className="nav-item">
            <Target size={20} className="nav-icon text-danger" />
            <span>Budget</span>
          </NavLink>
          <NavLink to="/split" className="nav-item">
            <PieChart size={20} className="nav-icon text-warning" />
            <span>Split Expenses</span>
          </NavLink>
          <NavLink to="/friends" className="nav-item">
            <Users size={20} className="nav-icon text-primary" />
            <span>Friends</span>
          </NavLink>
        </div>

        <div className="nav-group bottom-group">
          <NavLink to="/settings" className="nav-item">
            <Settings size={20} className="nav-icon text-muted" />
            <span>Settings</span>
          </NavLink>
          <NavLink to="/profile" className="nav-item">
            <User size={20} className="nav-icon text-muted" />
            <span>Profile</span>
          </NavLink>
          <button className="nav-item logout-btn">
            <LogOut size={20} className="nav-icon text-danger" />
            <span className="text-danger">Logout</span>
          </button>
        </div>
      </nav>

      <div className="sidebar-user">
        <div className="user-avatar">RS</div>
        <div className="user-info">
          <span className="user-name">Rahul Sharma</span>
          <span className="user-email">rahul@email.com</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
