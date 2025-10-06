import React, { useState, useCallback, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Patient, ChatMessage } from '../types';
import { ActionIcons, SidebarIcons } from '../constants';

interface AiChatAssistantProps {
  patient: Patient;
  isOpen: boolean;
  onClose: () => void;
}

const AiChatAssistant: React.FC<AiChatAssistantProps> = ({ patient, isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: `Hi Dr. El-Masry! I'm your AI assistant for ${patient.name}. How can I help you with their chart?` }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generatePrompt = useCallback((patient: Patient, question: string, history: ChatMessage[]): string => {
    const patientDataString = JSON.stringify(patient, null, 2);
    const conversationHistory = history.map(msg => `${msg.sender === 'user' ? 'Doctor' : 'Assistant'}: ${msg.text}`).join('\n');
    
    return `You are an AI medical assistant integrated into a patient's electronic health record. Your name is "ChartBot". Your purpose is to answer questions from doctors about the patient's record.

    **CRITICAL INSTRUCTIONS:**
    1.  **Answer ONLY from the provided data.** Do not invent information or use external knowledge. If the answer is not in the record, state that clearly (e.g., "That information is not available in the patient's record.").
    2.  **Be concise and direct.** Provide the specific information requested.
    3.  **Maintain a professional and helpful tone.**

    ---
    **Patient's Full Medical Record (JSON format):**
    ${patientDataString}
    ---
    **Conversation History:**
    ${conversationHistory}
    ---
    **Doctor's Latest Question:**
    ${question}
    ---

    **Your Response:**
    `;
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const newMessages: ChatMessage[] = [...messages, { sender: 'user', text: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const prompt = generatePrompt(patient, userInput, newMessages);
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        setMessages(prev => [...prev, { sender: 'ai', text: response.text }]);
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        setMessages(prev => [...prev, { sender: 'ai', text: "Sorry, I encountered an error. Please try again." }]);
    } finally {
        setIsLoading(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  const TypingIndicator = () => (
    <div className="flex items-center space-x-1 p-2">
      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
    </div>
  );

  return (
    <div className="fixed bottom-28 right-8 w-96 h-[32rem] bg-white rounded-2xl shadow-2xl flex flex-col z-50 animate-fadeIn">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-highlight text-white rounded-t-2xl">
        <div className="flex items-center gap-2">
          <ActionIcons.Wand className="w-5 h-5"/>
          <h3 className="font-semibold">AI Patient Chart Assistant</h3>
        </div>
        <button onClick={onClose} aria-label="Close chat" className="p-1 rounded-full hover:bg-white/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </header>
      
      {/* Messages */}
      <div className="flex-grow p-4 overflow-y-auto bg-slate-50">
        <div className="space-y-4">
            {messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                   {msg.sender === 'ai' && <div className="w-7 h-7 bg-highlight text-white rounded-full flex items-center justify-center flex-shrink-0"><SidebarIcons.Logo className="w-4 h-4"/></div>}
                   <div className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-highlight text-white rounded-br-none' : 'bg-slate-200 text-text-primary rounded-bl-none'}`}>
                        {msg.text}
                   </div>
                </div>
            ))}
            {isLoading && (
                 <div className="flex items-end gap-2">
                    <div className="w-7 h-7 bg-highlight text-white rounded-full flex items-center justify-center flex-shrink-0"><SidebarIcons.Logo className="w-4 h-4"/></div>
                    <div className="px-3 py-2 rounded-2xl bg-slate-200"><TypingIndicator/></div>
                 </div>
            )}
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <footer className="p-4 border-t border-slate-200">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Ask about the patient..."
            className="flex-grow px-3 py-2 text-sm border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-highlight"
            disabled={isLoading}
          />
          <button type="submit" className="bg-highlight text-white p-2.5 rounded-full hover:brightness-110 disabled:opacity-50" disabled={isLoading || !userInput.trim()}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default AiChatAssistant;