import React, { useState, useEffect } from 'react';
import { ActionType } from '@core/domain/types';
import { Team } from '@core/domain/entities/Team';
import { PlayerSelector } from './PlayerSelector';

interface ActionWizardProps {
    homeTeam: Team;
    awayTeam: Team;
    initialTime: string; // <--- The "Remembered" Time
    onComplete: (type: ActionType, teamId: string, playerId: string, time: string) => void; // <--- Return Time
    onCancel: () => void;
}

type WizardStep = 'TYPE' | 'TEAM' | 'PLAYER';

export const ActionWizard: React.FC<ActionWizardProps> = ({
                                                              homeTeam,
                                                              awayTeam,
                                                              initialTime,
                                                              onComplete,
                                                              onCancel
                                                          }) => {
    const [step, setStep] = useState<WizardStep>('TYPE');
    const [selectedType, setSelectedType] = useState<ActionType | null>(null);
    const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

    // Local state for the time input
    const [time, setTime] = useState(initialTime);

    // Step 1: Select Action Type (+ Time)
    if (step === 'TYPE') {
        return (
            <div className="space-y-6">
                {/* The Clock Input */}
                <div className="bg-gray-100 p-4 rounded-lg flex justify-between items-center border border-gray-300">
                    <label className="font-bold text-gray-700">Game Time:</label>
                    <input
                        type="text"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="text-2xl font-mono font-bold w-24 text-center border-2 border-blue-500 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="20:00"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {Object.values(ActionType).map(type => (
                        <button
                            key={type}
                            onClick={() => { setSelectedType(type); setStep('TEAM'); }}
                            className="p-4 bg-gray-50 border hover:bg-blue-50 hover:border-blue-500 rounded font-bold text-gray-700 transition-colors"
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // Step 2: Select Team (Unchanged)
    if (step === 'TEAM') {
        return (
            <div className="grid grid-cols-2 gap-6">
                <button
                    onClick={() => { setSelectedTeam(homeTeam); setStep('PLAYER'); }}
                    className="p-8 bg-white border-2 border-gray-200 hover:border-blue-600 rounded-xl shadow-sm text-center transition-all"
                >
                    <div className="text-sm text-gray-500 mb-2">HOME</div>
                    <div className="font-black text-xl">{homeTeam.name}</div>
                </button>

                <button
                    onClick={() => { setSelectedTeam(awayTeam); setStep('PLAYER'); }}
                    className="p-8 bg-white border-2 border-gray-200 hover:border-blue-600 rounded-xl shadow-sm text-center transition-all"
                >
                    <div className="text-sm text-gray-500 mb-2">AWAY</div>
                    <div className="font-black text-xl">{awayTeam.name}</div>
                </button>
            </div>
        );
    }

    // Step 3: Select Player (Pass 'time' back)
    if (step === 'PLAYER' && selectedTeam && selectedType) {
        return (
            <div>
                <div className="mb-4 flex justify-between items-center">
                    <h4 className="font-bold text-gray-500">
                        {selectedType} by {selectedTeam.name} @ {time}
                    </h4>
                    <button onClick={() => setStep('TEAM')} className="text-sm text-blue-600 underline">
                        Back to Team
                    </button>
                </div>

                <PlayerSelector
                    team={selectedTeam}
                    onSelect={(player) => onComplete(selectedType, selectedTeam.id, player.id, time)}
                />
            </div>
        );
    }

    return null;
};