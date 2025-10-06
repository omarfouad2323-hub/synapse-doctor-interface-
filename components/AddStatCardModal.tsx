import React from 'react';
import { availableMetrics } from '../constants';
import type { StatCardData } from '../types';

interface AddStatCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCard: (metricId: string) => void;
  currentCards: StatCardData[];
}

const AddStatCardModal: React.FC<AddStatCardModalProps> = ({ isOpen, onClose, onAddCard, currentCards }) => {
    
    if (!isOpen) return null;
    
    const currentMetricIds = new Set(currentCards.map(c => c.metricId));

    return (
        <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <header className="p-6 border-b border-slate-200 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-text-primary">Add Metric to Dashboard</h2>
                        <p className="text-sm text-text-secondary">Select a live metric to track.</p>
                    </div>
                     <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>
                
                <div className="flex-grow overflow-y-auto p-6 space-y-3">
                    {availableMetrics.map(metric => {
                        const isAdded = currentMetricIds.has(metric.metricId);

                        return (
                            <div key={metric.metricId} className={`p-4 rounded-lg flex items-center justify-between ${isAdded ? 'bg-slate-100' : 'bg-white border border-slate-200'}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg bg-gradient-to-br ${isAdded ? 'from-slate-200 to-slate-300' : 'from-highlight/80 to-highlight'}`}>
                                       {/* FIX: Cast metric.icon to React.ReactElement<any> to resolve props type issue with cloneElement */}
                                       {React.cloneElement(metric.icon as React.ReactElement<any>, { className: `w-5 h-5 ${isAdded ? 'text-slate-500' : 'text-white'}` })}
                                    </div>
                                    <div>
                                        <p className={`font-semibold ${isAdded ? 'text-text-secondary' : 'text-text-primary'}`}>{metric.title}</p>
                                        <p className="text-xs text-text-secondary">Live data from clinic records</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => onAddCard(metric.metricId)}
                                    disabled={isAdded}
                                    className="px-4 py-1.5 text-sm font-semibold rounded-md transition-all disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed bg-highlight/10 text-highlight hover:bg-highlight/20"
                                >
                                    {isAdded ? 'Added' : 'Add'}
                                </button>
                            </div>
                        )
                    })}
                </div>

                <footer className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-white border border-slate-300 text-text-primary rounded-md hover:bg-slate-100">Done</button>
                </footer>
            </div>
        </div>
    );
};

export default AddStatCardModal;