import { Link, useLocation } from "react-router";
import usePageTitle from "./usePageTitle";

export default function NotFound() {
    usePageTitle("Page Not Found");

    const location = useLocation();

    const isPokemonPath = /^\/pokemon\/[^/]+\/?$/.test(location.pathname);

    return (
        <main className="space-y-4">
            {isPokemonPath ? (
                <h1 className="text-2xl font-bold">
                    Pokémon not found
                </h1>
            ) : (
                <h1 className="text-2xl font-bold">
                    Page not found
                </h1>
            )}

            <nav className="flex gap-4">
                <Link to="/">
                    Roster
                </Link>

                <Link to="/team">
                    Team
                </Link>
            </nav>
        </main>
    );
}
