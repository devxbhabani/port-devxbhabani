import React, { useEffect, useState } from "react";
import {
	motion,
	useMotionValue,
	useSpring,
	AnimatePresence,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const CustomCursor = () => {
	const { isDark } = useTheme();
	const [enabled, setEnabled] = useState(false);
	const [visible, setVisible] = useState(false);
	const [mode, setMode] = useState("default"); // "default" | "pointer" | "arrow" | "text"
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
			if (
				target.closest(
					"input, textarea, select, [contenteditable='true']",
				)
			) {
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
		mode === "arrow"
			? 36
			: mode === "pointer"
				? 38
				: mode === "text"
					? 14
					: 26;

	const showArrow = mode === "arrow";

	const ringBg =
		mode === "arrow"
			? isDark
				? "rgba(24, 24, 24, 0.72)"
				: "rgba(255, 255, 255, 0.82)"
			: mode === "pointer"
				? isDark
					? "rgba(255, 255, 255, 0.12)"
					: "rgba(24, 24, 24, 0.08)"
				: "rgba(0, 0, 0, 0)";

	const ringBorder = isDark
		? "rgba(255, 255, 255, 0.75)"
		: "rgba(24, 24, 24, 0.75)";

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
					backgroundColor: ringBg,
					borderColor: ringBorder,
				}}
				transition={{
					width: { type: "spring", stiffness: 360, damping: 28 },
					height: { type: "spring", stiffness: 360, damping: 28 },
					scale: { type: "spring", stiffness: 500, damping: 28 },
					opacity: { duration: 0.18 },
					backgroundColor: { duration: 0.18 },
					borderColor: { duration: 0.18 },
				}}
				className={`fixed top-0 left-0 rounded-full border flex items-center justify-center ${
					showArrow ? "backdrop-blur-xs shadow-sm" : ""
				}`}
			>
				<AnimatePresence mode="wait">
					{showArrow && (
						<motion.span
							key="arrow"
							initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
							animate={{ opacity: 1, scale: 1, rotate: 0 }}
							exit={{ opacity: 0, scale: 0.5 }}
							transition={{ duration: 0.15 }}
							className={`flex items-center justify-center ${
								isDark ? "text-white" : "text-[#181818]"
							}`}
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
					opacity: !visible || showArrow || mode === "text" ? 0 : 1,
					scale: pressed ? 1.4 : mode === "pointer" ? 0.55 : 1,
					backgroundColor: isDark ? "#ffffff" : "#181818",
				}}
				transition={{
					opacity: { duration: 0.15 },
					scale: { type: "spring", stiffness: 500, damping: 28 },
					backgroundColor: { duration: 0.18 },
				}}
				className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full"
			/>
		</div>
	);
};

export default CustomCursor;
