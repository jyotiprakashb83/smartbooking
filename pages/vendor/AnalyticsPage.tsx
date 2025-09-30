
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { MOCK_ANALYTICS } from '../../constants';
import { AnalyticsData } from '../../types';
import { MenuIcon } from '../../components/icons';

const StatCard: React.FC<{ title: string; value: string | number }> = ({ title, value }) => (
    <div className="bg-white p-6 rounded-2xl shadow-md">
        <p className="text-gray-500">{title}</p>
        <p className="text-4xl font-bold text-gray-800 mt-2">{value}</p>
    </div>
);

type Period = 'daily' | 'weekly' | 'monthly' | 'annually';

const AnalyticsPage: React.FC = () => {
    const [period, setPeriod] = useState<Period>('daily');
    const data: AnalyticsData = MOCK_ANALYTICS[period];

    return (
        <div className="bg-gray-50 min-h-screen">
            <header className="bg-white sticky top-0 z-10 shadow-sm">
                <div className="max-w-md mx-auto p-4 flex items-center justify-between">
                    <button className="p-2 -ml-2">
                        <MenuIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Analytics</h1>
                    <button className="p-2 -mr-2 text-gray-700">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                    </button>
                </div>
            </header>

            <div className="p-4 space-y-8">
                <div className="flex space-x-2">
                    {(['daily', 'weekly', 'monthly', 'annually'] as Period[]).map(p => (
                        <button
                            key={p}
                            onClick={() => setPeriod(p)}
                            className={`px-4 py-2 rounded-full font-semibold text-sm capitalize ${period === p ? 'bg-primary text-white' : 'bg-white text-gray-700'}`}
                        >
                            {p}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <StatCard title="Total Bookings" value={data.totalBookings} />
                    <StatCard title="Revenue" value={`$${data.revenue}`} />
                </div>
                
                {/* Bookings Over Time Chart */}
                <div className="bg-white p-4 rounded-2xl shadow-md">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-gray-800">Bookings Over Time</h3>
                        <span className="text-sm text-primary font-semibold capitalize">{period}</span>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.bookingsOverTime} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                                <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 12 }} />
                                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }}/>
                                <Tooltip />
                                <Line type="monotone" dataKey="bookings" stroke="#06B6D4" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Popular Services */}
                <div className="bg-white p-4 rounded-2xl shadow-md">
                     <h3 className="font-bold text-gray-800 mb-4">Popular Services</h3>
                     <div className="space-y-4">
                         {data.popularServices.map(service => (
                            <div key={service.name}>
                                <div className="flex justify-between items-center mb-1 text-sm font-medium">
                                    <span className="text-gray-700">{service.name}</span>
                                    <span className="text-gray-500">{service.value}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className="bg-primary h-2.5 rounded-full" style={{ width: `${service.value}%` }}></div>
                                </div>
                            </div>
                         ))}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;
