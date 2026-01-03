import { Game } from "../../domain/entities/Game";
import type { GameId } from "../../domain/types";

export interface IGameRepository {
    save(game: Game): Promise<void>;
    findById(id: GameId): Promise<Game | null>;
}