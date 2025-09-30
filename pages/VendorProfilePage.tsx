
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_VENDORS } from '../constants';
import { ArrowLeftIcon } from '../components/icons';

const InfoRow: React.FC<{ icon: React.ReactNode; title: string; value: string }> = ({ icon, title, value }) => (
    <div className="flex items-center space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center">
            {icon}
        </div>
        <div>
            <h4 className="font-semibold text-gray-500">{title}</h4>
            <p className="text-gray-800">{value}</p>
        </div>
    </div>
);

const VendorProfilePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const vendor = MOCK_VENDORS.find(v => v.id === 'vendor-1'); // Mocking with first vendor

    if (!vendor) {
        return <div>Vendor not found</div>;
    }

    return (
        <div className="bg-white min-h-screen">
             <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-md mx-auto p-4 flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2">
                        <ArrowLeftIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 text-center flex-grow">Vendor Profile</h1>
                </div>
            </header>

            <div className="p-6 text-center">
                <img src='https://i.pravatar.cc/150?u=sophia-salon' alt={vendor.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white shadow-lg" />
                <h2 className="text-3xl font-bold text-gray-900">{vendor.name}</h2>
                <p className="text-gray-600 mb-2">{vendor.type}</p>
                <div className="flex justify-center items-center space-x-1 text-yellow-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    <span className="text-gray-700 font-semibold">{vendor.rating} ({vendor.reviews} reviews)</span>
                </div>
            </div>

            <div className="px-6 pb-6 space-y-8">
                <section>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">About</h3>
                    <p className="text-gray-600 leading-relaxed">{vendor.about}</p>
                </section>
                
                <section>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Contact</h3>
                    <div className="space-y-4">
                        <InfoRow icon={<svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>} title="Phone" value={vendor.contact.phone} />
                        <InfoRow icon={<svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>} title="Email" value={vendor.contact.email} />
                        <InfoRow icon={<svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} title="Address" value={vendor.contact.address} />
                    </div>
                </section>

                <section>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Social Media</h3>
                    <div className="grid grid-cols-3 gap-4">
                        <button className="flex flex-col items-center p-4 bg-secondary-dark rounded-lg space-y-2 hover:bg-gray-200">
                             <img src="https://simpleicons.org/icons/instagram.svg" className="w-6 h-6 opacity-70" />
                            <span className="font-semibold text-gray-700">Instagram</span>
                        </button>
                        <button className="flex flex-col items-center p-4 bg-secondary-dark rounded-lg space-y-2 hover:bg-gray-200">
                             <img src="https://simpleicons.org/icons/facebook.svg" className="w-6 h-6 opacity-70" />
                            <span className="font-semibold text-gray-700">Facebook</span>
                        </button>
                        <button className="flex flex-col items-center p-4 bg-secondary-dark rounded-lg space-y-2 hover:bg-gray-200">
                             <img src="https://simpleicons.org/icons/x.svg" className="w-6 h-6 opacity-70" />
                            <span className="font-semibold text-gray-700">Twitter</span>
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default VendorProfilePage;
