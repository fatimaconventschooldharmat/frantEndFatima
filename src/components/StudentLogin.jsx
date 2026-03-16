import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';

const StudentLogin = () => {
    const [scholarNumber, setScholarNumber] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/student/login', { scholarNumber, password });
            if (data.success) {
                localStorage.setItem('studentToken', data.token);
                navigate('/student/dashboard');
                toast.success('Logged in successfully');
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || err.message || 'Login failed');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-50">
            <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6">Student Login</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Scholar Number</label>
                        <input
                            type="text"
                            value={scholarNumber}
                            onChange={(e) => setScholarNumber(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded py-2 px-3"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded py-2 px-3"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-primary text-white rounded hover:bg-primary-dark"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StudentLogin;
