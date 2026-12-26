import { useState, useEffect } from "react";

export default function useTheme() {

    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem("pokedex.theme.v1");

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }

        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }

        return "light";
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");

        localStorage.setItem("pokedex.theme.v1", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme(current => current === "light" ? "dark" : "light");
    }

    return { theme, toggleTheme };
}