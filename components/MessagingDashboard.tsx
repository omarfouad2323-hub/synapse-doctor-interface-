import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { Message } from '../types';
import { ActionIcons } from '../constants';


function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds}s`;
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
  
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  if (date.getDate() === yesterday.getDate() && date.getMonth() === yesterday.getMonth() && date.getFullYear() === yesterday.getFullYear()) {
    return 'Yesterday';
  }

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}


interface MessagingDashboardProps {
  messages: Message[];
  onMarkAsRead: (messageId: number) => void;
  onMarkAsUnread: (messageId: number) => void;
  onSendMessage: (messageId: number, replyBody: string) => void;
}

const MessagingDashboard: React.FC<MessagingDashboardProps> = ({ messages, onMarkAsRead, onMarkAsUnread, onSendMessage }) => {
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
    const [replyText, setReplyText] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

     useEffect(() => {
        // Auto-select the first unread message, or the most recent message if none are unread.
        const firstUnread = messages.find(m => !m.isRead);
        const sortedMessages = [...messages].sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());
        setSelectedMessage(firstUnread || sortedMessages[0] || null);
    }, [messages]);

    useEffect(() => {
        if (selectedMessage && !selectedMessage.isRead) {
            onMarkAsRead(selectedMessage.id);
        }
    }, [selectedMessage, onMarkAsRead]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [selectedMessage?.replies, selectedMessage?.id]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (replyText.trim() && selectedMessage) {
            onSendMessage(selectedMessage.id, replyText);
            setReplyText('');
        }
    };
    
    const filteredMessages = useMemo(() => {
        const lowercasedFilter = searchTerm.toLowerCase();
        if (!lowercasedFilter) return messages;
        return messages.filter(msg => 
            msg.sender.toLowerCase().includes(lowercasedFilter) ||
            msg.subject.toLowerCase().includes(lowercasedFilter) ||
            msg.body.toLowerCase().includes(lowercasedFilter)
        );
    }, [messages, searchTerm]);

    const sortedMessages = useMemo(() => {
       return [...filteredMessages].sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());
    }, [filteredMessages]);

    return (
        <div className="w-full animate-fadeIn">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Messaging</h1>
                    <p className="text-text-secondary">View patient messages and doctor referrals.</p>
                </div>
            </header>
            
            <div className="bg-white rounded-2xl shadow-xl flex h-[80vh] overflow-hidden border border-slate-200/80">
                {/* Message List */}
                <aside className="w-2/5 border-r border-slate-200 flex flex-col">
                    <div className="p-4 border-b border-slate-200">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-text-secondary/80" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /></svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search messages..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-100 border-transparent text-sm focus:outline-none focus:ring-2 focus:ring-highlight/50"
                            />
                        </div>
                    </div>
                    <ul className="overflow-y-auto flex-grow divide-y divide-slate-200">
                        {sortedMessages.map(msg => (
                            <li key={msg.id}
                                onClick={() => setSelectedMessage(msg)}
                                className={`group relative p-4 cursor-pointer transition-colors ${selectedMessage?.id === msg.id ? 'bg-highlight/10' : 'hover:bg-slate-50'}`}
                            >
                                {!msg.isRead && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-1 bg-highlight rounded-r-full"></div>}
                                <div className="flex justify-between items-start">
                                    <p className={`font-semibold text-sm ${!msg.isRead ? 'text-text-primary' : 'text-text-secondary'}`}>{msg.sender}</p>
                                    <p className="text-xs text-text-secondary flex-shrink-0">{formatRelativeTime(msg.timestamp)}</p>
                                </div>
                                <p className={`text-sm truncate font-medium ${!msg.isRead ? 'text-highlight' : 'text-text-primary'}`}>{msg.subject}</p>
                                <p className="text-xs text-text-secondary truncate mt-1">{msg.body}</p>

                                <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {msg.isRead && (
                                        <button onClick={(e) => { e.stopPropagation(); onMarkAsUnread(msg.id); }} className="p-1.5 rounded-full bg-slate-200 text-text-secondary hover:bg-highlight hover:text-white" title="Mark as unread">
                                            <ActionIcons.MarkAsUnread className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </aside>
                
                {/* Message Viewer */}
                <main className="w-3/5 flex flex-col bg-slate-50">
                    {selectedMessage ? (
                        <>
                            <header className="p-4 border-b border-slate-200 flex items-center gap-3 bg-white">
                                {selectedMessage.senderAvatar && <img src={selectedMessage.senderAvatar} alt={selectedMessage.sender} className="w-10 h-10 rounded-full" />}
                                <div className="flex-grow">
                                    <h3 className="font-bold text-text-primary">{selectedMessage.subject}</h3>
                                    <p className="text-sm text-text-secondary">From: {selectedMessage.sender} ({selectedMessage.senderType})</p>
                                </div>
                            </header>
                            <div className="flex-grow p-6 overflow-y-auto space-y-4">
                                {/* Initial Message */}
                                <div className="flex justify-start items-end gap-3">
                                    {selectedMessage.senderAvatar && <img src={selectedMessage.senderAvatar} alt={selectedMessage.sender} className="w-8 h-8 rounded-full flex-shrink-0" />}
                                    <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm w-fit max-w-xl">
                                        <p className="text-sm text-text-primary">{selectedMessage.body}</p>
                                        <p className="text-xs text-text-secondary text-right mt-2">{selectedMessage.timestamp.toLocaleString()}</p>
                                    </div>
                                </div>
                                 {/* Replies */}
                                {selectedMessage.replies?.map(reply => (
                                     <div key={reply.id} className="flex justify-end items-end gap-3">
                                        <div className="bg-highlight text-white p-3 rounded-2xl rounded-br-none shadow-sm w-fit max-w-xl">
                                            <p className="text-sm">{reply.body}</p>
                                            <p className="text-xs text-white/70 text-right mt-2">{reply.timestamp.toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>
                            <footer className="p-4 border-t border-slate-200 bg-white">
                                <form onSubmit={handleSendMessage} className="flex items-center gap-3">
                                    <button type="button" className="p-2 text-text-secondary hover:text-highlight"><ActionIcons.Attachment className="w-5 h-5"/></button>
                                    <input 
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                        placeholder={`Reply to ${selectedMessage.sender}...`}
                                        className="flex-grow p-2.5 bg-slate-100 border-transparent rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-highlight/50"
                                    />
                                    <button type="submit" className="p-2.5 bg-highlight text-white rounded-full hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed" disabled={!replyText.trim()}>
                                        <ActionIcons.Send className="w-5 h-5"/>
                                    </button>
                                </form>
                            </footer>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-text-secondary">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                           <p className="mt-4 font-semibold">Select a message to read</p>
                           <p className="text-sm">Your conversations will appear here.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default MessagingDashboard;