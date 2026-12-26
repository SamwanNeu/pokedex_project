import { createContext, useContext } from "react";

export const TeamContext = createContext(null);

export function useTeamContext() {

    const context = useContext(TeamContext);

    if (!context) {
        throw new Error(
            "useTeamContext must be used inside TeamProvider"
        );
    }

    return context;
}