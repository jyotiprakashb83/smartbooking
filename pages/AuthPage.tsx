import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { View } from '../types';


const AuthPage: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('vendor@test.com');
    const [password, setPassword] = useState('password');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { setView } = useAppContext();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Mock authentication
        if (isLogin) {
            if (email === 'vendor@test.com' && password === 'password') {
                setView(View.VENDOR);
                navigate('/vendor/dashboard');
            } else {
                setError('Invalid email or password. Use vendor@test.com and password.');
            }
        } else {
            // Mock registration - just log in for this demo
             if (email && password) {
                setView(View.VENDOR);
                navigate('/vendor/dashboard');
            } else {
                setError('Please fill in all fields to register.');
            }
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Welcome, Vendor</h1>
                <p className="text-gray-600 mt-2">Log in or create an account to get started.</p>
            </div>
            
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex border-b mb-6">
                    <button 
                        onClick={() => { setIsLogin(true); setError(''); }}
                        className={`w-1/2 py-3 font-semibold text-center ${isLogin ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
                    >
                        Login
                    </button>
                    <button 
                        onClick={() => { setIsLogin(false); setError(''); }}
                        className={`w-1/2 py-3 font-semibold text-center ${!isLogin ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
                    >
                        Register
                    </button>
                </div>
                
                <form className="space-y-6" onSubmit={handleLogin}>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <input 
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="mt-1 w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        <input 
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="mt-1 w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    {isLogin && (
                        <div className="text-right">
                            <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot Password?</a>
                        </div>
                    )}

                    <button type="submit" className="w-full bg-primary text-white rounded-lg py-3 text-lg font-semibold hover:bg-primary-dark transition-colors shadow-md">
                        {isLogin ? 'Log In' : 'Register'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AuthPage;