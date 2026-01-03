import { PlayerId, Position, TeamId, asPlayerId, asTeamId } from "../types";

export class Player {
    public readonly id: PlayerId;
    public readonly teamId: TeamId;
    public readonly name: string;
    public readonly jerseyNumber: number;
    public readonly position: Position;

    constructor(
        id: string,
        teamId: string,
        name: string,
        jerseyNumber: number,
        position: Position
    ) {
        this.id = asPlayerId(id);
        this.teamId = asTeamId(teamId);
        this.name = name;
        this.jerseyNumber = jerseyNumber;
        this.position = position;
    }

    // In the future, we can add methods like:
    // public formatName(): string { return `#${this.jerseyNumber} ${this.name}`; }
}