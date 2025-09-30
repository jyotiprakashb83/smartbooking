import React from 'react';
import { MOCK_VENDORS } from '../../constants';
import { MenuIcon } from '../../components/icons';

const InfoRow: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            {icon}
        </div>
        <div>
            <h4 className="text-sm font-semibold text-gray-500">{title}</h4>
            <p className="text-gray-800">{value}</p>
        </div>
    </div>
);

const VendorDashboardProfilePage: React.FC = () => {
    // Assuming the logged-in vendor is the first one in the mock data
    const vendor = MOCK_VENDORS[0];

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            <header className="bg-white sticky top-0 z-10 shadow-sm">
                <div className="max-w-md mx-auto p-4 flex items-center justify-between">
                    <button className="p-2 -ml-2">
                        <MenuIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Profile</h1>
                    <button className="p-2 -mr-2 text-primary font-semibold text-sm">
                        Edit
                    </button>
                </div>
            </header>

            <main className="p-4 space-y-8">
                <section className="bg-white p-6 rounded-2xl shadow-md text-center">
                    <img src='https://i.pravatar.cc/150?u=sophia-salon' alt={vendor.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-lg" />
                    <h2 className="text-2xl font-bold text-gray-900">{vendor.name}</h2>
                    <p className="text-gray-600">{vendor.type}</p>
                    <div className="mt-2 flex justify-center items-center space-x-1 text-yellow-500">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        <span className="text-gray-700 font-semibold">{vendor.rating} ({vendor.reviews} reviews)</span>
                    </div>
                </section>
                
                <section className="bg-white p-6 rounded-2xl shadow-md space-y-6">
                    <h3 className="text-lg font-bold text-gray-800">Business Details</h3>
                     <InfoRow 
                        icon={<svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}
                        title="Phone" 
                        value={vendor.contact.phone} />
                    <InfoRow 
                        icon={<svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                        title="Email"
                        value={vendor.contact.email} />
                    <InfoRow 
                        icon={<svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                        title="Address"
                        value={vendor.contact.address} />
                </section>

                <section className="bg-white p-6 rounded-2xl shadow-md">
                     <h3 className="text-lg font-bold text-gray-800 mb-4">About the Business</h3>
                     <p className="text-gray-600 leading-relaxed">{vendor.about}</p>
                </section>
            </main>
        </div>
    );
};

export default VendorDashboardProfilePage;
