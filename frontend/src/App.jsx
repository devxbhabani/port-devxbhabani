import React, { useState, useEffect } from "react";
import {
	BrowserRouter,
	Routes,
	Route,
	Navigate,
	useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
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
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import GalleryPage from "./pages/GalleryPage";
import { ThemeProvider } from "./context/ThemeContext";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

const ScrollManager = () => {
	const { pathname, hash } = useLocation();

	useEffect(() => {
		if (hash) {
			const id = hash.slice(1);
			const timer = setTimeout(() => {
				const el = document.getElementById(id);
				if (el) {
					el.scrollIntoView({ behavior: "smooth" });
				}
			}, 60);
			return () => clearTimeout(timer);
		}
		window.scrollTo({ top: 0, behavior: "instant" });
	}, [pathname, hash]);

	return null;
};

const HomePage = () => (
	<div className="relative w-full selection:bg-red-600 selection:text-white">
		<Hero />
		<AboutMe />
		<Manifesto />
		<Projects />
		<TechStack />
		<Contact />
		<Footer />
	</div>
);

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
			<BrowserRouter>
				<SmoothScroll>
					<ScrollManager />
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

					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route path="/projects" element={<ProjectsPage />} />
						<Route path="/projects/:slug" element={<ProjectDetailPage />} />
						<Route path="/gallery" element={<GalleryPage />} />
						<Route path="*" element={<Navigate to="/" replace />} />
					</Routes>

					<Analytics />
					<SpeedInsights />
				</SmoothScroll>
			</BrowserRouter>
		</ThemeProvider>
	);
}

export default App;
