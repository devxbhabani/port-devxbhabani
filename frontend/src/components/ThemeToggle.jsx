import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
	const { isDark, toggleTheme } = useTheme();

	return (
		<motion.button
			type="button"
			onClick={toggleTheme}
			aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
			title={isDark ? "Switch to light mode" : "Switch to dark mode"}
			initial={{ y: -50, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.8, delay: 0.2 }}
			whileHover={{ scale: 1.06 }}
			whileTap={{ scale: 0.94 }}
			className="fixed top-6 right-5 md:top-8 md:right-8 z-[60] w-12 h-12 rounded-full bg-white dark:bg-[#1f1f1f] border border-zinc-200 dark:border-zinc-700 shadow-md flex items-center justify-center text-[#181818] dark:text-amber-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
		>
			<AnimatePresence mode="wait" initial={false}>
				{isDark ? (
					<motion.span
						key="sun"
						initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
						animate={{ rotate: 0, opacity: 1, scale: 1 }}
						exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
						transition={{ duration: 0.2 }}
						className="flex items-center justify-center"
					>
						<Sun size={18} strokeWidth={2.2} />
					</motion.span>
				) : (
					<motion.span
						key="moon"
						initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
						animate={{ rotate: 0, opacity: 1, scale: 1 }}
						exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
						transition={{ duration: 0.2 }}
						className="flex items-center justify-center"
					>
						<Moon size={18} strokeWidth={2.2} />
					</motion.span>
				)}
			</AnimatePresence>
		</motion.button>
	);
};

export default ThemeToggle;
