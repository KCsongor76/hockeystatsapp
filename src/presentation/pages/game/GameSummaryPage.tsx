import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useServices } from '@application/contexts/ServiceContext';
import { Game } from '@core/domain/entities/Game';
import { Team } from '@core/domain/entities/Team';
import { asGameId } from '@core/domain/types';

export const GameSummaryPage: React.FC = () => {
    const { gameId } = useParams();
    const { gameRepository, teamRepository } = useServices();

    const [game, setGame] = useState<Game | null>(null);
    const [homeTeam, setHomeTeam] = useState<Team | null>(null);
    const [awayTeam, setAwayTeam] = useState<Team | null>(null);

    useEffect(() => {
        if (!gameId) return;

        const loadData = async () => {
            const g = await gameRepository.findById(asGameId(gameId));
            if (g) {
                setGame(g);
                const [h, a] = await Promise.all([
                    teamRepository.findById(g.homeTeamId),
                    teamRepository.findById(g.awayTeamId)
                ]);
                setHomeTeam(h);
                setAwayTeam(a);
            }
        };
        loadData();
    }, [gameId, gameRepository, teamRepository]);

    if (!game || !homeTeam || !awayTeam) return <div className="p-10 text-center">Loading Box Score...</div>;

    // Calculate Save Percentage
    const calcSavePct = (goalsAllowed: number, shotsFaced: number) => {
        if (shotsFaced === 0) return "1.000";
        return (1 - (goalsAllowed / shotsFaced)).toFixed(3);
    };

    return (
        <div className="max-w-4xl mx-auto py-10">
            {/* Header */}
            <div className="bg-white shadow rounded-lg p-8 mb-8 text-center border-t-8 border-blue-600">
                <h1 className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-4">Final Score</h1>
                <div className="flex justify-center items-center gap-12">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-gray-900">{homeTeam.name}</div>
                        <div className="text-6xl font-black text-blue-900 mt-2">{game.score.home.goals}</div>
                        <div className="text-sm text-gray-500 mt-2">{game.score.home.shots} Shots</div>
                    </div>

                    <div className="text-2xl font-bold text-gray-400">VS</div>

                    <div className="text-center">
                        <div className="text-3xl font-bold text-gray-900">{awayTeam.name}</div>
                        <div className="text-6xl font-black text-blue-900 mt-2">{game.score.away.goals}</div>
                        <div className="text-sm text-gray-500 mt-2">{game.score.away.shots} Shots</div>
                    </div>
                </div>
            </div>

            {/* Advanced Stats Table */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b">
                    <h3 className="text-lg font-bold text-gray-800">Team Statistics</h3>
                </div>
                <table className="w-full text-left">
                    <thead>
                    <tr className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                        <th className="px-6 py-3">Stat</th>
                        <th className="px-6 py-3 text-center">{homeTeam.name}</th>
                        <th className="px-6 py-3 text-center">{awayTeam.name}</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                    <tr>
                        <td className="px-6 py-4 font-medium">Goals</td>
                        <td className="px-6 py-4 text-center font-bold">{game.score.home.goals}</td>
                        <td className="px-6 py-4 text-center font-bold">{game.score.away.goals}</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-medium">Shots on Goal</td>
                        <td className="px-6 py-4 text-center">{game.score.home.shots}</td>
                        <td className="px-6 py-4 text-center">{game.score.away.shots}</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-medium">Shooting %</td>
                        <td className="px-6 py-4 text-center">
                            {((game.score.home.goals / Math.max(1, game.score.home.shots)) * 100).toFixed(1)}%
                        </td>
                        <td className="px-6 py-4 text-center">
                            {((game.score.away.goals / Math.max(1, game.score.away.shots)) * 100).toFixed(1)}%
                        </td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-medium">Save % (Goalie)</td>
                        <td className="px-6 py-4 text-center">
                            {calcSavePct(game.score.away.goals, game.score.home.shots)}
                        </td>
                        <td className="px-6 py-4 text-center">
                            {calcSavePct(game.score.home.goals, game.score.away.shots)}
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>

            <div className="mt-8 text-center">
                <Link to="/" className="text-blue-600 hover:underline">← Back to Home</Link>
            </div>
        </div>
    );
};