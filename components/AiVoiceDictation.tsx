import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Blob, Type } from '@google/genai';
import type { Patient, StructuredNote } from '../types';
import { ActionIcons, HistoryIcons } from '../constants';

// Helper functions for audio encoding
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function createBlob(data: Float32Array): Blob {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

// Props definition
interface AiVoiceDictationProps {
    patient: Patient;
    onSave: (notes: StructuredNote) => void;
}

const AiVoiceDictation: React.FC<AiVoiceDictationProps> = ({ patient, onSave }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [realtimeTranscript, setRealtimeTranscript] = useState('');
    const [structuredNotes, setStructuredNotes] = useState<StructuredNote | null>(null);
    const [error, setError] = useState<string | null>(null);

    const sessionPromise = useRef<any>(null);
    const audioContext = useRef<AudioContext | null>(null);
    const scriptProcessor = useRef<ScriptProcessorNode | null>(null);
    const stream = useRef<MediaStream | null>(null);
    const finalTranscriptRef = useRef('');

    useEffect(() => {
        // Cleanup function to run when the component unmounts
        return () => {
            stopRecording(true); // Force stop and cleanup
        };
    }, []);

    const processTranscript = async (transcript: string) => {
        if (!transcript.trim()) {
            setError("No speech was detected.");
            setIsProcessing(false);
            return;
        }

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = `You are a medical scribe AI. Your task is to analyze a doctor's transcribed dictation and structure it into a clean JSON format. Extract key medical information and categorize it accurately.

The dictation is:
"${transcript}"

Based on this text, extract the following information and return it as a JSON object adhering to the provided schema.
- Symptoms mentioned by the patient or observed by the doctor.
- Medical conditions or diagnoses.
- Medications prescribed, including name, dosage, and frequency. If dosage or frequency is not mentioned, use "N/A".`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            symptoms: { type: Type.ARRAY, items: { type: Type.STRING, description: "A symptom the patient is experiencing." } },
                            conditions: { type: Type.ARRAY, items: { type: Type.STRING, description: "A medical condition or diagnosis." } },
                            medications: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        name: { type: Type.STRING },
                                        dosage: { type: Type.STRING },
                                        frequency: { type: Type.STRING },
                                    },
                                },
                            },
                        },
                    },
                },
            });
            
            const parsedNotes = JSON.parse(response.text);
            setStructuredNotes(parsedNotes);

        } catch (e) {
            console.error(e);
            setError('Failed to structure the notes. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const startRecording = async () => {
        finalTranscriptRef.current = '';
        setRealtimeTranscript('');
        setError(null);
        setStructuredNotes(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
            
            audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            const source = audioContext.current.createMediaStreamSource(stream.current);
            scriptProcessor.current = audioContext.current.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.current.onaudioprocess = (audioProcessingEvent) => {
                const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                const pcmBlob = createBlob(inputData);
                sessionPromise.current?.then((session: any) => {
                    session.sendRealtimeInput({ media: pcmBlob });
                });
            };
            source.connect(scriptProcessor.current);
            scriptProcessor.current.connect(audioContext.current.destination);

            sessionPromise.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: () => setIsRecording(true),
                    onmessage: (message: LiveServerMessage) => {
                        if (message.serverContent?.inputTranscription) {
                            const text = message.serverContent.inputTranscription.text;
                            finalTranscriptRef.current += text;
                            setRealtimeTranscript(finalTranscriptRef.current);
                        }
                    },
                    onerror: (e: ErrorEvent) => {
                        console.error('Live session error:', e);
                        setError('A connection error occurred.');
                        stopRecording(true);
                    },
                    onclose: (e: CloseEvent) => {
                       // Connection closed
                    },
                },
                config: {
                    responseModalities: [Modality.AUDIO],
                    inputAudioTranscription: {},
                },
            });

        } catch (err) {
            console.error("Failed to start recording", err);
            setError("Could not access microphone. Please check permissions.");
        }
    };

    const stopRecording = (cleanupOnly = false) => {
        if (!cleanupOnly) {
            setIsProcessing(true);
            processTranscript(finalTranscriptRef.current);
        }
        
        setIsRecording(false);
        stream.current?.getTracks().forEach(track => track.stop());
        scriptProcessor.current?.disconnect();
        audioContext.current?.close();
        
        sessionPromise.current?.then((session: any) => session.close());

        stream.current = null;
        scriptProcessor.current = null;
        audioContext.current = null;
        sessionPromise.current = null;
    };

    const handleSave = () => {
        if (structuredNotes) {
            onSave(structuredNotes);
            setStructuredNotes(null);
            setRealtimeTranscript('');
        }
    };

    const handleDiscard = () => {
        setStructuredNotes(null);
        setRealtimeTranscript('');
        setError(null);
    };

    const renderStructuredNotes = () => {
        if (!structuredNotes) return null;

        const { symptoms, conditions, medications } = structuredNotes;

        return (
             <div className="animate-fadeIn space-y-4">
                <h5 className="font-semibold text-text-primary">Structured Notes</h5>
                {symptoms?.length > 0 && <div className="text-sm">
                    <h6 className="font-medium flex items-center gap-2"><HistoryIcons.Condition className="w-4 h-4 text-highlight"/>Symptoms</h6>
                    <ul className="list-disc pl-6 text-text-secondary">
                        {symptoms.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>}
                 {conditions?.length > 0 && <div className="text-sm">
                    <h6 className="font-medium flex items-center gap-2"><HistoryIcons.Condition className="w-4 h-4 text-highlight"/>Conditions</h6>
                    <ul className="list-disc pl-6 text-text-secondary">
                        {conditions.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                </div>}
                {medications?.length > 0 && <div className="text-sm">
                    <h6 className="font-medium flex items-center gap-2"><HistoryIcons.Medication className="w-4 h-4 text-highlight"/>Medications</h6>
                    <ul className="list-disc pl-6 text-text-secondary">
                        {medications.map((m, i) => <li key={i}>{m.name} {m.dosage} {m.frequency}</li>)}
                    </ul>
                </div>}
                 <div className="flex gap-2 pt-4 border-t">
                    <button onClick={handleSave} className="px-4 py-1.5 bg-highlight text-white text-sm font-semibold rounded-lg hover:brightness-110 transition-all w-full">Save to Record</button>
                    <button onClick={handleDiscard} className="px-4 py-1.5 bg-slate-200 text-text-secondary text-sm font-semibold rounded-lg hover:bg-slate-300 transition-all w-full">Discard</button>
                </div>
            </div>
        )
    }

    return (
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 h-full flex flex-col">
            <div className='flex-shrink-0'>
                 <h4 className="font-semibold text-lg text-text-primary flex items-center gap-2 mb-4">
                    <ActionIcons.Microphone className="w-5 h-5 text-highlight"/>
                    AI Voice Dictation
                </h4>
            </div>

            <div className="flex-grow flex flex-col justify-center">
                {(!isRecording && !isProcessing && !structuredNotes && !error) && (
                    <div className="text-center py-4">
                        <p className="text-text-secondary mb-4">Click to start recording patient notes. The transcript will be structured automatically.</p>
                        <button
                            onClick={startRecording}
                            className="px-6 py-2.5 bg-highlight text-white font-semibold rounded-full hover:brightness-110 transition-all shadow-md hover:shadow-lg flex items-center gap-2 mx-auto"
                        >
                            <ActionIcons.Microphone className="w-5 h-5"/>
                            Start Dictation
                        </button>
                    </div>
                )}

                 {isRecording && (
                    <div className="text-center py-4 animate-fadeIn">
                        <div className="relative inline-flex items-center justify-center">
                            <div className="w-16 h-16 bg-red-500/20 rounded-full"></div>
                            <div className="w-16 h-16 bg-red-500/20 rounded-full absolute animate-pulse-ripple"></div>
                            <ActionIcons.Microphone className="w-6 h-6 text-red-600 absolute"/>
                        </div>
                        <p className="text-red-600 font-semibold mt-4">Recording...</p>
                        <button onClick={() => stopRecording(false)} className="mt-2 text-sm text-text-secondary hover:text-text-primary">Click here to stop</button>
                    </div>
                )}
                 {isProcessing && (
                    <div className="text-center py-4 animate-fadeIn">
                        <div role="status" className="flex flex-col items-center justify-center">
                            <svg aria-hidden="true" className="w-8 h-8 mr-2 text-gray-200 animate-spin fill-highlight" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                            </svg>
                            <span className="sr-only">Loading...</span>
                        </div>
                        <p className="text-text-secondary mt-4">Structuring notes...</p>
                    </div>
                )}

                {error && (
                     <div className="text-center py-4">
                        <p className="text-red-500">{error}</p>
                        <button 
                            onClick={startRecording}
                            className="mt-2 px-4 py-2 bg-highlight text-white text-sm font-semibold rounded-lg hover:brightness-110 transition-all"
                        >
                            Try Again
                        </button>
                    </div>
                )}
                 
                 {(realtimeTranscript && !structuredNotes) && <div className="p-3 bg-slate-100 rounded-lg text-sm text-text-primary min-h-[5rem] mt-4">{realtimeTranscript}</div>}

                 {structuredNotes && renderStructuredNotes()}
            </div>
            
            <p className="text-xs text-slate-400 mt-4 text-center flex-shrink-0">AI-powered dictation. Always verify clinical accuracy.</p>
        </div>
    );
};

export default AiVoiceDictation;