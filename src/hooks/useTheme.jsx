// local
import ThemeContext from "../context/createTheme";

// context
import { useContext } from "react";

// context hook
export default function useTheme() {
    const { themeValue, toggleTheme } = useContext(ThemeContext);

    return { themeValue, toggleTheme };
}