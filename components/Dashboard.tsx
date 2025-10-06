
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ActionIcons, calendarAppointmentsData, patientData, healthTips, appointmentTypeColors, ProfileIcons, SidebarIcons, WelcomeBannerPattern } from '../constants';
import StatCard from './StatCard';
import OrderLabsModal from './OrderLabsModal';
import AddStatCardModal from './AddStatCardModal';
import type { Patient, CalendarAppointment, StatCardData, LabOrder } from '../types';

const convertTimeToMinutes = (timeStr: string): number => {
    if (typeof timeStr !== 'string' || !timeStr.includes(' ')) {
        return 0;
    }
    try {
        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);

        if (modifier.toUpperCase() === 'PM' && hours < 12) {
            hours += 12;
        }
        if (modifier.toUpperCase() === 'AM' && hours === 12) {
            hours = 0;
        }
        return hours * 60 + minutes;
    } catch (error) {
        console.error("Could not parse time:", timeStr, error);
        return 0;
    }
};

const themes: Record<string, string> = {
    default: 'from-highlight to-purple-500',
    sunset: 'from-orange-500 to-red-600',
    ocean: 'from-blue-600 to-teal-500',
    meadow: 'from-green-500 to-lime-600',
};
const themeKeys = Object.keys(themes);

type TimeFilter = 'day' | 'week' | 'month';

