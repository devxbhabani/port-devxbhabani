import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Image, Undo2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GalleryPage = () => {
	return (
		<div className="min-h-screen bg-white dark:bg-[#181818] text-[#181818] dark:text-white transition-colors duration-300 flex flex-col">
			{/* Floating Navigation */}
			<div className="relative z-50">
				<Navbar />
			</div>

			<main
				style={{ fontFamily: "'GeistSans', sans-serif" }}
				className="flex-1 w-full max-w-3xl mx-auto px-6 pt-36 pb-24 flex flex-col items-center justify-center text-center"
			>
				{/* <motion.div
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4 }}
					className="w-14 h-14 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#1f1f1f] flex items-center justify-center text-zinc-500 dark:text-zinc-400 mb-6"
				>
					<Image size={24} strokeWidth={1.6} />
				</motion.div> */}

				<motion.span
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, delay: 0.05 }}
					className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800/80 text-zinc-500 dark:text-zinc-400 mb-5"
				>
					Coming soon
				</motion.span>

				<motion.h1
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.45, delay: 0.1 }}
					className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[#181818] dark:text-white mb-4"
				>
					Gallery
				</motion.h1>

				<motion.p
					initial={{ opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.45, delay: 0.15 }}
					className="text-zinc-500 dark:text-zinc-400 text-base sm:text-lg leading-relaxed max-w-md mb-10"
				>
					A curated visual space for moments, prototypes, and
					behind-the-scenes builds is on the way.
				</motion.p>

				<motion.div
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.45, delay: 0.2 }}
				>
					<Link
						to="/"
						className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181818] text-white dark:bg-white dark:text-[#181818] text-sm font-semibold hover:opacity-90 transition-opacity group"
					>
						<Undo2
							size={15}
							className="group-hover:-translate-x-0.5 transition-transform"
						/>
						Back to home
					</Link>
				</motion.div>
			</main>

			<Footer />
		</div>
	);
};

export default GalleryPage;
