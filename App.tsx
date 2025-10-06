import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PatientProfile from './components/PatientProfile';
import AlertsDashboard from './components/AlertsDashboard';
import MessagingDashboard from './components/MessagingDashboard';
import DoctorProfilePage from './components/DoctorProfilePage';
import BookingPage from './components/BookingPage';
import AppointmentsPage from './components/AppointmentsPage';
import PatientsPage from './components/PatientsPage';
import AnalyticsPage from './components/AnalyticsPage';
import AlertNotification from './components/AlertNotification';
import AiChatAssistant from './components/AiChatAssistant';
import { patientData, alertsData, messagesData, calendarAppointmentsData, initialStatCardMetricIds, availableMetrics, labOrdersData, doctorProfileData, doctorPostsData, followersData, followingData } from './constants';
import type { Patient, Alert, Message, StructuredNote, CalendarAppointment, AppointmentType, StatCardData, LabOrder } from './types';

type View = 'dashboard' | 'alerts' | 'messages' | 'appointments' | 'patients' | 'profile' | 'booking' | 'analytics';
type TimeFilter = 'day' | 'week' | 'month';

const isWithinTimeframe = (dateInput: string | Date, timeframe: TimeFilter): boolean => {
    if (!dateInput) return false;
    const targetDate = new Date(dateInput);
    const now = new Date();

    // Invalidate future dates
    if (targetDate > new Date()) return false;
    
    const targetDateStart = new Date(targetDate);
    targetDateStart.setHours(0, 0, 0, 0);

    const nowStart = new Date(now);
    nowStart.setHours(0, 0, 0, 0);
    
    switch (timeframe) {
        case 'day':
            return targetDateStart.getTime() === nowStart.getTime();
        case 'week':
            const startOfWeek = new Date(nowStart);
            startOfWeek.setDate(nowStart.getDate() - nowStart.getDay()); // Sunday as start of week
            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);
            return targetDateStart >= startOfWeek && targetDateStart <= endOfWeek;
        case 'month':
            return targetDate.getFullYear() === now.getFullYear() &&
                   targetDate.getMonth() === now.getMonth();
    }
    return false;
};

