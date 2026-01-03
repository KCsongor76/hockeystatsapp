import { describe, it, expect } from "vitest";
import { Game } from "./Game";
import {ActionType, asGameId, asPlayerId, asTeamId, type IGameAction} from "../types";

// Helper to create dummy actions quickly
const createAction = (
    type: ActionType,
    teamId: string,
    period = 1
): IGameAction => ({
    id: crypto.randomUUID(),
    type,
    teamId: asTeamId(teamId),
    playerId: asPlayerId("player-1"),
    period,
    time: "10:00",
    coordinates: { x: 50, y: 50 }
});

describe("Game Entity", () => {
    const homeId = asTeamId("team-home");
    const awayId = asTeamId("team-away");
    const gameId = asGameId("game-1");

    it("should initialize with a 0-0 score", () => {
        const game = new Game(gameId, homeId, awayId);

        expect(game.score.home.goals).toBe(0);
        expect(game.score.away.goals).toBe(0);
        expect(game.isFinalized).toBe(false);
    });

    it("should correctly calculate score based on actions", () => {
        const game = new Game(gameId, homeId, awayId);

        // 1. Home Team scores a GOAL
        game.addAction(createAction(ActionType.GOAL, homeId));

        // 2. Away Team takes a SHOT (no goal)
        game.addAction(createAction(ActionType.SHOT, awayId));

        const score = game.score;

        // Verify Home Stats
        expect(score.home.goals).toBe(1);
        expect(score.home.shots).toBe(1); // Goal counts as a shot implicitly

        // Verify Away Stats
        expect(score.away.goals).toBe(0);
        expect(score.away.shots).toBe(1);
    });

    it("should prevent adding actions for non-participating teams", () => {
        const game = new Game(gameId, homeId, awayId);
        const randomTeamId = "team-random";

        expect(() => {
            game.addAction(createAction(ActionType.GOAL, randomTeamId));
        }).toThrow(/not participating/);
    });

    it("should lock the game when finalized", () => {
        const game = new Game(gameId, homeId, awayId);

        game.finalizeGame();
        expect(game.isFinalized).toBe(true);

        expect(() => {
            game.addAction(createAction(ActionType.GOAL, homeId));
        }).toThrow(/finalized/);
    });

    it("should return a copy of the score to prevent external mutation", () => {
        const game = new Game(gameId, homeId, awayId);

        const score1 = game.score;
        score1.home.goals = 999; // Attempt to hack the score externally

        const score2 = game.score;
        expect(score2.home.goals).toBe(0); // Should remain 0
    });
});