
import React, { useMemo, useState } from 'react';
import { MOCK_CLIENTS } from '../../constants';
import { Client } from '../../types';
import { MenuIcon, SearchIcon, FilterIcon, SortIcon, DownloadIcon, PlusIcon, EditIcon, DeleteIcon, MessageIcon } from '../../components/icons';

const ClientRow: React.FC<{ client: Client }> = ({ client }) => (
    <div className="bg-white border-b border-gray-100 flex items-center p-4">
        <input type="checkbox" className="h-5 w-5 rounded text-primary focus:ring-primary mr-4" />
        <div className="flex items-center space-x-3 min-w-0 mr-auto">
            <img src={client.avatar} alt={client.name} className="w-10 h-10 rounded-full" />
            <div className="min-w-0">
                <p className="font-bold text-gray-800 truncate">{client.name}</p>
                <p className="text-sm text-gray-500 truncate">{client.lastService}</p>
            </div>
        </div>
        <div className="w-28 text-sm text-gray-600 text-center whitespace-nowrap">{client.lastVisit}</div>
        <div className="w-24 text-sm text-gray-800 text-center font-medium whitespace-nowrap">{client.bookings}</div>
        <div className="w-28 text-sm text-gray-600 text-right whitespace-nowrap">{client.lastService}</div>
    </div>
);

const ClientsPage: React.FC = () => {
    const [fabOpen, setFabOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'All Clients' | 'Top Monthly' | 'Top Weekly'>('All Clients');
    const [filterOpen, setFilterOpen] = useState(false);
    const [sortOpen, setSortOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [serviceFilter, setServiceFilter] = useState<string>('All');
    const [sortBy, setSortBy] = useState<'name' | 'bookings' | 'service'>('name');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

    const services = useMemo(() => {
        const unique = Array.from(new Set(MOCK_CLIENTS.map(c => c.lastService)));
        return ['All', ...unique];
    }, []);

    const visibleClients = useMemo(() => {
        let list = [...MOCK_CLIENTS];

        // Tab-based preset
        if (activeTab === 'Top Monthly') {
            list.sort((a, b) => b.bookings - a.bookings);
            list = list.slice(0, Math.min(3, list.length));
        } else if (activeTab === 'Top Weekly') {
            list.sort((a, b) => b.bookings - a.bookings);
            list = list.slice(0, Math.min(2, list.length));
        }

        // Service filter
        if (serviceFilter !== 'All') {
            list = list.filter(c => c.lastService === serviceFilter);
        }

        // Free-text search by name or service (only when search is open)
        if (searchOpen && searchQuery.trim().length > 0) {
            const q = searchQuery.trim().toLowerCase();
            list = list.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.lastService.toLowerCase().includes(q)
            );
        }

        // Sorting
        list.sort((a, b) => {
            let cmp = 0;
            if (sortBy === 'name') cmp = a.name.localeCompare(b.name);
            if (sortBy === 'service') cmp = a.lastService.localeCompare(b.lastService);
            if (sortBy === 'bookings') cmp = a.bookings - b.bookings;
            return sortDir === 'asc' ? cmp : -cmp;
        });

        return list;
    }, [activeTab, serviceFilter, sortBy, sortDir, searchOpen, searchQuery]);
    return (
        <div className="bg-gray-50 min-h-screen relative">
            <header className="bg-white sticky top-0 z-20 shadow-sm">
                <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
                    <button className="p-2 -ml-2">
                        <MenuIcon className="h-6 w-6 text-gray-700" />
                    </button>
                    {searchOpen ? (
                        <div className="flex-1 mx-4">
                            <input
                                autoFocus
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search clients or services"
                                className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                type="text"
                            />
                        </div>
                    ) : (
                        <h1 className="text-xl font-bold text-gray-900">Clients</h1>
                    )}
                    <button className="p-2 -mr-2" onClick={() => { setSearchOpen(o => !o); if (searchOpen) setSearchQuery(''); }}>
                        <SearchIcon className="h-6 w-6 text-gray-700" />
                    </button>
                </div>
            </header>

            <div className="p-4">
                <div className="flex space-x-2 mb-4">
                    {['All Clients', 'Top Monthly', 'Top Weekly'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as typeof activeTab)}
                            className={`px-4 py-2 rounded-full font-semibold text-sm ${tab === activeTab ? 'bg-primary text-white' : 'bg-white text-gray-700'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="flex justify-between items-center mb-4">
                    <div className="flex space-x-2">
                         <div className="relative">
                             <button onClick={() => { setFilterOpen(v => !v); setSortOpen(false); }} className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                            <FilterIcon className="h-5 w-5 text-gray-600" />
                            <span className="text-gray-700 font-medium">Filter</span>
                            </button>
                            {filterOpen && (
                                <div className="absolute mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                                    {services.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => { setServiceFilter(s); setFilterOpen(false); }}
                                            className={`w-full text-left px-3 py-2 text-sm ${serviceFilter === s ? 'bg-primary/10 text-primary' : 'text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            )}
                         </div>
                         <div className="relative">
                            <button onClick={() => { setSortOpen(v => !v); setFilterOpen(false); }} className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                            <SortIcon className="h-5 w-5 text-gray-600" />
                            <span className="text-gray-700 font-medium">Sort</span>
                            </button>
                            {sortOpen && (
                                <div className="absolute mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-2">
                                    <div className="text-xs font-semibold text-gray-500 px-2 py-1">Sort by</div>
                                    {[
                                        { key: 'name', label: 'Name' },
                                        { key: 'bookings', label: 'Bookings' },
                                        { key: 'service', label: 'Service' },
                                    ].map(opt => (
                                        <button
                                            key={opt.key}
                                            onClick={() => setSortBy(opt.key as typeof sortBy)}
                                            className={`w-full text-left px-3 py-2 text-sm ${sortBy === opt.key ? 'bg-primary/10 text-primary' : 'text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                    <div className="border-t my-1" />
                                    <div className="flex items-center justify-between px-2 py-1">
                                        <span className="text-xs font-semibold text-gray-500">Direction</span>
                                        <button
                                            onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
                                            className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700"
                                        >
                                            {sortDir === 'asc' ? 'Asc' : 'Desc'}
                                        </button>
                                    </div>
                                </div>
                            )}
                         </div>
                    </div>
                    <button>
                        <DownloadIcon className="h-6 w-6 text-gray-600"/>
                    </button>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <div className="min-w-[720px]">
                            <div className="bg-gray-50 p-4 flex items-center text-xs font-bold text-gray-500 uppercase">
                                <input type="checkbox" className="h-5 w-5 rounded text-primary focus:ring-primary mr-4" />
                                <span className="mr-auto">Client</span>
                                <span className="w-28 text-center whitespace-nowrap">Last Visit</span>
                                <span className="w-24 text-center whitespace-nowrap">Bookings</span>
                                <span className="w-28 text-right whitespace-nowrap">Service</span>
                            </div>
                            <div>
                                {visibleClients.map(client => (
                                    <ClientRow key={client.id} client={client} />
                                ))}
                            </div>
                        </div>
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
