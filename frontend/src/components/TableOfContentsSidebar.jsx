import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const RADIUS = 10;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const TableOfContentsSidebar = ({ sections = [] }) => {
	const [activeId, setActiveId] = useState(sections[0]?.id || "");
	const [visible, setVisible] = useState(false);
	const ringRef = useRef(null);
	const trackRef = useRef(null);
	const pctRef = useRef(null);

	useEffect(() => {
		setActiveId(sections[0]?.id || "");
	}, [sections]);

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

			if (ringRef.current) {
				ringRef.current.style.strokeDashoffset = String(
					CIRCUMFERENCE * (1 - pct),
				);
			}
			if (trackRef.current) {
				trackRef.current.style.height = `${pct * 100}%`;
			}
			if (pctRef.current) {
				pctRef.current.textContent = `${Math.round(pct * 100)}%`;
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

	if (!sections.length) return null;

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
	};

	return (
		<AnimatePresence>
			{visible && (
				<motion.aside
					style={{ fontFamily: "'GeistSans', sans-serif" }}
					initial={{ opacity: 0, x: 18 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: 18 }}
					transition={{ type: "spring", stiffness: 300, damping: 28 }}
					aria-label="Table of contents"
					className="hidden xl:flex fixed right-6 2xl:right-12 top-1/2 -translate-y-1/2 z-40 w-48 flex-col"
				>
					{/* Header with progress ring & percentage */}
					<div className="flex items-center justify-between gap-2 mb-4 pb-2.5 border-b border-zinc-200 dark:border-zinc-800/90">
						<div className="flex items-center gap-2">
							<svg
								width="20"
								height="20"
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
									strokeWidth="2.4"
									className="text-zinc-200 dark:text-zinc-800"
								/>
								<circle
									ref={ringRef}
									cx="13"
									cy="13"
									r={RADIUS}
									fill="none"
									stroke="currentColor"
									strokeWidth="2.4"
									strokeLinecap="round"
									strokeDasharray={CIRCUMFERENCE}
									strokeDashoffset={CIRCUMFERENCE}
									className="text-[#181818] dark:text-white"
								/>
							</svg>
							<span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
								On this page
							</span>
						</div>
						<span
							ref={pctRef}
							className="text-[10px] font-semibold tabular-nums text-zinc-400"
						>
							0%
						</span>
					</div>

					{/* Vertical Progress Track + Section Links */}
					<div className="relative pl-4">
						<div className="absolute left-0 top-1 bottom-1 w-[1.5px] rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
							<div
								ref={trackRef}
								className="w-full bg-[#181818] dark:bg-white rounded-full origin-top"
								style={{ height: "0%" }}
							/>
						</div>

						<ul className="space-y-1">
							{sections.map((section) => {
								const isActive = section.id === activeId;
								return (
									<li key={section.id} className="relative">
										{isActive && (
											<motion.span
												layoutId="tocSidebarDot"
												transition={{
													type: "spring",
													stiffness: 380,
													damping: 30,
												}}
												className="absolute -left-[19.5px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#181818] dark:bg-white ring-4 ring-white dark:ring-[#181818]"
											/>
										)}
										<button
											type="button"
											onClick={() => handleJump(section.id)}
											className={`w-full text-left py-1.5 text-[13px] tracking-tight transition-colors duration-200 ${
												isActive
													? "text-[#181818] dark:text-white font-semibold"
													: "text-zinc-500 dark:text-zinc-400 hover:text-[#181818] dark:hover:text-zinc-200 font-medium"
											}`}
										>
											{section.label}
										</button>
									</li>
								);
							})}
						</ul>
					</div>
				</motion.aside>
			)}
		</AnimatePresence>
	);
};

export default TableOfContentsSidebar;
