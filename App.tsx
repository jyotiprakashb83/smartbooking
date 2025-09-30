import React, { useState, createContext, useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { View } from './types';

// Import Pages
import LandingPage from './pages/LandingPage';
import AppointmentsPage from './pages/AppointmentsPage';
import BookingPage from './pages/BookingPage';
import VendorProfilePage from './pages/VendorProfilePage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/vendor/DashboardPage';
import ClientsPage from './pages/vendor/ClientsPage';
import AnalyticsPage from './pages/vendor/AnalyticsPage';
import VendorAppointmentsPage from './pages/vendor/AppointmentsPage';
import VendorDashboardProfilePage from './pages/vendor/ProfilePage';

// Import Layouts
import UserLayout from './components/UserLayout';
import VendorLayout from './components/VendorLayout';

interface AppContextType {
    view: View;
    setView: (view: View) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};

const App: React.FC = () => {
    const [view, setView] = useState<View>(View.LANDING);

    return (
        <AppContext.Provider value={{ view, setView }}>
            <div className="bg-gray-50 min-h-screen font-sans">
                <div className="max-w-md mx-auto md:max-w-full">
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/vendor/login" element={<AuthPage />} />
                        <Route path="/vendor-profile/:id" element={<VendorProfilePage />} />
                        <Route path="/book" element={<BookingPage />} />

                        {/* User Routes */}
                        <Route path="/user" element={<UserLayout />}>
                            <Route index element={<Navigate to="appointments" />} />
                            <Route path="appointments" element={<AppointmentsPage />} />
                            <Route path="search" element={<div>Search Page</div>} />
                            <Route path="profile" element={<div>Profile Page</div>} />
                        </Route>

                        {/* Vendor Routes */}
                         <Route path="/vendor" element={<VendorLayout />}>
                            <Route index element={<Navigate to="dashboard" />} />
                            <Route path="dashboard" element={<DashboardPage />} />
                            <Route path="appointments" element={<VendorAppointmentsPage />} />
                            <Route path="services" element={<div>Services Page</div>} />
                            <Route path="clients" element={<ClientsPage />} />
                            <Route path="analytics" element={<AnalyticsPage />} />
                            <Route path="profile" element={<VendorDashboardProfilePage />} />
                        </Route>
                        
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </div>
            </div>
        </AppContext.Provider>
    );
};

export default App;