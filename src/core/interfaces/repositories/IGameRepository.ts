import { Game } from "../../domain/entities/Game";
import { GameId } from "../../domain/types";

export interface IGameRepository {
    findById(id: GameId): Promise<Game | null>;
    getAll(): Promise<Game[]>; // <--- Add this
    save(game: Game): Promise<void>;
}