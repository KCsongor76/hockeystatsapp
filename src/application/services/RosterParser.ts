import { Player } from "@core/domain/entities/Player";
import { Position } from "@core/domain/types";

export class RosterParser {
    static parse(rawText: string, teamId: string): Player[] {
        const lines = rawText.split('\n');
        const players: Player[] = [];

        for (const line of lines) {
            // Skip headers or empty lines
            if (!line.includes('|') || line.toLowerCase().includes('jersey_number')) continue;

            const parts = line.split('|').map(p => p.trim());
            if (parts.length < 3) continue;

            const [jerseyStr, name, posStr] = parts;
            const jerseyNumber = parseInt(jerseyStr, 10);

            // --- FIX IS HERE: Explicitly type the variable ---
            let position: Position = Position.FORWARD;

            const lowerPos = posStr.toLowerCase();
            if (lowerPos.includes('def')) position = Position.DEFENDER;
            if (lowerPos.includes('goal')) position = Position.GOALIE;

            if (!isNaN(jerseyNumber) && name) {
                players.push(new Player(
                    crypto.randomUUID(),
                    teamId,
                    name,
                    jerseyNumber,
                    position
                ));
            }
        }
        return players;
    }
}