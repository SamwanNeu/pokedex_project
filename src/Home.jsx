import { Link } from "react-router";

export default function Home() {
    return(
        <main>
            <h1>Pokedex</h1>
            <p>Choose a Pokemn to see its details</p>
            <nav aria-label="Main navigation">
                <Link to="/pokemon">Browse Pokemon</Link>
                <Link to="/about">About</Link>
            </nav>
        </main>
    )
}