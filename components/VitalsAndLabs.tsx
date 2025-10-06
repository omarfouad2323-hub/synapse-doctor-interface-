import React from 'react';
import type { Patient } from '../types';
import VitalsLabChart from './VitalsLabChart';
import { VitalsIcons } from '../constants';

// Helper function to check if a vital is in the abnormal range
const isAbnormal = (type: string, value: any): boolean => {
    switch(type) {
        case 'bp':
            return value.systolic > 129 || value.diastolic > 79;
        case 'glucose':
            // Fasting glucose range
            return value < 70 || value > 100;
        case 'hr':
            return value < 60 || value > 100;
        case 'o2':
            return value < 95;
        default:
            return false;
    }
}

const VitalCard: React.FC<{ label: string, value: string, unit: string, icon: React.ReactNode, isAbnormal: boolean }> = ({ label, value, unit, icon, isAbnormal }) => (
    <div className={`p-4 rounded-xl flex items-center gap-4 transition-all shadow-sm ${isAbnormal ? 'bg-red-50' : 'bg-slate-50'}`}>
        <div className={`p-3 rounded-lg ${isAbnormal ? 'bg-red-100 text-red-600' : 'bg-highlight/10 text-highlight'}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-text-secondary">{label}</p>
            <p className={`font-bold text-xl ${isAbnormal ? 'text-red-600' : 'text-text-primary'}`}>
                {value} <span className="text-sm font-normal text-text-secondary">{unit}</span>
            </p>
        </div>
    </div>
);

const VitalsAndLabs: React.FC<{ patient: Patient }> = ({ patient }) => {
    const latestVitals = patient.vitals?.[patient.vitals.length - 1];

    if (!latestVitals && (!patient.labResults || patient.labResults.length === 0)) {
        return <div className="text-center py-10 text-text-secondary">No vitals or lab data available for this patient.</div>
    }

    return (
        <div className="space-y-8 animate-fadeIn">
            {latestVitals && (
                <div>
                    <h4 className="font-semibold text-lg text-text-primary mb-4">
                        Latest Vitals <span className="text-sm font-normal text-text-secondary">({new Date(latestVitals.date).toLocaleDateString()})</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <VitalCard label="Blood Pressure" value={`${latestVitals.bp.systolic}/${latestVitals.bp.diastolic}`} unit="mmHg" icon={<VitalsIcons.BP className="w-6 h-6"/>} isAbnormal={isAbnormal('bp', latestVitals.bp)} />
                        <VitalCard label="Glucose" value={String(latestVitals.glucose)} unit="mg/dL" icon={<VitalsIcons.Glucose className="w-6 h-6"/>} isAbnormal={isAbnormal('glucose', latestVitals.glucose)} />
                        <VitalCard label="Heart Rate" value={String(latestVitals.hr)} unit="bpm" icon={<VitalsIcons.Heart className="w-6 h-6"/>} isAbnormal={isAbnormal('hr', latestVitals.hr)} />
                        <VitalCard label="O2 Saturation" value={String(latestVitals.o2)} unit="%" icon={<VitalsIcons.O2 className="w-6 h-6"/>} isAbnormal={isAbnormal('o2', latestVitals.o2)} />
                    </div>
                </div>
            )}

            {patient.labResults && patient.labResults.length > 0 && (
                 <div>
                    <h4 className="font-semibold text-lg text-text-primary mb-4">Lab Results Over Time</h4>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                       {patient.labResults.map(lab => (
                           <div key={lab.name} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                               <div className="flex justify-between items-center mb-2">
                                    <h5 className="font-semibold text-text-primary">{lab.name}</h5>
                                    <span className="text-xs text-text-secondary">Normal: {lab.normalRange.min}-{lab.normalRange.max} {lab.unit}</span>
                               </div>
                               <VitalsLabChart labResult={lab} />
                           </div>
                       ))}
                    </div>
                 </div>
            )}
        </div>
    );
};

export default VitalsAndLabs;