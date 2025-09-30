
import React from 'react';
import { MOCK_DASHBOARD_DATA, MOCK_SCHEDULE } from '../../constants';
import { ScheduleItem } from '../../types';
import { MenuIcon, ChevronRightIcon } from '../../components/icons';

const StatCard: React.FC<{ title: string; value: string | number }> = ({ title, value }) => (
    <div className="bg-white p-6 rounded-2xl shadow-md">
        <p className="text-gray-500">{title}</p>
        <p className="text-4xl font-bold text-gray-800 mt-2">{value}</p>
    </div>
);

const ScheduleCard: React.FC<{ item: ScheduleItem }> = ({ item }) => (
    <div className="bg-white p-4 rounded-2xl shadow-md flex items-center space-x-4">
        <img src={item.avatar} alt={item.clientName} className="w-12 h-12 rounded-full"/>
        <div className="flex-grow">
            <p className="font-bold text-gray-800">{item.service} with {item.clientName}</p>
            <p className="text-sm text-gray-500">{item.time}</p>
        </div>
        <ChevronRightIcon className="h-6 w-6 text-gray-400"/>
    </div>
);


const DashboardPage: React.FC = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <header className="bg-white sticky top-0 z-10 shadow-sm">
                <div className="max-w-md mx-auto p-4 flex items-center justify-between">
                    <button className="p-2 -ml-2">
                        <MenuIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
                    <div className="w-6"/>
                </div>
            </header>
            
            <div className="p-4 space-y-8">
                {/* Overview Section */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Overview</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <StatCard title="Upcoming Bookings" value={MOCK_DASHBOARD_DATA.upcomingBookings} />
                        <StatCard title="Revenue Summary" value={`$${MOCK_DASHBOARD_DATA.revenueSummary}`} />
                    </div>
                </section>
                
                {/* Today's Schedule Section */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Today's Schedule</h2>
                    <div className="space-y-4">
                        {MOCK_SCHEDULE.map(item => (
                            <ScheduleCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default DashboardPage;
