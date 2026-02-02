import React, { useState, useEffect } from 'react';
import { CompetitionEvent, ViewState } from './types';
import { EventCard } from './components/EventCard';
import { EventDetail } from './components/EventDetail';
import { CreateEventModal } from './components/CreateEventModal';
import { Button } from './components/Button';
import { Plus, BookOpen, Search, Heart, ArrowUpDown } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'so-ghi-chep-thi-dau-data';

type SortOption = 'date-desc' | 'date-asc' | 'created-desc' | 'created-asc';

const App: React.FC = () => {
  const [events, setEvents] = useState<CompetitionEvent[]>([]);
  const [view, setView] = useState<ViewState>('LIST');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('date-desc');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      try {
        setEvents(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to parse events", e);
      }
    }
  }, []);

  // Save data to localStorage whenever events change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  const handleCreateEvent = (title: string, date: string, teamA: string, teamB: string) => {
    const newEvent: CompetitionEvent = {
      id: crypto.randomUUID(),
      title,
      date,
      teamAName: teamA,
      teamBName: teamB,
      status: 'active',
      records: [],
      createdAt: new Date().toISOString(),
    };
    
    // Add new event
    setEvents(prev => [newEvent, ...prev]);
    setView('DETAIL');
    setSelectedEventId(newEvent.id);
  };

  const handleUpdateEvent = (updatedEvent: CompetitionEvent) => {
    setEvents(prev => prev.map(evt => evt.id === updatedEvent.id ? updatedEvent : evt));
  };

  const handleSelectEvent = (id: string) => {
    setSelectedEventId(id);
    setView('DETAIL');
  };

  const handleBackToList = () => {
    setView('LIST');
    setSelectedEventId(null);
  };

  const selectedEvent = events.find(e => e.id === selectedEventId);

  // Filtered and Sorted Events for List View
  const filteredEvents = events
    .filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      switch (sortOption) {
        case 'date-desc':
          // Newest date first
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'date-asc':
          // Oldest date first
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'created-desc':
          // Newest created first
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'created-asc':
          // Oldest created first
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        default:
          return 0;
      }
    });

  // View: Detail
  if (view === 'DETAIL' && selectedEvent) {
    return (
      <div className="min-h-screen bg-rose-50/50 pb-10">
        <EventDetail 
          event={selectedEvent} 
          onUpdateEvent={handleUpdateEvent} 
          onBack={handleBackToList}
        />
      </div>
    );
  }

  // View: List
  return (
    <div className="min-h-screen bg-rose-50/30 font-sans pb-10">
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10 border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="bg-rose-500 p-2.5 rounded-2xl shadow-rose-200 shadow-md transform -rotate-3">
                <Heart className="w-6 h-6 text-white fill-white" />
             </div>
             <h1 className="text-xl font-black text-gray-800 tracking-tight">Sổ Ghi Chép</h1>
          </div>
          <Button onClick={() => setView('CREATE')} icon={<Plus className="w-5 h-5"/>}>
            Tạo mới
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Search and Sort Filter Bar */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <div className="relative group w-full md:max-w-lg">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-rose-400 transition-colors" />
            </div>
            <input
              id="search"
              name="search"
              className="block w-full pl-11 pr-4 py-3 border-2 border-transparent rounded-full leading-5 bg-white shadow-sm placeholder-gray-400 focus:outline-none focus:bg-white focus:border-rose-300 focus:ring-4 focus:ring-rose-100 sm:text-sm transition-all duration-200 ease-in-out font-medium"
              placeholder="Tìm kiếm sự kiện, hội thi..."
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sort Dropdown */}
          <div className="w-full md:w-auto flex items-center space-x-3">
             <div className="relative w-full md:w-64">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <ArrowUpDown className="h-4 w-4 text-gray-400" />
                </div>
                <select 
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="appearance-none block w-full pl-10 pr-10 py-3 border-2 border-transparent rounded-full leading-5 bg-white shadow-sm focus:outline-none focus:bg-white focus:border-rose-300 focus:ring-4 focus:ring-rose-100 sm:text-sm transition-all duration-200 ease-in-out font-medium cursor-pointer text-gray-700"
                >
                    <option value="date-desc">📅 Ngày thi (Mới nhất)</option>
                    <option value="date-asc">📅 Ngày thi (Cũ nhất)</option>
                    <option value="created-desc">✨ Ngày tạo (Mới nhất)</option>
                    <option value="created-asc">✨ Ngày tạo (Cũ nhất)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
             </div>
          </div>
        </div>

        {/* Content State */}
        {events.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border-2 border-dashed border-rose-200 mx-auto max-w-2xl">
            <div className="bg-rose-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-10 w-10 text-rose-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Chưa có sổ ghi chép nào</h3>
            <p className="mt-2 text-gray-500">Hãy bắt đầu tạo sự kiện thi đấu đầu tiên của bạn nhé!</p>
            <div className="mt-8">
              <Button onClick={() => setView('CREATE')} icon={<Plus className="w-4 h-4"/>}>
                Tạo sổ ngay
              </Button>
            </div>
          </div>
        ) : filteredEvents.length === 0 ? (
           <div className="text-center py-12">
             <p className="text-gray-500 font-medium">Không tìm thấy sự kiện nào phù hợp với "{searchTerm}" 🙈</p>
           </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
             {filteredEvents.map(event => (
               <EventCard 
                 key={event.id} 
                 event={event} 
                 onClick={handleSelectEvent} 
               />
             ))}
          </div>
        )}
      </main>

      {view === 'CREATE' && (
        <CreateEventModal 
          onClose={() => setView('LIST')} 
          onCreate={handleCreateEvent} 
        />
      )}
    </div>
  );
};

export default App;