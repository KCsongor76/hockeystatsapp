import { useEffect, useState } from 'react';
import { Game } from '@core/domain/entities/Game';
import { Team } from '@core/domain/entities/Team';
import { useServices } from '@application/contexts/ServiceContext';

export const useGameRosters = (game: Game | null) => {
    const { teamRepository } = useServices();
    const [homeTeam, setHomeTeam] = useState<Team | null>(null);
    const [awayTeam, setAwayTeam] = useState<Team | null>(null);

    useEffect(() => {
        if (!game) return;

        const fetchTeams = async () => {
            // Fetch both teams in parallel
            const [home, away] = await Promise.all([
                teamRepository.findById(game.homeTeamId),
                teamRepository.findById(game.awayTeamId)
            ]);
            setHomeTeam(home);
            setAwayTeam(away);
        };

        fetchTeams();
    }, [game, teamRepository]);

    return { homeTeam, awayTeam };
};