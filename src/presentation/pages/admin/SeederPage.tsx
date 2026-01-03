import React, { useState } from 'react';
import { useServices } from '@application/contexts/ServiceContext';
import { RosterParser } from '@application/services/RosterParser';
import { Team } from '@core/domain/entities/Team';
import clsx from 'clsx';

export const SeederPage: React.FC = () => {
    const { teamRepository } = useServices();
    const [teamName, setTeamName] = useState('');
    const [logoUrl, setLogoUrl] = useState('');
    const [primaryColor, setPrimaryColor] = useState('#000000');
    const [secondaryColor, setSecondaryColor] = useState('#ffffff');
    const [rosterData, setRosterData] = useState('');
    const [status, setStatus] = useState<string | null>(null);

    const handleSeed = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Seeding...');

        try {
            const teamId = crypto.randomUUID();

            // 1. Parse Roster
            const players = RosterParser.parse(rosterData, teamId);

            // 2. Create Team Entity
            const newTeam = new Team(
                teamId,
                teamName,
                primaryColor,
                secondaryColor,
                logoUrl,
                players
            );

            // 3. Save via Repository
            await teamRepository.save(newTeam);

            setStatus(`Success! Added ${teamName} with ${players.length} players.`);
            // Reset form (optional)
            setTeamName('');
            setRosterData('');
        } catch (err: any) {
            console.error(err);
            setStatus('Error: ' + err.message);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow mt-10">
            <h2 className="text-2xl font-bold mb-6">Database Seeder</h2>

            <form onSubmit={handleSeed} className="space-y-4">
                {/* Team Metadata */}
                <div>
                    <label className="block text-sm font-medium">Team Name</label>
                    <input
                        className="w-full border p-2 rounded"
                        value={teamName}
                        onChange={e => setTeamName(e.target.value)}
                        placeholder="e.g. SC Csikszereda"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Primary Color</label>
                        <input
                            type="color"
                            className="w-full h-10"
                            value={primaryColor}
                            onChange={e => setPrimaryColor(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Secondary Color</label>
                        <input
                            type="color"
                            className="w-full h-10"
                            value={secondaryColor}
                            onChange={e => setSecondaryColor(e.target.value)}
                        />
                    </div>
                </div>

                {/* Roster Paste Area */}
                <div>
                    <label className="block text-sm font-medium">Roster Data (Paste from .txt)</label>
                    <p className="text-xs text-gray-500 mb-2">Format: Number | Name | Position</p>
                    <textarea
                        className="w-full border p-2 rounded h-48 font-mono text-sm"
                        value={rosterData}
                        onChange={e => setRosterData(e.target.value)}
                        placeholder="88 | Patrick Kane | Forward..."
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 font-bold"
                >
                    SEED TEAM
                </button>

                {status && (
                    <div className={clsx(
                        "p-4 rounded text-center font-bold",
                        status.startsWith('Success') ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    )}>
                        {status}
                    </div>
                )}
            </form>
        </div>
    );
};