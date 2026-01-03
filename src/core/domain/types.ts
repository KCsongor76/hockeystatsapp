// src/core/domain/types.ts

// 1. Branded IDs (Type Safety)
export type PlayerId = string & { readonly __brand: unique symbol };
export type TeamId = string & { readonly __brand: unique symbol };
export type GameId = string & { readonly __brand: unique symbol };

// Safe Casters
export const asPlayerId = (id: string) => id as PlayerId;
export const asTeamId = (id: string) => id as TeamId;
export const asGameId = (id: string) => id as GameId;

// 2. Constants (Replaces Enums to satisfy erasableSyntaxOnly)
export const ActionType = {
    GOAL: "GOAL",
    SHOT: "SHOT",
    HIT: "HIT",
    TURNOVER: "TURNOVER",
    PENALTY: "PENALTY"
} as const;

// This trick extracts the union type: "GOAL" | "SHOT" | ...
export type ActionType = (typeof ActionType)[keyof typeof ActionType];

export const Position = {
    FORWARD: "FORWARD",
    DEFENDER: "DEFENDER",
    GOALIE: "GOALIE"
} as const;

export type Position = (typeof Position)[keyof typeof Position];

// 3. Interfaces
export interface IGameAction {
    id: string;
    type: ActionType;
    period: number;
    time: string; // "MM:SS"
    coordinates: { x: number; y: number };
    playerId: PlayerId;
    teamId: TeamId;
    assistIds?: PlayerId[];
}