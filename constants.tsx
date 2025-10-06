import React from 'react';
import type { Patient, CalendarAppointment, LabTest, Alert, Message, StatCardData, LabOrder, DoctorProfile, DoctorPost, Follower } from './types';

// Generic Icon component for simplicity
const Icon: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        {children}
    </svg>
);

export const WelcomeBannerIllustration: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 0C155.228 0 200 44.7715 200 100C200 155.228 155.228 200 100 200C44.7715 200 0 155.228 0 100C0 44.7715 44.7715 0 100 0Z" fill="currentColor" fillOpacity="0.1"/>
        <path d="M125.335 53.3333L70.0016 108.667L46.6683 85.3333" stroke="currentColor" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const WelcomeBannerPattern: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
        <defs>
            <pattern id="med-pattern" patternUnits="userSpaceOnUse" width="60" height="60">
                {/* Plus sign */}
                <path d="M10 20 H30 M20 10 V30" stroke="currentColor" strokeWidth="1" opacity={0.6}/>
                {/* Heartbeat line */}
                <path d="M35 50 L40 50 L42 45 L46 55 L48 50 L55 50" fill="none" stroke="currentColor" strokeWidth="1" opacity={0.6}/>
                {/* Circle */}
                <circle cx="50" cy="15" r="3" fill="currentColor" opacity={0.4}/>
            </pattern>
        </defs>
        <rect fill="url(#med-pattern)" width="100%" height="100%"/>
    </svg>
);


export const ActionIcons = {
    LabOrder: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></Icon>,
    CompletedLabs: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4zm-4 8l4 4L16 8" /></Icon>,
    Palette: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.46-1.46a2 2 0 012.828 0l2.828 2.828a2 2 0 010 2.828l-1.46 1.46M7 21a4 4 0 004-4v-4a4 4 0 00-4-4H7" /></Icon>,
    Clock: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></Icon>,
    Export: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></Icon>,
    Print: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></Icon>,
    Wand: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></Icon>,
    Microphone: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></Icon>,
    Referral: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></Icon>,
    Chat: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></Icon>,
    Edit: ({ className }: { className?: string }) => <Icon className={className}><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></Icon>,
    Bell: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></Icon>,
    Plus: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></Icon>,
    Close: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></Icon>,
    Send: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></Icon>,
    Attachment: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></Icon>,
    MarkAsUnread: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></Icon>,
    ClipboardList: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></Icon>,
    Sun: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 12a5 5 0 110-10 5 5 0 010 10z" /></Icon>,
    Moon: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></Icon>,
};

export const SidebarIcons = {
    Logo: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></Icon>,
    Dashboard: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></Icon>,
    Alerts: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></Icon>,
    Messages: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></Icon>,
    Calendar: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></Icon>,
    Patients: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></Icon>,
    Analytics: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></Icon>,
};

export const ProfileIcons = {
    Share: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" /></Icon>,
    ChevronRight: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></Icon>,
    ChevronLeft: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></Icon>,
    User: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></Icon>,
    UserPlus: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></Icon>,
    Posts: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></Icon>,
    Email: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></Icon>,
    Phone: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></Icon>,
    License: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4.879-4.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242z" /></Icon>,
    Clinic: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></Icon>,
};

export const InfoIcons = {
    User: ProfileIcons.User,
    Blood: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.572l-7.5-7.428l-7.5 7.428m15 0A23.97 23.97 0 0112 15.75c-2.749 0-5.36-1.268-7.5-3.182" /></Icon>,
    Shield: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944L12 23l9-2.056A12.02 12.02 0 0017.618 7.984z" /></Icon>,
    Phone: ProfileIcons.Phone,
    Email: ProfileIcons.Email,
    Address: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></Icon>,
    Allergy: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></Icon>,
};

export const HistoryIcons = {
    Condition: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></Icon>,
    Allergy: InfoIcons.Allergy,
    Surgery: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6" /></Icon>,
    Hospitalization: ProfileIcons.Clinic,
    Medication: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3M5.636 5.636l-1.414-1.414M19.778 19.778l-1.414-1.414M18.364 5.636l-1.414 1.414M4.222 19.778l-1.414 1.414" /><circle cx="12" cy="12" r="3" /></Icon>,
};

export const AnatomyIcons = {
    Condition: HistoryIcons.Condition,
    Lab: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></Icon>,
    Imaging: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.239.023.48.06.711.114a12.001 12.001 0 017.032 7.032c.054.23.09.472.113.712M9.75 3.104a12.001 12.001 0 00-7.032 7.032c-.054.23-.09.472-.113.712m0 0A12.001 12.001 0 009.75 20.896c.239.023.48.06.711.114a12.001 12.001 0 007.032-7.032c.054-.23.09-.472.113-.712M12 11a1 1 0 11-2 0 1 1 0 012 0z" /></Icon>,
    Empty: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4.871 4.113a11.95 11.95 0 00-2.762 3.847c-.054.23-.09.472-.113.712M9.75 3.104a12.001 12.001 0 00-7.032 7.032c-.054.23-.09.472-.113.712m0 0A12.001 12.001 0 009.75 20.896c.239.023.48.06.711.114a12.001 12.001 0 007.032-7.032c.054-.23.09-.472.113-.712M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></Icon>,
};

