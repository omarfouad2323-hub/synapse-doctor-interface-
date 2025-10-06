
import React, { useState, useRef, MouseEvent, WheelEvent } from 'react';
import { ViewerIcons } from '../constants';

interface InteractiveImageProps {
  imageUrl: string;
}

const InteractiveImage: React.FC<InteractiveImageProps> = ({ imageUrl }) => {
    const [transform, setTransform] = useState({ scale: 1, rotate: 0, x: 0, y: 0 });
    const isPanning = useRef(false);
    const lastMousePos = useRef({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
        e.preventDefault();
        const scaleAmount = 0.1;
        const newScale = transform.scale - e.deltaY * scaleAmount * 0.1;
        setTransform(prev => ({ ...prev, scale: Math.max(0.5, Math.min(newScale, 5)) }));
    };

    const handleMouseDown = (e: MouseEvent<HTMLImageElement>) => {
        e.preventDefault();
        if (transform.scale > 1) {
            isPanning.current = true;
            lastMousePos.current = { x: e.clientX, y: e.clientY };
            (e.target as HTMLImageElement).style.cursor = 'grabbing';
        }
    };

    const handleMouseMove = (e: MouseEvent<HTMLImageElement>) => {
        if (!isPanning.current) return;
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        lastMousePos.current = { x: e.clientX, y: e.clientY };

        setTransform(prev => {
            const newX = prev.x + dx;
            const newY = prev.y + dy;
            return { ...prev, x: newX, y: newY };
        });
    };
    
    const handleMouseUpOrLeave = (e: MouseEvent<HTMLImageElement>) => {
        isPanning.current = false;
        (e.target as HTMLImageElement).style.cursor = transform.scale > 1 ? 'grab' : 'default';
    };

    const handleZoom = (direction: 'in' | 'out') => {
        const scaleAmount = 0.2;
        const newScale = direction === 'in' ? transform.scale + scaleAmount : transform.scale - scaleAmount;
        setTransform(prev => ({ ...prev, scale: Math.max(0.5, Math.min(newScale, 5)) }));
    };
    
    const handleRotate = (direction: 'left' | 'right') => {
        setTransform(prev => ({ ...prev, rotate: prev.rotate + (direction === 'left' ? -90 : 90) }));
    };

    const resetTransform = () => {
        setTransform({ scale: 1, rotate: 0, x: 0, y: 0 });
    };

    return (
        <div 
            ref={containerRef}
            className="w-full h-full bg-slate-900 overflow-hidden relative group rounded-lg"
            onWheel={handleWheel}
        >
            <img
                src={imageUrl}
                alt="Medical Scan"
                style={{
                    transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale}) rotate(${transform.rotate}deg)`,
                    transition: 'transform 0.1s ease-out',
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    cursor: transform.scale > 1 ? 'grab' : 'default',
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
                onMouseLeave={handleMouseUpOrLeave}
                draggable={false}
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm p-1.5 rounded-lg flex items-center gap-1 transition-opacity opacity-0 group-hover:opacity-100">
                <button onClick={() => handleZoom('in')} className="p-1.5 text-white hover:bg-white/20 rounded"><ViewerIcons.ZoomIn className="w-5 h-5" /></button>
                <button onClick={() => handleZoom('out')} className="p-1.5 text-white hover:bg-white/20 rounded"><ViewerIcons.ZoomOut className="w-5 h-5" /></button>
                <button onClick={() => handleRotate('left')} className="p-1.5 text-white hover:bg-white/20 rounded"><ViewerIcons.RotateLeft className="w-5 h-5" /></button>
                <button onClick={() => handleRotate('right')} className="p-1.5 text-white hover:bg-white/20 rounded"><ViewerIcons.RotateRight className="w-5 h-5" /></button>
                <button onClick={resetTransform} className="p-1.5 text-white hover:bg-white/20 rounded"><ViewerIcons.Reset className="w-5 h-5" /></button>
            </div>
        </div>
    );
};

export default InteractiveImage;
