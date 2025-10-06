import React, { useState, useMemo } from 'react';
import type { Alert, Patient } from '../types';

interface AlertsDashboardProps {
  alerts: Alert[];
  onUpdateStatus: (alertId: string, status: Alert['status']) => void;
  onViewPatient: (patient: Patient) => void;
}

type StatusFilter = 'All' | Alert['status'];

const statusStyles: Record<Alert['status'], { bg: string; text: string; ring: string; dot: string; border: string; }> = {
    New: { bg: 'bg-red-100', text: 'text-red-800', ring: 'ring-red-200', dot: 'bg-red-500', border: 'border-red-400' },
    Acknowledged: { bg: 'bg-blue-100', text: 'text-blue-800', ring: 'ring-blue-200', dot: 'bg-blue-500', border: 'border-blue-400' },
    Escalated: { bg: 'bg-yellow-100', text: 'text-yellow-800', ring: 'ring-yellow-200', dot: 'bg-yellow-500', border: 'border-yellow-400' },
    Resolved: { bg: 'bg-green-100', text: 'text-green-800', ring: 'ring-green-200', dot: 'bg-green-500', border: 'border-green-400' },
};

const AlertsDashboard: React.FC<AlertsDashboardProps> = ({ alerts, onUpdateStatus, onViewPatient }) => {
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
    
    const filteredAlerts = useMemo(() => {
        if (statusFilter === 'All') return alerts;
        return alerts.filter(alert => alert.status === statusFilter);
    }, [alerts, statusFilter]);
    
    const FilterButton: React.FC<{ filter: StatusFilter, label: string }> = ({ filter, label }) => (
         <button
            onClick={() => setStatusFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                statusFilter === filter 
                ? 'bg-highlight text-white shadow-md' 
                : 'bg-white text-text-secondary hover:bg-slate-100'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="w-full animate-fadeIn">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Critical Alerts Manager</h1>
                    <p className="text-text-secondary">View and respond to urgent patient alerts.</p>
                </div>
            </header>
            
            <div className="bg-white rounded-2xl shadow-md p-6">
                <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                     <h3 className="text-xl font-semibold text-text-primary">Active Alerts</h3>
                     <div className="flex items-center space-x-2 p-1 bg-slate-100 rounded-full">
                        <FilterButton filter="All" label="All" />
                        <FilterButton filter="New" label="New" />
                        <FilterButton filter="Acknowledged" label="Acknowledged" />
                        <FilterButton filter="Escalated" label="Escalated" />
                        <FilterButton filter="Resolved" label="Resolved" />
                     </div>
                </div>

                {filteredAlerts.length > 0 ? (
                    <div className="space-y-4">
                        {filteredAlerts.map(alert => (
                            <div key={alert.id} className={`p-4 rounded-xl border-l-4 ${statusStyles[alert.status].border} ${statusStyles[alert.status].bg} grid grid-cols-1 md:grid-cols-12 gap-4 items-center`}>
                                {/* Patient Info */}
                                <div className="md:col-span-3 flex items-center gap-3">
                                    <img src={alert.patient.avatar} alt={alert.patient.name} className="w-10 h-10 rounded-full"/>
                                    <div>
                                        <p className="font-bold text-text-primary">{alert.patient.name}</p>
                                        <p className="text-xs text-text-secondary">{alert.patient.age} y/o {alert.patient.gender}</p>
                                    </div>
                                </div>
                                
                                {/* Alert Details */}
                                <div className="md:col-span-3">
                                    <p className="font-semibold text-text-primary">{alert.vitalType}</p>
                                    <p className={`text-lg font-bold ${statusStyles[alert.status].text}`}>{alert.vitalValue}</p>
                                </div>
                                
                                 {/* Timestamp and Status */}
                                <div className="md:col-span-2">
                                     <p className="text-sm text-text-secondary">{alert.timestamp.toLocaleString()}</p>
                                     <span className={`inline-flex items-center gap-1.5 mt-1 px-2 py-0.5 text-xs font-semibold rounded-full ${statusStyles[alert.status].bg} ${statusStyles[alert.status].text} ring-1 ${statusStyles[alert.status].ring}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${statusStyles[alert.status].dot}`}></span>
                                        {alert.status}
                                     </span>
                                </div>

                                {/* Actions */}
                                <div className="md:col-span-4 flex flex-wrap items-center justify-end gap-2">
                                     <button onClick={() => onViewPatient(alert.patient)} className="px-3 py-1.5 text-sm bg-highlight text-white rounded-lg hover:brightness-110 transition">View Patient</button>
                                     {alert.status === 'New' && <button onClick={() => onUpdateStatus(alert.id, 'Acknowledged')} className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition">Acknowledge</button>}
                                     {alert.status === 'Acknowledged' && <button onClick={() => onUpdateStatus(alert.id, 'Escalated')} className="px-3 py-1.5 text-sm bg-yellow-400 text-yellow-900 rounded-lg hover:bg-yellow-500 transition">Escalate</button>}
                                     {alert.status !== 'Resolved' && <button onClick={() => onUpdateStatus(alert.id, 'Resolved')} className="px-3 py-1.5 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition">Resolve</button>}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-slate-50 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="mt-4 text-lg font-semibold text-text-primary">All Clear!</p>
                        <p className="text-text-secondary mt-1">No alerts match the current filter.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlertsDashboard;