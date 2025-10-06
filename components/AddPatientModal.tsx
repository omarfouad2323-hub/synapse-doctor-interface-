import React, { useState } from 'react';
import type { Patient } from '../types';

interface AddPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (patientData: Omit<Patient, 'id' | 'avatar' | 'bloodType' | 'country' | 'joinDate' | 'treatmentStatus' | 'allergies' | 'medications' | 'surgeries' | 'hospitalizations' | 'medicalHistory' | 'vitals' | 'labResults' | 'imagingStudies' | 'anatomyData' | 'appointments' | 'notes' | 'collaborators'>) => void;
}

const AddPatientModal: React.FC<AddPatientModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Female' as 'Male' | 'Female',
    phone: '',
    email: '',
    address: '',
    chronicConditions: [''],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleConditionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({...prev, chronicConditions: [e.target.value]}))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ageAsNumber = parseInt(formData.age, 10);
    if (isNaN(ageAsNumber) || ageAsNumber <= 0) {
        alert("Please enter a valid age.");
        return;
    }
    
    onSubmit({
        name: formData.name,
        age: ageAsNumber,
        gender: formData.gender,
        contact: {
            phone: formData.phone,
            email: formData.email,
            address: formData.address,
        },
        chronicConditions: formData.chronicConditions,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
        onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-6 border-b border-slate-200">
            <h2 className="text-2xl font-bold text-text-primary">Add New Patient</h2>
            <p className="text-sm text-text-secondary">Enter the patient's details to create a new record.</p>
        </header>
        
        <form id="add-patient-form" onSubmit={handleSubmit} className="flex-grow overflow-y-auto p-6 space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1">Full Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="age" className="block text-sm font-medium text-text-primary mb-1">Age</label>
                    <input type="number" name="age" id="age" value={formData.age} onChange={handleChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"/>
                </div>
                <div>
                    <label htmlFor="gender" className="block text-sm font-medium text-text-primary mb-1">Gender</label>
                    <select name="gender" id="gender" value={formData.gender} onChange={handleChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight bg-white">
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                    </select>
                </div>
            </div>
             <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-1">Phone Number</label>
                <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"/>
            </div>
             <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1">Email Address</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"/>
            </div>
             <div>
                <label htmlFor="address" className="block text-sm font-medium text-text-primary mb-1">Address</label>
                <textarea name="address" id="address" value={formData.address} onChange={handleChange} required rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"/>
            </div>
             <div>
                <label htmlFor="chronicConditions" className="block text-sm font-medium text-text-primary mb-1">Primary Condition</label>
                <input type="text" name="chronicConditions" id="chronicConditions" value={formData.chronicConditions[0]} onChange={handleConditionChange} placeholder="e.g., Hypertension" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"/>
            </div>
        </form>

        <footer className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-white border border-slate-300 text-text-primary rounded-md hover:bg-slate-100">Cancel</button>
            <button type="submit" form="add-patient-form" className="px-4 py-2 bg-highlight text-white rounded-md hover:brightness-110">Add Patient</button>
        </footer>
      </div>
    </div>
  );
};

export default AddPatientModal;