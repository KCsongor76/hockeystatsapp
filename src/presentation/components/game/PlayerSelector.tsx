import React from 'react';
import { Team } from '@core/domain/entities/Team';
import { Player } from '@core/domain/entities/Player';
import clsx from 'clsx';

interface PlayerSelectorProps {
    team: Team;
    onSelect: (player: Player) => void;
}

export const PlayerSelector: React.FC<PlayerSelectorProps> = ({ team, onSelect }) => {
    // Sort players: Goalies first, then by Jersey Number
    const sortedPlayers = [...team.roster].sort((a, b) => {
        if (a.position === 'GOALIE' && b.position !== 'GOALIE') return -1;
        if (b.position === 'GOALIE' && a.position !== 'GOALIE') return 1;
        return a.jerseyNumber - b.jerseyNumber;
    });

    return (
        <div className="grid grid-cols-4 gap-3 max-h-96 overflow-y-auto">
            {sortedPlayers.map(player => (
                <button
                    key={player.id}
                    onClick={() => onSelect(player)}
                    className={clsx(
                        "flex flex-col items-center justify-center p-2 rounded border transition-all",
                        "hover:bg-blue-50 hover:border-blue-500 hover:shadow-md active:bg-blue-100",
                        player.position === 'GOALIE' ? "bg-gray-50 border-gray-300" : "bg-white border-gray-200"
                    )}
                >
                    <span className="text-xl font-black text-gray-800">{player.jerseyNumber}</span>
                    <span className="text-xs text-gray-600 text-center truncate w-full">
                        {player.name.split(' ').pop()} {/* Last name only for compactness */}
                    </span>
                </button>
            ))}
        </div>
    );
};