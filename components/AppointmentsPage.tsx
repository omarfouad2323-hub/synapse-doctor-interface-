import React, { useState, useMemo } from 'react';
import { ProfileIcons, appointmentTypeColors } from '../constants';
import type { CalendarAppointment, Patient, AppointmentType } from '../types';

const convertTimeToMinutes = (timeStr: string): number => {
    if (typeof timeStr !== 'string' || !timeStr.includes(' ')) return 0;
    try {
        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        if (modifier.toUpperCase() === 'PM' && hours < 12) hours += 12;
        if (modifier.toUpperCase() === 'AM' && hours === 12) hours = 0;
        return hours * 60 + minutes;
    } catch (error) {
        console.error("Could not parse time:", timeStr, error);
        return 0;
    }
};

const formatDateKey = (d: Date) => d.toISOString().split('T')[0];

const isSameDay = (d1: Date, d2: Date) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

interface AppointmentsPageProps {
    appointments: CalendarAppointment[];
    patients: Patient[];
    onPatientSelect: (patient: Patient) => void;
}

const AppointmentsPage: React.FC<AppointmentsPageProps> = ({ appointments, patients, onPatientSelect }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    const appointmentsByDate = useMemo(() => {
        const map = new Map<string, CalendarAppointment[]>();
        appointments.forEach(app => {
            const date = app.date;
            if (!map.has(date)) {
                map.set(date, []);
            }
            map.get(date)!.push(app);
        });
        return map;
    }, [appointments]);

    const calendarDays = useMemo(() => {
        const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        const startDay = startOfMonth.getDay();
        const daysInMonth = endOfMonth.getDate();
        const days = [];

        for (let i = 0; i < startDay; i++) {
            const day = new Date(startOfMonth);
            day.setDate(day.getDate() - (startDay - i));
            days.push({ date: day, isCurrentMonth: false });
        }
        for (let i = 1; i <= daysInMonth; i++) {
            const day = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
            days.push({ date: day, isCurrentMonth: true });
        }
        const remainingCells = 42 - days.length;
        for (let i = 1; i <= remainingCells; i++) {
            const day = new Date(endOfMonth);
            day.setDate(day.getDate() + i);
            days.push({ date: day, isCurrentMonth: false });
        }
        return days;
    }, [currentDate]);

    const changeMonth = (offset: number) => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
    };

    const getPatientByName = (name: string) => patients.find(p => p.name === name);
    const today = new Date();

    const selectedAppointments = useMemo(() => {
      return (appointmentsByDate.get(formatDateKey(selectedDate)) || []).sort((a,b) => convertTimeToMinutes(a.time) - convertTimeToMinutes(b.time));
    }, [selectedDate, appointmentsByDate]);

    return (
        <div className="w-full animate-fadeIn">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Appointments</h1>
                    <p className="text-text-secondary">Manage your schedule and view appointments.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Calendar View */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-text-primary">
                            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                        </h3>
                        <div className="flex items-center space-x-1">
                            <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                                <ProfileIcons.ChevronLeft className="w-5 h-5 text-text-secondary" />
                            </button>
                            <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                                <ProfileIcons.ChevronRight className="w-5 h-5 text-text-secondary" />
                            </button>
                        </div>
                    </div>
                    <div className="grid grid-cols-7 text-center font-semibold text-text-secondary text-sm">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day} className="py-2">{day}</div>)}
                    </div>
                    <div className="grid grid-cols-7 grid-rows-6 gap-1 mt-1">
                        {calendarDays.map(({ date, isCurrentMonth }, index) => {
                            const dateKey = formatDateKey(date);
                            const hasAppointments = (appointmentsByDate.get(dateKey) || []).length > 0;
                            const isToday = isSameDay(date, today);
                            const isSelected = isSameDay(date, selectedDate);
                            return (
                                <div
                                    key={index}
                                    onClick={() => isCurrentMonth && setSelectedDate(date)}
                                    className={`h-24 p-2 border rounded-lg transition-all duration-200 flex flex-col ${
                                        !isCurrentMonth ? 'bg-slate-50 text-slate-300' : 'bg-white cursor-pointer hover:bg-highlight/10'
                                    } ${isSelected ? 'border-2 border-highlight' : 'border-slate-100'}`}
                                >
                                    <span className={`font-semibold ${isToday ? 'bg-highlight text-white rounded-full w-6 h-6 flex items-center justify-center' : ''}`}>{date.getDate()}</span>
                                    {hasAppointments && isCurrentMonth && (
                                        <div className="mt-auto flex -space-x-1 overflow-hidden">
                                            {appointmentsByDate.get(dateKey)!.slice(0, 3).map((app, i) => {
                                                const patient = getPatientByName(app.patientName);
                                                return patient ? <img key={i} className="inline-block h-5 w-5 rounded-full ring-2 ring-white" src={patient.avatar} alt={patient.name} /> : null;
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Appointments List */}
                <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col">
                    <h3 className="text-xl font-semibold text-text-primary mb-4 flex-shrink-0">
                        Appointments for {selectedDate.toLocaleDateString('default', { month: 'long', day: 'numeric' })}
                    </h3>
                    {selectedAppointments.length > 0 ? (
                        <div className="space-y-4 overflow-y-auto">
                            {selectedAppointments.map((app, i) => {
                                const patient = getPatientByName(app.patientName);
                                return (
                                    <div key={i} className="bg-slate-50 p-3 rounded-lg flex items-center gap-4 border-l-4" style={{ borderColor: appointmentTypeColors[app.type]?.replace('bg-','border-') || 'border-slate-400' }}>
                                        {patient && <img src={patient.avatar} alt={patient.name} className="w-10 h-10 rounded-full" />}
                                        <div className="flex-grow">
                                            <p className="font-bold text-text-primary text-sm">{app.patientName}</p>
                                            <p className="text-xs text-text-secondary">{app.type}</p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <p className="font-semibold text-text-primary text-sm">{app.time}</p>
                                            {patient && <button onClick={() => onPatientSelect(patient)} className="text-xs text-highlight hover:underline">View</button>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="font-semibold">No appointments scheduled.</p>
                            <p className="text-sm mt-1">The schedule is clear for this day.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AppointmentsPage;