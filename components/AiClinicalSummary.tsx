import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Patient } from '../types';
import { ActionIcons } from '../constants';

interface AiClinicalSummaryProps {
    patient: Patient;
}

const AiClinicalSummary: React.FC<AiClinicalSummaryProps> = ({ patient }) => {
    const [summary, setSummary] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const generatePrompt = useCallback((patient: Patient): string => {
        const latestVitals = patient.vitals?.[patient.vitals.length - 1];
        
        const currentMeds = patient.medications?.filter(m => m.status === 'current')
          .map(m => `- ${m.name} (${m.dosage}, ${m.frequency})`).join('\n') || 'None';
        
        const vitalsText = latestVitals ? `
- Blood Pressure: ${latestVitals.bp.systolic}/${latestVitals.bp.diastolic} mmHg
- Glucose: ${latestVitals.glucose} mg/dL
- Heart Rate: ${latestVitals.hr} bpm
- O2 Saturation: ${latestVitals.o2}%` : 'No recent vitals available.';

        const labsText = patient.labResults?.map(lab => {
            const latest = lab.history?.[lab.history.length - 1];
            if (!latest) return null;
            const isAbnormal = latest.value < lab.normalRange.min || latest.value > lab.normalRange.max;
            return `- ${lab.name}: ${latest.value} ${lab.unit} (Normal Range: ${lab.normalRange.min}-${lab.normalRange.max})${isAbnormal ? ' -- **Outside Normal Range**' : ''}`;
        }).filter(Boolean).join('\n') || 'No recent lab results.';

        const recentEvents = [
            ...(patient.medicalHistory?.slice(-3).map(event => `- ${event.date}: ${event.condition} - ${event.notes}`) || []),
            ...(patient.surgeries?.slice(-2).map(event => `- ${event.date}: Surgery - ${event.procedure}`) || []),
            ...(patient.hospitalizations?.slice(-2).map(event => `- ${event.date}: Hospitalization - ${event.reason}`) || [])
        ].join('\n') || 'No recent key events.';

        return `
You are an expert medical communicator AI. Your task is to create a clinical summary of a patient's record that is easy for the **patient themselves** to understand. Your goal is to be clear, reassuring, and informative.

**CRITICAL INSTRUCTIONS:**
- **Simplify Medical Jargon:** Rephrase complex medical terms into simple, everyday language. For example, instead of just "Hyperlipidemia," write "**High Cholesterol (Hyperlipidemia)**".
- **Enhance Readability:** Use clear headings, **bold text** for important terms, and bullet points to make the summary easy to scan and digest.

**Patient Data:**
- **Name**: ${patient.name}
- **Age**: ${patient.age}
- **Gender**: ${patient.gender}
- **Diagnosed Conditions**: ${patient.chronicConditions.join(', ')}
- **Allergies**: ${patient.allergies.join(', ')}

**Current Medications:**
${currentMeds}

**Latest Health Readings (Vitals as of ${latestVitals ? new Date(latestVitals.date).toLocaleDateString() : 'N/A'}):**
${vitalsText}

**Recent Lab Test Highlights:**
${labsText}

**Recent Health Events:**
${recentEvents}

**Task:**
Based on the data above, generate a patient-friendly summary with the following sections using markdown:

1.  **Health Snapshot**: A brief, one-sentence overview of the patient's current health status.
2.  **Main Health Topics**: A bulleted list of the primary health conditions being managed, explained in simple terms.
3.  **Recent Check-up Results**: A summary of the latest vital signs and lab results. Clearly point out any results that are outside the normal range and explain what they mean in a simple way.
4.  **What's Next?**: A few bullet points suggesting potential next steps or things to keep an eye on, framed as helpful advice.
        `;
    }, []);

    const handleGenerateSummary = async () => {
        setIsLoading(true);
        setError(null);
        setSummary('');
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = generatePrompt(patient);
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });

            setSummary(response.text);
        } catch (e) {
            console.error(e);
            setError('Failed to generate summary. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 h-full flex flex-col">
            <div className="flex-shrink-0">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-lg text-text-primary flex items-center gap-2">
                        <ActionIcons.Wand className="w-5 h-5 text-highlight"/>
                        AI Clinical Summary
                    </h4>
                    {(summary && !isLoading) && (
                        <button 
                            onClick={handleGenerateSummary}
                            className="text-sm font-semibold text-highlight hover:text-highlight/80 transition-colors"
                        >
                            Regenerate
                        </button>
                    )}
                </div>
            </div>
            
            <div className="flex-grow flex flex-col justify-center">
                {isLoading ? (
                    <div className="space-y-4 py-4">
                        <div className="animate-pulse bg-slate-200 h-4 w-3/4 rounded"></div>
                        <div className="animate-pulse bg-slate-200 h-4 w-1/2 rounded mt-4"></div>
                        <div className="animate-pulse bg-slate-200 h-4 w-full rounded"></div>
                        <div className="animate-pulse bg-slate-200 h-4 w-5/6 rounded"></div>
                    </div>
                ) : error ? (
                    <div className="text-center py-4">
                        <p className="text-red-500">{error}</p>
                        <button 
                            onClick={handleGenerateSummary}
                            className="mt-2 px-4 py-2 bg-highlight text-white text-sm font-semibold rounded-lg hover:brightness-110 transition-all"
                        >
                            Retry
                        </button>
                    </div>
                ) : summary ? (
                    <div className="text-text-primary text-sm space-y-1">
                        {summary.split('\n').map((line, index) => {
                            line = line.trim();
                             // Handle bolded headings
                            if (line.startsWith('**') && line.endsWith('**')) {
                                return <h5 key={index} className="font-bold text-base mt-3 text-text-primary">{line.substring(2, line.length - 2)}</h5>;
                            }
                            // Handle numbered list headings
                             if (/^\d\.\s\*\*/.test(line)) {
                                return <h5 key={index} className="font-bold text-base mt-3 text-text-primary">{line.replace(/^\d\.\s/, '')}</h5>;
                            }
                             // Handle bullet points
                            if (line.startsWith('* ') || line.startsWith('- ')) {
                                const content = line.substring(2);
                                // Make text bold if it's wrapped in **
                                const parts = content.split('**');
                                return (
                                    <p key={index} className="ml-4 relative before:content-['•'] before:absolute before:-left-4 before:text-highlight">
                                        {parts.map((part, i) => i % 2 === 1 ? <strong key={i}>{part}</strong> : part)}
                                    </p>
                                );
                            }
                            if (line === '') return null;
                            return <p key={index}>{line}</p>;
                        })}
                    </div>
                ) : (
                    <div className="text-center py-4">
                        <p className="text-text-secondary mb-4">Get a quick overview of the patient's status, key issues, and potential concerns using Gemini.</p>
                        <button
                            onClick={handleGenerateSummary}
                            className="px-6 py-2.5 bg-highlight text-white font-semibold rounded-full hover:brightness-110 transition-all shadow-md hover:shadow-lg flex items-center gap-2 mx-auto"
                        >
                            <ActionIcons.Wand className="w-5 h-5"/>
                            Generate Summary
                        </button>
                    </div>
                )}
            </div>
             <p className="text-xs text-slate-400 mt-4 text-center flex-shrink-0">AI-generated summary. For informational purposes only. Verify with clinical records.</p>
        </div>
    );
};

export default AiClinicalSummary;