import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login, register, isAuthenticated } = useAuth();
    const [authMode, setAuthMode] = useState('login');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Redirect if already authenticated
    if (isAuthenticated) {
        navigate('/marketplace');
        return null;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let result;
            if (authMode === 'login') {
                result = await login({
                    email: formData.email,
                    password: formData.password
                });
            } else {
                result = await register(formData);
            }

            if (result.success) {
                navigate('/marketplace');
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display overflow-x-hidden transition-colors duration-200">
            {/* Top App Bar */}
            <div className="sticky top-0 z-10 flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
                <div className="size-10"></div>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] text-center">Kam Tech</h2>
                <div className="size-10"></div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 flex flex-col px-6 pt-4 pb-10 max-w-md mx-auto w-full">
                {/* Branding */}
                <div className="flex justify-center mb-6">
                    <div className="size-20 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined text-white text-[40px]">hub</span>
                    </div>
                </div>

                <h2 className="text-slate-900 dark:text-white tracking-tight text-[28px] font-bold leading-tight text-center mb-2">
                    {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal text-center mb-8">
                    {authMode === 'login'
                        ? 'Log in to manage your bookings, payments, and connect with businesses.'
                        : 'Join Kam Tech to access amazing services and exclusive offers.'}
                </p>

                {/* Tabs */}
                <div className="flex w-full mb-8">
                    <div className="flex w-full items-center justify-center rounded-xl bg-slate-200 dark:bg-surface-dark p-1">
                        <label className="flex-1 cursor-pointer" onClick={() => setAuthMode('login')}>
                            <div className={`flex h-10 items-center justify-center rounded-lg text-sm font-medium transition-all ${authMode === 'login' ? 'bg-white dark:bg-[#233038] text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>
                                Login
                            </div>
                        </label>
                        <label className="flex-1 cursor-pointer" onClick={() => setAuthMode('register')}>
                            <div className={`flex h-10 items-center justify-center rounded-lg text-sm font-medium transition-all ${authMode === 'register' ? 'bg-white dark:bg-[#233038] text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>
                                Register
                            </div>
                        </label>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                        <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {authMode === 'register' && (
                        <label className="flex flex-col w-full">
                            <span className="text-slate-900 dark:text-white text-sm font-medium leading-normal pb-2">Full Name</span>
                            <div className="relative flex w-full items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-all overflow-hidden">
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-slate-400 px-4 text-base font-normal leading-normal"
                                    placeholder="John Doe"
                                    type="text"
                                    required
                                />
                            </div>
                        </label>
                    )}

                    <label className="flex flex-col w-full">
                        <span className="text-slate-900 dark:text-white text-sm font-medium leading-normal pb-2">Email</span>
                        <div className="relative flex w-full items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-all overflow-hidden">
                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-slate-400 px-4 text-base font-normal leading-normal"
                                placeholder="user@example.com"
                                type="email"
                                required
                            />
                            <div className="flex items-center justify-center pr-4 text-slate-400">
                                <span className="material-symbols-outlined">mail</span>
                            </div>
                        </div>
                    </label>

                    {authMode === 'register' && (
                        <label className="flex flex-col w-full">
                            <span className="text-slate-900 dark:text-white text-sm font-medium leading-normal pb-2">Phone Number</span>
                            <div className="relative flex w-full items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-all overflow-hidden">
                                <input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-slate-400 px-4 text-base font-normal leading-normal"
                                    placeholder="+967 XXX XXX XXX"
                                    type="tel"
                                    required
                                />
                            </div>
                        </label>
                    )}

                    <label className="flex flex-col w-full">
                        <span className="text-slate-900 dark:text-white text-sm font-medium leading-normal pb-2">Password</span>
                        <div className="relative flex w-full items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-all overflow-hidden">
                            <input
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-slate-400 px-4 text-base font-normal leading-normal"
                                placeholder="••••••••"
                                type="password"
                                required
                                minLength={6}
                            />
                        </div>
                    </label>

                    {authMode === 'login' && (
                        <div className="flex justify-end">
                            <a className="text-primary text-sm font-medium hover:text-blue-400 transition-colors" href="#">Forgot Password?</a>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 flex w-full items-center justify-center rounded-xl bg-primary h-14 text-white text-base font-bold tracking-wide shadow-lg shadow-primary/25 hover:bg-blue-500 active:scale-[0.98] transition-all disabled:opacity-50"
                    >
                        {loading ? 'Please wait...' : (authMode === 'login' ? 'Login' : 'Create Account')}
                    </button>
                </form>

                {/* Prototype Navigation Footer */}
                <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 text-center">About Platform</h3>
                    <div className="flex justify-center gap-4 text-sm font-medium text-primary">
                        <Link to="/technology" className="hover:underline">Technology</Link>
                        <Link to="/security" className="hover:underline">Security</Link>
                        <Link to="/performance" className="hover:underline">Performance</Link>
                    </div>
                </div>
            </div>

            <div className="fixed top-[-20%] right-[-20%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
        </div>
    );
};

export default Login;
