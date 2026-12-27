import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const RADIUS = 10;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const TableOfContentsPill = ({ sections = [] }) => {
	const [open, setOpen] = useState(false);
	const [activeId, setActiveId] = useState(sections[0]?.id || "");
	const [visible, setVisible] = useState(false);
	const containerRef = useRef(null);
	const ringRef = useRef(null);

	// Reset active section when navigating to another project
	useEffect(() => {
		setActiveId(sections[0]?.id || "");
		setOpen(false);
	}, [sections]);

	// Track scroll progress directly on the SVG ring every frame (60-120fps, zero lag)
	useEffect(() => {
		if (!sections.length) return;

		let lastActive = sections[0].id;
		let lastVisible = false;
		let rafId;

		const update = (scrollVal) => {
			const scrollTop =
				typeof scrollVal === "number" ? scrollVal : window.scrollY;
			const docHeight =
				document.documentElement.scrollHeight - window.innerHeight;
			const pct =
				docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

			// Direct DOM update for real-time ring tracking without React re-render lag
			if (ringRef.current) {
				ringRef.current.style.strokeDashoffset = String(
					CIRCUMFERENCE * (1 - pct),
				);
			}

			const nextVisible = scrollTop > 120;
			if (nextVisible !== lastVisible) {
				lastVisible = nextVisible;
				setVisible(nextVisible);
			}

			const triggerLine = scrollTop + window.innerHeight * 0.35;
			let current = sections[0].id;
			for (const section of sections) {
				const el = document.getElementById(section.id);
				if (el) {
					const top = el.getBoundingClientRect().top + scrollTop;
					if (top <= triggerLine) {
						current = section.id;
					}
				}
			}
			if (current !== lastActive) {
				lastActive = current;
				setActiveId(current);
			}
		};

		const onFrame = () => {
			update(window.__lenis ? window.__lenis.scroll : window.scrollY);
			rafId = requestAnimationFrame(onFrame);
		};

		update();
		rafId = requestAnimationFrame(onFrame);
		return () => cancelAnimationFrame(rafId);
	}, [sections]);

	// Close on outside click or Escape key
	useEffect(() => {
		if (!open) return;

		const handleClickOutside = (e) => {
			if (containerRef.current && !containerRef.current.contains(e.target)) {
				setOpen(false);
			}
		};
		const handleKeyDown = (e) => {
			if (e.key === "Escape") setOpen(false);
		};

		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [open]);

	if (!sections.length) return null;

	const activeSection = sections.find((s) => s.id === activeId) || sections[0];

	const handleJump = (id) => {
		setActiveId(id);
		const el = document.getElementById(id);
		if (el) {
			const targetTop = Math.max(
				0,
				el.getBoundingClientRect().top + window.scrollY - 112,
			);
			if (window.__lenis) {
				window.__lenis.scrollTo(targetTop, { duration: 0.9 });
			} else {
				window.scrollTo({ top: targetTop, behavior: "smooth" });
			}
		}
		setOpen(false);
	};

	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					ref={containerRef}
					style={{ fontFamily: "'GeistSans', sans-serif" }}
					initial={{ opacity: 0, y: 20, scale: 0.94 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					exit={{ opacity: 0, y: 16, scale: 0.94 }}
					transition={{ type: "spring", stiffness: 320, damping: 28 }}
					className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
				>
					{/* Popover menu floating cleanly above the pill (zero pill stretching) */}
					<AnimatePresence>
						{open && (
							<motion.div
								key="toc-menu"
								initial={{ opacity: 0, y: 10, scale: 0.96 }}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								exit={{ opacity: 0, y: 8, scale: 0.96 }}
								transition={{
									duration: 0.18,
									ease: [0.22, 1, 0.36, 1],
								}}
								className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 w-[270px] sm:w-[300px] rounded-2xl bg-white/95 dark:bg-[#0f0f0f]/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-[0_16px_50px_rgba(0,0,0,0.22)] dark:shadow-[0_18px_55px_rgba(0,0,0,0.65)] overflow-hidden"
							>
								<div className="px-4 pt-3.5 pb-2">
									<p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
										Table of contents
									</p>
								</div>
								<ul
									data-lenis-prevent="true"
									className="px-2 pb-2.5 space-y-0.5 max-h-[50vh] overflow-y-auto no-scrollbar"
								>
									{sections.map((section) => {
										const isActive = section.id === activeId;
										return (
											<li key={section.id}>
												<button
													type="button"
													onClick={() => handleJump(section.id)}
													className={`w-full flex items-center justify-between gap-3 px-3 py-1.5 rounded-xl text-sm tracking-tight text-left transition-colors font-normal ${
														isActive
															? "bg-zinc-100 dark:bg-zinc-800/90 text-[#181818] dark:text-white"
															: "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100/70 dark:hover:bg-zinc-800/50 hover:text-[#181818] dark:hover:text-white"
													}`}
												>
													<span className="truncate">
														{section.label}
													</span>
													{isActive && (
														<span className="w-1.5 h-1.5 rounded-full bg-[#181818] dark:bg-white shrink-0" />
													)}
												</button>
											</li>
										);
									})}
								</ul>
							</motion.div>
						)}
					</AnimatePresence>

					{/* Fixed-size Bottom Pill Bar (never stretches or distorts) */}
					<button
						type="button"
						onClick={() => setOpen((v) => !v)}
						aria-expanded={open}
						aria-label="Toggle table of contents"
						className="w-[225px] sm:w-[240px] flex items-center justify-between gap-3 px-3.5 py-[8.3px] rounded-full bg-white/95 dark:bg-[#0f0f0f]/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-[0_14px_45px_rgba(0,0,0,0.22)] dark:shadow-[0_16px_50px_rgba(0,0,0,0.6)] text-left"
					>
						<div className="flex items-center gap-2.5 min-w-0">
							<span className="w-1.5 h-1.5 rounded-full bg-[#181818] dark:bg-white shrink-0" />
							<div className="relative overflow-hidden h-5 flex items-center min-w-0">
								<AnimatePresence mode="wait" initial={false}>
									<motion.span
										key={activeSection.id}
										initial={{ opacity: 0, y: 6 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -6 }}
										transition={{ duration: 0.16 }}
										className="text-sm font-normal tracking-tight text-[#181818] dark:text-white whitespace-nowrap truncate"
									>
										{activeSection.label}
									</motion.span>
								</AnimatePresence>
							</div>
						</div>

						{/* Circular Scroll Progress Ring */}
						<svg
							width="22"
							height="22"
							viewBox="0 0 26 26"
							className="shrink-0 -rotate-90"
							aria-hidden="true"
						>
							<circle
								cx="13"
								cy="13"
								r={RADIUS}
								fill="none"
								stroke="currentColor"
								strokeWidth="2.2"
								className="text-zinc-200 dark:text-zinc-700"
							/>
							<circle
								ref={ringRef}
								cx="13"
								cy="13"
								r={RADIUS}
								fill="none"
								stroke="currentColor"
								strokeWidth="2.2"
								strokeLinecap="round"
								strokeDasharray={CIRCUMFERENCE}
								strokeDashoffset={CIRCUMFERENCE}
								className="text-[#181818] dark:text-white"
							/>
						</svg>
					</button>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default TableOfContentsPill;
