import React, { useState, useMemo } from 'react';
import type { Patient } from '../types';
import { HistoryIcons, AnatomyIcons } from '../constants';

// A map to associate event types with icons and colors
const eventTypeDetails = {
    Appointment: { icon: <HistoryIcons.Condition className="w-5 h-5" />, color: 'bg-blue-500', borderColor: 'border-blue-500' },
    LabResult: { icon: <AnatomyIcons.Lab className="w-5 h-5" />, color: 'bg-green-500', borderColor: 'border-green-500' },
    Imaging: { icon: <AnatomyIcons.Imaging className="w-5 h-5" />, color: 'bg-purple-500', borderColor: 'border-purple-500' },
    Surgery: { icon: <HistoryIcons.Surgery className="w-5 h-5" />, color: 'bg-orange-500', borderColor: 'border-orange-500' },
    Hospitalization: { icon: <HistoryIcons.Hospitalization className="w-5 h-5" />, color: 'bg-red-500', borderColor: 'border-red-500' },
    Medication: { icon: <HistoryIcons.Medication className="w-5 h-5" />, color: 'bg-indigo-500', borderColor: 'border-indigo-500' },
    Diagnosis: { icon: <HistoryIcons.Condition className="w-5 h-5" />, color: 'bg-teal-500', borderColor: 'border-teal-500' },
};

type EventType = keyof typeof eventTypeDetails;

interface TimelineEvent {
    date: Date;
    type: EventType;
    title: string;
    details: React.ReactNode;
}

type DateRange = '3m' | '6m' | '1y' | 'all';
type FilterType = EventType | 'All';

const categoryLabels: Record<FilterType, string> = {
    All: 'All Events',
    Appointment: 'Appointments',
    Diagnosis: 'Diagnoses',
    LabResult: 'Labs',
    Medication: 'Drugs',
    Surgery: 'Surgeries',
    Hospitalization: 'Admissions',
    Imaging: 'Imaging',
};
const filterCategories: FilterType[] = Object.keys(categoryLabels) as FilterType[];


