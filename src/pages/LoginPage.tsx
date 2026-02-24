import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Mail, Lock, Loader2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login, user, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    console.log('LoginPage check:', {
        path: location.pathname,
        user: user?.email,
        role: user?.role,
        authLoading
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true); // Use setIsLoading

        const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.trim();
        const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD?.trim();

        // Admin bypass logic
        if (email.trim() === adminEmail && password.trim() === adminPassword) {
            console.log('Admin bypass triggered - calling login');
            toast.success('Admin Login successful!');
            await login('mock-admin-token');
            console.log('Login complete, navigating to /admin');
            navigate('/admin');
            setIsLoading(false);
            return;
        }

        try {
            console.log('Attempting login with:', { email, password: '***' });
            const response = await api.post('/auth/login', { email, password });
            console.log('Login response:', response.data);

            if (response.data.success) {
                const token = response.data.token;
                await login(token);

                // Fetch current user details to check role 
                const meResponse = await api.get('/auth/me');
                const user = meResponse.data.data;

                toast.success('Login successful!');

                // Role based routing
                if (user.role === 'admin' || email === adminEmail) {
                    navigate('/admin');
                } else {
                    navigate('/');
                }
            }
        } catch (error: any) {
            console.error('Login error full detail:', error);
            const errorMsg = error.response?.data?.error || error.message || 'Login failed. Please check your credentials.';
            toast.error(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-100">
                    <div>
                        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                            Welcome Back
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            Or{' '}
                            <Link to="/register" className="font-medium text-orange-600 hover:text-orange-500">
                                create a new account
                            </Link>
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="rounded-md shadow-sm -space-y-px">
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="email"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-12 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="password"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-12 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                {isLoading ? (
                                    <Loader2 className="animate-spin h-5 w-5 mr-3" />
                                ) : null}
                                {isLoading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default LoginPage;
