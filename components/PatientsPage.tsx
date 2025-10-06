import React, { useState, useMemo } from 'react';
import type { Patient } from '../types';
import { ProfileIcons, ActionIcons } from '../constants';
import AddPatientModal from './AddPatientModal';

// Levenshtein distance function for fuzzy matching
const getLevenshteinDistance = (s1: string, s2: string): number => {
  // Wagner-Fischer algorithm with two rows optimization
  s1 = s1.toLowerCase();
  s2 = s2.toLowerCase();

  const costs = new Array(s2.length + 1);
  for (let i = 0; i <= s1.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= s2.length; j++) {
      if (i === 0) {
        costs[j] = j;
      } else {
        if (j > 0) {
          let newValue = costs[j - 1];
          if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
          }
          costs[j - 1] = lastValue;
          lastValue = newValue;
        }
      }
    }
    if (i > 0) {
      costs[s2.length] = lastValue;
    }
  }
  return costs[s2.length];
};

type SortableKey = 'name' | 'age' | 'gender' | 'chronicConditions' | 'treatmentStatus';
type SortDirection = 'asc' | 'desc';

interface SortConfig {
    key: SortableKey;
    direction: SortDirection;
}

interface PatientsPageProps {
  patients: Patient[];
  onPatientSelect: (patient: Patient) => void;
  onAddPatient: (patientData: Omit<Patient, 'id' | 'avatar' | 'bloodType' | 'country' | 'joinDate' | 'treatmentStatus' | 'allergies' | 'medications' | 'surgeries' | 'hospitalizations' | 'medicalHistory' | 'vitals' | 'labResults' | 'imagingStudies' | 'anatomyData' | 'appointments' | 'notes' | 'collaborators'>) => void;
}

const SortableHeader: React.FC<{
    columnKey: SortableKey;
    title: string;
    sortConfig: SortConfig[];
    requestSort: (key: SortableKey, event: React.MouseEvent) => void;
}> = ({ columnKey, title, sortConfig, requestSort }) => {
    const sortInfo = sortConfig.find(sc => sc.key === columnKey);
    const isSorting = !!sortInfo;
    const direction = sortInfo?.direction;
    const sortIndex = isSorting ? sortConfig.findIndex(sc => sc.key === columnKey) : -1;

    return (
        <th scope="col" className="px-6 py-3">
            <button
                type="button"
                onClick={(e) => requestSort(columnKey, e)}
                className="flex items-center gap-1.5 group text-xs text-text-secondary uppercase font-semibold"
                title="Hold Shift to sort by multiple columns"
            >
                <span>{title}</span>
                <span className={`transition-opacity flex items-center gap-0.5 ${isSorting ? 'opacity-100' : 'opacity-30 group-hover:opacity-100'}`}>
                    {isSorting ? (
                        direction === 'asc' ? '▲' : '▼'
                    ) : (
                        '◆' // Neutral symbol
                    )}
                    {isSorting && sortConfig.length > 1 && (
                      <span className="text-[10px] font-bold leading-none bg-slate-300 text-slate-600 rounded-full w-3.5 h-3.5 flex items-center justify-center">{sortIndex + 1}</span>
                    )}
                </span>
            </button>
        </th>
    );
};


