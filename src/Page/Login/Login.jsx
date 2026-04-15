import React, { useState } from 'react';
import "./Login.css";
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
const Submit = (e) => {
    e.preventDefault();
    
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
  
    const validUser = existingUsers.find(
        user => user.email === email && user.password === password
    );

    if (validUser) {
        localStorage.setItem('user', JSON.stringify(validUser));

        navigate('/dashboard');
    } else {
        alert('Invalid email or password');
    }
};

    return (
        <div className="login-page-wrapper">
            <div className="login-pro-container">
                
                <div className="login-branding">
                    <div className="brand-content">
                        <h2>Expense Tracker</h2>
                        <p>Take control of your finances today. Log in to access your dashboard, track expenses, and achieve your financial goals effortlessly.</p>
                    </div>
                </div>

             
                <div className="login-form-section">
                    <form onSubmit={Submit} className="pro-form">
                        <h3>Welcome Back</h3>
                        <p className="sub-text">Please enter your details to sign in.</p> 
                        
                        
                        <div className="input-group-pro">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group-pro">
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-pro">Sign In</button>
                        
                        <div className="signup-redirect">
                            <p>Don't have an account? <Link to="/register">Sign up</Link></p>
                        </div>
                    </form>
                </div>  

            </div>
        </div>
    );
}