import { Team } from "../../domain/entities/Team";
import { TeamId } from "../../domain/types";

export interface ITeamRepository {
    getAll(): Promise<Team[]>;
    findById(id: TeamId): Promise<Team | null>;
    save(team: Team): Promise<void>;
}