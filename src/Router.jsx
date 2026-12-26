import { createHashRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import App from "./App.jsx";
import About from "./About.jsx";
import RosterPage from "./RosterPage.jsx";
import NotFound from "./NotFound.jsx";
import PokemonPage from "./PokemonPage.jsx";
import TeamPage from "./TeamPage.jsx";
import ComparePage from "./ComparePage.jsx";
import QuizPage from "./QuizPage.jsx";

const router = createHashRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <RosterPage />
            },
            {
                path: "pokemon/:id",
                element: <PokemonPage />
            },
            {
                path: "team",
                element: <TeamPage />
            },
            {
                path: "compare",
                element: <ComparePage />
            },
            {
                path: "quiz",
                element: <QuizPage />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "*",
                element: <NotFound />
            },
        ]
    }
]);

export default function Router() {
    return <RouterProvider router={router} />;
}
