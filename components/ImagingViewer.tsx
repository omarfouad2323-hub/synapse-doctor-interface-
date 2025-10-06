
import React, { useState, useEffect, useMemo } from 'react';
import type { Patient, ImagingStudy, ImageFile } from '../types';
import InteractiveImage from './InteractiveImage';
import { AnatomyIcons, ViewerIcons } from '../constants';

const ImagingViewer: React.FC<{ patient: Patient }> = ({ patient }) => {
    const studies = useMemo(() => patient.imagingStudies?.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) || [], [patient.imagingStudies]);

    const [selectedStudy, setSelectedStudy] = useState<ImagingStudy | null>(studies[0] || null);
    const [viewMode, setViewMode] = useState<'single' | 'double'>('single');
    
    const [paneOneImage, setPaneOneImage] = useState<ImageFile | null>(null);
    const [paneTwoImage, setPaneTwoImage] = useState<ImageFile | null>(null);
    const [activePane, setActivePane] = useState<1 | 2>(1);

    useEffect(() => {
        if (selectedStudy) {
            setPaneOneImage(selectedStudy.images[0] || null);
            setPaneTwoImage(selectedStudy.images[1] || null);
            setActivePane(1);
        } else {
            setPaneOneImage(null);
            setPaneTwoImage(null);
        }
    }, [selectedStudy]);

    const handleSelectImage = (image: ImageFile) => {
        if (viewMode === 'single') {
            setPaneOneImage(image);
        } else {
            if (activePane === 1) {
                setPaneOneImage(image);
                setActivePane(2); // Auto-switch to next pane
            } else {
                setPaneTwoImage(image);
                setActivePane(1); // Switch back to first pane
            }
        }
    };
    
    if (!studies || studies.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center text-text-secondary animate-fadeIn bg-slate-100 rounded-xl">
                <AnatomyIcons.Imaging className="w-16 h-16 text-slate-300 mb-4" />
                <p className="font-semibold">No Imaging Studies Found</p>
                <p className="text-sm">There is no imaging data available for this patient.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn min-h-[70vh]">
            {/* Study List */}
            <div className="lg:col-span-3 bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                <h4 className="font-semibold text-lg text-text-primary mb-4 border-b pb-2">Imaging Studies</h4>
                <ul className="space-y-2 max-h-[65vh] overflow-y-auto">
                    {studies.map(study => (
                        <li key={study.id}>
                            <button
                                onClick={() => setSelectedStudy(study)}
                                className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${selectedStudy?.id === study.id ? 'bg-highlight text-white shadow' : 'hover:bg-slate-100'}`}
                            >
                                <p className="font-semibold text-sm">{study.type} - {study.bodyPart}</p>
                                <p className={`text-xs ${selectedStudy?.id === study.id ? 'text-white/80' : 'text-text-secondary'}`}>{new Date(study.date).toLocaleDateString()}</p>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Viewer and Report */}
            <div className="lg:col-span-9 flex flex-col gap-6">
                <div className="flex-grow grid grid-cols-1 xl:grid-cols-3 gap-6">
                     {/* Main Viewer */}
                    <div className="xl:col-span-2 bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 flex flex-col">
                        {selectedStudy ? (
                            <>
                                <div className="flex justify-between items-center mb-2 border-b pb-2">
                                    <h5 className="font-semibold text-text-primary">
                                        {selectedStudy.type} - {new Date(selectedStudy.date).toLocaleDateString()}
                                    </h5>
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => setViewMode('single')} className={`p-1.5 rounded ${viewMode === 'single' ? 'bg-highlight text-white' : 'bg-slate-200 text-text-secondary'}`}><ViewerIcons.SingleView className="w-5 h-5"/></button>
                                        <button onClick={() => setViewMode('double')} className={`p-1.5 rounded ${viewMode === 'double' ? 'bg-highlight text-white' : 'bg-slate-200 text-text-secondary'}`}><ViewerIcons.DoubleView className="w-5 h-5"/></button>
                                    </div>
                                </div>
                                <div className={`flex-grow grid gap-2 ${viewMode === 'double' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                    <div onClick={() => setActivePane(1)} className={`cursor-pointer ring-2 ${activePane === 1 && viewMode === 'double' ? 'ring-highlight' : 'ring-transparent'}`}>
                                       {paneOneImage && <InteractiveImage imageUrl={paneOneImage.url} />}
                                    </div>
                                    {viewMode === 'double' && (
                                        <div onClick={() => setActivePane(2)} className={`cursor-pointer ring-2 ${activePane === 2 ? 'ring-highlight' : 'ring-transparent'}`}>
                                           {paneTwoImage ? <InteractiveImage imageUrl={paneTwoImage.url} /> : <div className="w-full h-full bg-slate-200/50 flex items-center justify-center text-sm text-text-secondary">Select an image</div>}
                                        </div>
                                    )}
                                </div>
                                <div className="mt-2 pt-2 border-t">
                                    <div className="flex gap-2 overflow-x-auto p-1">
                                        {selectedStudy.images.map(img => (
                                            <img
                                                key={img.id}
                                                src={img.url}
                                                alt={img.description}
                                                onClick={() => handleSelectImage(img)}
                                                className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 transition-all ${
                                                    (paneOneImage?.id === img.id || paneTwoImage?.id === img.id) ? 'border-highlight' : 'border-slate-200 hover:border-highlight/50'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </>
                        ) : (
                             <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary">
                                <AnatomyIcons.Imaging className="w-16 h-16 text-slate-300 mb-4" />
                                <p>Select a study to view images.</p>
                            </div>
                        )}
                    </div>
                     {/* Radiologist Report */}
                    <div className="xl:col-span-1 bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                        <h5 className="font-semibold text-lg text-text-primary mb-2 border-b pb-2">Radiologist Report</h5>
                         <div className="text-sm text-text-primary space-y-3 whitespace-pre-wrap max-h-[60vh] overflow-y-auto">
                            {selectedStudy ? (
                                <p>{selectedStudy.radiologistReport}</p>
                            ) : (
                                <p className="text-text-secondary">Select a study to view the report.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImagingViewer;
