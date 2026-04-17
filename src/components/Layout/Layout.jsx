import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import "../../Page/Dashboard/Dashboard.css";

export default function Layout() {
    const navigate = useNavigate();
    const location = useLocation();

const user = JSON.parse(localStorage.getItem("user"));
const balance = localStorage.getItem("balance");
const handleLogout = () => {
  localStorage.removeItem("user"); 
  navigate("/login");
};
    return (
        <div className="dashboard-wrapper dark-theme">
            
            <aside className="side-nav">
                <div className="logo-area">
                    <span className="logo-icon">📊</span>
                    <h2>Expense</h2>
                </div>
<div className="mini-user-box">
     <div className="profile-avatar">
    {user?.profilePic ? (
      <img src={user.profilePic} alt="profile" />
    ) : (
      <span>👤</span>
    )}
  </div>
   <h4>{user?.fullName || "Guest"}</h4>
    <p>{user?.email || "No Email"}</p>

           <div className="mini-balance">
             <span>Balance</span>
             <strong>₹{Number(balance || 0).toLocaleString()}</strong>
            </div>
             </div>
                <ul className="nav-links">
                    <li 
                        className={location.pathname === '/dashboard' ? 'active' : ''} 
                        onClick={() => navigate('/dashboard')}
                    >
                        Dashboard
                    </li>
                    <li 
                        className={location.pathname === '/transactions' ? 'active' : ''} 
                        onClick={() => navigate('/transactions')}
                    >
                        Transactions
                    </li>
                    <li 
                     className={location.pathname === '/profile' ? 'active' : ''} 
                    onClick={() => navigate('/profile')}
                   >Profile
                      </li>
                </ul>
                <div className="user-section">
                   <div className="logout-container">
                   <button onClick={handleLogout}>Logout</button>
               </div>
 
                </div>
            </aside>
            <Outlet />

        </div>
    );
}