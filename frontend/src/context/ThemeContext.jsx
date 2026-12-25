import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
	theme: "dark",
	isDark: true,
	toggleTheme: () => {},
});

const getInitialTheme = () => {
	if (typeof window === "undefined") return "dark";
	const saved = window.localStorage.getItem("theme");
	if (saved === "light" || saved === "dark") return saved;
	return "dark";
};

export const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState(getInitialTheme);

	useEffect(() => {
		const root = document.documentElement;
		root.classList.toggle("dark", theme === "dark");
		window.localStorage.setItem("theme", theme);
	}, [theme]);

	const toggleTheme = () => {
		setTheme((prev) => (prev === "dark" ? "light" : "dark"));
	};

	return (
		<ThemeContext.Provider
			value={{ theme, isDark: theme === "dark", toggleTheme }}
		>
			{children}
		</ThemeContext.Provider>
	);
};

export const useTheme = () => useContext(ThemeContext);
