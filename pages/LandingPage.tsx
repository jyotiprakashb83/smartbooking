
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_VENDORS } from '../constants';
import { SearchIcon } from '../components/icons';
import { useAppContext } from '../App';
import { View } from '../types';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const { setView } = useAppContext();

    const handleVendorLogin = () => {
        setView(View.VENDOR);
        navigate('/vendor/login');
    };
    
    const handleBookNow = () => {
        setView(View.USER);
        navigate('/book');
    }

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative h-[60vh] min-h-[400px] bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/hero/1200/800')` }}>
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Find Your Next Appointment</h1>
                    <p className="text-lg md:text-xl max-w-2xl mb-8">Discover top-rated professionals for all your needs, from beauty and wellness to home services.</p>
                    <div className="w-full max-w-xl bg-white rounded-full flex items-center p-2 shadow-lg">
                        <SearchIcon className="h-6 w-6 text-gray-400 mx-3"/>
                        <input
                            type="text"
                            placeholder="Search for services or locations"
                            className="w-full bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none"
                        />
                        <button className="bg-primary text-white rounded-full px-6 py-3 font-semibold hover:bg-primary-dark transition-colors">
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* Featured Vendors Section */}
            <div className="py-16 px-4 md:px-8">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Featured Vendors</h2>
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {MOCK_VENDORS.map((vendor) => (
                        <div key={vendor.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer" onClick={() => navigate(`/vendor-profile/${vendor.id}`)}>
                            <img src={vendor.image} alt={vendor.name} className="w-full h-56 object-cover" />
                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{vendor.name}</h3>
                                <p className="text-gray-600">{vendor.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gray-100 py-16 px-4 text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to Get Started?</h2>
                    <div className="flex flex-col md:flex-row justify-center gap-4">
                         <button onClick={handleBookNow} className="bg-primary text-white rounded-full px-8 py-4 text-lg font-semibold hover:bg-primary-dark transition-colors shadow-lg">
                            Book Now
                        </button>
                        <button onClick={handleVendorLogin} className="bg-secondary-dark text-primary-dark rounded-full px-8 py-4 text-lg font-semibold hover:bg-gray-300 transition-colors shadow-lg">
                            Vendor Login
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white py-8 px-4 border-t">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500">
                    <p>&copy; 2024 Aura Appointment Booking</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-primary">About</a>
                        <a href="#" className="hover:text-primary">Contact</a>
                        <a href="#" className="hover:text-primary">Privacy</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
