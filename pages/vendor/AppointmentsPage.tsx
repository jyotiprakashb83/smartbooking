import React, { useState } from 'react';
import { MOCK_VENDOR_APPOINTMENTS } from '../../constants';
import { VendorAppointment } from '../../types';
import { MenuIcon, SearchIcon, PlusIcon } from '../../components/icons';

const AppointmentCard: React.FC<{ appointment: VendorAppointment }> = ({ appointment }) => {
    const statusColors = {
        Confirmed: 'bg-green-100 text-green-800',
        Pending: 'bg-yellow-100 text-yellow-800',
        Cancelled: 'bg-red-100 text-red-800',
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-md flex items-start space-x-4">
            <div className="w-1/4 text-center pr-2">
                <p className="text-sm font-bold text-primary">{appointment.time.split(' - ')[0]}</p>
                 <p className="text-xs text-gray-500">to {appointment.time.split(' - ')[1]}</p>
            </div>
            <div className="flex-grow border-l-2 border-primary pl-4">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="font-bold text-gray-800">{appointment.service}</p>
                        <p className="text-sm text-gray-500">with {appointment.clientName}</p>
                    </div>
                     <img src={appointment.avatar} alt={appointment.clientName} className="w-10 h-10 rounded-full" />
                </div>
                 <div className="mt-2">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[appointment.status]}`}>
                        {appointment.status}
                    </span>
                </div>
            </div>
        </div>
    );
};


const VendorAppointmentsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Upcoming');

    const groupedAppointments = MOCK_VENDOR_APPOINTMENTS.reduce((acc, appt) => {
        (acc[appt.date] = acc[appt.date] || []).push(appt);
        return acc;
    }, {} as Record<string, VendorAppointment[]>);

    const sortedDates = Object.keys(groupedAppointments).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    const formatDateHeader = (dateStr: string) => {
        const date = new Date(dateStr + 'T00:00:00');
        const today = new Date();
        const tomorrow = new Date();
        tomorrow.setDate(today.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
        
        return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
             <header className="bg-white sticky top-0 z-20 shadow-sm">
                <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
                    <button className="p-2 -ml-2">
                        <MenuIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Appointments</h1>
                    <button className="p-2 -mr-2">
                        <SearchIcon className="h-6 w-6 text-gray-700" />
                    </button>
                </div>
                <div className="max-w-4xl mx-auto px-4">
                    <div className="flex border-b">
                        {['Upcoming', 'Past', 'Requests'].map(tab => (
                            <button 
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-3 font-semibold text-sm ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
            </header>
            
            <main className="p-4 space-y-6">
                 {activeTab === 'Upcoming' && sortedDates.length > 0 && sortedDates.map(date => (
                    <div key={date}>
                        <h2 className="font-bold text-gray-700 mb-3">{formatDateHeader(date)}</h2>
                        <div className="space-y-4">
                            {groupedAppointments[date].map(appt => <AppointmentCard key={appt.id} appointment={appt} />)}
                        </div>
                    </div>
                ))}
                {activeTab === 'Upcoming' && sortedDates.length === 0 && <div className="text-center text-gray-500 pt-10">No upcoming appointments.</div>}
                {activeTab === 'Past' && <div className="text-center text-gray-500 pt-10">No past appointments.</div>}
                {activeTab === 'Requests' && <div className="text-center text-gray-500 pt-10">No new requests.</div>}
            </main>
            
            <button className="fixed bottom-24 right-6 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                <PlusIcon className="h-8 w-8"/>
            </button>
        </div>
    );
};

export default VendorAppointmentsPage;
