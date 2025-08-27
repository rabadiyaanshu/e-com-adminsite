import React, { useState } from 'react';
import './Login.css'; // or index.css, je file ma .auth-form-box che
import { FaLock, FaUser } from "react-icons/fa";

const Forgotpass = () => {
    const [username, setUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const handleForgotSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch('http://localhost:5298/api/auth/forgotpassword', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: username,
                newPassword: newPassword
            })
        });

        if (response.ok) {
            // alert("✅ Password updated successfully!");
            window.location.href = '/';
        } else {
            alert("❌ Failed to reset password");
        }
    };

    return (
        <div className="auth-background">
            <div className="auth-form-box">
                <form onSubmit={handleForgotSubmit}>
                    <h1>Forgot Password</h1>
                    <div className="input-box">
                        <input
                            type="text"
                            placeholder='Username'
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <FaUser className='icon' />
                    </div>
                    <div className="input-box">
                        <input
                            type="password"
                            placeholder='New Password'
                            required
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <FaLock className='icon' />
                    </div>
                    <button type="submit">Reset Password</button>
                </form>
            </div>
        </div>
    );
};

export default Forgotpass;
