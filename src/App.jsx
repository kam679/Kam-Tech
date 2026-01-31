import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ChatbotProvider } from './contexts/ChatbotContext';
import ChatbotWidget from './components/Chatbot/ChatbotWidget';

// Import pages (we'll create these based on existing prototypes)
import Login from './pages/Login';
import Marketplace from './pages/Marketplace';
import { ServiceDetail, UserProfile, BookingSummary, SupportChat } from './pages/index.js';
import Technology from './pages/Technology';
import Security from './pages/Security';
import Performance from './pages/Performance';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p className="mt-4 text-slate-600 dark:text-slate-400">Loading...</p>
                </div>
            </div>
        );
    }

    return isAuthenticated ? children : <Navigate to="/" replace />;
};

function AppContent() {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Login />} />
                <Route path="/technology" element={<Technology />} />
                <Route path="/security" element={<Security />} />
                <Route path="/performance" element={<Performance />} />

                {/* Protected Routes */}
                <Route
                    path="/marketplace"
                    element={
                        <ProtectedRoute>
                            <Marketplace />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/service/:id"
                    element={
                        <ProtectedRoute>
                            <ServiceDetail />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <UserProfile />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/booking/:id"
                    element={
                        <ProtectedRoute>
                            <BookingSummary />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/support"
                    element={
                        <ProtectedRoute>
                            <SupportChat />
                        </ProtectedRoute>
                    }
                />
            </Routes>

            {/* Global Chatbot Widget */}
            <ChatbotWidget />
        </div>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <ChatbotProvider>
                    <AppContent />
                </ChatbotProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
