import { ActionType, asGameId } from "../types";
// Strict separation for verbatimModuleSyntax:
import type {
    GameId,
    IGameAction,
    IScore,
    TeamId
} from "../types";

export class Game {
    public readonly id: GameId;
    public readonly homeTeamId: TeamId;
    public readonly awayTeamId: TeamId;

    private _actions: IGameAction[];
    private _isFinalized: boolean;

    constructor(id: string, homeTeamId: TeamId, awayTeamId: TeamId, actions: IGameAction[] = [], isFinalized = false) {
        this.id = asGameId(id);
        this.homeTeamId = homeTeamId;
        this.awayTeamId = awayTeamId;
        this._actions = actions;
        this._isFinalized = isFinalized;
    }

    public get score(): { home: IScore; away: IScore } {
        const initialScore: IScore = { goals: 0, shots: 0, hits: 0, turnovers: 0 };

        // Deep copy
        const home = { ...initialScore };
        const away = { ...initialScore };

        for (const action of this._actions) {
            const stats = action.teamId === this.homeTeamId ? home : away;

            switch (action.type) {
                case ActionType.GOAL:
                    stats.goals++;
                    stats.shots++;
                    break;
                case ActionType.SHOT:
                    stats.shots++;
                    break;
                case ActionType.HIT:
                    stats.hits++;
                    break;
                case ActionType.TURNOVER:
                    stats.turnovers++;
                    break;
            }
        }

        return { home, away };
    }

    public get actions(): ReadonlyArray<IGameAction> {
        return this._actions;
    }

    public get isFinalized(): boolean {
        return this._isFinalized;
    }

    public addAction(action: IGameAction): void {
        if (this._isFinalized) {
            throw new Error("Cannot add actions to a finalized game");
        }

        if (action.teamId !== this.homeTeamId && action.teamId !== this.awayTeamId) {
            throw new Error("Action belongs to a team not participating in this game");
        }

        this._actions.push(action);
    }

    public removeAction(actionId: string): void {
        if (this._isFinalized) {
            throw new Error("Cannot edit a finalized game");
        }
        this._actions = this._actions.filter(a => a.id !== actionId);
    }

    public finalizeGame(): void {
        this._isFinalized = true;
    }
}