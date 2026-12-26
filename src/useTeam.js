import { useState, useEffect } from "react";

export const MAX_TEAM_SIZE = 6;
const TEAM_KEY = "pokedex.team.v1";

function loadTeam() {
    try {
        const savedTeam = localStorage.getItem(TEAM_KEY);

        if (!savedTeam) return [];

        const ids = JSON.parse(savedTeam);

        if (!Array.isArray(ids)) return [];

        const validIds = ids.filter(id =>
            Number.isInteger(id) && id >= 1 && id <= 1025
        );

        return [...new Set(validIds)].slice(0, MAX_TEAM_SIZE);

    } catch {
        return [];
    }
}

export default function useTeam() {

    const [teamIds, setTeamIds] = useState(loadTeam);

    useEffect(() => {
        try {
            localStorage.setItem(
                TEAM_KEY,
                JSON.stringify(teamIds)
            );
        } catch (err) {
            console.warn("Unable to save team:", err);
        }
    }, [teamIds]);

    function addMember(id) {

        if (!Number.isInteger(id) || id < 1 || id > 1025) {
            return;
        }

        setTeamIds(previous => {

            if (previous.includes(id)) return previous;

            if (previous.length >= MAX_TEAM_SIZE) return previous;

            return [...previous, id];
        });
    }

    function removeMember(id) {
        setTeamIds(previous =>
            previous.filter(memberId => memberId !== id)
        );
    }

    function toggleMember(id) {

        if (teamIds.includes(id)) {
            removeMember(id);
        } else {
            addMember(id);
        }
    }

    function clearTeam() {
        setTeamIds([]);
    }

    return {
        teamIds,
        addMember,
        removeMember,
        toggleMember,
        clearTeam
    };
}