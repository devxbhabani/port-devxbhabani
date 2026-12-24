import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import Navbar from "./Navbar";

const MagneticLetter = ({ children, mouseX, mouseY }) => {
	const ref = useRef(null);

	const tx = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });
	const ty = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });

	useEffect(() => {
		const handleMove = () => {
			if (!ref.current) return;
			const rect = ref.current.getBoundingClientRect();
			const centerX = rect.left + rect.width / 2;
			const centerY = rect.top + rect.height / 2;

			const distanceX = mouseX.get() - centerX;
			const distanceY = mouseY.get() - centerY;
			const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

			const maxDistance = 180;

			if (distance < maxDistance) {
				const pullFactor = (maxDistance - distance) / maxDistance;
				tx.set(distanceX * pullFactor * 0.35);
				ty.set(distanceY * pullFactor * 0.35);
			} else {
				tx.set(0);
				ty.set(0);
			}
		};

		const unsubX = mouseX.on("change", handleMove);
		const unsubY = mouseY.on("change", handleMove);
		return () => {
			unsubX();
			unsubY();
		};
	}, [mouseX, mouseY, tx, ty]);

	return (
		<motion.span ref={ref} style={{ x: tx, y: ty, display: "inline-block" }}>
			{children === " " ? "\u00A0" : children}
		</motion.span>
	);
};

const MagneticText = ({ text, mouseX, mouseY, className = "" }) => (
	<span className={`flex flex-wrap gap-x-[0.22em] ${className}`}>
		{text.split(" ").map((word, wIdx) => (
			<span key={wIdx} className="inline-flex whitespace-nowrap">
				{word.split("").map((char, cIdx) => (
					<MagneticLetter key={cIdx} mouseX={mouseX} mouseY={mouseY}>
						{char}
					</MagneticLetter>
				))}
			</span>
		))}
	</span>
);

const ROLES = [
	"Full-Stack Developer",
	"AI/ML Engineer",
	"Embedded Systems Builder",
];

const TypingRole = () => {
	const [roleIndex, setRoleIndex] = useState(0);
	const [displayed, setDisplayed] = useState("");
	const [isDeleting, setIsDeleting] = useState(false);

	useEffect(() => {
		const current = ROLES[roleIndex];
		let timeout;

		if (!isDeleting && displayed.length < current.length) {
			timeout = setTimeout(() => {
				setDisplayed(current.slice(0, displayed.length + 1));
			}, 75);
		} else if (!isDeleting && displayed.length === current.length) {
			timeout = setTimeout(() => setIsDeleting(true), 1800);
		} else if (isDeleting && displayed.length > 0) {
			timeout = setTimeout(() => {
				setDisplayed(current.slice(0, displayed.length - 1));
			}, 40);
		} else if (isDeleting && displayed.length === 0) {
			setIsDeleting(false);
			setRoleIndex((prev) => (prev + 1) % ROLES.length);
		}

		return () => clearTimeout(timeout);
	}, [displayed, isDeleting, roleIndex]);

	return (
		<div className="min-h-[2.2rem] md:min-h-[2.75rem] flex items-center text-xl sm:text-2xl md:text-[1.75rem] font-semibold tracking-tight text-[#2f45c5]">
			<span>{displayed}</span>
			<motion.span
				animate={{ opacity: [1, 1, 0, 0] }}
				transition={{
					duration: 0.9,
					repeat: Infinity,
					times: [0, 0.5, 0.5, 1],
				}}
				className="inline-block ml-0.5 font-normal"
			>
				_
			</motion.span>
		</div>
	);
};

const Hero = () => {
	const mouseX = useMotionValue(-9999);
	const mouseY = useMotionValue(-9999);

	const handlePointerMove = (e) => {
		mouseX.set(e.clientX);
		mouseY.set(e.clientY);
	};

	const handlePointerLeave = () => {
		mouseX.set(-9999);
		mouseY.set(-9999);
	};

	return (
		<section
			id="home"
			onPointerMove={handlePointerMove}
			onPointerLeave={handlePointerLeave}
			className="relative w-full min-h-screen bg-white flex flex-col justify-center overflow-hidden"
		>
			{/* Floating Navigation */}
			<div className="absolute inset-0 pointer-events-none z-50">
				<div className="pointer-events-auto">
					<Navbar />
				</div>
			</div>

			{/* Full-Height Right-Side Background Photo (fades smoothly into white on the left side) */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.9, delay: 0.1 }}
				className="relative md:absolute md:inset-y-0 md:right-0 w-full md:w-[46%] lg:w-[43%] h-[48vh] sm:h-[54vh] md:h-full z-0 overflow-hidden"
			>
				<img
					src="/hero-photo.jpg"
					alt="Bhabani Sankar Jana"
					draggable={false}
					className="w-full h-full object-cover object-[50%_65%] select-none"
				/>
				{/* Desktop: narrow smooth fade on the LEFT edge into the white background */}
				<div className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-[9%] bg-gradient-to-r from-white via-white/45 to-transparent" />
				{/* Mobile: smooth fade on the BOTTOM edge into the white text area */}
				<div className="block md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-white via-white/60 to-transparent" />
			</motion.div>

			{/* Main Hero Content */}
			<div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pb-16 pt-6 md:py-24 flex flex-col items-start justify-center">
				{/* Left Column: Intro, Name, Typing Role, Bio, CTA Buttons */}
				<div className="w-full md:w-[54%] lg:w-[52%] flex flex-col items-start text-left">
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="flex items-center gap-3 mb-4"
					>
						<span className="text-zinc-500 text-lg md:text-xl font-medium tracking-tight">
							Hello, I'm
						</span>
						{/* <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-zinc-200 bg-white shadow-xs">
							<span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
							<span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
								Available
							</span>
						</span> */}
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.1 }}
						className="text-[11vw] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-black tracking-[-0.04em] leading-[0.95] text-[#181818] mb-5 select-none"
					>
						<span className="block">
							<MagneticText
								text="Bhabani Sankar"
								mouseX={mouseX}
								mouseY={mouseY}
								className="justify-start"
							/>
						</span>
						<span className="block">
							<MagneticText
								text="Jana"
								mouseX={mouseX}
								mouseY={mouseY}
								className="justify-start"
							/>
						</span>
					</motion.h1>

					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.2 }}
						className="mb-5"
					>
						<TypingRole />
					</motion.div>

					<motion.p
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.3 }}
						className="text-zinc-500 text-base md:text-lg leading-relaxed font-medium max-w-md mb-7"
					>
						I build fast, dependable digital products where full-stack
						engineering meets AI, from the database to the last pixel.
					</motion.p>

					{/* GitHub Calendar */}
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.4 }}
						className="w-full max-w-lg bg-zinc-50 rounded-2xl p-4 border border-zinc-200 shadow-sm [&_svg]:w-full [&_svg]:h-auto relative"
					>
						<GitHubCalendar
							username="devxbhabani"
							colorScheme="light"
							blockSize={8}
							blockMargin={3}
							fontSize={10}
						/>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
