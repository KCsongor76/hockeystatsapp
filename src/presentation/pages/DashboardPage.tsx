import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useServices } from '@application/contexts/ServiceContext';
import { Game } from '@core/domain/entities/Game';
import { Team } from '@core/domain/entities/Team';

// Helper component for a Game Card
const GameCard: React.FC<{ game: Game; teams: Record<string, Team> }> = ({ game, teams }) => {
    const home = teams[game.homeTeamId];
    const away = teams[game.awayTeamId];

    // Safety check if teams haven't loaded yet
    if (!home || !away) return null;

    const isFinished = (game as any)._isFinished; // Accessing private field via 'any' for now, or add a getter to Game entity

    return (
        <Link
            to={isFinished ? `/game/${game.id}/summary` : `/game/${game.id}`}
            className="block bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6"
        >
            <div className="flex justify-between items-center">
                <div className="flex-1 text-right">
                    <div className="font-bold text-gray-900 text-lg">{home.name}</div>
                    <div className="text-3xl font-black text-blue-900">{game.score.home.goals}</div>
                </div>

                <div className="px-6 text-center">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        {isFinished ? "FINAL" : "LIVE"}
                    </div>
                    <div className="text-xl font-bold text-gray-300">VS</div>
                </div>

                <div className="flex-1 text-left">
                    <div className="font-bold text-gray-900 text-lg">{away.name}</div>
                    <div className="text-3xl font-black text-blue-900">{game.score.away.goals}</div>
                </div>
            </div>
        </Link>
    );
};

export const DashboardPage: React.FC = () => {
    const { gameRepository, teamRepository } = useServices();
    const [games, setGames] = useState<Game[]>([]);
    const [teams, setTeams] = useState<Record<string, Team>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                // 1. Fetch all Games and Teams
                const [allGames, allTeams] = await Promise.all([
                    gameRepository.getAll(),
                    teamRepository.getAll()
                ]);

                // 2. Create a lookup map for teams (ID -> Team)
                const teamMap: Record<string, Team> = {};
                allTeams.forEach(t => teamMap[t.id] = t);
                setTeams(teamMap);

                // 3. Set Games
                setGames(allGames);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadDashboard();
    }, [gameRepository, teamRepository]);

    if (loading) return <div className="p-10 text-center">Loading Dashboard...</div>;

    return (
        <div className="max-w-5xl mx-auto py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Game Dashboard</h1>
                <Link
                    to="/game/new"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow"
                >
                    + New Game
                </Link>
            </div>

            {games.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <h2 className="text-xl font-medium text-gray-500">No games found</h2>
                    <p className="text-gray-400 mt-2">Start a new game to see it here.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {games.map(game => (
                        <GameCard key={game.id} game={game} teams={teams} />
                    ))}
                </div>
            )}
        </div>
    );
};