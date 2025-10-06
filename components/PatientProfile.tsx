import React, { useState } from 'react';
import type { Patient, StructuredNote } from '../types';
import InteractiveAnatomyModel from './InteractiveAnatomyModel';
import VitalsAndLabs from './VitalsAndLabs';
import ImagingViewer from './ImagingViewer';
import MedicalHistory from './MedicalHistory';
import Timeline from './Timeline';
import PatientReport from './PatientReport';
import AiClinicalSummary from './AiClinicalSummary';
import AiVoiceDictation from './AiVoiceDictation';
import AiReferralLetter from './AiReferralLetter';
import CollaborationSnapshot from './CollaborationSnapshot';
import { SidebarIcons, InfoIcons, ActionIcons, HistoryIcons } from '../constants';


type Tab = 'overview' | 'vitals' | 'imaging' | 'history' | 'appointments' | 'timeline';

interface PatientProfileProps {
    patient: Patient;
    onClose: () => void;
    onUpdateNotes: (patientId: number, notes: StructuredNote) => void;
    onOpenChat: (patient: Patient) => void;
}

const PatientProfile: React.FC<PatientProfileProps> = ({ patient, onClose, onUpdateNotes, onOpenChat }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isViewingReport, setIsViewingReport] = useState<boolean>(false);

  if (isViewingReport) {
    return <PatientReport patient={patient} onClose={() => setIsViewingReport(false)} />;
  }

  const TabButton: React.FC<{ tabId: Tab; label: string }> = ({ tabId, label }) => (
    <button
      onClick={() => setActiveTab(tabId)}
      className={`px-5 py-2.5 text-sm font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-highlight/50 focus:ring-offset-2 ${
        activeTab === tabId
          ? 'bg-white text-highlight shadow-md'
          : 'text-text-secondary hover:bg-white/70 hover:text-text-primary'
      }`}
    >
      {label}
    </button>
  );

  const SectionHeader: React.FC<{ title: string; icon?: React.ReactNode }> = ({ title, icon }) => (
    <div className="border-l-4 border-highlight pl-3 mb-4 flex items-center gap-2">
        {icon}
        <h4 className="font-semibold text-lg text-text-primary">{title}</h4>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        const statusStyles: Record<Patient['treatmentStatus'], string> = {
            Stable: 'bg-green-100 text-green-800 ring-green-200',
            Active: 'bg-blue-100 text-blue-800 ring-blue-200',
            Critical: 'bg-red-100 text-red-800 ring-red-200',
        };

        const KeyInfoCard: React.FC<{ label: string; value: React.ReactNode; icon: React.ReactNode }> = ({ label, value, icon }) => (
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 flex items-center gap-4 transition-transform duration-300 hover:-translate-y-1">
                <div className="p-3 bg-highlight/10 text-highlight rounded-lg">
                   {icon}
                </div>
                <div>
                    <p className="text-sm text-text-secondary">{label}</p>
                    <div className="font-bold text-text-primary text-lg mt-1">{value}</div>
                </div>
            </div>
        );

        return (
          <div className="space-y-8 animate-fadeIn">
             {/* Key Info Section */}
            <div>
                <SectionHeader title="Key Information" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <KeyInfoCard label="Age & Gender" value={`${patient.age} / ${patient.gender.charAt(0)}`} icon={<InfoIcons.User className="w-6 h-6"/>} />
                    <KeyInfoCard label="Primary Condition" value={patient.chronicConditions[0]} icon={<HistoryIcons.Condition className="w-6 h-6"/>} />
                    <KeyInfoCard label="Blood Type" value={patient.bloodType} icon={<InfoIcons.Blood className="w-6 h-6"/>} />
                    <KeyInfoCard label="Status" value={<span className={`px-2.5 py-1 text-sm font-semibold rounded-full ring-1 ${statusStyles[patient.treatmentStatus]}`}>{patient.treatmentStatus}</span>} icon={<InfoIcons.Shield className="w-6 h-6"/>} />
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <AiClinicalSummary patient={patient} />
              <AiVoiceDictation patient={patient} onSave={(notes) => onUpdateNotes(patient.id, notes)} />
              <AiReferralLetter patient={patient} />
            </div>

            <div>
                <SectionHeader title="Collaboration Snapshot" icon={<SidebarIcons.Patients className="w-5 h-5 text-highlight"/>} />
                <CollaborationSnapshot collaborators={patient.collaborators} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-5">
                    <SectionHeader title="Anatomical Overview"/>
                    {patient.anatomyData && patient.anatomyData.length > 0 ? (
                        <InteractiveAnatomyModel data={patient.anatomyData} />
                    ) : (
                        <div className="text-center py-10 bg-white rounded-xl shadow-sm border border-slate-200/80 h-full flex flex-col justify-center items-center">
                            <InfoIcons.Allergy className="w-12 h-12 text-slate-300 mb-4" />
                            <p className="text-text-secondary">No anatomy data available for this patient.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Contact Info Grid */}
            <div>
                <SectionHeader title="Contact Information" />
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-start gap-4">
                        <InfoIcons.Phone className="w-5 h-5 text-highlight flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs text-text-secondary">Phone</p>
                            <p className="text-sm font-medium text-text-primary">{patient.contact.phone}</p>
                        </div>
                    </div>
                      <div className="flex items-start gap-4">
                        <InfoIcons.Email className="w-5 h-5 text-highlight flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs text-text-secondary">Email</p>
                            <p className="text-sm font-medium text-text-primary">{patient.contact.email}</p>
                        </div>
                    </div>
                      <div className="flex items-start gap-4">
                        <InfoIcons.Address className="w-5 h-5 text-highlight flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs text-text-secondary">Address</p>
                            <p className="text-sm font-medium text-text-primary">{patient.contact.address}</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        );
      case 'vitals':
        return <VitalsAndLabs patient={patient} />;
      case 'timeline':
        return <Timeline patient={patient} />;
      case 'imaging':
        return <ImagingViewer patient={patient} />;
      case 'history':
        return <MedicalHistory patient={patient} />;
      case 'appointments':
        return (
             <div className="animate-fadeIn">
                <SectionHeader title="Appointment History" />
                <ul className="space-y-3 text-sm">
                    {patient.appointments.map((item, index) => (
                    <li key={index} className="p-4 bg-white rounded-xl shadow-sm border border-slate-200/80">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-semibold">{item.reason}</p>
                                <p className="text-text-secondary text-xs">with {item.doctor}</p>
                            </div>
                            <span className="text-xs font-medium text-text-secondary">{item.date}</span>
                        </div>
                         {item.notes && <p className="text-text-secondary mt-2 pt-2 border-t border-slate-200">{item.notes}</p>}
                    </li>
                    ))}
                </ul>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full animate-fadeIn">
      {/* Page Header with Back Button */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{patient.name}'s Profile</h1>
          <p className="text-text-secondary">Viewing detailed patient record</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setIsViewingReport(true)} className="flex items-center gap-2 px-4 py-2 bg-highlight text-white shadow-sm rounded-full hover:brightness-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-highlight/50">
              <ActionIcons.Export className="w-5 h-5" />
              <span>Export Report</span>
          </button>
          <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-white shadow-sm rounded-full text-text-primary hover:bg-slate-100 hover:shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-highlight/50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>

      {/* Profile Content Card */}
      <div className="bg-white rounded-2xl shadow-xl w-full flex flex-col">
        {/* Profile Header (inside the card) */}
        <div className="p-6 border-b border-slate-200 flex flex-wrap justify-between items-start gap-4 bg-gradient-to-r from-white to-slate-50">
          <div className="flex items-center gap-5">
            <img src={patient.avatar} alt={patient.name} className="w-20 h-20 rounded-full object-cover border-4 border-highlight/50" />
            <div>
              <h2 className="text-3xl font-extrabold text-text-primary">{patient.name}</h2>
              <p className="text-text-secondary">{patient.age} y/o {patient.gender} • {patient.country}</p>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <nav className="border-b border-slate-200 p-2 bg-slate-100/80 flex-shrink-0 flex-wrap flex items-center gap-2">
          <TabButton tabId="overview" label="Overview" />
          <TabButton tabId="vitals" label="Vitals & Labs" />
          <TabButton tabId="timeline" label="Timeline" />
          <TabButton tabId="imaging" label="Imaging" />
          <TabButton tabId="history" label="Medical History" />
          <TabButton tabId="appointments" label="Appointments" />
        </nav>

        {/* Content */}
        <div className="p-6 bg-gray-50">
            {renderContent()}
        </div>
      </div>
      
      {/* AI Chat Assistant */}
      <button
        onClick={() => onOpenChat(patient)}
        className="fixed bottom-8 right-8 bg-highlight text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform transition-transform duration-300 hover:scale-110"
        aria-label="Open AI Chat Assistant"
      >
        <ActionIcons.Chat className="w-8 h-8"/>
      </button>

    </div>
  );
};

export default PatientProfile;