import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { servicesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Marketplace = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Tech Support', 'Home Services', 'Automotive', 'Beauty', 'Wellness'];

    useEffect(() => {
        loadServices();
    }, [selectedCategory, searchQuery]);

    const loadServices = async () => {
        try {
            const params = {};
            if (selectedCategory !== 'All') params.category = selectedCategory;
            if (searchQuery) params.search = searchQuery;

            const response = await servicesAPI.getAll(params);
            setServices(response.data.services);
        } catch (error) {
            console.error('Failed to load services:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased overflow-x-hidden transition-colors duration-200">
            <div className="relative flex h-auto min-h-screen w-full flex-col mx-auto max-w-md bg-background-light dark:bg-background-dark shadow-xl overflow-hidden">
                {/* Header */}
                <div className="sticky top-0 z-50 flex flex-col bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center p-4 pb-2 justify-between">
                        <button onClick={logout} className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-start cursor-pointer transition-opacity hover:opacity-70">
                            <span className="material-symbols-outlined text-2xl">logout</span>
                        </button>
                        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Marketplace</h2>
                    </div>

                    {/* Search */}
                    <div className="px-4 pb-4">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                            </div>
                            <input
                                className="block w-full pl-10 pr-3 py-3 border-none rounded-xl leading-5 bg-surface-light dark:bg-surface-dark text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 sm:text-sm"
                                placeholder="Find services, businesses..."
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Categories */}
                <div className="pt-4 pb-2">
                    <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar snap-x">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`snap-start shrink-0 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${selectedCategory === cat
                                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                                        : 'bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Services List */}
                <div className="flex flex-col gap-4 px-4 pb-20 pt-2">
                    {loading ? (
                        <div className="text-center py-10">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        </div>
                    ) : services.length === 0 ? (
                        <div className="text-center py-10">
                            <p className="text-slate-500 dark:text-slate-400">No services found</p>
                        </div>
                    ) : (
                        services.map((service) => (
                            <Link
                                key={service._id}
                                to={`/service/${service._id}`}
                                className="group relative flex flex-col overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 transition-all hover:shadow-md"
                            >
                                <div className="relative h-40 w-full overflow-hidden">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                        style={{ backgroundImage: `url("${service.images[0]}")` }}
                                    ></div>
                                    <div className="absolute top-3 right-3 rounded-full bg-white/90 dark:bg-black/60 px-2 py-1 text-xs font-bold backdrop-blur-sm flex items-center gap-1">
                                        <span className="material-symbols-outlined text-yellow-500 text-[14px] filled">star</span>
                                        {service.rating} ({service.reviewCount})
                                    </div>
                                    <div className="absolute top-3 left-3 rounded-full text-white px-2 py-1 text-xs font-bold backdrop-blur-sm bg-primary/90">
                                        {service.category}
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-1">
                                        <div>
                                            <h4 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1">{service.title}</h4>
                                            <p className="text-xs text-secondary-text dark:text-dark-secondary-text font-medium mb-2">{service.company}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                                        <span>{service.availability}</span>
                                        <span className="mx-1">•</span>
                                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                                        <span>{service.distance}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/50 pt-3 mt-1">
                                        <div className="flex flex-col">
                                            <span className="text-xs text-slate-500">Starting at</span>
                                            <span className="text-lg font-bold text-slate-900 dark:text-white">${service.price}</span>
                                        </div>
                                        <button className="rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-4 py-2 transition-colors">
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))
                    )}
                </div>

                {/* Bottom Navigation */}
                <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-surface-light dark:bg-surface-dark border-t border-slate-200 dark:border-slate-700 pb-safe-area">
                    <div className="flex justify-around items-center h-16 px-2">
                        <Link to="/marketplace" className="flex flex-col items-center justify-center w-16 h-full text-primary gap-1">
                            <span className="material-symbols-outlined text-2xl filled">home</span>
                            <span className="text-[10px] font-medium">Home</span>
                        </Link>
                        <Link to="/marketplace" className="flex flex-col items-center justify-center w-16 h-full text-slate-500 dark:text-slate-400 hover:text-primary transition-colors gap-1">
                            <span className="material-symbols-outlined text-2xl">search</span>
                            <span className="text-[10px] font-medium">Explore</span>
                        </Link>
                        <Link to="/support" className="flex flex-col items-center justify-center w-16 h-full text-slate-500 dark:text-slate-400 hover:text-primary transition-colors gap-1">
                            <span className="material-symbols-outlined text-2xl">chat</span>
                            <span className="text-[10px] font-medium">Support</span>
                        </Link>
                        <Link to="/profile" className="flex flex-col items-center justify-center w-16 h-full text-slate-500 dark:text-slate-400 hover:text-primary transition-colors gap-1">
                            <span className="material-symbols-outlined text-2xl">person</span>
                            <span className="text-[10px] font-medium">Profile</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Marketplace;
