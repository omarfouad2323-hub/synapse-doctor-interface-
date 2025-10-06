import React, { useState, useMemo } from 'react';
import { ProfileIcons, doctorAvailability } from '../constants';
import type { CalendarAppointment, AppointmentType } from '../types';

interface BookingPageProps {
  appointments: CalendarAppointment[];
  onBookAppointment: (details: { date: string, time: string, patientName: string, type: AppointmentType }) => void;
  onBackToDashboard: () => void;
}

const BookingPage: React.FC<BookingPageProps> = ({ appointments, onBookAppointment, onBackToDashboard }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [selectedType, setSelectedType] = useState<AppointmentType>(doctorAvailability.appointmentTypes[0]);
    const [patientName, setPatientName] = useState('');
    const [patientEmail, setPatientEmail] = useState('');
    const [bookingState, setBookingState] = useState<'selecting' | 'filling' | 'confirmed'>('selecting');

    const bookedSlotsByDate = useMemo(() => {
        const map = new Map<string, Set<string>>();
        appointments.forEach(app => {
            const date = app.date;
            if (!map.has(date)) {
                map.set(date, new Set());
            }
            map.get(date)!.add(app.time);
        });
        return map;
    }, [appointments]);
    
    const formatDateKey = (d: Date) => d.toISOString().split('T')[0];

    const getAvailableSlots = (date: Date): string[] => {
        const dayOfWeek = date.getDay();
        if (!doctorAvailability.availableDays.includes(dayOfWeek)) {
            return [];
        }
        const dateKey = formatDateKey(date);
        const bookedSlots = bookedSlotsByDate.get(dateKey) || new Set();
        return doctorAvailability.timeSlots.filter(slot => !bookedSlots.has(slot));
    };

    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDay = startOfMonth.getDay();
    const daysInMonth = endOfMonth.getDate();

    const calendarDays = useMemo(() => {
        const days = [];
        for (let i = 0; i < startDay; i++) {
            days.push({ date: null });
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push({ date: new Date(currentDate.getFullYear(), currentDate.getMonth(), i) });
        }
        while (days.length % 7 !== 0) {
            days.push({ date: null });
        }
        return days;
    }, [currentDate]);
    
    const changeMonth = (offset: number) => {
        setSelectedDate(null);
        setSelectedTime(null);
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
    };
    
    const handleDateSelect = (date: Date) => {
        setSelectedDate(date);
        setSelectedTime(null);
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setBookingState('filling');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedDate && selectedTime && patientName && patientEmail && selectedType) {
            onBookAppointment({
                date: formatDateKey(selectedDate),
                time: selectedTime,
                patientName,
                type: selectedType
            });
            setBookingState('confirmed');
        }
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const isSameDay = (d1: Date, d2: Date) => d1.getTime() === d2.getTime();

    const availableSlots = selectedDate ? getAvailableSlots(selectedDate) : [];

    if (bookingState === 'confirmed') {
        return (
            <div className="bg-custom-bg min-h-screen flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg text-center animate-fadeIn">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-2xl font-bold text-text-primary">Appointment Confirmed!</h2>
                    <p className="text-text-secondary mt-2">
                        Your {selectedType} with Dr. Ahmed El-Masry has been booked for {selectedDate?.toLocaleDateString()} at {selectedTime}.
                    </p>
                    <p className="text-text-secondary mt-1">A confirmation has been sent to {patientEmail}.</p>
                    <button onClick={onBackToDashboard} className="mt-6 w-full px-4 py-2 bg-highlight text-white font-semibold rounded-lg hover:brightness-110">
                        Go to Dashboard
                    </button>
                </div>
            </div>
        );
    }
    
    return (
      <div className="bg-custom-bg min-h-screen flex flex-col items-center p-4 sm:p-8">
        <div className="w-full max-w-4xl bg-white p-6 sm:p-8 rounded-2xl shadow-xl">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-center gap-4 pb-6 border-b border-slate-200">
                <img src="https://i.pravatar.cc/80?u=ahmedelmasry" alt="Dr. Ahmed El-Masry" className="w-20 h-20 rounded-full border-4 border-highlight/50"/>
                <div>
                    <h1 className="text-3xl font-bold text-text-primary text-center sm:text-left">Book an Appointment with Dr. Ahmed El-Masry</h1>
                    <p className="text-text-secondary text-center sm:text-left">Cardiologist</p>
                </div>
                <button onClick={onBackToDashboard} className="sm:ml-auto text-sm text-highlight font-semibold">
                    Back to Dashboard
                </button>
            </header>
            
            <main className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                {/* Left Side: Calendar & Appointment Type */}
                <div className="space-y-6">
                     <div>
                        <h3 className="text-lg font-semibold text-text-primary mb-3">1. Select a Date</h3>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <div className="flex justify-between items-center mb-3">
                                <h4 className="font-semibold text-text-primary">
                                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                                </h4>
                                <div className="flex items-center space-x-1">
                                    <button onClick={() => changeMonth(-1)} className="p-1.5 rounded-full hover:bg-slate-200"><ProfileIcons.ChevronLeft className="w-5 h-5 text-text-secondary" /></button>
                                    <button onClick={() => changeMonth(1)} className="p-1.5 rounded-full hover:bg-slate-200"><ProfileIcons.ChevronRight className="w-5 h-5 text-text-secondary" /></button>
                                </div>
                            </div>
                            <div className="grid grid-cols-7 gap-y-1 text-center text-xs font-medium text-text-secondary">
                                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => <div key={day} className="py-1">{day}</div>)}
                            </div>
                            <div className="grid grid-cols-7 gap-y-1 mt-1">
                                {calendarDays.map(({ date }, index) => {
                                    if (!date) return <div key={index}></div>;
                                    const isPast = date < today;
                                    const hasSlots = getAvailableSlots(date).length > 0;
                                    const isDisabled = isPast || !hasSlots;
                                    const isSelected = selectedDate ? isSameDay(date, selectedDate) : false;
                                    return (
                                        <div key={index} className="flex justify-center items-center py-1">
                                            <button
                                                onClick={() => handleDateSelect(date)}
                                                disabled={isDisabled}
                                                className={`w-8 h-8 rounded-full flex justify-center items-center text-sm transition-all duration-200 ${
                                                    isDisabled ? 'text-slate-300 cursor-not-allowed' : 'text-text-primary'
                                                } ${
                                                    isSelected ? 'bg-highlight text-white shadow-lg' : 'hover:bg-slate-200'
                                                }`}
                                            >{date.getDate()}</button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-text-primary mb-3">2. Select Appointment Type</h3>
                        <div className="space-y-2">
                           {doctorAvailability.appointmentTypes.map(type => (
                               <label key={type} className={`flex items-center p-3 rounded-lg cursor-pointer border-2 transition-all ${selectedType === type ? 'border-highlight bg-highlight/10' : 'border-slate-200 bg-slate-50 hover:border-highlight/50'}`}>
                                   <input type="radio" name="appointmentType" value={type} checked={selectedType === type} onChange={() => setSelectedType(type)} className="w-4 h-4 text-highlight focus:ring-highlight/50"/>
                                   <span className="ml-3 text-sm font-medium text-text-primary">{type}</span>
                               </label>
                           ))}
                        </div>
                    </div>
                </div>

                {/* Right Side: Time Slots & Booking Form */}
                <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-text-primary mb-3">
                      {bookingState === 'selecting' ? '3. Select a Time' : '3. Enter Your Details'}
                    </h3>
                    <div className="flex-grow p-4 bg-slate-50 rounded-lg">
                      {!selectedDate ? (
                        <div className="flex items-center justify-center h-full text-text-secondary">Select a date to see available times.</div>
                      ) : availableSlots.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-text-secondary">No available slots for this day.</div>
                      ) : bookingState === 'selecting' ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                            {availableSlots.map(time => (
                                <button key={time} onClick={() => handleTimeSelect(time)} className="px-2 py-2 text-sm font-semibold text-highlight bg-white border border-highlight rounded-md hover:bg-highlight hover:text-white transition-all">
                                    {time}
                                </button>
                            ))}
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="space-y-4 animate-fadeIn">
                             <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                                <p className="text-sm">You selected:</p>
                                <p className="font-bold text-highlight">{selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedTime}</p>
                            </div>
                            <div>
                               <label htmlFor="patientName" className="text-sm font-medium text-text-primary block mb-1">Full Name</label>
                               <input type="text" id="patientName" value={patientName} onChange={e => setPatientName(e.target.value)} required className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-highlight" />
                            </div>
                            <div>
                               <label htmlFor="patientEmail" className="text-sm font-medium text-text-primary block mb-1">Email Address</label>
                               <input type="email" id="patientEmail" value={patientEmail} onChange={e => setPatientEmail(e.target.value)} required className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-highlight" />
                            </div>
                            <button type="submit" className="w-full py-2.5 bg-highlight text-white font-semibold rounded-lg hover:brightness-110 shadow">
                                Book Appointment
                            </button>
                            <button type="button" onClick={() => setBookingState('selecting')} className="w-full text-center text-sm text-text-secondary hover:text-highlight">
                                Change Time
                            </button>
                        </form>
                      )}
                    </div>
                </div>
            </main>
        </div>
      </div>
    );
};

export default BookingPage;