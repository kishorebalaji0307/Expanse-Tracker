import { useState } from "react";
import { useNavigate,Link  } from "react-router-dom";
import "./Register.css";

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [errors, setErrors] = useState({});
    const [profilePic, setProfilePic] = useState("");
    
    const navigate = useNavigate();

    const validateForm = () => {
        let tempErrors = {};
        let isValid = true;

        if (fullName.trim().length < 3) {
            tempErrors.fullName = "Name must be at least 3 characters long.";
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            tempErrors.email = "Please enter a valid email address.";
            isValid = false;
        }

        if (password.length < 6) {
            tempErrors.password = "Password must be at least 6 characters long.";
            isValid = false;
        }

        setErrors(tempErrors);
        return isValid;
    };

    const sub = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = existingUsers.find(user => user.email === email);
        
        if (userExists) {
            alert('User already exists. Please log in.');
            return;
        }
        
        const newUser = { fullName, email, password ,profilePic};
        existingUsers.push(newUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));
        
        alert('Registration successful!');
        
        setFullName('');
        setEmail('');
        setPassword('');
        setProfilePic("");
        navigate('/login');
    };

    return (
        <div className="page-wrapper">
            <div className="split-card-container">
                
                <div className="brand-panel">
                    <h2>Expense Tracker</h2>
                    <p>Take control of your finances today. Create an account to access your dashboard, track expenses, and achieve your financial goals effortlessly.</p>
                </div>
            
                <div className="form-panel">
                    <div className="floating-form-box">
                        <div className="form-header">
                            <h3>Create Account</h3>
                            <p>Please enter your details to sign up.</p>
                        </div>

                        <form onSubmit={sub}>
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                            </div>

                            <div className="input-group">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                {errors.email && <span className="error-text">{errors.email}</span>}
                            </div>

                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                {errors.password && <span className="error-text">{errors.password}</span>}
                            </div>
                            <div className="input-group">
                          <input
                               type="file"
                               accept="image/*"
                               onChange={(e) => {
                              const file = e.target.files[0];
                              const reader = new FileReader();

                             reader.onloadend = () => {
                             setProfilePic(reader.result);
                                                         };


      if (file) reader.readAsDataURL(file);
    }}
  />
</div>

                            <button type="submit" className="primary-btn">Sign Up</button>

                            <div className="auth-redirect">
                                <span>Already have an account? </span>
                              <Link to="/login">Sign in</Link>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}