interface DashboardProps {
  onPatientSelect: (patient: Patient) => void;
  statCards: StatCardData[];
  onAddCard: (metricId: string) => void;
  onRemoveCard: (metricId: string) => void;
  onReorderCards: (reorderedCards: StatCardData[]) => void;
  onCreateLabOrder: (order: Omit<LabOrder, 'id' | 'status' | 'orderDate'>) => void;
  timeFilter: TimeFilter;
  onTimeFilterChange: (filter: TimeFilter) => void;
  onOpenChat: (patient: Patient) => void;
  doctorStatus: 'online' | 'offline';
  onStatusChange: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const TimeFilterButton: React.FC<{
  label: string;
  value: TimeFilter;
  activeFilter: TimeFilter;
  onClick: (value: TimeFilter) => void;
}> = ({ label, value, activeFilter, onClick }) => (
  <button
    onClick={() => onClick(value)}
    className={`px-3 py-1 rounded-full text-xs transition-all duration-200 ${
      activeFilter === value
        ? 'bg-highlight text-white shadow-sm'
        : 'text-text-secondary dark:text-slate-300 hover:bg-white dark:hover:bg-slate-600 hover:shadow-sm hover:text-text-primary dark:hover:text-slate-100'
    }`}
  >
    {label}
  </button>
);


const Dashboard: React.FC<DashboardProps> = ({ onPatientSelect, statCards, onAddCard, onRemoveCard, onReorderCards, onCreateLabOrder, timeFilter, onTimeFilterChange, onOpenChat, doctorStatus, onStatusChange, theme, onToggleTheme }) => {
  const [isOrderLabsModalOpen, setIsOrderLabsModalOpen] = useState(false);
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [initialSelectedTests, setInitialSelectedTests] = useState<Set<string>>(new Set());
  const [initialPatientId, setInitialPatientId] = useState<string>('');
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [currentTip, setCurrentTip] = useState(healthTips[0]);
  const [activeThemeKey, setActiveThemeKey] = useState(themeKeys[0]);

  // State for enhanced drag and drop
  const [draggedItem, setDraggedItem] = useState<StatCardData | null>(null);
  const [displayCards, setDisplayCards] = useState<StatCardData[]>(statCards);
  const dragImageRef = useRef<HTMLElement | null>(null);
  const dragOverIndexRef = useRef<number | null>(null);

  useEffect(() => {
    // Sync display cards with props, but not during a drag operation
    if (!draggedItem) {
      setDisplayCards(statCards);
    }
  }, [statCards, draggedItem]);
  
  const todaysAppointments = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return calendarAppointmentsData
        .filter(app => app.date === todayStr)
        .sort((a, b) => convertTimeToMinutes(a.time) - convertTimeToMinutes(b.time));
  }, []);

  const getPatientByName = (name: string) => patientData.find(p => p.name === name);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    const tipInterval = setInterval(() => {
      const newTipIndex = Math.floor(Math.random() * healthTips.length);
      setCurrentTip(healthTips[newTipIndex]);
    }, 10000); // Change tip every 10 seconds
    return () => clearInterval(tipInterval);
  }, []);

  const cycleTheme = () => {
    const currentIndex = themeKeys.indexOf(activeThemeKey);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setActiveThemeKey(themeKeys[nextIndex]);
  };

  const getGreeting = () => {
    const hour = currentDateTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formattedDate = currentDateTime.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const formattedTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const handleOpenLabOrderModal = (testIds: string[] = [], patientId: string = '') => {
      setInitialSelectedTests(new Set(testIds));
      setInitialPatientId(patientId);
      setIsOrderLabsModalOpen(true);
  };
  
  const handleCloseLabOrderModal = () => {
    setIsOrderLabsModalOpen(false);
  };

  const handleCreateLabOrder = (order: Omit<LabOrder, 'id' | 'status' | 'orderDate'>) => {
    onCreateLabOrder(order);
    handleCloseLabOrderModal();
  };
  
  const handleAddCard = (metricId: string) => {
    onAddCard(metricId);
    setIsAddCardModalOpen(false);
  };
  
  // Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, item: StatCardData) => {
    setDraggedItem(item);
    
    // Create a custom, opaque drag image
    const node = e.currentTarget as HTMLElement;
    const clone = node.cloneNode(true) as HTMLElement;
    clone.style.position = 'absolute';
    clone.style.top = '-9999px';
    clone.style.width = `${node.offsetWidth}px`;
    clone.style.height = `${node.offsetHeight}px`;
    clone.style.pointerEvents = 'none';
    clone.style.transform = 'scale(1.05) rotate(2deg)'; // "Lift" effect
    clone.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
    document.body.appendChild(clone);
    dragImageRef.current = clone;

    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setDragImage(clone, node.offsetWidth / 2, node.offsetHeight / 2);
    e.dataTransfer.setData('text/plain', item.metricId); // Necessary for Firefox
  };

  const handleDragOver = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (!draggedItem || dropIndex === dragOverIndexRef.current) return;

    dragOverIndexRef.current = dropIndex;
    const draggedItemCurrentIndex = displayCards.findIndex(c => c.metricId === draggedItem.metricId);
    if (draggedItemCurrentIndex === -1) return;

    const newDisplayCards = [...displayCards];
    const [item] = newDisplayCards.splice(draggedItemCurrentIndex, 1);
    newDisplayCards.splice(dropIndex, 0, item);
    
    setDisplayCards(newDisplayCards);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onReorderCards(displayCards);
    setDraggedItem(null);
  };

  const handleDragEnd = () => {
    if (dragImageRef.current) {
        document.body.removeChild(dragImageRef.current);
        dragImageRef.current = null;
    }
    dragOverIndexRef.current = null;
    setDraggedItem(null);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary dark:text-slate-100">Dashboard</h1>
          <p className="text-text-secondary dark:text-slate-400">{formattedDate}</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative w-full max-w-xs hidden md:block">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-text-secondary/80" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
              </div>
              <input
                  type="text"
                  placeholder="Find patients, reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-primary dark:text-slate-200 placeholder-text-secondary/80 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-highlight/50 focus:border-highlight transition-all duration-300"
              />
            </div>
            <button
                onClick={onToggleTheme}
                className="flex-shrink-0 p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-secondary dark:text-slate-300 rounded-full shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
                {theme === 'light' ? <ActionIcons.Moon className="w-5 h-5" /> : <ActionIcons.Sun className="w-5 h-5" />}
            </button>
            <button
                onClick={() => handleOpenLabOrderModal()}
                className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-primary dark:text-slate-200 rounded-full shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300"
            >
                <ActionIcons.LabOrder className="w-5 h-5 text-highlight" />
                <span className="text-sm font-semibold hidden sm:inline">Order Labs</span>
            </button>
        </div>
      </header>

      {/* Welcome Banner */}
      <div className={`relative bg-gradient-to-br ${themes[activeThemeKey]} rounded-2xl shadow-lg p-8 mb-8 text-white overflow-hidden transition-all duration-500`}>
        <WelcomeBannerPattern className="absolute inset-0 w-full h-full text-white/10" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left Column: Greeting */}
            <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold">
                    {getGreeting()}, <span className="font-extrabold text-white/90">Dr. El-Masry</span>
                </h2>
                <p className="text-white/80 mt-1">{formattedDate} | {formattedTime}</p>
                 <button
                  onClick={onStatusChange}
                  className={`mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300 backdrop-blur-sm ${
                    doctorStatus === 'online' ? 'bg-white/20 hover:bg-white/30' : 'bg-black/20 hover:bg-black/30'
                  }`}
                  aria-label={`Change status to ${doctorStatus === 'online' ? 'Offline' : 'Online'}`}
                >
                  {doctorStatus === 'online' ? (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                    </span>
                  ) : (
                    <span className="relative flex h-2 w-2">
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-400"></span>
                    </span>
                  )}
                  {doctorStatus === 'online' ? 'Online' : 'Offline'}
                </button>
            </div>
            
            {/* Right Column: Health Tip */}
            <div className="text-center lg:text-right flex items-center justify-center lg:justify-end gap-3">
                <ActionIcons.Wand className="w-8 h-8 flex-shrink-0" />
                <p key={currentTip} className="text-white/90 text-lg font-light italic animate-fadeIn">
                    "{currentTip}"
                </p>
            </div>
        </div>

        <button onClick={cycleTheme} className="absolute top-4 right-4 z-10 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all" aria-label="Change theme">
            <ActionIcons.Palette className="w-5 h-5"/>
        </button>
      </div>
      
      {/* My Cards Section */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold dark:text-slate-200">My Cards</h3>
          <div className="flex items-center space-x-2 bg-slate-200/60 dark:bg-slate-800 p-1 rounded-full">
            <TimeFilterButton label="Day" value="day" activeFilter={timeFilter} onClick={onTimeFilterChange} />
            <TimeFilterButton label="Week" value="week" activeFilter={timeFilter} onClick={onTimeFilterChange} />
            <TimeFilterButton label="Month" value="month" activeFilter={timeFilter} onClick={onTimeFilterChange} />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayCards.map((data, index) => (
                <div
                    key={data.metricId}
                    draggable
                    onDragStart={(e) => handleDragStart(e, data)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDrop={handleDrop}
                    onDragEnd={handleDragEnd}
                    className={`stat-card-container cursor-move ${draggedItem?.metricId === data.metricId ? 'dragging-source' : ''}`}
                >
                    <StatCard 
                        onRemove={() => onRemoveCard(data.metricId)}
                        {...data} 
                    />
                </div>
            ))}
            <button 
                onClick={() => setIsAddCardModalOpen(true)}
                className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-highlight dark:hover:border-highlight hover:text-highlight dark:hover:text-highlight transition-all duration-300 min-h-[140px]"
            >
                <ActionIcons.Plus className="w-8 h-8"/>
                <span className="mt-2 text-sm font-semibold">Add Card</span>
            </button>
        </div>
      </section>

      {/* Today's Appointments Section */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-text-primary dark:text-slate-200">Today's Appointments</h3>
        {todaysAppointments.length > 0 ? (
          <div className="space-y-4">
            {todaysAppointments.map(app => {
              const patient = getPatientByName(app.patientName);
              if (!patient) return null;

              return (
                <div 
                  key={`${app.date}-${app.time}-${app.patientName}`} 
                  onClick={() => onPatientSelect(patient)}
                  className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4 transition-all duration-300 hover:shadow-lg hover:border-highlight/50 dark:hover:border-highlight/50 cursor-pointer"
                >
                  <div className={`w-1.5 h-12 rounded-full ${appointmentTypeColors[app.type] || 'bg-slate-400'}`}></div>
                  <img src={patient.avatar} alt={patient.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-grow">
                    <p className="font-bold text-text-primary dark:text-slate-100">{patient.name}</p>
                    <p className="text-sm text-text-secondary dark:text-slate-400">{app.type}</p>
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className="font-semibold text-text-primary dark:text-slate-200">{app.time}</p>
                    <p className="text-xs text-text-secondary dark:text-slate-400">Next Visit</p>
                  </div>
                  <div className="flex items-center gap-2 ml-auto">
                      <button 
                        onClick={(e) => { e.stopPropagation(); onOpenChat(patient); }}
                        className="p-2.5 rounded-full text-text-secondary dark:text-slate-400 bg-slate-100 dark:bg-slate-700 hover:bg-highlight hover:text-white dark:hover:text-white transition-colors"
                        title={`Chat about ${patient.name}`}
                        aria-label={`Chat about ${patient.name}`}
                      >
                          <ActionIcons.Chat className="w-5 h-5"/>
                      </button>
                      <button 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          handleOpenLabOrderModal([], String(patient.id));
                        }}
                        className="p-2.5 rounded-full text-text-secondary dark:text-slate-400 bg-slate-100 dark:bg-slate-700 hover:bg-highlight hover:text-white dark:hover:text-white transition-colors"
                        title={`Order labs for ${patient.name}`}
                        aria-label={`Order labs for ${patient.name}`}
                      >
                        <ActionIcons.LabOrder className="w-5 h-5"/>
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onPatientSelect(patient); }} 
                        className="p-2.5 rounded-full text-text-secondary dark:text-slate-400 bg-slate-100 dark:bg-slate-700 hover:bg-highlight hover:text-white dark:hover:text-white transition-colors"
                        title={`View profile for ${patient.name}`}
                        aria-label={`View profile for ${patient.name}`}
                      >
                        <ProfileIcons.ChevronRight className="w-5 h-5"/>
                      </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mt-4 font-semibold text-text-primary dark:text-slate-200">No appointments scheduled for today.</p>
            <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">The schedule is clear for the rest of the day.</p>
          </div>
        )}
      </section>
      
      <OrderLabsModal 
        isOpen={isOrderLabsModalOpen}
        onClose={handleCloseLabOrderModal}
        onSubmit={handleCreateLabOrder}
        initialSelectedTests={initialSelectedTests}
        initialPatientId={initialPatientId}
      />
      <AddStatCardModal
        isOpen={isAddCardModalOpen}
        onClose={() => setIsAddCardModalOpen(false)}
        onAddCard={handleAddCard}
        currentCards={statCards}
      />
    </div>
  );
};

export default Dashboard;