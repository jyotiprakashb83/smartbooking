
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { DashboardIcon, AppointmentsIcon, ServicesIcon, UserIcon, ClientsIcon, AnalyticsIcon } from './icons';

const VendorLayout: React.FC = () => {
    const navItems = [
        { path: '/vendor/dashboard', icon: DashboardIcon, label: 'Dashboard' },
        { path: '/vendor/appointments', icon: AppointmentsIcon, label: 'Appointments' },
        { path: '/vendor/clients', icon: ClientsIcon, label: 'CRM' },
        { path: '/vendor/analytics', icon: AnalyticsIcon, label: 'Analytics' },
        { path: '/vendor/profile', icon: UserIcon, label: 'Profile' },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <main className="flex-grow pb-20 bg-white md:bg-gray-50">
                <Outlet />
            </main>
            <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
                <div className="flex justify-around items-center h-16 max-w-md mx-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.label}
                            to={item.path}
                             className={({ isActive }) =>
                                `flex flex-col items-center justify-center w-full text-xs font-medium space-y-1 ${
                                isActive ? 'text-primary' : 'text-gray-500'
                                }`
                            }
                        >
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </footer>
        </div>
    );
};

export default VendorLayout;