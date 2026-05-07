// local
import ThemeContext from "./createTheme";

// react
import { useState } from "react";

// context provider
export default function ThemeProvider({ children }) {
    const [themeValue, setTheme] = useState(() => {
        const theme = sessionStorage.getItem("theme");
        return theme ? theme : "dark";
    });

    function toggleTheme() {
        const newTheme = themeValue === "dark" ? "light" : "dark";
        setTheme(newTheme);
        sessionStorage.setItem("theme", newTheme);
    }

    return (
        <ThemeContext.Provider value={{ themeValue, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