const Timeline: React.FC<{ patient: Patient }> = ({ patient }) => {
    const [dateRange, setDateRange] = useState<DateRange>('all');
    const [filterCategory, setFilterCategory] = useState<FilterType>('All');


    const sortedAndFilteredEvents = useMemo(() => {
        const allEvents: TimelineEvent[] = [];
        const today = new Date();
        const cutoffDate = new Date();

        switch (dateRange) {
            case '3m': cutoffDate.setMonth(today.getMonth() - 3); break;
            case '6m': cutoffDate.setMonth(today.getMonth() - 6); break;
            case '1y': cutoffDate.setFullYear(today.getFullYear() - 1); break;
            case 'all': default: break;
        }

        patient.appointments?.forEach(item => allEvents.push({
            date: new Date(item.date), type: 'Appointment', title: item.reason, details: `With ${item.doctor}. ${item.notes || ''}`,
        }));
        patient.labResults?.forEach(lab => {
            lab.history.forEach(entry => {
                const isAbnormal = entry.value < lab.normalRange.min || entry.value > lab.normalRange.max;
                allEvents.push({
                    date: new Date(entry.date), type: 'LabResult', title: `Lab: ${lab.name}`,
                    details: (
                        <span>Value: <span className={isAbnormal ? 'font-bold text-red-600' : ''}>{entry.value}</span> {lab.unit}<span className="text-text-secondary text-xs"> (Normal: {lab.normalRange.min}-{lab.normalRange.max})</span></span>
                    ),
                });
            });
        });
        patient.imagingStudies?.forEach(item => allEvents.push({ date: new Date(item.date), type: 'Imaging', title: `Imaging: ${item.type}`, details: `Study of ${item.bodyPart}.` }));
        patient.surgeries?.forEach(item => allEvents.push({ date: new Date(item.date), type: 'Surgery', title: `Surgery: ${item.procedure}`, details: item.notes || 'No additional notes.' }));
        patient.hospitalizations?.forEach(item => allEvents.push({ date: new Date(item.date), type: 'Hospitalization', title: `Hospitalization: ${item.reason}`, details: `Duration: ${item.duration}. ${item.notes || ''}` }));
        
        const lastAppointmentDate = patient.appointments?.length > 0 ? new Date(patient.appointments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].date) : new Date();
        patient.medications?.forEach(item => allEvents.push({ date: lastAppointmentDate, type: 'Medication', title: `Prescription: ${item.name}`, details: `Dosage: ${item.dosage}, ${item.frequency}. Status: ${item.status}.`}));
        patient.medicalHistory?.forEach(item => allEvents.push({ date: new Date(item.date), type: 'Diagnosis', title: `Diagnosis: ${item.condition}`, details: item.notes }));

        const dateFiltered = dateRange === 'all' ? allEvents : allEvents.filter(event => event.date >= cutoffDate);
        const categoryFiltered = filterCategory === 'All' ? dateFiltered : dateFiltered.filter(event => event.type === filterCategory);

        return categoryFiltered.sort((a, b) => b.date.getTime() - a.date.getTime());

    }, [patient, dateRange, filterCategory]);
    
    const FilterButton: React.FC<{ onClick: () => void, isActive: boolean, children: React.ReactNode }> = ({ onClick, isActive, children }) => (
        <button 
            onClick={onClick}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                isActive 
                ? 'bg-highlight text-white shadow-sm' 
                : 'bg-slate-200/80 text-text-secondary hover:bg-slate-300'
            }`}
        >
            {children}
        </button>
    );

    return (
        <div className="animate-fadeIn bg-slate-50 p-6 rounded-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h4 className="font-semibold text-lg text-text-primary flex-shrink-0">Patient Timeline</h4>
                 <div className="w-full flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center space-x-2 p-1 bg-slate-100 rounded-full">
                        <FilterButton onClick={() => setDateRange('3m')} isActive={dateRange === '3m'}>3M</FilterButton>
                        <FilterButton onClick={() => setDateRange('6m')} isActive={dateRange === '6m'}>6M</FilterButton>
                        <FilterButton onClick={() => setDateRange('1y')} isActive={dateRange === '1y'}>1Y</FilterButton>
                        <FilterButton onClick={() => setDateRange('all')} isActive={dateRange === 'all'}>All</FilterButton>
                    </div>
                     <div className="flex-grow overflow-x-auto pb-2">
                        <div className="flex items-center space-x-2 p-1 bg-slate-100 rounded-full w-max">
                            {filterCategories.map(cat => (
                                <FilterButton key={cat} onClick={() => setFilterCategory(cat)} isActive={filterCategory === cat}>
                                    {categoryLabels[cat]}
                                </FilterButton>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {sortedAndFilteredEvents.length > 0 ? (
                 <div className="relative pl-8">
                    {sortedAndFilteredEvents.map((event, index) => {
                        const details = eventTypeDetails[event.type];
                        return (
                            <div key={index} className="relative pb-8">
                                {/* The connecting line (for all but the last item) */}
                                {index < sortedAndFilteredEvents.length - 1 && (
                                    <div className="absolute top-5 left-0 w-0.5 h-full bg-slate-200"></div>
                                )}
                                {/* The dot on the timeline */}
                                <div className="absolute top-2 left-0 -translate-x-1/2 w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center ring-4 ring-slate-50">
                                    <div className={`w-3 h-3 rounded-full ${details.color}`}></div>
                                </div>
                                
                                {/* The content card */}
                                <div className="ml-8 bg-white rounded-xl shadow-md border border-slate-200/80 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-highlight/30">
                                    <div className={`p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/50`}>
                                        <div className="flex items-center gap-3">
                                            <span className={`p-2 rounded-lg text-white ${details.color}`}>
                                                {details.icon}
                                            </span>
                                            <div>
                                                <p className="font-bold text-text-primary">{event.title}</p>
                                                <p className="text-xs text-text-secondary font-medium uppercase tracking-wider">{event.type}</p>
                                            </div>
                                        </div>
                                        <p className="text-xs font-semibold text-text-secondary flex-shrink-0 sm:ml-4">
                                            {event.date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </p>
                                    </div>
                                    <div className="p-3 sm:p-4 text-sm text-text-secondary">
                                        {event.details}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-16 text-text-secondary bg-white rounded-lg shadow-sm">
                    <p className="font-semibold">No events found for the selected filters.</p>
                </div>
            )}
        </div>
    );
};

export default Timeline;