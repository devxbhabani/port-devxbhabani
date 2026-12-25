import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const CustomCursor = () => {
	const [enabled, setEnabled] = useState(false);
	const [visible, setVisible] = useState(false);
	const [mode, setMode] = useState("default"); // "default" | "pointer" | "view" | "arrow" | "text"
	const [pressed, setPressed] = useState(false);

	const rawX = useMotionValue(-100);
	const rawY = useMotionValue(-100);

	// Smooth trailing spring for outer ring
	const ringX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.45 });
	const ringY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.45 });

	// Tighter spring for inner precision dot
	const dotX = useSpring(rawX, { stiffness: 1200, damping: 45, mass: 0.1 });
	const dotY = useSpring(rawY, { stiffness: 1200, damping: 45, mass: 0.1 });

	useEffect(() => {
		const mq = window.matchMedia("(pointer: fine)");
		const update = () => setEnabled(mq.matches);
		update();
		mq.addEventListener("change", update);
		return () => mq.removeEventListener("change", update);
	}, []);

	useEffect(() => {
		if (!enabled) {
			document.documentElement.classList.remove("custom-cursor-active");
			return;
		}
		document.documentElement.classList.add("custom-cursor-active");

		const getMode = (target) => {
			if (!target || !(target instanceof Element)) return "default";
			if (target.closest("input, textarea, select, [contenteditable='true']")) {
				return "text";
			}
			const custom = target.closest("[data-cursor]");
			if (custom) return custom.getAttribute("data-cursor");
			if (target.closest("a, button, [role='button']")) return "pointer";
			return "default";
		};

		const handleMove = (e) => {
			rawX.set(e.clientX);
			rawY.set(e.clientY);
			setVisible(true);
			setMode(getMode(e.target));
		};

		const handleDown = () => setPressed(true);
		const handleUp = () => setPressed(false);
		const handleLeave = () => setVisible(false);
		const handleEnter = () => setVisible(true);

		window.addEventListener("pointermove", handleMove, { passive: true });
		window.addEventListener("pointerdown", handleDown);
		window.addEventListener("pointerup", handleUp);
		document.addEventListener("mouseleave", handleLeave);
		document.addEventListener("mouseenter", handleEnter);

		return () => {
			document.documentElement.classList.remove("custom-cursor-active");
			window.removeEventListener("pointermove", handleMove);
			window.removeEventListener("pointerdown", handleDown);
			window.removeEventListener("pointerup", handleUp);
			document.removeEventListener("mouseleave", handleLeave);
			document.removeEventListener("mouseenter", handleEnter);
		};
	}, [enabled, rawX, rawY]);

	if (!enabled) return null;

	const ringSize =
		mode === "view"
			? 60
			: mode === "arrow"
				? 36
				: mode === "pointer"
					? 38
					: mode === "text"
						? 14
						: 26;

	const showLabel = mode === "view" || mode === "arrow";

	return (
		<div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
			{/* Outer Trailing Context Ring */}
			<motion.div
				style={{
					x: ringX,
					y: ringY,
					translateX: "-50%",
					translateY: "-50%",
				}}
				animate={{
					width: ringSize,
					height: ringSize,
					opacity: !visible || mode === "text" ? 0 : 1,
					scale: pressed ? 0.84 : 1,
					backgroundColor:
						mode === "view"
							? "#ffffff"
							: mode === "arrow"
								? "rgba(255, 255, 255, 0.14)"
								: mode === "pointer"
									? "rgba(255, 255, 255, 0.1)"
									: "rgba(255, 255, 255, 0)",
					borderColor:
						mode === "view"
							? "rgba(255, 255, 255, 1)"
							: "rgba(255, 255, 255, 0.7)",
				}}
				transition={{
					width: { type: "spring", stiffness: 360, damping: 28 },
					height: { type: "spring", stiffness: 360, damping: 28 },
					scale: { type: "spring", stiffness: 500, damping: 28 },
					opacity: { duration: 0.18 },
					backgroundColor: { duration: 0.18 },
					borderColor: { duration: 0.18 },
				}}
				className="fixed top-0 left-0 rounded-full border mix-blend-difference flex items-center justify-center"
			>
				<AnimatePresence mode="wait">
					{mode === "view" && (
						<motion.span
							key="view"
							initial={{ opacity: 0, scale: 0.6 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.6 }}
							transition={{ duration: 0.15 }}
							style={{ fontFamily: "'GeistSans', sans-serif" }}
							className="text-[9.5px] font-bold tracking-[0.14em] uppercase text-black select-none"
						>
							View
						</motion.span>
					)}
					{mode === "arrow" && (
						<motion.span
							key="arrow"
							initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
							animate={{ opacity: 1, scale: 1, rotate: 0 }}
							exit={{ opacity: 0, scale: 0.5 }}
							transition={{ duration: 0.15 }}
							className="text-white flex items-center justify-center"
						>
							<ArrowUpRight size={14} strokeWidth={2.2} />
						</motion.span>
					)}
				</AnimatePresence>
			</motion.div>

			{/* Inner Precision Dot */}
			<motion.div
				style={{
					x: dotX,
					y: dotY,
					translateX: "-50%",
					translateY: "-50%",
				}}
				animate={{
					opacity: !visible || showLabel || mode === "text" ? 0 : 1,
					scale: pressed ? 1.4 : mode === "pointer" ? 0.55 : 1,
				}}
				transition={{
					opacity: { duration: 0.15 },
					scale: { type: "spring", stiffness: 500, damping: 28 },
				}}
				className="fixed top-0 left-0 w-1 h-1 rounded-full bg-white mix-blend-difference"
			/>
		</div>
	);
};

export default CustomCursor;
