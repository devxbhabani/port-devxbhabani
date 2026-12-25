import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Manifesto from "./components/Manifesto";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import SplashScreen from "./components/SplashScreen";
import ThemeToggle from "./components/ThemeToggle";
import CustomCursor from "./components/CustomCursor";
import { ThemeProvider } from "./context/ThemeContext";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
	const [isLoading, setIsLoading] = useState(true);

	// Lock body scroll while loading
	useEffect(() => {
		if (isLoading) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "auto";
		}
	}, [isLoading]);

	return (
		<ThemeProvider>
			<SmoothScroll>
				<AnimatePresence mode="wait">
					{isLoading && (
						<SplashScreen
							key="splash"
							finishLoading={() => setIsLoading(false)}
						/>
					)}
				</AnimatePresence>

				<CustomCursor />
				<ThemeToggle />

				<div className="relative w-full selection:bg-red-600 selection:text-white">
					<Hero />
					<AboutMe />
					<Manifesto />
					<Projects />
					<TechStack />
					<Contact />
					<Footer />
				</div>
				<Analytics />
				<SpeedInsights />
			</SmoothScroll>
		</ThemeProvider>
	);
}

export default App;
