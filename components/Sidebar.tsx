import React, { useState } from 'react';
import { SidebarIcons, ProfileIcons } from '../constants';
import ShareLinkModal from './ShareLinkModal';

type View = 'dashboard' | 'alerts' | 'messages' | 'appointments' | 'patients' | 'analytics' | 'profile' | 'booking';

interface SidebarProps {
  activeView: View;
  onNavigate: (view: View) => void;
  doctorStatus: 'online' | 'offline';
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate, doctorStatus }) => {
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);

    const NavItem: React.FC<{ view: View; label: string; icon: React.ReactNode }> = ({ view, label, icon }) => (
        <li>
            <a
                href="#"
                onClick={(e) => { e.preventDefault(); onNavigate(view); }}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                    activeView === view
                        ? 'bg-highlight text-white shadow-md'
                        : 'text-text-secondary dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 hover:text-text-primary dark:hover:text-white'
                }`}
            >
                {icon}
                <span className="font-semibold">{label}</span>
            </a>
        </li>
    );

    return (
        <>
            <aside className="w-72 bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg border-r border-white/30 dark:border-slate-700/30 flex flex-col p-4">
                <div className="flex items-center gap-3 p-4 mb-6">
                    <SidebarIcons.Logo className="w-10 h-10 text-highlight" />
                    <div>
                        <h1 className="text-xl font-bold text-text-primary dark:text-slate-100">SYNAPSE</h1>
                        <p className="text-xs text-text-secondary dark:text-slate-400">Clinical Intelligence Platform</p>
                    </div>
                </div>

                <nav className="flex-grow">
                    <ul className="space-y-2">
                        <NavItem view="dashboard" label="Dashboard" icon={<SidebarIcons.Dashboard className="w-6 h-6" />} />
                        <NavItem view="alerts" label="Alerts" icon={<SidebarIcons.Alerts className="w-6 h-6" />} />
                        <NavItem view="messages" label="Messages" icon={<SidebarIcons.Messages className="w-6 h-6" />} />
                        <NavItem view="appointments" label="Appointments" icon={<SidebarIcons.Calendar className="w-6 h-6" />} />
                        <NavItem view="patients" label="Patients" icon={<SidebarIcons.Patients className="w-6 h-6" />} />
                        <NavItem view="analytics" label="Analytics" icon={<SidebarIcons.Analytics className="w-6 h-6" />} />
                    </ul>
                </nav>
                
                <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                     <button 
                        onClick={() => setIsShareModalOpen(true)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 text-text-secondary dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 hover:text-text-primary dark:hover:text-white"
                    >
                        <ProfileIcons.Share className="w-6 h-6" />
                        <span className="font-semibold">Share Clinic Link</span>
                    </button>
                    <div
                        className="flex items-center gap-4 p-3 mt-2 rounded-xl bg-slate-100/80 dark:bg-slate-700/80 cursor-pointer"
                        onClick={() => onNavigate('profile')}
                    >
                        <div className="relative">
                            <img src="https://i.pravatar.cc/80?u=ahmedelmasry" alt="Dr. Ahmed El-Masry" className="w-12 h-12 rounded-full" />
                            <span className={`absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full ring-2 ring-slate-100 dark:ring-slate-700 ${
                                doctorStatus === 'online' ? 'bg-green-500' : 'bg-slate-400'
                            }`}></span>
                        </div>
                        <div>
                            <p className="font-bold text-text-primary dark:text-slate-100">Dr. Ahmed El-Masry</p>
                            <p className="text-sm text-text-secondary dark:text-slate-400">Cardiologist</p>
                        </div>
                        <ProfileIcons.ChevronRight className="w-5 h-5 ml-auto text-text-secondary dark:text-slate-400" />
                    </div>
                </div>
            </aside>
            <ShareLinkModal 
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                onPreview={() => onNavigate('booking')}
            />
        </>
    );
};

export default Sidebar;