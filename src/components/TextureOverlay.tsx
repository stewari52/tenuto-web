import React from 'react';

export const TextureOverlay: React.FC<{ className?: string }> = ({ className = '' }) => {
    return (
        <div
            className={`absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-overlay ${className}`}
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`,
            }}
        />
    );
};

export const DepthShadow: React.FC<{ level: 1 | 2 | 3 | 4; className?: string; children: React.ReactNode }> = ({ 
    level, 
    className = '', 
    children 
}) => {
    const shadowStyles = {
        1: '0 1px 2px rgba(10, 10, 10, 0.08)',
        2: '0 2px 8px rgba(10, 10, 10, 0.12)',
        3: '0 4px 16px rgba(10, 10, 10, 0.16)',
        4: '0 8px 24px rgba(10, 10, 10, 0.2)',
    };

    return (
        <div
            className={className}
            style={{
                boxShadow: shadowStyles[level],
            }}
        >
            {children}
        </div>
    );
};
