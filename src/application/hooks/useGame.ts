import { useState, useCallback, useEffect } from 'react';
import { Game } from '@core/domain/entities/Game';
import { useServices } from '@application/contexts/ServiceContext';
import { ActionType, IGameAction, asTeamId, asPlayerId, asGameId } from '@core/domain/types';

export const useGame = (gameId?: string) => {
    const { gameRepository } = useServices();
    const [game, setGame] = useState<Game | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);

    // 1. Load or Initialize Game
    useEffect(() => {
        const loadGame = async () => {
            setLoading(true);
            try {
                if (gameId) {
                    const loaded = await gameRepository.findById(asGameId(gameId));
                    if (loaded) setGame(loaded);
                } else {
                    // For testing, we create a dummy game if no ID is passed
                    // In the real app, this would happen in a "New Game" wizard
                    const newGame = new Game(
                        crypto.randomUUID(),
                        asTeamId("home-team"),
                        asTeamId("away-team")
                    );
                    setGame(newGame);
                }
            } catch (err) {
                setError("Failed to load game");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadGame();
    }, [gameId, gameRepository]);

    // 2. Action Handler (The Core Logic)
    const addAction = useCallback((
        type: ActionType,
        teamId: string,
        x: number,
        y: number,
        time: string // <--- NEW ARGUMENT
    ) => {
        if (!game) return;

        const newAction: IGameAction = {
            id: crypto.randomUUID(),
            type,
            teamId: asTeamId(teamId),
            playerId: asPlayerId("unknown-player"), // We will fix this shortly if needed
            period: 1, // We will tackle periods later
            time: time, // <--- USE IT HERE
            coordinates: { x, y }
        };

        // Mutate the Domain Entity (The Entity enforces the rules)
        try {
            game.addAction(newAction);

            // Force React re-render by creating a shallow copy reference
            // (Since Game is a class, React doesn't see changes unless the obj ref changes)
            // Ideally, we would implement a 'clone' method on Game, but this works for now.
            setGame(Object.assign(Object.create(Object.getPrototypeOf(game)), game));

            // Autosave trigger (could be debounced in a real app)
            gameRepository.save(game).then(() => setLastSaved(new Date()));

        } catch (e: any) {
            alert(e.message); // Simple error handling for now
        }
    }, [game, gameRepository]);

    return { game, loading, error, lastSaved, addAction };
};