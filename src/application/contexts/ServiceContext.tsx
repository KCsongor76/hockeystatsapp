import React, { createContext, useContext, ReactNode, useMemo } from "react";
import { IGameRepository } from "@core/interfaces/repositories/IGameRepository";
import { ITeamRepository } from "@core/interfaces/repositories/ITeamRepository"; // <-- Import
import { FirebaseGameRepository } from "@infrastructure/firebase/repositories/FirebaseGameRepository";
import { FirebaseTeamRepository } from "@infrastructure/firebase/repositories/FirebaseTeamRepository"; // <-- Import

interface IServiceContainer {
    gameRepository: IGameRepository;
    teamRepository: ITeamRepository; // <-- Add property
}

const ServiceContext = createContext<IServiceContainer | null>(null);

export const ServiceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const services = useMemo(() => ({
        gameRepository: new FirebaseGameRepository(),
        teamRepository: new FirebaseTeamRepository(), // <-- Instantiate
    }), []);

    return (
        <ServiceContext.Provider value={services}>
            {children}
        </ServiceContext.Provider>
    );
};

export const useServices = () => {
    const context = useContext(ServiceContext);
    if (!context) {
        throw new Error("useServices must be used within a ServiceProvider");
    }
    return context;
};