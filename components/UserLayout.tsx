
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { HomeIcon, SearchIcon, BookingsIcon, UserIcon } from './icons';

const UserLayout: React.FC = () => {
    const navItems = [
        { path: '/', icon: HomeIcon, label: 'Home' },
        { path: '/user/search', icon: SearchIcon, label: 'Search' },
        { path: '/user/appointments', icon: BookingsIcon, label: 'Bookings' },
        { path: '/user/profile', icon: UserIcon, label: 'Profile' },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <main className="flex-grow pb-20">
                <Outlet />
            </main>
            <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
                <div className="flex justify-around items-center h-16 max-w-md mx-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.label}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex flex-col items-center justify-center w-full text-sm font-medium ${
                                isActive ? 'text-primary' : 'text-gray-500'
                                }`
                            }
                        >
                            <item.icon className="h-6 w-6 mb-1" />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </footer>
        </div>
    );
};

export default UserLayout;