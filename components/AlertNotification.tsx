
import React from 'react';
import type { Alert, Patient } from '../types';

interface AlertNotificationProps {
  alert: Alert;
  onDismiss: () => void;
  onViewPatient: (patient: Patient) => void;
}

const AlertNotification: React.FC<AlertNotificationProps> = ({ alert, onDismiss, onViewPatient }) => {
  return (
    <div className="relative w-96 bg-white rounded-2xl shadow-2xl border-l-8 border-red-500 animate-fadeIn overflow-hidden">
        <div className="p-4">
             <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <div>
                    <h4 className="font-bold text-red-600 text-lg">Critical Alert</h4>
                    <p className="text-sm text-text-primary font-semibold mt-1">
                        {alert.patient.name} - {alert.vitalType}: <span className="font-bold">{alert.vitalValue}</span>
                    </p>
                    <p className="text-xs text-text-secondary">
                        {alert.timestamp.toLocaleTimeString()}
                    </p>
                </div>
                <button onClick={onDismiss} className="absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-600 rounded-full" aria-label="Dismiss Alert">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
             <div className="mt-4 flex gap-2">
                <button 
                    onClick={() => onViewPatient(alert.patient)}
                    className="w-full px-4 py-2 bg-highlight text-white text-sm font-semibold rounded-lg hover:brightness-110 transition-all"
                >
                    View Patient
                </button>
                <button 
                    onClick={onDismiss}
                    className="w-full px-4 py-2 bg-slate-200 text-text-secondary text-sm font-semibold rounded-lg hover:bg-slate-300 transition-all"
                >
                    Dismiss
                </button>
            </div>
        </div>
        <div className="h-1.5 bg-red-200">
            <div className="bg-red-400 h-full w-full" style={{ animation: 'progress 7s linear' }}></div>
        </div>
        <style>{`
            @keyframes progress {
                from { width: 100%; }
                to { width: 0%; }
            }
        `}</style>
    </div>
  );
};

export default AlertNotification;
