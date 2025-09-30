
import React from 'react';
import { MOCK_APPOINTMENTS } from '../constants';
import { Appointment } from '../types';
import { ArrowLeftIcon } from '../components/icons';
import { useNavigate } from 'react-router-dom';

const AppointmentCard: React.FC<{ appointment: Appointment }> = ({ appointment }) => (
    <div className="bg-white p-4 rounded-xl shadow-md flex items-center space-x-4">
        <div className="flex-grow">
            <h3 className="font-bold text-lg text-gray-800">{appointment.time}</h3>
            <p className="text-gray-600">{appointment.service} with {appointment.provider}</p>
        </div>
        <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
            <img src={appointment.image} alt={appointment.service} className="w-full h-full object-cover" />
        </div>
    </div>
);

const AppointmentsPage: React.FC = () => {
    const navigate = useNavigate();
    const groupedAppointments = MOCK_APPOINTMENTS.reduce((acc, appt) => {
        (acc[appt.period] = acc[appt.period] || []).push(appt);
        return acc;
    }, {} as Record<string, Appointment[]>);

    const periods = ['Today', 'Tomorrow', 'Next Week'];

    return (
        <div className="bg-gray-50 min-h-screen">
            <header className="bg-white sticky top-0 z-10 shadow-sm">
                <div className="max-w-md mx-auto p-4 flex items-center">
                     <button onClick={() => navigate(-1)} className="p-2 -ml-2">
                        <ArrowLeftIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 text-center flex-grow">Your Appointments</h1>
                </div>
            </header>
            
            <div className="p-4 space-y-8">
                <h2 className="text-2xl font-bold text-gray-800">Upcoming</h2>
                {periods.map(period => (
                    groupedAppointments[period] && (
                        <div key={period}>
                            <h3 className="font-semibold text-gray-500 mb-3">{period}</h3>
                            <div className="space-y-4">
                                {groupedAppointments[period].map(appt => (
                                    <div key={appt.id} className="bg-white p-4 rounded-xl shadow-md">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex-grow">
                                                <h3 className="font-bold text-lg text-gray-800">{appt.time}</h3>
                                                <p className="text-gray-600">{appt.service} with {appt.provider}</p>
                                            </div>
                                            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                                <img src={appt.image} alt={appt.service} className="w-full h-full object-cover" />
                                            </div>
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end space-x-2">
                                            <button className="px-6 py-2 text-sm font-semibold text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200">Cancel</button>
                                            <button className="px-6 py-2 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-dark">Edit</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )
                ))}
            </div>
        </div>
    );
};

export default AppointmentsPage;
