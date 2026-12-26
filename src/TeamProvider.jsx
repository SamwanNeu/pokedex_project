import { TeamContext } from "./TeamContext";
import useTeam from "./useTeam";

export default function TeamProvider({ children }) {

    const team = useTeam();

    return (
        <TeamContext.Provider value={team}>
            {children}
        </TeamContext.Provider>
    );
}