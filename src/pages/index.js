// Placeholder pages - will be fully implemented later
import { useNavigate } from 'react-router-dom';

export const ServiceDetail = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center p-4">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Service Detail</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">This page is under construction</p>
                <button onClick={() => navigate('/marketplace')} className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600">
                    Back to Marketplace
                </button>
            </div>
        </div>
    );
};

export const UserProfile = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center p-4">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">User Profile</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">This page is under construction</p>
                <button onClick={() => navigate('/marketplace')} className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600">
                    Back to Marketplace
                </button>
            </div>
        </div>
    );
};

export const BookingSummary = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center p-4">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Booking Summary</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">This page is under construction</p>
                <button onClick={() => navigate('/marketplace')} className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600">
                    Back to Marketplace
                </button>
            </div>
        </div>
    );
};

export const SupportChat = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center p-4">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Support Chat</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">This page is under construction</p>
                <button onClick={() => navigate('/marketplace')} className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600">
                    Back to Marketplace
                </button>
            </div>
        </div>
    );
};

export default ServiceDetail;