export const VitalsIcons = {
    BP: ({ className }: { className?: string }) => <Icon className={className}><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></Icon>,
    Glucose: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></Icon>,
    Heart: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></Icon>,
    O2: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.884 5.036l.94-1.88a1 1 0 011.789 0l.94 1.88M13 21a2 2 0 01-2-2v-1a2 2 0 012-2h1a2 2 0 012 2v1a2 2 0 01-2 2h-1z" /></Icon>,
};

export const ViewerIcons = {
    SingleView: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z" /></Icon>,
    DoubleView: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 6a2 2 0 012-2h6a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm11 0a2 2 0 012-2h.01a2 2 0 012 2v12a2 2 0 01-2 2h-.01a2 2 0 01-2-2V6z" /></Icon>,
    ZoomIn: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></Icon>,
    ZoomOut: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" /></Icon>,
    RotateLeft: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></Icon>,
    RotateRight: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></Icon>,
    Reset: ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l16 16" /></Icon>,
};

export const AppointmentIcons = {
    'Check-up': HistoryIcons.Condition,
    'Consultation': ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></Icon>,
    'Follow-up': ({ className }: { className?: string }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></Icon>,
    'Procedure': HistoryIcons.Surgery,
};

export const statCardThemes: Record<string, string> = {
    teal: 'from-highlight to-teal-500',
    rose: 'from-rose-500 to-red-500',
    sky: 'from-sky-500 to-blue-500',
    lime: 'from-lime-500 to-green-500',
    violet: 'from-violet-500 to-purple-500',
    amber: 'from-amber-500 to-orange-500',
};

// The initial set of cards to show on the dashboard.
export const initialStatCardMetricIds: string[] = ['newPatients', 'criticalAlerts', 'appointments', 'pendingLabs'];

// All available metrics the user can add to their dashboard.
export const availableMetrics: StatCardData[] = [
    {
        metricId: 'newPatients',
        title: 'New Patients',
        iconName: 'User',
        icon: <ProfileIcons.User className="w-6 h-6"/>,
        theme: 'teal',
    },
    {
        metricId: 'criticalAlerts',
        title: 'Active Alerts',
        iconName: 'Alerts',
        icon: <SidebarIcons.Alerts className="w-6 h-6"/>,
        theme: 'rose',
    },
    {
        metricId: 'appointments',
        title: 'Appointments',
        iconName: 'Appointments',
        icon: <HistoryIcons.Condition className="w-6 h-6"/>,
        theme: 'sky',
    },
    {
        metricId: 'pendingLabs',
        title: 'Pending Labs',
        iconName: 'LabOrder',
        icon: <ActionIcons.LabOrder className="w-6 h-6"/>,
        theme: 'lime',
    },
    {
        metricId: 'unreadMessages',
        title: 'Unread Messages',
        iconName: 'Messages',
        icon: <SidebarIcons.Messages className="w-6 h-6"/>,
        theme: 'violet',
    },
    {
        metricId: 'completedLabs',
        title: 'Completed Labs',
        iconName: 'CompletedLabs',
        icon: <ActionIcons.CompletedLabs className="w-6 h-6"/>,
        theme: 'amber',
    },
];

export const healthTips = [
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "The good physician treats the disease; the great physician treats the patient who has the disease. - William Osler",
    "Each day is a new opportunity to make a profound difference in someone's life.",
    "Wherever the art of medicine is loved, there is also a love of humanity. - Hippocrates",
    "The secret of getting ahead is getting started. - Mark Twain",
    "The presence of the doctor is the beginning of the cure. Your empathy matters.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "Observation, reason, human understanding, courage; these make the physician. - Martin H. Fischer",
    "Wear the white coat with dignity and pride; it is an honor and privilege to serve.",
    "Success begins when you stop waiting for permission.",
    "Progress is built one disciplined day at a time.",
    "Failure is just data; analyze it and move forward.",
    "Dreams demand sweat equity.",
    "Comfort zones are silent prisons.",
    "Vision without execution is a hallucination.",
    "Winners plan; dreamers hope.",
    "Don’t chase success—become the kind of person success chases.",
    "Every setback carries a seed of advancement.",
    "You can’t climb the ladder of success with your hands in your pockets.",
    "The future belongs to the bold, not the perfect.",
    "Energy is contagious—protect yours.",
    "Growth feels like discomfort dressed as opportunity.",
    "You don’t need more time—you need more focus.",
    "Turn pain into performance.",
    "The grind is your greatest teacher.",
    "Courage is doing it scared.",
    "Every expert was once a disaster.",
    "Rest doesn’t mean quitting—it means recalibrating.",
    "The only real limit is the one you accept.",
    "If it doesn’t challenge you, it won’t change you.",
    "Build momentum; momentum builds results.",
    "Consistency beats talent every single time.",
    "You can’t fake hunger.",
    "Ordinary effort never creates extraordinary results.",
    "Show up, even when it’s hard—especially when it’s hard.",
    "Don’t compare—compete with yesterday’s version of you.",
    "Keep moving; clarity follows action.",
    "Doubt kills dreams faster than failure.",
    "Vision fuels resilience.",
    "The top 1% think differently because they act differently.",
    "Big risks build big stories.",
    "Motivation fades; systems sustain.",
    "If you can’t stop thinking about it, don’t stop working for it.",
    "The best revenge is massive success.",
    "Winners train when losers complain.",
    "Don’t wait for opportunity—architect it.",
    "Every small win compounds into greatness.",
    "Passion starts the fire; discipline keeps it burning.",
    "Fear is excitement without breath—breathe and go.",
    "Grind in silence, let results make the noise.",
    "The goal isn’t easy; it’s worth it.",
    "Excuses sound best to those who make them.",
    "Greatness demands obsession.",
    "You’re stronger than your comfort zone.",
    "Visionaries execute relentlessly.",
    "Results > reasons.",
    "Don’t count the hours—make the hours count.",
    "The struggle you avoid is the growth you deny.",
    "Be addicted to progress, not perfection.",
    "If you fall seven times, rise eight.",
    "Small steps daily beat big intentions weekly.",
    "Grind smart, not just hard.",
    "The best way to predict your future is to build it.",
    "Winners adapt; losers argue.",
    "Time rewards those who respect it.",
    "Focus is your competitive edge.",
    "Leadership begins with self-mastery.",
    "Keep promises to yourself; that’s confidence.",
    "The comeback is always stronger than the setback.",
    "Energy without direction is chaos.",
    "Dream it, plan it, execute it—repeat.",
    "Ordinary is a choice.",
    "The price of discipline is less than the cost of regret.",
    "Hustle beats luck when luck doesn’t show up.",
    "Success is rented, and rent’s due daily.",
    "Outwork yesterday.",
    "Don’t wait for perfect conditions—create them.",
    "Mindset is the foundation of all outcomes.",
    "Execution is worship in the temple of ambition.",
    "Strength grows in the storm, not the sunshine.",
    "Every decision is a vote for your future self.",
    "Greatness demands loneliness before recognition.",
    "Focus on progress, not applause.",
    "Build legacy, not comfort.",
    "Complacency is the enemy of evolution.",
    "No pressure, no diamonds.",
    "Winners do what’s right, not what’s easy.",
    "You’re one decision away from a different life.",
    "Life rewards persistence, not perfection.",
    "Build resilience; everything else follows.",
    "Grind with purpose, not ego.",
    "If you want more, become more.",
    "Execution turns vision into victory.",
    "The best investment is self-discipline.",
    "Don’t wish for it—work for it.",
    "Every hour is a choice between comfort and growth.",
    "The future favors the focused.",
    "Passion ignites you, persistence sustains you.",
    "Excuses destroy empires before they’re built.",
    "Master your mornings; dominate your days.",
    "Be the energy you want to attract.",
    "Small disciplines create massive freedom.",
    "Fear fades through action.",
    "Don’t chase fame—chase mastery.",
    "Every “no” gets you closer to your “yes.”",
    "The dream is free; the grind is sold separately.",
    "Clarity beats motivation every time.",
    "Be unstoppable, not untouchable.",
    "You owe it to yourself to make your potential real.",
    "Medicine is the art of healing powered by science and empathy.",
    "Every patient is a story waiting to be understood.",
    "The best doctors treat beyond the disease—they treat the person.",
    "Medicine demands your mind, but it rewards your soul.",
    "Every heartbeat you save is a victory against time.",
    "In medicine, excellence is the only true currency.",
    "Every diagnosis starts with curiosity.",
    "Compassion is the doctor’s sharpest tool.",
    "Medicine isn’t a job—it’s a lifelong calling.",
    "Behind every prescription lies a purpose.",
    "The greatest medicine is care delivered with humanity.",
    "Doctors don’t perform miracles—they enable them.",
    "Each patient encounter is a chance to restore hope.",
    "Knowledge heals; ignorance harms.",
    "Medicine is the science of uncertainty and the art of probability.",
    "A calm mind diagnoses what chaos hides.",
    "Every patient you help makes your life larger.",
    "The scalpel cuts; empathy mends.",
    "The body speaks; the wise doctor listens.",
    "Every scar tells a story of survival.",
    "Medicine teaches humility through mystery.",
    "The best cure is often found in the heart, not the lab.",
    "Precision in thought leads to perfection in care.",
    "Doctors don’t guess—they investigate.",
    "Medicine begins with curiosity and ends with compassion.",
    "Every life saved multiplies your purpose.",
    "The human body is the universe’s most intricate machine.",
    "Good medicine heals; great medicine prevents.",
    "A doctor’s hands hold both skill and sanctity.",
    "Every case is a puzzle demanding patience and perspective.",
    "A great doctor never stops learning.",
    "Medicine is science wrapped in service.",
    "You can’t treat what you don’t understand.",
    "Healing begins with listening.",
    "Medicine tests your endurance as much as your intellect.",
    "Every breakthrough starts with a question.",
    "The patient’s trust is the highest honor.",
    "Data guides; intuition refines.",
    "The best doctors balance logic with empathy.",
    "The mind of a scientist, the heart of a human—that’s medicine.",
    "You don’t fix people; you help them heal themselves.",
    "The stethoscope listens to more than just the chest—it listens to life.",
    "Medicine isn’t perfection—it’s progress.",
    "Save one life, and you touch infinity.",
    "Medicine is where hope meets hard work.",
    "Every patient teaches a new lesson.",
    "A doctor’s real reward is a patient’s gratitude.",
    "Medicine evolves; healers adapt.",
    "The best treatment begins with understanding.",
    "Healing is both art and arithmetic.",
    "Medical excellence thrives on curiosity and compassion.",
    "A wise doctor knows when not to act.",
    "Patients don’t care how much you know until they know how much you care.",
    "Science builds medicine; humanity sustains it.",
    "Every diagnosis is a detective story.",
    "In every hospital room lies a chance to restore faith in humanity.",
    "Medicine demands resilience under pressure.",
    "The anatomy of success in medicine is patience and precision.",
    "Every small recovery is a silent triumph.",
    "The greatest prescription is hope.",
    "Medicine is not just saving lives—it’s giving them back meaning.",
    "Doctors write hope in every discharge note.",
    "Compassion costs nothing but heals everything.",
    "The doctor’s real power lies in presence, not prestige.",
    "Great medicine starts with great curiosity.",
    "Every heartbeat you hear is a reminder of purpose.",
    "The pursuit of healing is the highest form of service.",
    "The best doctors combine science with soul.",
    "Behind every white coat beats a brave heart.",
    "Medicine is the poetry of science in motion.",
    "Healing is the slow art of restoring balance.",
    "The body whispers before it screams—listen early.",
    "Great physicians don’t chase fame—they chase answers.",
    "Every life saved redefines possibility.",
    "The most valuable drug is understanding.",
    "Medicine demands precision; healing demands heart.",
    "The patient is the textbook that never ends.",
    "A steady hand is nothing without a steady mind.",
    "Healing begins where judgment ends.",
    "Medicine is empathy under pressure.",
    "The human body is complex; the human spirit, infinite.",
    "Doctors turn uncertainty into strategy.",
    "A single accurate diagnosis can change destiny.",
    "Every mistake teaches vigilance.",
    "The best medicine is prevention through education.",
    "True healing starts with human connection.",
    "Every cure is born from courage.",
    "The science heals the body; kindness heals the heart.",
    "A physician’s greatest strength is persistence.",
    "The hospital is humanity’s front line.",
    "The art of medicine is equal parts science and soul.",
    "Every healed patient is a monument to effort.",
    "Medicine gives knowledge its highest purpose—saving life.",
    "A doctor’s resilience keeps hope alive.",
    "Treat disease, but never forget the human.",
    "Medicine is where intellect meets compassion.",
    "The reward of medicine isn’t wealth—it’s impact.",
    "Every diagnosis is a dialogue between data and intuition.",
    "To heal is to serve something greater than self.",
    "In medicine, greatness is measured in lives changed."
];

export const patientData: Patient[] = [
    {
        id: 1,
        name: 'Samira Hassan',
        age: 42,
        gender: 'Female',
        avatar: 'https://i.pravatar.cc/150?u=samira',
        bloodType: 'O+',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 25).toISOString(),
        contact: { phone: '(555) 123-4567', email: 'samira.h@example.com', address: '123 Meadow Lane, Cairo, Egypt' },
        treatmentStatus: 'Stable',
        chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
        allergies: ['Penicillin'],
        medications: [
            { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', status: 'current' },
            { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', status: 'current' },
        ],
        surgeries: [{ date: '2018-05-20', procedure: 'Appendectomy' }],
        hospitalizations: [],
        medicalHistory: [{ date: '2022-01-15', condition: 'Diagnosed with Hypertension', notes: 'Prescribed Lisinopril.' }],
        vitals: [
            { date: new Date().toISOString(), bp: { systolic: 128, diastolic: 82 }, glucose: 110, hr: 75, o2: 98 },
            { date: new Date(Date.now() - 86400000 * 30).toISOString(), bp: { systolic: 135, diastolic: 85 }, glucose: 115, hr: 78, o2: 97 },
        ],
        labResults: [
            { name: 'HbA1c', unit: '%', normalRange: { min: 4.8, max: 5.6 }, history: [{ date: new Date().toISOString(), value: 6.1 }, { date: new Date(Date.now() - 86400000 * 90).toISOString(), value: 6.5 }] },
            { name: 'Cholesterol', unit: 'mg/dL', normalRange: { min: 125, max: 200 }, history: [{ date: new Date().toISOString(), value: 195 }, { date: new Date(Date.now() - 86400000 * 90).toISOString(), value: 210 }] },
        ],
        imagingStudies: [{ id: 'img_001', type: 'Chest X-Ray', bodyPart: 'Chest', date: '2023-03-10', radiologistReport: 'Lungs are clear. No acute abnormalities noted. IMPRESSION: Normal chest x-ray.', images: [{ id: 'img_file_1', url: '/images/xray.jpg', description: 'PA view of chest' }] }],
        anatomyData: [
            { name: 'Heart', coordinates: { x: 100, y: 150 }, severity: 'moderate', conditions: ['Hypertension'], labs: ['Cholesterol: 195 mg/dL'], imaging: [] },
            { name: 'Pancreas', coordinates: { x: 110, y: 180 }, severity: 'moderate', conditions: ['Type 2 Diabetes'], labs: ['HbA1c: 6.1%'], imaging: [] },
        ],
        appointments: [{ date: new Date().toISOString().split('T')[0], reason: 'Diabetes Follow-up', doctor: 'Dr. El-Masry' }],
        collaborators: [
            { id: 'collab_1', name: 'Dr. Salma Said', specialty: 'Endocrinologist', avatar: 'https://i.pravatar.cc/150?u=drsalmasaid', interventions: [{ date: new Date(Date.now() - 86400000 * 14).toISOString(), note: 'Reviewed latest HbA1c results. Recommending continued use of Metformin.' }] },
            { id: 'collab_2', name: 'Dr. Khaled Badawy', specialty: 'Neurologist', avatar: 'https://i.pravatar.cc/150?u=drkhaledbadawy', interventions: [{ date: new Date(Date.now() - 86400000 * 45).toISOString(), note: 'Patient reported occasional migraines. Advised on trigger management.' }] }
        ]
    },
    {
        id: 2,
        name: 'Karim Mahmoud',
        age: 55,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=karim',
        bloodType: 'A-',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 4).toISOString(),
        contact: { phone: '(555) 987-6543', email: 'karim.m@example.com', address: '456 Maple Drive, Alexandria, Egypt' },
        treatmentStatus: 'Active',
        chronicConditions: ['Coronary Artery Disease'],
        allergies: ['None'],
        medications: [{ name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', status: 'current' }],
        surgeries: [{ date: '2021-02-14', procedure: 'Coronary Angioplasty', notes: 'Stent placed in LAD artery.' }],
        hospitalizations: [{ date: '2021-02-12', reason: 'Myocardial Infarction', duration: '3 days' }],
        medicalHistory: [{ date: '2021-02-12', condition: 'Admitted for heart attack', notes: 'Underwent angioplasty.' }],
        vitals: [{ date: new Date().toISOString(), bp: { systolic: 122, diastolic: 78 }, glucose: 95, hr: 68, o2: 99 }],
        labResults: [],
        appointments: [{ date: new Date().toISOString().split('T')[0], reason: 'Post-Op Check-up', doctor: 'Dr. El-Masry' }],
        collaborators: []
    },
    {
        id: 3,
        name: 'Youssef Ali',
        age: 68,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=youssef',
        bloodType: 'B+',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 40).toISOString(),
        contact: { phone: '(555) 234-5678', email: 'youssef.a@example.com', address: '789 Oak Street, Giza, Egypt' },
        treatmentStatus: 'Stable',
        chronicConditions: ['COPD', 'Osteoarthritis'],
        allergies: ['Sulfa drugs'],
        medications: [
            { name: 'Tiotropium Bromide', dosage: '18mcg', frequency: 'Once daily', status: 'current' },
            { name: 'Celecoxib', dosage: '200mg', frequency: 'As needed for pain', status: 'current' },
        ],
        surgeries: [],
        hospitalizations: [{ date: '2022-11-05', reason: 'COPD Exacerbation', duration: '5 days' }],
        medicalHistory: [{ date: '2019-03-10', condition: 'Diagnosed with COPD', notes: 'Patient is a former smoker.' }],
        vitals: [{ date: new Date(Date.now() - 86400000 * 2).toISOString(), bp: { systolic: 130, diastolic: 84 }, glucose: 102, hr: 80, o2: 94 }],
        labResults: [],
        appointments: [{ date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0], reason: 'COPD Follow-up', doctor: 'Dr. El-Masry' }],
        collaborators: [{ id: 'collab_3', name: 'Dr. Rania Fawzy', specialty: 'Pulmonologist', avatar: 'https://i.pravatar.cc/150?u=drraniafawzy', interventions: [{ date: new Date(Date.now() - 86400000 * 30).toISOString(), note: 'Spirometry results reviewed. Continue current medication regimen.' }] }]
    },
    {
        id: 4,
        name: 'Fatima Ibrahim',
        age: 29,
        gender: 'Female',
        avatar: 'https://i.pravatar.cc/150?u=fatima',
        bloodType: 'AB-',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 8).toISOString(),
        contact: { phone: '(555) 345-6789', email: 'fatima.i@example.com', address: '101 Pine Avenue, Luxor, Egypt' },
        treatmentStatus: 'Active',
        chronicConditions: ['Asthma', 'Anxiety'],
        allergies: ['Dust Mites'],
        medications: [
            { name: 'Albuterol Inhaler', dosage: '90mcg', frequency: 'As needed', status: 'current' },
            { name: 'Sertraline', dosage: '50mg', frequency: 'Once daily', status: 'current' },
        ],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [{ date: '2023-01-20', condition: 'Recent asthma flare-up', notes: 'Managed with rescue inhaler.' }],
        vitals: [{ date: new Date(Date.now() - 86400000 * 1).toISOString(), bp: { systolic: 118, diastolic: 76 }, glucose: 90, hr: 85, o2: 99 }],
        labResults: [],
        appointments: [{ date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0], reason: 'Asthma Check-up', doctor: 'Dr. El-Masry' }],
        collaborators: []
    },
    {
        id: 5,
        name: 'Omar Said',
        age: 8,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=omar',
        bloodType: 'O-',
        country: 'Egypt',
        joinDate: new Date().toISOString(),
        contact: { phone: '(555) 456-7890', email: 'omar.s@example.com', address: '212 Birch Road, Aswan, Egypt' },
        treatmentStatus: 'Active',
        chronicConditions: ['Type 1 Diabetes'],
        allergies: ['None'],
        medications: [{ name: 'Insulin Glargine', dosage: '10 units', frequency: 'Once daily', status: 'current' }],
        surgeries: [],
        hospitalizations: [{ date: '2022-09-15', reason: 'New diagnosis of T1D', duration: '4 days' }],
        medicalHistory: [{ date: '2022-09-15', condition: 'Diagnosed with Type 1 Diabetes', notes: 'Started on insulin therapy.' }],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: [{ id: 'collab_4', name: 'Dr. Hany Ramzy', specialty: 'Pediatric Endocrinologist', avatar: 'https://i.pravatar.cc/150?u=drhanyramzy', interventions: [{ date: new Date(Date.now() - 86400000 * 2).toISOString(), note: 'Initial referral. Awaiting first appointment.' }] }]
    },
    {
        id: 6,
        name: 'Layla Mansour',
        age: 76,
        gender: 'Female',
        avatar: 'https://i.pravatar.cc/150?u=layla',
        bloodType: 'A+',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 1).toISOString(),
        contact: { phone: '(555) 567-8901', email: 'layla.m@example.com', address: '333 Elm Street, Sharm El Sheikh, Egypt' },
        treatmentStatus: 'Critical',
        chronicConditions: ['Atrial Fibrillation', 'Osteoporosis'],
        allergies: ['None'],
        medications: [
            { name: 'Apixaban', dosage: '5mg', frequency: 'Twice daily', status: 'current' },
            { name: 'Alendronate', dosage: '70mg', frequency: 'Once weekly', status: 'current' },
        ],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [{ date: new Date().toISOString(), bp: { systolic: 110, diastolic: 70 }, glucose: 98, hr: 115, o2: 97 }],
        labResults: [],
        appointments: [{ date: new Date().toISOString().split('T')[0], reason: 'Urgent Care', doctor: 'Dr. El-Masry' }],
        collaborators: []
    },
    {
        id: 7,
        name: 'Mohamed Adel',
        age: 34,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=mohamed',
        bloodType: 'B-',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 50).toISOString(),
        contact: { phone: '(555) 678-9012', email: 'mohamed.a@example.com', address: '444 Cedar Blvd, Hurghada, Egypt' },
        treatmentStatus: 'Stable',
        chronicConditions: ['Migraines', 'GERD'],
        allergies: ['None'],
        medications: [
            { name: 'Sumatriptan', dosage: '100mg', frequency: 'As needed for migraine', status: 'current' },
            { name: 'Omeprazole', dosage: '20mg', frequency: 'Once daily', status: 'current' },
        ],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: []
    },
    {
        id: 8,
        name: 'Nour Gamal',
        age: 51,
        gender: 'Female',
        avatar: 'https://i.pravatar.cc/150?u=nour',
        bloodType: 'O+',
        country: 'Egypt',
        joinDate: new Date().toISOString(),
        contact: { phone: '(555) 789-0123', email: 'nour.g@example.com', address: '555 Spruce Lane, Mansoura, Egypt' },
        treatmentStatus: 'Active',
        chronicConditions: ['Rheumatoid Arthritis'],
        allergies: ['None'],
        medications: [{ name: 'Methotrexate', dosage: '15mg', frequency: 'Once weekly', status: 'current' }],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: [{ id: 'collab_5', name: 'Dr. Dalia Abdelaziz', specialty: 'Rheumatologist', avatar: 'https://i.pravatar.cc/150?u=drdalia', interventions: [{ date: new Date(Date.now() - 86400000 * 1).toISOString(), note: 'Patient starting on Methotrexate. Monitoring for side effects.' }] }]
    },
    {
        id: 9,
        name: 'Ali Metwally',
        age: 45,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=ali',
        bloodType: 'A-',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 9).toISOString(),
        contact: { phone: '(555) 890-1234', email: 'ali.m@example.com', address: '666 Pine Street, Tanta, Egypt' },
        treatmentStatus: 'Stable',
        chronicConditions: ['Depression', 'Insomnia'],
        allergies: ['None'],
        medications: [
            { name: 'Escitalopram', dosage: '10mg', frequency: 'Once daily', status: 'current' },
            { name: 'Zolpidem', dosage: '5mg', frequency: 'As needed for sleep', status: 'current' },
        ],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: []
    },
    {
        id: 10,
        name: 'Hana Tarek',
        age: 22,
        gender: 'Female',
        avatar: 'https://i.pravatar.cc/150?u=hana',
        bloodType: 'B+',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 18).toISOString(),
        contact: { phone: '(555) 901-2345', email: 'hana.t@example.com', address: '777 Willow Way, Ismailia, Egypt' },
        treatmentStatus: 'Active',
        chronicConditions: ["Crohn's Disease"],
        allergies: ['None'],
        medications: [{ name: 'Adalimumab', dosage: '40mg', frequency: 'Every 2 weeks', status: 'current' }],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: [{ id: 'collab_6', name: 'Dr. Mina Gerges', specialty: 'Gastroenterologist', avatar: 'https://i.pravatar.cc/150?u=drminagerges', interventions: [{ date: new Date(Date.now() - 86400000 * 10).toISOString(), note: 'Patient responding well to Adalimumab therapy. Follow up in 6 months.' }] }]
    },
    {
        id: 11,
        name: 'Tarek Hassan',
        age: 63,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=tarek',
        bloodType: 'AB+',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 400).toISOString(),
        contact: { phone: '(555) 012-3456', email: 'tarek.h@example.com', address: '888 Redwood Ave, Suez, Egypt' },
        treatmentStatus: 'Stable',
        chronicConditions: ['Chronic Kidney Disease (Stage 3)'],
        allergies: ['Ibuprofen'],
        medications: [{ name: 'Enalapril', dosage: '5mg', frequency: 'Once daily', status: 'current' }],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: []
    },
    {
        id: 12,
        name: 'Mona Khaled',
        age: 38,
        gender: 'Female',
        avatar: 'https://i.pravatar.cc/150?u=mona',
        bloodType: 'O-',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 22).toISOString(),
        contact: { phone: '(555) 123-4567', email: 'mona.k@example.com', address: '999 Sequoia Dr, Port Said, Egypt' },
        treatmentStatus: 'Stable',
        chronicConditions: ['Hypothyroidism'],
        allergies: ['None'],
        medications: [{ name: 'Levothyroxine', dosage: '75mcg', frequency: 'Once daily', status: 'current' }],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: []
    },
    {
        id: 13,
        name: 'Amr Diab',
        age: 19,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=amr',
        bloodType: 'A+',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 2).toISOString(),
        contact: { phone: '(555) 234-5678', email: 'amr.d@example.com', address: '111 Cypress Ct, Zagazig, Egypt' },
        treatmentStatus: 'Active',
        chronicConditions: ['ACL Tear (Right Knee)'],
        allergies: ['None'],
        medications: [{ name: 'Pain relievers', dosage: 'PRN', frequency: 'As needed', status: 'current' }],
        surgeries: [{ date: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0], procedure: 'ACL Reconstruction (Scheduled)' }],
        hospitalizations: [],
        medicalHistory: [{ date: new Date(Date.now() - 86400000 * 2).toISOString(), condition: 'Sports injury', notes: 'MRI confirmed complete ACL tear.' }],
        vitals: [],
        labResults: [],
        appointments: [{ date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0], reason: 'Pre-op Consultation', doctor: 'Dr. El-Masry' }],
        collaborators: []
    },
    {
        id: 14,
        name: 'Amina Sherif',
        age: 81,
        gender: 'Female',
        avatar: 'https://i.pravatar.cc/150?u=amina',
        bloodType: 'B-',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 35).toISOString(),
        contact: { phone: '(555) 345-6789', email: 'amina.s@example.com', address: '222 Magnolia Pl, Faiyum, Egypt' },
        treatmentStatus: 'Stable',
        chronicConditions: ['Macular Degeneration', 'Hearing Loss'],
        allergies: ['None'],
        medications: [{ name: 'Vitamin C, E, Zinc', dosage: 'Varies', frequency: 'Once daily', status: 'current' }],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [],
        collaborators: [{ id: 'collab_7', name: 'Dr. Yasmin Adel', specialty: 'Ophthalmologist', avatar: 'https://i.pravatar.cc/150?u=dryasmin', interventions: [{ date: new Date(Date.now() - 86400000 * 15).toISOString(), note: 'Continue AREDS2 supplement. Monitor vision changes.' }] }]
    },
    {
        id: 15,
        name: 'Mostafa Lotfy',
        age: 58,
        gender: 'Male',
        avatar: 'https://i.pravatar.cc/150?u=mostafa',
        bloodType: 'O+',
        country: 'Egypt',
        joinDate: new Date(Date.now() - 86400000 * 6).toISOString(),
        contact: { phone: '(555) 456-7890', email: 'mostafa.l@example.com', address: '333 Juniper Ln, Minya, Egypt' },
        treatmentStatus: 'Active',
        chronicConditions: ['Gout', 'Sleep Apnea'],
        allergies: ['None'],
        medications: [
            { name: 'Allopurinol', dosage: '300mg', frequency: 'Once daily', status: 'current' },
            { name: 'CPAP Machine', dosage: 'N/A', frequency: 'Nightly', status: 'current' },
        ],
        surgeries: [],
        hospitalizations: [],
        medicalHistory: [],
        vitals: [],
        labResults: [],
        appointments: [{ date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0], reason: 'Gout Flare-up', doctor: 'Dr. El-Masry' }],
        collaborators: []
    }
];


