import { TeamId, asTeamId } from "../types";
import { Player } from "./Player";

export class Team {
    public readonly id: TeamId;
    public readonly name: string;
    public readonly colorPrimary: string;
    public readonly colorSecondary: string;
    public readonly logoUrl: string;

    // The roster is loaded with the team
    private _roster: Player[];

    constructor(
        id: string,
        name: string,
        colorPrimary: string,
        colorSecondary: string,
        logoUrl: string,
        roster: Player[] = []
    ) {
        this.id = asTeamId(id);
        this.name = name;
        this.colorPrimary = colorPrimary;
        this.colorSecondary = colorSecondary;
        this.logoUrl = logoUrl;
        this._roster = roster;
    }

    public get roster(): ReadonlyArray<Player> {
        return this._roster;
    }

    public getPlayersByPosition(position: string): Player[] {
        return this._roster.filter(p => p.position === position);
    }
}