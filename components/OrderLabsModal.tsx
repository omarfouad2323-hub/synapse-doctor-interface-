import React, { useState, useMemo, useEffect } from 'react';
import { patientData, availableLabTests } from '../constants';
import type { LabTest } from '../types';

interface OrderLabsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (order: any) => void;
  initialSelectedTests?: Set<string>;
  initialPatientId?: string;
}

const OrderLabsModal: React.FC<OrderLabsModalProps> = ({ isOpen, onClose, onSubmit, initialSelectedTests = new Set(), initialPatientId = '' }) => {
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [selectedTests, setSelectedTests] = useState<Set<string>>(new Set());
  const [urgency, setUrgency] = useState<'Routine' | 'STAT'>('Routine');
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
        setSelectedTests(initialSelectedTests);
        setSelectedPatientId(initialPatientId);
    } else {
        // Reset form when modal is closed
        setSelectedPatientId('');
        setSelectedTests(new Set());
        setUrgency('Routine');
        setNotes('');
    }
  }, [isOpen, initialSelectedTests, initialPatientId]);


  const groupedLabTests = useMemo(() => {
    return availableLabTests.reduce((acc, test) => {
      (acc[test.category] = acc[test.category] || []).push(test);
      return acc;
    }, {} as Record<string, LabTest[]>);
  }, []);

  const handleTestSelection = (testId: string) => {
    setSelectedTests(prev => {
      const newSet = new Set(prev);
      if (newSet.has(testId)) {
        newSet.delete(testId);
      } else {
        newSet.add(testId);
      }
      return newSet;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || selectedTests.size === 0) {
        alert("Please select a patient and at least one test.");
        return;
    }
    onSubmit({
        patientId: selectedPatientId,
        testIds: Array.from(selectedTests),
        urgency,
        notes,
    });
  };

  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
        onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-6 border-b border-slate-200">
            <h2 className="text-2xl font-bold text-text-primary">Create New Lab Order</h2>
            <p className="text-sm text-text-secondary">Select patient, tests, and urgency.</p>
        </header>
        
        <form id="lab-order-form" onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
            <div className="p-6 space-y-6">
                {/* Patient Selection */}
                <div>
                    <label htmlFor="patient-select" className="block text-sm font-medium text-text-primary mb-2">Patient</label>
                    <select
                        id="patient-select"
                        value={selectedPatientId}
                        onChange={e => setSelectedPatientId(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"
                    >
                        <option value="" disabled>-- Select a Patient --</option>
                        {patientData.map(p => <option key={p.id} value={p.id}>{p.name} (ID: {p.id})</option>)}
                    </select>
                </div>

                {/* Lab Tests Selection */}
                <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Available Lab Tests</label>
                    <div className="space-y-4">
                        {Object.keys(groupedLabTests).map((category) => (
                            <div key={category}>
                                <h4 className="font-semibold text-text-primary text-sm mb-2">{category}</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {groupedLabTests[category].map(test => (
                                        <label key={test.id} className="flex items-center space-x-2 p-2 rounded-md hover:bg-slate-50 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedTests.has(test.id)}
                                                onChange={() => handleTestSelection(test.id)}
                                                className="h-4 w-4 rounded border-gray-300 text-highlight focus:ring-highlight"
                                            />
                                            <span className="text-sm text-text-primary">{test.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                 {/* Urgency */}
                <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Urgency</label>
                    <div className="flex items-center gap-4">
                        <label className="flex items-center space-x-2 cursor-pointer">
                             <input type="radio" name="urgency" value="Routine" checked={urgency === 'Routine'} onChange={() => setUrgency('Routine')} className="h-4 w-4 text-highlight focus:ring-highlight" />
                             <span className="text-sm">Routine</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                             <input type="radio" name="urgency" value="STAT" checked={urgency === 'STAT'} onChange={() => setUrgency('STAT')} className="h-4 w-4 text-highlight focus:ring-highlight" />
                             <span className="text-sm">STAT</span>
                        </label>
                    </div>
                </div>
                
                 {/* Notes */}
                <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-text-primary mb-2">Notes (Optional)</label>
                    <textarea 
                        id="notes" 
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                        rows={3} 
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"
                        placeholder="e.g., Fasting required for 8 hours prior to test..."
                    />
                </div>
            </div>
        </form>

        <footer className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-white border border-slate-300 text-text-primary rounded-md hover:bg-slate-100">Cancel</button>
            <button type="submit" form="lab-order-form" className="px-4 py-2 bg-highlight text-white rounded-md hover:brightness-110">Submit Order</button>
        </footer>
      </div>
    </div>
  );
};

export default OrderLabsModal;