export const calendarAppointmentsData: CalendarAppointment[] = [
    { date: new Date().toISOString().split('T')[0], time: '10:00 AM', patientName: 'Samira Hassan', type: 'Follow-up' },
    { date: new Date().toISOString().split('T')[0], time: '11:30 AM', patientName: 'Karim Mahmoud', type: 'Check-up' },
    { date: new Date().toISOString().split('T')[0], time: '02:00 PM', patientName: 'Layla Mansour', type: 'Consultation' },
    { date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0], time: '09:30 AM', patientName: 'Fatima Ibrahim', type: 'Follow-up' },
    { date: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString().split('T')[0], time: '09:00 AM', patientName: 'Ali Metwally', type: 'Consultation' },
    { date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0], time: '10:30 AM', patientName: 'Youssef Ali', type: 'Check-up' },
    { date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0], time: '01:00 PM', patientName: 'Amr Diab', type: 'Procedure' },
    { date: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString().split('T')[0], time: '01:00 PM', patientName: 'Samira Hassan', type: 'Check-up' },
];

export const labOrdersData: LabOrder[] = [
    { id: 'lab_001', patientId: '1', testIds: ['cbc', 'bmp'], urgency: 'Routine', notes: 'Annual check-up labs', status: 'Pending', orderDate: new Date().toISOString() },
    { id: 'lab_002', patientId: '2', testIds: ['lipid', 'hba1c'], urgency: 'STAT', notes: 'Post-MI follow-up', status: 'Pending', orderDate: new Date(Date.now() - 86400000 * 3).toISOString() },
    { id: 'lab_003', patientId: '1', testIds: ['cmp'], urgency: 'Routine', notes: '', status: 'Completed', orderDate: new Date(Date.now() - 86400000 * 10).toISOString(), completionDate: new Date(Date.now() - 86400000 * 5).toISOString() },
    { id: 'lab_004', patientId: '15', testIds: ['bmp', 'lipid'], urgency: 'Routine', notes: 'Follow up on Gout management.', status: 'Pending', orderDate: new Date(Date.now() - 86400000 * 1).toISOString() },
    { id: 'lab_005', patientId: '11', testIds: ['cmp', 'cbc'], urgency: 'Routine', notes: 'CKD monitoring', status: 'Completed', orderDate: new Date(Date.now() - 86400000 * 20).toISOString(), completionDate: new Date(Date.now() - 86400000 * 15).toISOString() },

];