const App: React.FC = () => {
    const [view, setView] = useState<View>('dashboard');
    const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
    const [currentAlert, setCurrentAlert] = useState<Alert | null>(null);
    const [alerts, setAlerts] = useState<Alert[]>(alertsData);
    const [messages, setMessages] = useState<Message[]>(messagesData);
    const [patients, setPatients] = useState<Patient[]>(patientData);
    const [labOrders, setLabOrders] = useState<LabOrder[]>(labOrdersData);
    const [chatPatient, setChatPatient] = useState<Patient | null>(null);
    
    const [activeMetricIds, setActiveMetricIds] = useState<string[]>(initialStatCardMetricIds);
    const [statCards, setStatCards] = useState<StatCardData[]>([]);
    const [timeFilter, setTimeFilter] = useState<TimeFilter>('month');
    const [doctorStatus, setDoctorStatus] = useState<'online' | 'offline'>('online');
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'dark' || storedTheme === 'light') {
            return storedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleDoctorStatusChange = () => {
        setDoctorStatus(prev => (prev === 'online' ? 'offline' : 'online'));
    };

    useEffect(() => {
        const calculateMetricValue = (metricId: string, filter: TimeFilter): { value: number, change: string } => {
            switch (metricId) {
                case 'pendingLabs':
                    return { value: labOrders.filter(o => o.status === 'Pending' && isWithinTimeframe(o.orderDate, filter)).length, change: '+2.1%' };
                case 'criticalAlerts':
                    return { value: alerts.filter(a => a.status === 'New' && isWithinTimeframe(a.timestamp, filter)).length, change: '-4.1%' };
                case 'newPatients':
                    return { value: patients.filter(p => p.joinDate && isWithinTimeframe(p.joinDate, filter)).length, change: '+15.3%' };
                case 'appointments':
                    return { value: calendarAppointmentsData.filter(a => isWithinTimeframe(a.date, filter)).length, change: '+8.2%' };
                case 'unreadMessages':
                    return { value: messages.filter(m => !m.isRead && isWithinTimeframe(m.timestamp, filter)).length, change: '+5' };
                case 'completedLabs':
                     return { value: labOrders.filter(o => o.status === 'Completed' && o.completionDate && isWithinTimeframe(o.completionDate, filter)).length, change: '-1.5%' };
                default:
                    return { value: 0, change: '0%' };
            }
        };

        // FIX: Added an explicit return type to the map callback to ensure the type predicate in the filter is valid.
        const updatedCards = activeMetricIds.map((metricId): StatCardData | null => {
            const metric = availableMetrics.find(m => m.metricId === metricId);
            if (!metric) return null;
            const { value, change } = calculateMetricValue(metricId, timeFilter);
            return { ...metric, value, change };
        }).filter((c): c is StatCardData => c !== null);
        
        setStatCards(updatedCards);

    }, [activeMetricIds, labOrders, alerts, messages, patients, timeFilter]);


    // Simulate real-time alerts
    useEffect(() => {
        const newAlerts = alerts.filter(a => a.status === 'New');
        if (newAlerts.length > 0 && !currentAlert) {
            const timer = setTimeout(() => {
                setCurrentAlert(newAlerts[0]);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [alerts, currentAlert]);

    const handlePatientSelect = (patient: Patient) => {
        setSelectedPatient(patient);
    };

    const handleCloseProfile = () => {
        setSelectedPatient(null);
    };

    const handleNavigate = (newView: View) => {
        setSelectedPatient(null); // Deselect patient when changing main views
        setView(newView);
    };

    const dismissAlert = () => {
        if (currentAlert) {
            handleUpdateAlertStatus(currentAlert.id, 'Acknowledged');
            setCurrentAlert(null);
        }
    };
    
    const viewPatientFromAlert = (patient: Patient) => {
        dismissAlert();
        setSelectedPatient(patient);
    };
    
    const handleUpdateAlertStatus = (alertId: string, status: Alert['status']) => {
        setAlerts(prevAlerts =>
            prevAlerts.map(a => (a.id === alertId ? { ...a, status } : a))
        );
    };
    
    const handleMarkAsRead = (messageId: number) => {
        setMessages(prev => prev.map(m => m.id === messageId ? { ...m, isRead: true } : m));
    };

    const handleMarkAsUnread = (messageId: number) => {
        setMessages(prev => prev.map(m => m.id === messageId ? { ...m, isRead: false } : m));
    };
    
    const handleSendMessage = (messageId: number, replyBody: string) => {
        setMessages(prev => prev.map(m => {
            if (m.id === messageId) {
                const newReply = { id: Date.now(), sender: 'You' as const, body: replyBody, timestamp: new Date() };
                return { ...m, replies: [...(m.replies || []), newReply] };
            }
            return m;
        }));
    };

    const handleUpdateNotes = (patientId: number, notes: StructuredNote) => {
        setPatients(prev => prev.map(p => {
            if (p.id === patientId) {
                const updatedNotes = { ...(p.notes || {symptoms: [], conditions: [], medications: []}), ...notes };
                return { ...p, notes: updatedNotes };
            }
            return p;
        }))
    };
    
    const handleBookAppointment = (details: { date: string, time: string, patientName: string, type: AppointmentType }) => {
        console.log("New Appointment Booked: ", details);
        alert(`Appointment for ${details.patientName} on ${details.date} at ${details.time} has been booked.`);
    };
    
    const handleCreateLabOrder = (order: Omit<LabOrder, 'id' | 'status' | 'orderDate'>) => {
        const newOrder: LabOrder = {
            ...order,
            id: `lab_${Date.now()}`,
            status: 'Pending',
            orderDate: new Date().toISOString(),
        };
        setLabOrders(prev => [newOrder, ...prev]);
        console.log("New Lab Order Created:", newOrder);
    };
    
    const handleAddCard = (metricId: string) => {
        const cardExists = activeMetricIds.includes(metricId);
        if (cardExists) return;
        setActiveMetricIds(prev => [...prev, metricId]);
    };

    const handleRemoveCard = (metricId: string) => {
        setActiveMetricIds(prev => prev.filter(id => id !== metricId));
    };
    
    const handleReorderCards = (reorderedCards: StatCardData[]) => {
        const newMetricIds = reorderedCards.map(c => c.metricId);
        setActiveMetricIds(newMetricIds);
    };

    const handleAddNewPatient = (patientFormData: Omit<Patient, 'id' | 'avatar' | 'bloodType' | 'country' | 'joinDate' | 'treatmentStatus' | 'allergies' | 'medications' | 'surgeries' | 'hospitalizations' | 'medicalHistory' | 'vitals' | 'labResults' | 'imagingStudies' | 'anatomyData' | 'appointments' | 'notes' | 'collaborators'>) => {
        const newPatient: Patient = {
            id: patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1,
            ...patientFormData,
            avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
            bloodType: 'N/A',
            country: 'USA',
            joinDate: new Date().toISOString(),
            treatmentStatus: 'Active',
            allergies: ['None'],
            medications: [],
            surgeries: [],
            hospitalizations: [],
            medicalHistory: [{
                date: new Date().toISOString().split('T')[0],
                condition: `Initial consultation for ${patientFormData.chronicConditions[0]}`,
                notes: 'Patient record created.'
            }],
            vitals: [],
            labResults: [],
            imagingStudies: [],
            anatomyData: [],
            appointments: [],
            notes: { symptoms: [], conditions: [], medications: [] },
            collaborators: [],
        };
        setPatients(prev => [newPatient, ...prev]);
    };

    const handleOpenChat = (patient: Patient) => {
        setChatPatient(patient);
    };

    const handleCloseChat = () => {
        setChatPatient(null);
    };

    const renderView = () => {
        if (selectedPatient) {
            const patientWithFullData = patients.find(p => p.id === selectedPatient.id) || selectedPatient;
            return <PatientProfile patient={patientWithFullData} onClose={handleCloseProfile} onUpdateNotes={handleUpdateNotes} onOpenChat={handleOpenChat} />;
        }
        
        if (view === 'booking') {
            return <BookingPage appointments={calendarAppointmentsData} onBookAppointment={handleBookAppointment} onBackToDashboard={() => setView('dashboard')} />
        }

        switch (view) {
            case 'dashboard':
                return <Dashboard 
                            onPatientSelect={handlePatientSelect} 
                            statCards={statCards}
                            onAddCard={handleAddCard}
                            onRemoveCard={handleRemoveCard}
                            onReorderCards={handleReorderCards}
                            onCreateLabOrder={handleCreateLabOrder}
                            timeFilter={timeFilter}
                            onTimeFilterChange={setTimeFilter}
                            onOpenChat={handleOpenChat}
                            doctorStatus={doctorStatus}
                            onStatusChange={handleDoctorStatusChange}
                            theme={theme}
                            onToggleTheme={toggleTheme}
                        />;
            case 'alerts':
                return <AlertsDashboard alerts={alerts} onUpdateStatus={handleUpdateAlertStatus} onViewPatient={handlePatientSelect} />;
            case 'messages':
                return <MessagingDashboard messages={messages} onMarkAsRead={handleMarkAsRead} onMarkAsUnread={handleMarkAsUnread} onSendMessage={handleSendMessage} />;
            case 'appointments':
                return <AppointmentsPage appointments={calendarAppointmentsData} patients={patients} onPatientSelect={handlePatientSelect} />;
            case 'patients':
                return <PatientsPage patients={patients} onPatientSelect={handlePatientSelect} onAddPatient={handleAddNewPatient} />;
            case 'analytics':
                 return <AnalyticsPage patients={patients} appointments={calendarAppointmentsData} labOrders={labOrders} />;
            case 'profile':
                 return <DoctorProfilePage 
                            profile={doctorProfileData} 
                            posts={doctorPostsData}
                            followers={followersData}
                            following={followingData}
                        />;
            default:
                return <Dashboard 
                            onPatientSelect={handlePatientSelect} 
                            statCards={statCards}
                            onAddCard={handleAddCard}
                            onRemoveCard={handleRemoveCard}
                            onReorderCards={handleReorderCards}
                            onCreateLabOrder={handleCreateLabOrder}
                            timeFilter={timeFilter}
                            onTimeFilterChange={setTimeFilter}
                            onOpenChat={handleOpenChat}
                            doctorStatus={doctorStatus}
                            onStatusChange={handleDoctorStatusChange}
                            theme={theme}
                            onToggleTheme={toggleTheme}
                        />;
        }
    };

    return (
        <div className="flex h-screen bg-custom-bg dark:bg-slate-900 text-text-primary dark:text-slate-200 font-sans">
            <Sidebar activeView={view} onNavigate={handleNavigate} doctorStatus={doctorStatus} />
            <main className="flex-1 overflow-y-auto p-8">
                {renderView()}
            </main>
            {currentAlert && (
                 <div className="absolute top-8 right-8 z-50">
                    <AlertNotification
                        alert={currentAlert}
                        onDismiss={dismissAlert}
                        onViewPatient={viewPatientFromAlert}
                    />
                </div>
            )}
            {chatPatient && (
                 <AiChatAssistant
                    patient={chatPatient}
                    isOpen={!!chatPatient}
                    onClose={handleCloseChat}
                />
            )}
        </div>
    );
};

export default App;