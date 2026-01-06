import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../index.css";
import CustomButton from '../Components/customButton';// Adjust path as needed

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const adminCredentials = {
        username: 'admin',
        password: 'admin123'
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username === adminCredentials.username && password === adminCredentials.password) {
            navigate('/Admin/AdminDashboard');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="min-h-screen bg-primary flex items-center justify-center">
            <div className="bg-white/10 p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl text-primary font-bold mb-6 text-center">Admin Login</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-secondary text-sm font-bold mb-2" htmlFor="username">
                            Username
                        </label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg text-secondary focus:outline-none focus:ring-1 focus:ring-[#00f2e4]"
                            placeholder="Enter username"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-secondary text-sm font-bold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg text-secondary focus:outline-none focus:ring-1 focus:ring-[#00f2e4]"
                            placeholder="Enter password"
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm mb-4">{error}</p>
                    )}

                    <CustomButton className='w-full' type='submit'>Login</CustomButton>
                </form>
            </div>
        </div>
    );
};

export default Login;