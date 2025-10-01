import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeftIcon, SearchIcon, ChevronDownIcon } from '../components/icons';
import { useNavigate } from 'react-router-dom';
import { MOCK_VENDORS, MOCK_BOOKED_SLOTS } from '../constants';
import { Vendor } from '../types';

const StepIndicator: React.FC<{ step: number; title: string; }> = ({ step, title }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">{step}</div>
        <div>
            <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        </div>
    </div>
);

// Helper function to format time in hh:mm AM/PM format
const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
};

const BookingPage: React.FC = () => {
    const navigate = useNavigate();
    
    const dates = useMemo(() => Array.from({ length: 10 }, (_, i) => {
        const d = new Date();
        d.setHours(0, 0, 0, 0); // Normalize to start of day
        d.setDate(d.getDate() + i);
        return d;
    }), []);
    
    const [selectedDate, setSelectedDate] = useState<Date>(dates[0]);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedVendorId, setSelectedVendorId] = useState<string>(MOCK_VENDORS[0].id);
    // For simplicity, we'll use a fixed service duration. A real app would let the user select a service.
    const selectedServiceDuration = 60; // in minutes

    const selectedVendor = useMemo(() => MOCK_VENDORS.find(v => v.id === selectedVendorId) as Vendor, [selectedVendorId]);

    const availableTimes = useMemo(() => {
        if (!selectedVendor) return [];

        const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
        const availability = selectedVendor.availability[dayOfWeek];

        if (!availability) {
            return []; // Closed on this day
        }

        const slots = [];
        const serviceDuration = selectedServiceDuration;
        
        const dayString = selectedDate.toISOString().split('T')[0];
        const startTime = new Date(`${dayString}T${availability.start}:00`);
        const endTime = new Date(`${dayString}T${availability.end}:00`);
        
        const bookedSlotsForDay = (MOCK_BOOKED_SLOTS[selectedVendorId] || [])
            .filter(slot => slot.startsWith(dayString))
            .map(slot => new Date(slot).getTime());

        let currentTime = startTime;

        while (new Date(currentTime.getTime() + serviceDuration * 60000) <= endTime) {
            const isBooked = bookedSlotsForDay.includes(currentTime.getTime());
            slots.push({
                time: formatTime(currentTime),
                available: !isBooked
            });
            currentTime = new Date(currentTime.getTime() + serviceDuration * 60000);
        }

        return slots;
    }, [selectedDate, selectedVendor, selectedServiceDuration, selectedVendorId]);

    useEffect(() => {
        // Auto-select the first available time slot when date or vendor changes
        const firstAvailable = availableTimes.find(t => t.available);
        setSelectedTime(firstAvailable ? firstAvailable.time : null);
    }, [availableTimes]);
    
    return (
        <div className="bg-white min-h-screen">
            <style>{`
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                .no-scrollbar::-webkit-scrollbar { display: none; }
            `}</style>
            <header className="bg-white sticky top-0 z-10 shadow-sm">
                <div className="max-w-md mx-auto p-4 flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2">
                        <ArrowLeftIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 text-center flex-grow">New Booking</h1>
                </div>
            </header>
            
            <div className="p-6 space-y-10">
                {/* Step 1: Service & Provider */}
                <section>
                    <StepIndicator step={1} title="Select Service & Provider" />
                    <div className="mt-4 pl-12 space-y-4">
                        <div className="relative">
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input 
                                type="text" 
                                placeholder="Search times (e.g., 10:00, PM)" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"/>
                        </div>
                        <div className="relative">
                            <select 
                                value={selectedVendorId}
                                onChange={(e) => setSelectedVendorId(e.target.value)}
                                className="appearance-none w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                                {MOCK_VENDORS.map(vendor => (
                                    <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                                ))}
                            </select>
                            <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </section>

                {/* Step 2: Date */}
                <section>
                    <StepIndicator step={2} title="Select a Date" />
                    <div className="mt-4 pl-12 -mx-6">
                        <div className="flex space-x-3 overflow-x-auto scroll-smooth no-scrollbar pb-2 px-6">
                            {dates.map((d, i) => {
                                const isSelected = selectedDate.getTime() === d.getTime();
                                return (
                                    <button 
                                        key={i} 
                                        onClick={() => setSelectedDate(d)} 
                                        className={`flex-shrink-0 w-24 p-3 rounded-lg text-center transition-colors ${isSelected ? 'bg-primary text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                                        <span className="font-bold text-sm">{i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                                        <span className="text-sm block mt-1">{d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Step 3: Time */}
                <section>
                    <StepIndicator step={3} title="Select a Time" />
                     <div className="mt-4 pl-12 grid grid-cols-3 gap-3">
                        {availableTimes.length > 0 ? availableTimes
                            .filter(({ time }) => {
                                if (!searchQuery.trim()) return true;
                                return time.toLowerCase().includes(searchQuery.trim().toLowerCase());
                            })
                            .map(({ time, available }) => (
                             <button 
                                key={time} 
                                onClick={() => available && setSelectedTime(time)} 
                                disabled={!available}
                                className={`p-3 rounded-lg font-semibold transition-colors ${
                                    selectedTime === time 
                                    ? 'bg-primary text-white ring-2 ring-primary-light' 
                                    : available 
                                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                                    : 'bg-gray-50 text-gray-400 cursor-not-allowed line-through'
                                }`}
                            >
                                {time}
                            </button>
                        )) : (
                            <p className="text-gray-500 col-span-3">No available slots for this day.</p>
                        )}
                    </div>
                </section>

                {/* Step 4: Your Details */}
                <section>
                    <StepIndicator step={4} title="Your Details" />
                    <div className="mt-4 pl-12 space-y-4">
                        <input type="text" defaultValue="Jane Doe" className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"/>
                        <input type="email" defaultValue="jane.doe@example.com" className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"/>
                        <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"/>
                        <textarea placeholder="Booking Notes (optional)" rows={3} className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
                    </div>
                </section>
                
                <div className="pt-4">
                    <button className="w-full bg-primary text-white rounded-lg py-4 text-lg font-semibold hover:bg-primary-dark transition-colors shadow-lg">Confirm Booking</button>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;