export const appointmentTypeColors: Record<string, string> = {
    'Check-up': 'bg-sky-400',
    'Consultation': 'bg-violet-400',
    'Follow-up': 'bg-lime-400',
    'Procedure': 'bg-amber-500',
    'Post-Op Check-up': 'bg-teal-400',
    'Diabetes Follow-up': 'bg-indigo-400',
};

export const availableLabTests: LabTest[] = [
    { id: 'cbc', name: 'Complete Blood Count (CBC)', category: 'Hematology' },
    { id: 'bmp', name: 'Basic Metabolic Panel (BMP)', category: 'Chemistry' },
    { id: 'cmp', name: 'Comprehensive Metabolic Panel (CMP)', category: 'Chemistry' },
    { id: 'lipid', name: 'Lipid Panel', category: 'Chemistry' },
    { id: 'hba1c', name: 'Hemoglobin A1c', category: 'Endocrinology' },
    { id: 'tsh', name: 'Thyroid-Stimulating Hormone (TSH)', category: 'Endocrinology' },
];

export const alertsData: Alert[] = [
    {
        id: 'alert_1',
        patient: patientData[0],
        vitalType: 'Blood Pressure',
        vitalValue: '145/92 mmHg',
        timestamp: new Date(),
        status: 'New'
    },
    {
        id: 'alert_2',
        patient: patientData[5], // Layla Mansour
        vitalType: 'Heart Rate',
        vitalValue: '115 bpm',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        status: 'New'
    },
     {
        id: 'alert_3',
        patient: patientData[2], // Youssef Ali
        vitalType: 'O2 Saturation',
        vitalValue: '91%',
        timestamp: new Date(Date.now() - 86400000 * 2), // 2 days ago
        status: 'Acknowledged'
    }
];

