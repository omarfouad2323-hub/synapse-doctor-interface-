
import React from 'react';
import type { Patient } from '../types';
import { ActionIcons, InfoIcons, HistoryIcons, AnatomyIcons } from '../constants';

const PatientReport: React.FC<{ patient: Patient; onClose: () => void }> = ({ patient, onClose }) => {

    const handlePrint = () => {
        window.print();
    };
    
    // Helper components for layout
    const Section: React.FC<{ title: string; children: React.ReactNode; icon?: React.ReactNode }> = ({ title, children, icon }) => (
        <div className="mb-6 break-inside-avoid">
            <div className="flex items-center gap-2 border-b-2 border-highlight/50 pb-2 mb-3">
                {icon && <span className="text-highlight">{icon}</span>}
                <h2 className="text-xl font-semibold text-text-primary">{title}</h2>
            </div>
            {children}
        </div>
    );
    
    const InfoItem: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
        <div>
            <p className="text-xs text-text-secondary uppercase tracking-wider">{label}</p>
            <p className="font-medium text-text-primary">{value}</p>
        </div>
    );

    const Table: React.FC<{ headers: string[], children: React.ReactNode }> = ({ headers, children }) => (
        <table className="w-full text-sm text-left border-collapse">
            <thead>
                <tr className="border-b-2 border-slate-300">
                    {headers.map(h => <th key={h} className="px-2 py-2 text-xs text-text-secondary uppercase font-semibold">{h}</th>)}
                </tr>
            </thead>
            <tbody>
                {children}
            </tbody>
        </table>
    );
    
    const latestVitals = patient.vitals?.[patient.vitals.length - 1];

    return (
        <div className="w-full animate-fadeIn">
            {/* Custom styles for printing */}
            <style>{`
                @media print {
                    body {
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                    .no-print {
                        display: none !important;
                    }
                    .print-container {
                        box-shadow: none !important;
                        border: none !important;
                        padding: 0 !important;
                        margin: 0 !important;
                        max-width: 100% !important;
                    }
                    html, body {
                        background-color: #fff !important;
                    }
                }
            `}</style>

            {/* Header with actions */}
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4 no-print">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Patient Report</h1>
                    <p className="text-text-secondary">Formatted summary for {patient.name}</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-highlight text-white shadow-sm rounded-full hover:brightness-110 transition-all">
                        <ActionIcons.Print className="w-5 h-5"/>
                        <span>Print / Save as PDF</span>
                    </button>
                    <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-white shadow-sm rounded-full text-text-primary hover:bg-slate-100 transition-all">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        <span>Close</span>
                    </button>
                </div>
            </div>

            {/* Printable Content */}
            <div className="print-container bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-slate-200">
                <header className="flex justify-between items-start mb-8 pb-4 border-b">
                    <div>
                        <h1 className="text-3xl font-bold text-text-primary">{patient.name}</h1>
                        <p className="text-text-secondary">Medical Summary Report</p>
                    </div>
                    <div className="text-right text-sm text-text-secondary">
                        <p>Generated on:</p>
                        <p>{new Date().toLocaleDateString()}</p>
                    </div>
                </header>

                <main>
                    <Section title="Patient Information" icon={<InfoIcons.Address className="w-5 h-5"/>}>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <InfoItem label="Age" value={patient.age} />
                            <InfoItem label="Gender" value={patient.gender} />
                            <InfoItem label="Blood Type" value={patient.bloodType} />
                            <InfoItem label="Country" value={patient.country} />
                            <InfoItem label="Phone" value={patient.contact.phone} />
                            <InfoItem label="Email" value={patient.contact.email} />
                            <div className="col-span-2">
                               <InfoItem label="Address" value={patient.contact.address} />
                            </div>
                        </div>
                    </Section>

                    <Section title="Medical Summary" icon={<HistoryIcons.Condition className="w-5 h-5"/>}>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                            <div>
                                <h3 className="font-semibold mb-2">Chronic Conditions</h3>
                                <ul className="list-disc list-inside text-sm space-y-1">
                                    {patient.chronicConditions.map((c, i) => <li key={i}>{c}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h3 className="font-semibold mb-2">Allergies</h3>
                                <ul className="list-disc list-inside text-sm space-y-1">
                                    {patient.allergies.length > 0 && patient.allergies[0] !== 'None' ? patient.allergies.map((a, i) => <li key={i}>{a}</li>) : <li>No known allergies</li>}
                                </ul>
                            </div>
                        </div>
                    </Section>
                    
                    <Section title="Medications" icon={<HistoryIcons.Medication className="w-5 h-5"/>}>
                        <h3 className="font-semibold mb-2 text-base">Current Medications</h3>
                        {patient.medications.filter(m => m.status === 'current').length > 0 ? (
                            <Table headers={['Medication', 'Dosage', 'Frequency']}>
                                {patient.medications.filter(m => m.status === 'current').map((med, i) => (
                                    <tr key={i} className="border-b border-slate-200 last:border-none">
                                        <td className="px-2 py-2 font-medium">{med.name}</td>
                                        <td className="px-2 py-2">{med.dosage}</td>
                                        <td className="px-2 py-2">{med.frequency}</td>
                                    </tr>
                                ))}
                            </Table>
                        ) : <p className="text-sm text-text-secondary">None</p>}
                    </Section>

                    <Section title="Procedures & Hospitalizations" icon={<HistoryIcons.Surgery className="w-5 h-5"/>}>
                         <h3 className="font-semibold mb-2 text-base">Surgical History</h3>
                         {patient.surgeries.length > 0 ? (
                            <Table headers={['Date', 'Procedure', 'Notes']}>
                                {patient.surgeries.map((s, i) => (
                                    <tr key={i} className="border-b border-slate-200 last:border-none">
                                        <td className="px-2 py-2">{s.date}</td>
                                        <td className="px-2 py-2 font-medium">{s.procedure}</td>
                                        <td className="px-2 py-2">{s.notes || '-'}</td>
                                    </tr>
                                ))}
                            </Table>
                         ) : <p className="text-sm text-text-secondary">No surgical history on record.</p>}
                         <h3 className="font-semibold mb-2 text-base mt-4">Hospitalization History</h3>
                         {patient.hospitalizations.length > 0 ? (
                            <Table headers={['Date', 'Reason', 'Duration']}>
                                 {patient.hospitalizations.map((h, i) => (
                                    <tr key={i} className="border-b border-slate-200 last:border-none">
                                        <td className="px-2 py-2">{h.date}</td>
                                        <td className="px-2 py-2 font-medium">{h.reason}</td>
                                        <td className="px-2 py-2">{h.duration}</td>
                                    </tr>
                                ))}
                            </Table>
                         ) : <p className="text-sm text-text-secondary">No hospitalization history on record.</p>}
                    </Section>

                    <Section title="Recent Vitals & Labs" icon={<InfoIcons.Blood className="w-5 h-5"/>}>
                       {latestVitals && (
                           <div className="mb-4">
                                <h3 className="font-semibold mb-2 text-base">Latest Vitals ({new Date(latestVitals.date).toLocaleDateString()})</h3>
                                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                                    <p><b>BP:</b> {latestVitals.bp.systolic}/{latestVitals.bp.diastolic} mmHg</p>
                                    <p><b>Glucose:</b> {latestVitals.glucose} mg/dL</p>
                                    <p><b>Heart Rate:</b> {latestVitals.hr} bpm</p>
                                    <p><b>O2 Sat:</b> {latestVitals.o2}%</p>
                                </div>
                           </div>
                       )}
                       <div>
                           <h3 className="font-semibold mb-2 text-base">Recent Lab Results</h3>
                            {patient.labResults.length > 0 ? (
                                <Table headers={['Test Name', 'Latest Value', 'Date', 'Normal Range']}>
                                    {patient.labResults.map(lab => {
                                        const latestResult = lab.history[lab.history.length - 1];
                                        return (
                                            <tr key={lab.name} className="border-b border-slate-200 last:border-none">
                                                <td className="px-2 py-2 font-medium">{lab.name}</td>
                                                <td className="px-2 py-2">{latestResult.value} {lab.unit}</td>
                                                <td className="px-2 py-2">{new Date(latestResult.date).toLocaleDateString()}</td>
                                                <td className="px-2 py-2">{lab.normalRange.min} - {lab.normalRange.max} {lab.unit}</td>
                                            </tr>
                                        )
                                    })}
                                </Table>
                            ) : <p className="text-sm text-text-secondary">No lab results on record.</p>}
                       </div>
                    </Section>

                    <Section title="Imaging Studies" icon={<AnatomyIcons.Imaging className="w-5 h-5"/>}>
                         {patient.imagingStudies && patient.imagingStudies.length > 0 ? (
                            <div className="space-y-4">
                                {patient.imagingStudies.map(study => (
                                    <div key={study.id} className="p-3 border rounded-lg bg-slate-50/50">
                                        <h4 className="font-semibold">{study.type} of {study.bodyPart} ({new Date(study.date).toLocaleDateString()})</h4>
                                        <p className="text-sm mt-1"><b>Impression:</b> {study.radiologistReport.split('IMPRESSION:')[1]?.trim() || 'See full report.'}</p>
                                    </div>
                                ))}
                            </div>
                         ) : <p className="text-sm text-text-secondary">No imaging studies on record.</p>}
                    </Section>
                </main>
            </div>
        </div>
    );
};

export default PatientReport;