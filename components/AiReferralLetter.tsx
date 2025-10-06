import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Patient } from '../types';
import { ActionIcons } from '../constants';

interface AiReferralLetterProps {
    patient: Patient;
}

const AiReferralLetter: React.FC<AiReferralLetterProps> = ({ patient }) => {
    const [referralDetails, setReferralDetails] = useState({ specialistName: '', specialty: '', reason: '' });
    const [letter, setLetter] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isGenerated, setIsGenerated] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState<boolean>(false);

    const generatePrompt = useCallback((patient: Patient, details: typeof referralDetails): string => {
        const latestVitals = patient.vitals?.[patient.vitals.length - 1];
        const vitalsText = latestVitals ? `
- Blood Pressure: ${latestVitals.bp.systolic}/${latestVitals.bp.diastolic} mmHg
- Glucose: ${latestVitals.glucose} mg/dL
- Heart Rate: ${latestVitals.hr} bpm
- O2 Saturation: ${latestVitals.o2}%` : 'Not recently recorded.';

        const currentMeds = patient.medications?.filter(m => m.status === 'current')
            .map(m => `- ${m.name} ${m.dosage}, ${m.frequency}`).join('\n') || 'None specified.';
            
        return `
You are a medical administrative assistant AI. Your task is to draft a formal and professional referral letter from Dr. El-Masry to a specialist. The letter should be well-structured, concise, and contain all relevant clinical information.

**Referring Doctor:** Dr. El-Masry (Cardiologist)
**Specialist to be Referred to:** ${details.specialistName}, ${details.specialty}

**Patient Details:**
- Name: ${patient.name}
- Age: ${patient.age}
- Gender: ${patient.gender}

**Reason for Referral:**
${details.reason}

**Relevant Medical History & Findings:**
- Chronic Conditions: ${patient.chronicConditions.join(', ') || 'None specified.'}
- Key Medical History: ${patient.medicalHistory.slice(-2).map(h => h.condition).join(', ') || 'None specified.'}
- Current Medications:
${currentMeds}
- Recent Vital Signs:
${vitalsText}

**Instructions:**
Draft the referral letter based on the information provided. Structure the letter as follows:
1.  **Date and Specialist's Address:** Use placeholders (e.g., [Date], [Specialist's Address]).
2.  **Salutation:** (e.g., "Dear Dr. ${details.specialistName},")
3.  **Patient Introduction:** Introduce the patient, their age, and the purpose of the referral.
4.  **History of Present Illness:** Elaborate on the "Reason for Referral" provided above.
5.  **Relevant Medical History:** Briefly summarize the patient's chronic conditions and relevant history.
6.  **Current Status:** Mention key findings from recent vitals and current medications.
7.  **Closing:** Thank the specialist for their consultation.
8.  **Signature:** End with "Sincerely,\n\nDr. El-Masry".

The tone should be professional and formal. Do not use markdown formatting.
`;
    }, []);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setLetter('');
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = generatePrompt(patient, referralDetails);
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });

            setLetter(response.text);
            setIsGenerated(true);
        } catch (e) {
            console.error(e);
            setError('Failed to generate referral letter. Please check the details and try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(letter);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    const handleDiscard = () => {
        setReferralDetails({ specialistName: '', specialty: '', reason: '' });
        setLetter('');
        setIsGenerated(false);
        setError(null);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setReferralDetails(prev => ({ ...prev, [name]: value }));
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center h-full min-h-[20rem]">
                    <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin fill-highlight" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                    <p className="text-text-secondary mt-2">Drafting letter...</p>
                </div>
            );
        }
        if (error) {
             return (
                <div className="text-center py-4">
                    <p className="text-red-500">{error}</p>
                    <button onClick={handleDiscard} className="mt-2 px-4 py-2 bg-highlight text-white text-sm font-semibold rounded-lg hover:brightness-110">Try Again</button>
                </div>
            );
        }
        if (isGenerated) {
            return (
                <div className="animate-fadeIn">
                    <textarea 
                        value={letter}
                        onChange={(e) => setLetter(e.target.value)}
                        className="w-full h-64 p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight text-sm"
                    />
                    <div className="flex gap-2 mt-2">
                        <button onClick={handleCopy} className="px-3 py-1 bg-blue-500 text-white text-xs font-semibold rounded-lg hover:bg-blue-600 transition-all w-full">{copySuccess ? 'Copied!' : 'Copy Text'}</button>
                        <button onClick={handleDiscard} className="px-3 py-1 bg-slate-200 text-text-secondary text-xs font-semibold rounded-lg hover:bg-slate-300 transition-all w-full">Discard</button>
                    </div>
                </div>
            );
        }
        return (
            <form onSubmit={handleGenerate} className="space-y-3">
                <p className="text-sm text-text-secondary">Enter details to draft a referral letter for this patient.</p>
                <div>
                    <input type="text" name="specialistName" value={referralDetails.specialistName} onChange={handleInputChange} placeholder="Specialist's Name (e.g., Dr. Badawy)" required className="w-full text-sm p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-highlight" />
                </div>
                <div>
                    <input type="text" name="specialty" value={referralDetails.specialty} onChange={handleInputChange} placeholder="Specialty (e.g., Neurology)" required className="w-full text-sm p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-highlight" />
                </div>
                <div>
                    <textarea name="reason" value={referralDetails.reason} onChange={handleInputChange} placeholder="Reason for referral..." required rows={3} className="w-full text-sm p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-highlight" />
                </div>
                <button type="submit" className="w-full px-4 py-2 bg-highlight text-white font-semibold rounded-lg hover:brightness-110 transition-all shadow-sm flex items-center justify-center gap-2">
                    <ActionIcons.Wand className="w-4 h-4" />
                    Generate Letter
                </button>
            </form>
        );
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 h-full flex flex-col">
            <div className='flex-shrink-0'>
                 <h4 className="font-semibold text-lg text-text-primary flex items-center gap-2 mb-4">
                    <ActionIcons.Referral className="w-5 h-5 text-highlight"/>
                    AI Referral Letter
                </h4>
            </div>
            <div className="flex-grow flex flex-col justify-center">
                 {renderContent()}
            </div>
             <p className="text-xs text-slate-400 mt-4 text-center flex-shrink-0">AI-generated draft. Please review and edit for clinical accuracy before sending.</p>
        </div>
    );
};

export default AiReferralLetter;