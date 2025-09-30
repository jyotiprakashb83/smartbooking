
import React, { useState } from 'react';
import { MOCK_CLIENTS } from '../../constants';
import { Client } from '../../types';
import { MenuIcon, SearchIcon, FilterIcon, SortIcon, DownloadIcon, PlusIcon, EditIcon, DeleteIcon, MessageIcon } from '../../components/icons';

const ClientRow: React.FC<{ client: Client }> = ({ client }) => (
    <div className="bg-white border-b border-gray-100 flex items-center p-4">
        <input type="checkbox" className="h-5 w-5 rounded text-primary focus:ring-primary mr-4" />
        <div className="flex items-center space-x-3 flex-1">
            <img src={client.avatar} alt={client.name} className="w-10 h-10 rounded-full" />
            <div>
                <p className="font-bold text-gray-800">{client.name}</p>
                <p className="text-sm text-gray-500">{client.bookings} Bookings</p>
            </div>
        </div>
        <div className="w-28 text-sm text-gray-600 text-center">{client.lastVisit}</div>
        <div className="w-24 text-sm text-gray-600 text-right">{client.lastService}</div>
    </div>
);

const ClientsPage: React.FC = () => {
    const [fabOpen, setFabOpen] = useState(false);
    return (
        <div className="bg-gray-50 min-h-screen relative">
            <header className="bg-white sticky top-0 z-20 shadow-sm">
                <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
                    <button className="p-2 -ml-2">
                        <MenuIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Clients</h1>
                    <button className="p-2 -mr-2">
                        <SearchIcon className="h-6 w-6 text-gray-700" />
                    </button>
                </div>
            </header>

            <div className="p-4">
                <div className="flex space-x-2 mb-4">
                    {['All Clients', 'Top Monthly', 'Top Weekly'].map(tab => (
                        <button key={tab} className={`px-4 py-2 rounded-full font-semibold text-sm ${tab === 'All Clients' ? 'bg-primary text-white' : 'bg-white text-gray-700'}`}>
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="flex justify-between items-center mb-4">
                    <div className="flex space-x-2">
                         <button className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                            <FilterIcon className="h-5 w-5 text-gray-600" />
                            <span className="text-gray-700 font-medium">Filter</span>
                        </button>
                         <button className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                            <SortIcon className="h-5 w-5 text-gray-600" />
                            <span className="text-gray-700 font-medium">Sort</span>
                        </button>
                    </div>
                    <button>
                        <DownloadIcon className="h-6 w-6 text-gray-600"/>
                    </button>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="bg-gray-50 p-4 flex items-center text-xs font-bold text-gray-500 uppercase">
                        <input type="checkbox" className="h-5 w-5 rounded text-primary focus:ring-primary mr-4" />
                        <span className="flex-1">Client</span>
                        <span className="w-28 text-center">Last Visit</span>
                        <span className="w-24 text-right">Service</span>
                    </div>
                    <div>
                        {MOCK_CLIENTS.map(client => (
                            <ClientRow key={client.id} client={client} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating Action Button */}
            <div className="fixed bottom-24 right-6 z-30">
                {fabOpen && (
                     <div className="absolute bottom-16 right-0 flex flex-col items-center space-y-3">
                         <button className="bg-white p-4 rounded-full shadow-lg flex items-center"><MessageIcon className="h-6 w-6 text-gray-700"/></button>
                         <button className="bg-white p-4 rounded-full shadow-lg flex items-center"><DeleteIcon className="h-6 w-6 text-gray-700"/></button>
                         <button className="bg-white p-4 rounded-full shadow-lg flex items-center"><EditIcon className="h-6 w-6 text-gray-700"/></button>
                     </div>
                )}
                 <button onClick={() => setFabOpen(!fabOpen)} className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-200">
                    <PlusIcon className={`h-8 w-8 transition-transform duration-200 ${fabOpen ? 'rotate-45' : ''}`}/>
                </button>
            </div>
        </div>
    );
};

export default ClientsPage;
