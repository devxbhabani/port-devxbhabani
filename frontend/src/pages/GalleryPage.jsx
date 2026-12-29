import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Undo2, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GALLERY_ITEMS = [
	{
		title: "TechExpo — IIT Guwahati",
		src: "/moments/TechExpo (IIT GUwahati) 3.jpeg",
		position: "50% 25%",
		wide: true,
	},
	{
		title: "Design For Bharat (VYBK)",
		src: "/moments/Design For Bharat (VYBK) 2.png",
		position: "50% 56%",
	},
	{
		title: "Odoo × Adamas University Hackathon",
		src: "/moments/ODOO X Adamas University.jpeg",
		position: "50% 42%",
	},
	{
		title: "TechExpo — IIT Guwahati",
		src: "/moments/TechExpo (IIT GUwahati) 2.jpeg",
		position: "50% 50%",
	},
	{
		title: "Design For Bharat (VYBK)",
		src: "/moments/Design For Bharat (VYBK).jpeg",
		position: "50% 42%",
	},
	{
		title: "TechExpo — IIT Guwahati",
		src: "/moments/TechExpo (IIT GUwahati) 4.jpeg",
		position: "50% 55%",
	},
	{
		title: "TechExpo — IIT Guwahati",
		src: "/moments/TechExpo (IIT GUwahati).jpeg",
		position: "50% 55%",
	},
];

const GalleryLightbox = ({ items, index, onClose, onNavigate }) => {
	const item = index !== null ? items[index] : null;

	const handlePrev = useCallback(
		(e) => {
			e?.stopPropagation();
			if (index === null) return;
			onNavigate((index - 1 + items.length) % items.length);
		},
		[index, items.length, onNavigate],
	);

	const handleNext = useCallback(
		(e) => {
			e?.stopPropagation();
			if (index === null) return;
			onNavigate((index + 1) % items.length);
		},
		[index, items.length, onNavigate],
	);

	useEffect(() => {
		if (index === null) return;

		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.__lenis?.stop();

		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
			else if (e.key === "ArrowLeft") handlePrev();
			else if (e.key === "ArrowRight") handleNext();
		};
		window.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			window.__lenis?.start();
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [index, onClose, handlePrev, handleNext]);

	if (typeof document === "undefined") return null;

	return createPortal(
		<AnimatePresence>
			{item && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.18 }}
					className="fixed inset-0 z-[120] flex flex-col items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm"
					onClick={onClose}
				>
					<button
						type="button"
						onClick={onClose}
						aria-label="Close photo"
						className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
					>
						<X size={18} />
					</button>

					{items.length > 1 && (
						<>
							<button
								type="button"
								onClick={handlePrev}
								aria-label="Previous photo"
								className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
							>
								<ChevronLeft size={20} />
							</button>
							<button
								type="button"
								onClick={handleNext}
								aria-label="Next photo"
								className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
							>
								<ChevronRight size={20} />
							</button>
						</>
					)}

					<motion.figure
						key={item.src}
						initial={{ opacity: 0, scale: 0.96 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.97 }}
						transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
						className="flex flex-col items-center max-w-5xl w-full"
						onClick={(e) => e.stopPropagation()}
					>
						<img
							src={encodeURI(item.src)}
							alt={item.title}
							className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
						/>
						<figcaption
							style={{ fontFamily: "'GeistSans', sans-serif" }}
							className="mt-4 flex items-center gap-3 text-sm font-medium text-white/90"
						>
							<span>{item.title}</span>
							<span className="text-xs text-white/45 tabular-nums">
								{index + 1} / {items.length}
							</span>
						</figcaption>
					</motion.figure>
				</motion.div>
			)}
		</AnimatePresence>,
		document.body,
	);
};

const GalleryPage = () => {
	const [activeIndex, setActiveIndex] = useState(null);

	return (
		<div className="min-h-screen bg-white dark:bg-[#181818] text-[#181818] dark:text-white transition-colors duration-300 flex flex-col">
			{/* Floating Navigation */}
			<div className="relative z-50">
				<Navbar />
			</div>

			<main
				style={{ fontFamily: "'GeistSans', sans-serif" }}
				className="flex-1 w-full max-w-2xl mx-auto px-6 pt-36 pb-20"
			>
				{/* Back link */}
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
					className="mb-10"
				>
					<Link
						to="/"
						className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 hover:text-[#181818] dark:hover:text-white transition-colors group"
					>
						<Undo2
							size={15}
							className="transition-transform group-hover:-translate-x-1"
						/>
						Back to home
					</Link>
				</motion.div>

				{/* Header */}
				<motion.header
					initial={{ opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, delay: 0.04 }}
				>
					<h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#181818] dark:text-white">
						Gallery
					</h1>
					<p className="mt-3 text-base sm:text-[17px] leading-relaxed tracking-tight text-zinc-500 dark:text-zinc-400">
						{/* Moments from the tech community: meetups, hackathons, and
						the people behind them. */}
						Snapshots from hackathons, expos, and events where ideas
						turned into real builds.
					</p>
				</motion.header>

				{/* Editorial 2-column gallery grid (lead photo full width) */}
				<div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
					{GALLERY_ITEMS.map((item, idx) => (
						<motion.figure
							key={item.src}
							initial={{ opacity: 0, y: 14 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, delay: 0.06 + idx * 0.04 }}
							className={`min-w-0 ${item.wide ? "sm:col-span-2" : ""}`}
						>
							<button
								type="button"
								onClick={() => setActiveIndex(idx)}
								data-cursor="arrow"
								aria-label={`Expand photo: ${item.title}`}
								className={`group relative block w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900 ring-1 ring-[#181818]/8 dark:ring-white/10 outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 cursor-pointer ${
									item.wide ? "aspect-[16/10]" : "aspect-[4/3]"
								}`}
							>
								<img
									src={encodeURI(item.src)}
									alt={item.title}
									style={{
										objectPosition: item.position || "50% 50%",
									}}
									className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
								/>
								<span className="absolute inset-x-0 bottom-0 block bg-linear-to-t from-black/65 to-transparent px-4 pt-10 pb-3 text-left text-sm font-medium tracking-tight text-white">
									{item.title}
								</span>
							</button>
						</motion.figure>
					))}
				</div>
			</main>

			<Footer />

			<GalleryLightbox
				items={GALLERY_ITEMS}
				index={activeIndex}
				onClose={() => setActiveIndex(null)}
				onNavigate={setActiveIndex}
			/>
		</div>
	);
};

export default GalleryPage;
