import React, { useMemo } from 'react';
import type { Patient, Medication } from '../types';
import CollapsibleSection from './CollapsibleSection';
import { HistoryIcons } from '../constants';

const MedicalHistory: React.FC<{ patient: Patient }> = ({ patient }) => {

    const { currentMeds, pastMeds } = useMemo(() => {
        const currentMeds: Medication[] = [];
        const pastMeds: Medication[] = [];
        patient.medications.forEach(med => {
            if (med.status === 'current') {
                currentMeds.push(med);
            } else {
                pastMeds.push(med);
            }
        });
        return { currentMeds, pastMeds };
    }, [patient.medications]);

    const Table: React.FC<{ headers: string[], children: React.ReactNode }> = ({ headers, children }) => (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-text-secondary uppercase bg-slate-100">
                    <tr>
                        {headers.map(h => <th key={h} className="px-4 py-2">{h}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {children}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="space-y-4 animate-fadeIn">
            <CollapsibleSection title="Chronic Conditions" icon={<HistoryIcons.Condition className="w-5 h-5"/>} defaultOpen>
                {patient.chronicConditions.length > 0 ? (
                    <ul className="list-disc list-inside text-text-primary space-y-1">
                       {patient.chronicConditions.map((condition, index) => <li key={index}>{condition}</li>)}
                    </ul>
                ) : <p className="text-text-secondary text-sm">No chronic conditions on record.</p>}
            </CollapsibleSection>

            <CollapsibleSection title="Allergies" icon={<HistoryIcons.Allergy className="w-5 h-5"/>} defaultOpen>
                {patient.allergies.length > 0 && patient.allergies[0] !== 'None' ? (
                     <div className="flex flex-wrap gap-2">
                        {patient.allergies.map((allergy, index) => (
                            <span key={index} className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5">
                                <HistoryIcons.Allergy className="w-4 h-4" />
                                {allergy}
                            </span>
                        ))}
                    </div>
                ) : <p className="text-text-secondary text-sm">No known allergies.</p>}
            </CollapsibleSection>

            <CollapsibleSection title="Surgical History" icon={<HistoryIcons.Surgery className="w-5 h-5"/>}>
                {patient.surgeries.length > 0 ? (
                    <Table headers={['Date', 'Procedure', 'Notes']}>
                        {patient.surgeries.map((item, index) => (
                             <tr key={index} className="border-b last:border-b-0 border-slate-100">
                                <td className="px-4 py-3">{item.date}</td>
                                <td className="px-4 py-3 font-medium">{item.procedure}</td>
                                <td className="px-4 py-3 text-text-secondary">{item.notes || '-'}</td>
                            </tr>
                        ))}
                    </Table>
                ) : <p className="text-text-secondary text-sm">No surgical history on record.</p>}
            </CollapsibleSection>

             <CollapsibleSection title="Hospitalization History" icon={<HistoryIcons.Hospitalization className="w-5 h-5"/>}>
                 {patient.hospitalizations.length > 0 ? (
                    <Table headers={['Date', 'Reason for Admission', 'Duration', 'Notes']}>
                        {patient.hospitalizations.map((item, index) => (
                             <tr key={index} className="border-b last:border-b-0 border-slate-100">
                                <td className="px-4 py-3">{item.date}</td>
                                <td className="px-4 py-3 font-medium">{item.reason}</td>
                                <td className="px-4 py-3">{item.duration}</td>
                                <td className="px-4 py-3 text-text-secondary">{item.notes || '-'}</td>
                            </tr>
                        ))}
                    </Table>
                ) : <p className="text-text-secondary text-sm">No hospitalization history on record.</p>}
            </CollapsibleSection>

            <CollapsibleSection title="Medication History" icon={<HistoryIcons.Medication className="w-5 h-5"/>} defaultOpen>
                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-text-primary mb-2">Current Medications</h4>
                        {currentMeds.length > 0 ? (
                            <Table headers={['Medication', 'Dosage', 'Frequency']}>
                                {currentMeds.map((med, index) => (
                                    <tr key={index} className="border-b last:border-b-0 border-slate-100">
                                        <td className="px-4 py-3 font-medium">{med.name}</td>
                                        <td className="px-4 py-3">{med.dosage}</td>
                                        <td className="px-4 py-3">{med.frequency}</td>
                                    </tr>
                                ))}
                            </Table>
                        ) : <p className="text-text-secondary text-sm">No current medications.</p>}
                    </div>
                     <div>
                        <h4 className="font-semibold text-text-primary mb-2">Past Medications</h4>
                        {pastMeds.length > 0 ? (
                             <Table headers={['Medication', 'Dosage', 'Frequency']}>
                                {pastMeds.map((med, index) => (
                                     <tr key={index} className="border-b last:border-b-0 border-slate-100">
                                        <td className="px-4 py-3 font-medium text-text-secondary">{med.name}</td>
                                        <td className="px-4 py-3 text-text-secondary">{med.dosage}</td>
                                        <td className="px-4 py-3 text-text-secondary">{med.frequency}</td>
                                    </tr>
                                ))}
                            </Table>
                        ) : <p className="text-text-secondary text-sm">No past medications on record.</p>}
                    </div>
                </div>
            </CollapsibleSection>
        </div>
    );
};

export default MedicalHistory;
