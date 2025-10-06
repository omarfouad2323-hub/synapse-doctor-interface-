import React from 'react';
import type { Collaborator } from '../types';
import { ProfileIcons, ActionIcons } from '../constants';

interface CollaborationSnapshotProps {
  collaborators?: Collaborator[];
}

const CollaborationSnapshot: React.FC<CollaborationSnapshotProps> = ({ collaborators }) => {
    if (!collaborators || collaborators.length === 0) {
        return (
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-200/80">
                <div className="mx-auto w-16 h-16 rounded-full bg-highlight/10 flex items-center justify-center mb-4">
                    <ProfileIcons.User className="w-8 h-8 text-highlight" />
                </div>
                <p className="text-text-primary font-semibold">Primary Provider</p>
                <p className="text-text-secondary text-sm">Dr. El-Masry is the sole provider managing this patient's care.</p>
                <button className="mt-4 px-4 py-2 text-sm font-semibold bg-slate-100 text-text-primary rounded-full hover:bg-slate-200 transition-colors">
                    Add Collaborator
                </button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collaborators.map(collaborator => {
                const latestIntervention = collaborator.interventions?.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
                return (
                    <div key={collaborator.id} className="bg-white rounded-2xl shadow-sm border border-slate-200/80 flex flex-col transition-all duration-300 hover:shadow-lg hover:border-highlight/50 hover:-translate-y-1">
                        <div className="p-5 flex items-center gap-4">
                            <img src={collaborator.avatar} alt={collaborator.name} className="w-14 h-14 rounded-full flex-shrink-0" />
                            <div className="flex-grow">
                                <h5 className="font-bold text-text-primary">{collaborator.name}</h5>
                                <p className="text-sm text-text-secondary">{collaborator.specialty}</p>
                            </div>
                             <button className="p-2.5 rounded-full text-text-secondary bg-slate-100 hover:bg-highlight hover:text-white transition-colors flex-shrink-0">
                                <ActionIcons.Chat className="w-5 h-5"/>
                            </button>
                        </div>
                        {latestIntervention && (
                            <div className="border-t border-slate-200/80 mt-auto">
                               <div className="p-5 bg-slate-50/70 rounded-b-2xl">
                                    <div className="flex justify-between items-center mb-2">
                                        <h6 className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                                            <ActionIcons.ClipboardList className="w-4 h-4 text-highlight"/>
                                            LATEST UPDATE
                                        </h6>
                                        <p className="text-xs font-medium text-text-secondary">
                                            {new Date(latestIntervention.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <p className="text-sm text-text-primary">
                                        {latestIntervention.note}
                                    </p>
                               </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default CollaborationSnapshot;