import React, { useState } from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import { useGame } from '@application/hooks/useGame';
import { useGameRosters } from '@application/hooks/useGameRosters'; // <--- New Hook
import { RinkBoard } from '@presentation/components/game/RinkBoard';
import { Modal } from '@presentation/components/common/Modal'; // <--- New Component
import { ActionWizard } from '@presentation/components/game/ActionWizard'; // <--- New Component
import { ActionType } from '@core/domain/types';
import {useServices} from "@application/contexts/ServiceContext.tsx";

export const GamePage: React.FC = () => {
    const navigate = useNavigate();
    const { gameId } = useParams();
    const { game, addAction, loading } = useGame(gameId);
    const { gameRepository } = useServices();

    // 1. Fetch Rosters
    const { homeTeam, awayTeam } = useGameRosters(game);

    // 2. Local State for Wizard
    const [isWizardOpen, setWizardOpen] = useState(false);
    const [pendingCoords, setPendingCoords] = useState<{ x: number, y: number } | null>(null);
    const [clockTime, setClockTime] = useState("20:00");

    if (loading || !game) return <div className="text-center mt-20">Loading Game...</div>;

    // 3. Handle Rink Click -> Open Wizard
    const handleRinkClick = (x: number, y: number) => {
        setPendingCoords({ x, y });
        setWizardOpen(true);
    };

    // 4. Handle Wizard Completion
    const handleWizardComplete = (type: ActionType, teamId: string, playerId: string, time: string) => {
        if (pendingCoords) {
            // Pass the 'time' from the wizard to the hook
            addAction(type, teamId, pendingCoords.x, pendingCoords.y, time);

            // Update the sticky clock so next time it remembers
            setClockTime(time);
        }
        setWizardOpen(false);
        setPendingCoords(null);
    };

    const handleEndGame = async () => {
        if (!game || !window.confirm("Are you sure you want to finalize this game? This cannot be undone.")) return;

        try {
            game.finalizeGame();
            await gameRepository.save(game);
            navigate(`/game/${game.id}/summary`);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div className="flex flex-col gap-6 mb-20">
            {/* Scoreboard Header */}
            <div className="bg-gray-900 text-white p-6 rounded-lg flex justify-between items-center shadow-lg">
                <div className="text-center w-1/3">
                    <h2 className="text-xl md:text-2xl font-bold truncate">
                        {homeTeam ? homeTeam.name : "HOME"}
                    </h2>
                    <div className="text-5xl font-mono mt-2">{game.score.home.goals}</div>
                    <div className="text-sm text-gray-400">Shots: {game.score.home.shots}</div>
                </div>

                <div className="text-2xl font-bold text-gray-600">VS</div>

                <div className="text-center w-1/3">
                    <h2 className="text-xl md:text-2xl font-bold truncate">
                        {awayTeam ? awayTeam.name : "AWAY"}
                    </h2>
                    <div className="text-5xl font-mono mt-2">{game.score.away.goals}</div>
                    <div className="text-sm text-gray-400">Shots: {game.score.away.shots}</div>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={handleEndGame}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded shadow transition-colors"
                >
                    End Game & Finalize
                </button>
            </div>

            {/* Main Action Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <RinkBoard actions={game.actions} onRinkClick={handleRinkClick} />
                    <p className="text-center text-gray-500 mt-2 text-sm">
                        Tap anywhere on the rink to record an action.
                    </p>
                </div>

                {/* Event Log (Sidebar) */}
                <div className="bg-white p-4 rounded-lg shadow h-96 overflow-y-auto">
                    <h3 className="font-bold text-lg mb-4 border-b pb-2">Action Log</h3>
                    <ul className="space-y-3">
                        {[...game.actions].reverse().map(action => (
                            <li key={action.id} className="text-sm border-l-4 pl-3 py-1 border-blue-500 bg-gray-50">
                                <div className="flex justify-between font-bold text-gray-800">
                                    <span>{action.type}</span>
                                    <span className="text-xs text-gray-500 font-normal">{action.time}</span>
                                </div>
                                <div className="text-xs text-gray-600 mt-1">
                                    Team: {action.teamId === game.homeTeamId ? "Home" : "Away"}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* 5. The Wizard Modal */}
            <Modal
                isOpen={isWizardOpen}
                title="Log New Action"
                onClose={() => setWizardOpen(false)}
            >
                {homeTeam && awayTeam ? (
                    <ActionWizard
                        homeTeam={homeTeam}
                        awayTeam={awayTeam}
                        initialTime={clockTime}  // <--- Pass current memory
                        onComplete={handleWizardComplete}
                        onCancel={() => setWizardOpen(false)}
                    />
                ) : (
                    <div>Loading Rosters...</div>
                )}
            </Modal>
        </div>
    );
};