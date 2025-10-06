import React, { useState } from 'react';

interface ShareLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPreview: () => void;
}

const ShareLinkModal: React.FC<ShareLinkModalProps> = ({ isOpen, onClose, onPreview }) => {
  const [copySuccess, setCopySuccess] = useState(false);
  const clinicUrl = 'https://synapse.ai/clinic/ahmed-elmasry';

  const handleCopy = () => {
    navigator.clipboard.writeText(clinicUrl).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handlePreview = () => {
    onClose();
    onPreview();
  };

  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
        onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-6 border-b border-slate-200 flex justify-between items-center">
            <div>
                <h2 className="text-xl font-bold text-text-primary">Share Your Clinic Link</h2>
                <p className="text-sm text-text-secondary">Patients can use this link to book appointments.</p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </header>
        
        <div className="p-6">
            <div className="flex items-center space-x-2">
                <input 
                    type="text" 
                    readOnly 
                    value={clinicUrl}
                    className="flex-grow px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-text-secondary focus:outline-none"
                />
                <button 
                    onClick={handleCopy}
                    className="px-4 py-2 bg-highlight text-white rounded-md text-sm font-semibold hover:brightness-110"
                >
                    {copySuccess ? 'Copied!' : 'Copy'}
                </button>
            </div>
        </div>

        <footer className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end">
            <button 
                onClick={handlePreview}
                className="px-4 py-2 bg-white border border-slate-300 text-text-primary rounded-md hover:bg-slate-100 text-sm font-semibold"
            >
                Preview Booking Page
            </button>
        </footer>
      </div>
    </div>
  );
};

export default ShareLinkModal;