import {collection, doc, getDoc, getDocs, setDoc} from "firebase/firestore";
import { db } from "../config";
import { IGameRepository } from "@core/interfaces/repositories/IGameRepository";
import { Game } from "@core/domain/entities/Game";
import { asTeamId, GameId, IGameAction } from "@core/domain/types";

export class FirebaseGameRepository implements IGameRepository {
    private readonly collectionName = "games";

    /**
     * Serializes the Domain Entity into a DTO (Data Transfer Object) and saves it.
     */
    async save(game: Game): Promise<void> {
        // We create a plain object representation of the Game
        // This decouples the database schema from the internal class structure
        const gameDTO = {
            id: game.id,
            homeTeamId: game.homeTeamId,
            awayTeamId: game.awayTeamId,
            // Convert ReadonlyArray to mutable array for Firestore
            actions: [...game.actions],
            isFinalized: game.isFinalized,
            lastUpdated: new Date().toISOString()
        };

        const docRef = doc(db, this.collectionName, game.id);
        await setDoc(docRef, gameDTO);
    }

    /**
     * Fetches data and Reconstructs the Domain Entity.
     */
    async findById(id: GameId): Promise<Game | null> {
        const docRef = doc(db, this.collectionName, id);
        const snapshot = await getDoc(docRef);

        if (!snapshot.exists()) {
            return null;
        }

        const data = snapshot.data();

        // RECONSTRUCTION: We feed the raw data back into the Entity constructor.
        // This ensures the 'score' property is strictly re-calculated
        // based on the actions, preserving data integrity.
        return new Game(
            data.id,
            asTeamId(data.homeTeamId),
            asTeamId(data.awayTeamId),
            data.actions as IGameAction[],
            data.isFinalized
        );
    }

    async getAll(): Promise<Game[]> {
        const snapshot = await getDocs(collection(db, this.collectionName));
        // Map all docs to Game entities
        // Note: In a real app, you would use a 'converter' to keep this clean
        return snapshot.docs.map(doc => {
            const data = doc.data();
            const game = new Game(doc.id, data.homeTeamId, data.awayTeamId);

            // Rehydrate state
            if (data.isFinished) game.finalizeGame(); // Assuming you store this flag

            // Load actions
            if (data.actions) {
                (data.actions as any[]).forEach(a => game.addAction(a));
            }
            return game;
        });
    }
}