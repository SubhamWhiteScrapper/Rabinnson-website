import { useState, useEffect } from 'react'

export default function useTheme() {
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

    useEffect(() => {
        localStorage.setItem("theme", theme);
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);


    function handleChangeTheme() {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
    }

    return { theme, setTheme, handleChangeTheme }
}