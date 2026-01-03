// src/core/domain/types.ts

// 1. Branded IDs
export type PlayerId = string & { readonly __brand: unique symbol };
export type TeamId = string & { readonly __brand: unique symbol };
export type GameId = string & { readonly __brand: unique symbol };

// Safe Casters (Values)
export const asPlayerId = (id: string) => id as PlayerId;
export const asTeamId = (id: string) => id as TeamId;
export const asGameId = (id: string) => id as GameId;

// 2. Constants (Values)
export const ActionType = {
    GOAL: "GOAL",
    SHOT: "SHOT",
    HIT: "HIT",
    TURNOVER: "TURNOVER",
    PENALTY: "PENALTY"
} as const;

export type ActionType = (typeof ActionType)[keyof typeof ActionType];

export const Position = {
    FORWARD: "FORWARD",
    DEFENDER: "DEFENDER",
    GOALIE: "GOALIE"
} as const;

export type Position = (typeof Position)[keyof typeof Position];

// 3. Interfaces (Types)
// --- Added missing IScore ---
export interface IScore {
    goals: number;
    shots: number;
    hits: number;
    turnovers: number;
}

export interface IGameAction {
    id: string;
    type: ActionType;
    period: number;
    time: string;
    coordinates: { x: number; y: number };
    playerId: PlayerId;
    teamId: TeamId;
    assistIds?: PlayerId[];
}