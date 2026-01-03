import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useServices } from '@application/contexts/ServiceContext';
import { Team } from '@core/domain/entities/Team';
import { Game } from '@core/domain/entities/Game';
import { asTeamId } from '@core/domain/types'; // <--- Import this!
import clsx from 'clsx';

export const SetupGamePage: React.FC = () => {
    const { teamRepository, gameRepository } = useServices();
    const navigate = useNavigate();

    const [teams, setTeams] = useState<Team[]>([]);
    const [homeTeamId, setHomeTeamId] = useState('');
    const [awayTeamId, setAwayTeamId] = useState('');
    const [loading, setLoading] = useState(false);

    // 1. Fetch available teams on mount
    useEffect(() => {
        teamRepository.getAll().then(setTeams).catch(console.error);
    }, [teamRepository]);

    const handleStartGame = async () => {
        if (!homeTeamId || !awayTeamId || homeTeamId === awayTeamId) {
            alert("Please select two different teams.");
            return;
        }

        setLoading(true);
        try {
            // 2. Initialize the Game Entity
            const newGame = new Game(
                crypto.randomUUID(),
                asTeamId(homeTeamId), // <--- Cast string to TeamId
                asTeamId(awayTeamId)  // <--- Cast string to TeamId
            );

            // 3. Save it to Firestore
            await gameRepository.save(newGame);

            // 4. Redirect to the actual Game Page
            navigate(`/game/${newGame.id}`);
        } catch (error) {
            console.error(error);
            alert("Failed to create game");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">New Game Setup</h1>

            <div className="space-y-6">
                {/* Home Team Selector */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Home Team</label>
                    <select
                        className="w-full border-gray-300 rounded-md shadow-sm p-3 border"
                        value={homeTeamId}
                        onChange={e => setHomeTeamId(e.target.value)}
                    >
                        <option value="">-- Select Home Team --</option>
                        {teams.map(t => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                    </select>
                </div>

                <div className="text-center font-bold text-gray-400">VS</div>

                {/* Away Team Selector */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Away Team</label>
                    <select
                        className="w-full border-gray-300 rounded-md shadow-sm p-3 border"
                        value={awayTeamId}
                        onChange={e => setAwayTeamId(e.target.value)}
                    >
                        <option value="">-- Select Away Team --</option>
                        {teams.map(t => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={handleStartGame}
                    disabled={loading}
                    className={clsx(
                        "w-full py-3 px-4 rounded-md text-white font-bold text-lg mt-6 transition-colors",
                        loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                    )}
                >
                    {loading ? "Creating Game..." : "Start Game"}
                </button>
            </div>
        </div>
    );
};