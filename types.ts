import React from 'react';

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  avatar: string;
  bloodType: string;
  country: string;
  joinDate?: string; // Added for time-based filtering
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  treatmentStatus: 'Stable' | 'Active' | 'Critical';
  chronicConditions: string[];
  allergies: string[];
  medications: Medication[];
  surgeries: Surgery[];
  hospitalizations: Hospitalization[];
  medicalHistory: MedicalHistoryEntry[];
  vitals?: Vital[];
  labResults: LabResult[];
  imagingStudies?: ImagingStudy[];
  anatomyData?: AnatomyHotspot[];
  appointments: Appointment[];
  notes?: StructuredNote;
  collaborators?: Collaborator[];
}

export interface Intervention {
    date: string;
    note: string;
}

export interface Collaborator {
    id: string;
    name: string;
    specialty: string;
    avatar: string;
    interventions: Intervention[];
}

export interface StatCardData {
  metricId: string; // Unique ID for the metric, e.g., 'newPatients'
  icon: React.JSX.Element;
  iconName: string;
  title: string;
  value?: number;
  change?: string;
  theme: string;
}

export interface LabOrder {
    id: string;
    patientId: string;
    testIds: string[];
    urgency: 'Routine' | 'STAT';
    notes: string;
    status: 'Pending' | 'Completed';
    orderDate: string;
    completionDate?: string; // Added for time-based filtering
}

export interface StructuredNote {
    symptoms: string[];
    conditions: string[];
    medications: {
        name: string;
        dosage: string;
        frequency: string;
    }[];
}

export interface AnatomyHotspot {
  name: string;
  coordinates: { x: number; y: number };
  severity: 'normal' | 'moderate' | 'critical';
  conditions: string[];
  labs: string[];
  imaging: string[];
}

export interface Vital {
    date: string;
    bp: { systolic: number; diastolic: number };
    glucose: number;
    hr: number;
    o2: number;
}

export interface LabResult {
    name: string;
    unit: string;
    normalRange: { min: number; max: number };
    history: { date: string; value: number }[];
}

export interface ImagingStudy {
  id: string;
  type: string;
  bodyPart: string;
  date: string;
  radiologistReport: string;
  images: ImageFile[];
}

export interface ImageFile {
  id: string;
  url: string;
  description: string;
}

export interface Medication {
    name: string;
    dosage: string;
    frequency: string;
    status: 'current' | 'past';
}

export interface Surgery {
    date: string;
    procedure: string;
    notes?: string;
}

export interface Hospitalization {
    date: string;
    reason: string;
    duration: string;
    notes?: string;
}

export interface MedicalHistoryEntry {
    date: string;
    condition: string;
    notes: string;
}

export interface Appointment {
    date: string;
    reason: string;
    doctor: string;
    notes?: string;
}

export type AppointmentType = 'Check-up' | 'Consultation' | 'Follow-up' | 'Procedure';

export interface CalendarAppointment {
  date: string;
  time: string;
  patientName: string;
  type: AppointmentType;
}

export interface Alert {
  id: string;
  patient: Patient;
  vitalType: string;
  vitalValue: string;
  timestamp: Date;
  status: 'New' | 'Acknowledged' | 'Escalated' | 'Resolved';
}

export interface LabTest {
    id: string;
    name: string;
    category: string;
}

export interface Message {
    id: number;
    sender: string;
    senderType: 'Patient' | 'Doctor';
    senderAvatar?: string;
    subject: string;
    body: string;
    timestamp: Date;
    isRead: boolean;
    replies?: {
        id: number;
        sender: 'You';
        body: string;
        timestamp: Date;
    }[];
}

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}

export interface DoctorProfile {
    name: string;
    specialty: string;
    bio: string;
    avatar: string;
    stats: {
        followers: number;
        following: number;
        posts: number;
    };
    about: {
        experience: string;
        certifications: string[];
    };
}

export interface DoctorPost {
    id: number;
    date: string;
    content: string;
    likes: number;
    comments: number;
}

export interface Follower {
    id: number;
    name: string;
    specialty: string;
    avatar: string;
}