const PatientsPage: React.FC<PatientsPageProps> = ({ patients, onPatientSelect, onAddPatient }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);
    const [sortConfig, setSortConfig] = useState<SortConfig[]>([{ key: 'name', direction: 'asc' }]);

    const filteredPatients = useMemo(() => {
        const lowercasedFilter = searchTerm.toLowerCase().trim();
        if (!lowercasedFilter) return patients;

        const fuzzyThreshold = Math.floor(lowercasedFilter.length / 4);
        
        return patients.filter(p => {
            const lowercasedName = p.name.toLowerCase();
            if (lowercasedName.includes(lowercasedFilter)) return true;

            const nameParts = lowercasedName.split(' ');
            const fuzzyNameMatch = nameParts.some(part => getLevenshteinDistance(lowercasedFilter, part) <= fuzzyThreshold);
            
            const conditionMatch = p.chronicConditions.length > 0 && p.chronicConditions[0].toLowerCase().includes(lowercasedFilter);
            const statusMatch = p.treatmentStatus.toLowerCase().includes(lowercasedFilter);
            
            return fuzzyNameMatch || conditionMatch || statusMatch;
        });
    }, [patients, searchTerm]);

    const sortedPatients = useMemo(() => {
        let sortableItems = [...filteredPatients];
        if (sortConfig.length > 0) {
            sortableItems.sort((a, b) => {
                for (const config of sortConfig) {
                    const { key, direction } = config;
                    let aValue: string | number;
                    let bValue: string | number;

                    if (key === 'chronicConditions') {
                        aValue = a.chronicConditions[0] || '';
                        bValue = b.chronicConditions[0] || '';
                    } else {
                        aValue = a[key];
                        bValue = b[key];
                    }
                    
                    let comparison = 0;
                    if (typeof aValue === 'number' && typeof bValue === 'number') {
                        comparison = aValue - bValue;
                    } else {
                        comparison = String(aValue).localeCompare(String(bValue));
                    }
                    
                    if (comparison !== 0) {
                        return direction === 'asc' ? comparison : -comparison;
                    }
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredPatients, sortConfig]);

    const requestSort = (key: SortableKey, event: React.MouseEvent) => {
        setSortConfig(prevSortConfig => {
            const existingSortIndex = prevSortConfig.findIndex(sc => sc.key === key);

            if (event.shiftKey) {
                // Multi-sort
                const newSortConfig = [...prevSortConfig];
                if (existingSortIndex > -1) {
                    // Column is already in sort, just toggle direction
                    newSortConfig[existingSortIndex].direction =
                        newSortConfig[existingSortIndex].direction === 'asc' ? 'desc' : 'asc';
                } else {
                    // Add new column to sort
                    newSortConfig.push({ key, direction: 'asc' });
                }
                return newSortConfig;
            } else {
                // Single-sort
                if (existingSortIndex > -1 && prevSortConfig.length === 1) {
                    // It's the only sorted column, just toggle direction
                    return [{ key, direction: prevSortConfig[0].direction === 'asc' ? 'desc' : 'asc' }];
                } else {
                    // Replace with this new sort
                    return [{ key, direction: 'asc' }];
                }
            }
        });
    };

    const statusStyles: Record<Patient['treatmentStatus'], string> = {
        Stable: 'bg-green-100 text-green-800',
        Active: 'bg-blue-100 text-blue-800',
        Critical: 'bg-red-100 text-red-800',
    };

    return (
        <div className="w-full animate-fadeIn">
            <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Patients</h1>
                    <p className="text-text-secondary">Browse and manage all patient records.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative w-full sm:w-72">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-text-secondary/80" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search by name, condition, or status..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-slate-200 text-text-primary placeholder-text-secondary/80 focus:outline-none focus:ring-2 focus:ring-highlight/50"
                        />
                    </div>
                     <button 
                        onClick={() => setIsAddPatientModalOpen(true)}
                        className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 bg-highlight text-white rounded-full shadow-sm hover:brightness-110 transition-all"
                    >
                        <ActionIcons.Plus className="w-5 h-5"/>
                        <span className="text-sm font-semibold hidden sm:inline">Add Patient</span>
                    </button>
                </div>
            </header>

            {sortedPatients.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-200/80">
                    <table className="w-full text-sm text-left text-text-primary">
                        <thead className="bg-slate-50">
                            <tr>
                                <SortableHeader columnKey="name" title="Patient Name" sortConfig={sortConfig} requestSort={requestSort} />
                                <SortableHeader columnKey="age" title="Age" sortConfig={sortConfig} requestSort={requestSort} />
                                <SortableHeader columnKey="gender" title="Gender" sortConfig={sortConfig} requestSort={requestSort} />
                                <SortableHeader columnKey="chronicConditions" title="Primary Condition" sortConfig={sortConfig} requestSort={requestSort} />
                                <SortableHeader columnKey="treatmentStatus" title="Status" sortConfig={sortConfig} requestSort={requestSort} />
                                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedPatients.map(patient => (
                                <tr 
                                    key={patient.id} 
                                    className="bg-white border-b border-slate-200/80 last:border-b-0 hover:bg-slate-50/70 transition-colors cursor-pointer"
                                    onClick={() => onPatientSelect(patient)}
                                >
                                    <td className="px-6 py-4 font-medium text-text-primary whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <img className="w-10 h-10 rounded-full" src={patient.avatar} alt={`${patient.name} avatar`} />
                                            <span>{patient.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{patient.age}</td>
                                    <td className="px-6 py-4">{patient.gender}</td>
                                    <td className="px-6 py-4">{patient.chronicConditions[0] || 'N/A'}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusStyles[patient.treatmentStatus]}`}>
                                            {patient.treatmentStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onPatientSelect(patient);
                                            }}
                                            className="font-medium text-highlight hover:underline"
                                        >
                                            View Profile
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <ProfileIcons.User className="mx-auto h-12 w-12 text-slate-400" />
                    <p className="mt-4 font-semibold text-text-primary">No patients found</p>
                    <p className="text-sm text-text-secondary mt-1">
                        {searchTerm ? "Try adjusting your search term." : "There are no patients in the system."}
                    </p>
                </div>
            )}
            <AddPatientModal
                isOpen={isAddPatientModalOpen}
                onClose={() => setIsAddPatientModalOpen(false)}
                onSubmit={onAddPatient}
            />
        </div>
    );
};

export default PatientsPage;