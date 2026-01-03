import React from 'react';
import { IGameAction } from '@core/domain/types';

interface RinkBoardProps {
    actions: ReadonlyArray<IGameAction>;
    onRinkClick: (x: number, y: number) => void;
}

export const RinkBoard: React.FC<RinkBoardProps> = ({ actions, onRinkClick }) => {
    const handleClick = (e: React.MouseEvent<HTMLImageElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        // Calculate percentage (0-100)
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        console.log("Click coords:", x, y); // Debugging line
        onRinkClick(x, y);
    };

    return (
        <div className="relative w-full border-4 border-gray-900 rounded-xl overflow-hidden shadow-2xl bg-white">
            {/* The Rink Image */}
            <img
                src="/rink.jpg"
                alt="Hockey Rink"
                className="w-full h-auto object-cover cursor-crosshair block"
                onClick={handleClick}
            />

            {/* Render Action Icons */}
            {actions.map(action => (
                <div
                    key={action.id}
                    className="absolute w-5 h-5 bg-red-600 rounded-full border-2 border-white transform -translate-x-1/2 -translate-y-1/2 shadow-md pointer-events-none z-10"
                    style={{
                        left: `${action.coordinates.x}%`,
                        top: `${action.coordinates.y}%`
                    }}
                    title={`${action.type} by ${action.teamId}`}
                />
            ))}
        </div>
    );
};