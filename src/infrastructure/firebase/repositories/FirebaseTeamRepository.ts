import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../config";
import { ITeamRepository } from "@core/interfaces/repositories/ITeamRepository";
import { Team } from "@core/domain/entities/Team";
import { Player } from "@core/domain/entities/Player";
import {asTeamId, Position, TeamId} from "@core/domain/types";

export class FirebaseTeamRepository implements ITeamRepository {
    private readonly collectionName = "teams";

    async getAll(): Promise<Team[]> {
        // In a real app with 100+ teams, we would NOT fetch rosters here (Performance).
        // But for your scale, eager loading everything is acceptable and simplifies the UI.
        const snapshot = await getDocs(collection(db, this.collectionName));

        // Map each doc to a findById call to get the roster
        // We use Promise.all to fetch them in parallel
        return Promise.all(snapshot.docs.map(doc => this.findById(asTeamId(doc.id)) as Promise<Team>));
    }

    async findById(id: TeamId): Promise<Team | null> {
        const teamDocRef = doc(db, this.collectionName, id);
        const teamSnap = await getDoc(teamDocRef);

        if (!teamSnap.exists()) return null;

        const data = teamSnap.data();

        // Fetch the 'players' subcollection
        const playersRef = collection(teamDocRef, "players");
        const playersSnap = await getDocs(playersRef);

        const roster = playersSnap.docs.map(pDoc => {
            const pData = pDoc.data();
            return new Player(
                pDoc.id,
                id,
                pData.name,
                pData.jerseyNumber,
                pData.position as Position
            );
        });

        return new Team(
            teamSnap.id,
            data.name,
            data.colorPrimary,
            data.colorSecondary,
            data.logoUrl || "",
            roster
        );
    }

    async save(team: Team): Promise<void> {
        const teamDocRef = doc(db, this.collectionName, team.id);

        // 1. Save Team Metadata
        await setDoc(teamDocRef, {
            name: team.name,
            colorPrimary: team.colorPrimary,
            colorSecondary: team.colorSecondary,
            logoUrl: team.logoUrl
        });

        // 2. Save Players to Subcollection
        for (const player of team.roster) {
            const playerDocRef = doc(teamDocRef, "players", player.id);
            await setDoc(playerDocRef, {
                name: player.name,
                jerseyNumber: player.jerseyNumber,
                position: player.position,
                teamId: team.id
            });
        }
    }
}