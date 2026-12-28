import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import ResumeModal from "./ResumeModal";

const Navbar = () => {
	const { pathname } = useLocation();
	const [resumeOpen, setResumeOpen] = useState(false);
	const onProjectsPage = pathname.startsWith("/projects");
	const onGalleryPage = pathname.startsWith("/gallery");

	const linkClass = (active = false) =>
		`text-xs md:text-sm font-bold transition-colors uppercase tracking-widest whitespace-nowrap ${
			active
				? "text-[#181818] dark:text-white"
				: "text-zinc-500 dark:text-zinc-400 hover:text-[#181818] dark:hover:text-white"
		}`;

	return (
		<>
			<motion.nav
				initial={{ y: -50, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.8, delay: 0.2 }}
				className="absolute top-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-5 sm:gap-7 md:gap-12 px-6 sm:px-8 py-4 rounded-full bg-white dark:bg-[#1f1f1f]/90 dark:backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-md transition-colors duration-300"
			>
				<Link to="/" className={linkClass(pathname === "/")}>
					HOME
				</Link>
				{/* <Link to="/#about" className={linkClass(false)}>
					ME
				</Link> */}
				<button
					type="button"
					onClick={() => setResumeOpen(true)}
					className={`${linkClass(resumeOpen)} cursor-pointer`}
				>
					RESUME
				</button>
				<Link to="/projects" className={linkClass(onProjectsPage)}>
					PROJECTS
				</Link>
				<Link to="/gallery" className={linkClass(onGalleryPage)}>
					GALLERY
				</Link>
				<Link to="/#contact" className={linkClass(false)}>
					GET IN TOUCH
				</Link>
			</motion.nav>

			<ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
		</>
	);
};

export default Navbar;