export const messagesData: Message[] = [
    {
        id: 1,
        sender: 'Samira Hassan',
        senderType: 'Patient',
        senderAvatar: patientData[0].avatar,
        subject: 'Question about medication',
        body: 'Hi Dr. El-Masry, I was wondering if it\'s okay to take my Lisinopril with food? Thanks!',
        timestamp: new Date(),
        isRead: false,
    },
    {
        id: 2,
        sender: 'Dr. Badawy (Neurology)',
        senderType: 'Doctor',
        senderAvatar: 'https://i.pravatar.cc/150?u=drkhaledbadawy',
        subject: 'Referral Update: Karim Mahmoud',
        body: 'Hi Dr. El-Masry, thank you for the referral. I saw Karim today and have started him on a new treatment plan for his migraines. Full report is attached. Best, Dr. Badawy',
        timestamp: new Date(Date.now() - 86400000 * 5),
        isRead: true,
        replies: [
            { id: 101, sender: 'You', body: 'Thanks for the update, Dr. Badawy. Much appreciated.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 22) }
        ]
    },
    {
        id: 3,
        sender: 'Fatima Ibrahim',
        senderType: 'Patient',
        senderAvatar: patientData[3].avatar,
        subject: 'Refill Request',
        body: 'Hello, could I please get a refill for my Albuterol inhaler? It is running low.',
        timestamp: new Date(Date.now() - 86400000 * 1), // Yesterday
        isRead: true,
    }
];

export const doctorAvailability = {
  availableDays: [1, 2, 3, 4, 5], // Monday to Friday
  timeSlots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'],
  appointmentTypes: ['Check-up', 'Consultation', 'Follow-up', 'Procedure'] as const,
};


export const doctorProfileData: DoctorProfile = {
    name: 'Dr. Ahmed El-Masry',
    specialty: 'Cardiologist, SYNAPSE Clinic',
    bio: 'Dedicated cardiologist with over 15 years of experience in managing complex heart conditions. Passionate about leveraging technology to improve patient outcomes.',
    avatar: 'https://i.pravatar.cc/150?u=ahmedelmasry',
    stats: {
        followers: 1250,
        following: 340,
        posts: 48,
    },
    about: {
        experience: 'Lead Cardiologist at SYNAPSE Clinic since 2020. Formerly Senior Cardiologist at Springfield General Hospital (2010-2020).',
        certifications: ['Board Certified in Cardiology', 'Fellow of the American College of Cardiology (FACC)', 'Certified in Advanced Cardiac Life Support (ACLS)'],
    },
};

export const doctorPostsData: DoctorPost[] = [
    { id: 1, date: '2023-10-26', content: 'Excited to share our latest research on the impact of AI in early detection of arrhythmias. The results are promising!', likes: 128, comments: 15 },
    { id: 2, date: '2023-10-15', content: 'Clinic update: We are now offering advanced lipid panel testing. A great tool for preventative cardiology.', likes: 95, comments: 8 },
];

export const followersData: Follower[] = [
    { id: 1, name: 'Dr. Khaled Badawy', specialty: 'Neurologist', avatar: 'https://i.pravatar.cc/150?u=drkhaledbadawy' },
    { id: 2, name: 'Dr. Salma Said', specialty: 'Endocrinologist', avatar: 'https://i.pravatar.cc/150?u=drsalmasaid' },
];

export const followingData: Follower[] = [
    { id: 3, name: 'Dr. Mahmoud Selim', specialty: 'General Surgeon', avatar: 'https://i.pravatar.cc/150?u=drmahmoudselim' },
];