import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const GmailIcon = () => (
	<svg
		width="18"
		height="18"
		viewBox="0 0 24 24"
		fill="none"
		aria-hidden="true"
	>
		<path
			d="M2 6.5V18a1.5 1.5 0 0 0 1.5 1.5H6V11.2l6 4.5 6-4.5v8.3h2.5A1.5 1.5 0 0 0 22 18V6.5c0-1.35-1.54-2.12-2.62-1.31L12 10.75 4.62 5.19C3.54 4.38 2 5.15 2 6.5Z"
			fill="#EA4335"
		/>
		<path
			d="M2 6.5V18a1.5 1.5 0 0 0 1.5 1.5H6V11.2L2 8.2V6.5Z"
			fill="#4285F4"
		/>
		<path
			d="M22 6.5V18a1.5 1.5 0 0 1-1.5 1.5H18V11.2l4-3V6.5Z"
			fill="#34A853"
		/>
		<path
			d="M18 11.2 22 8.2V6.5c0-1.35-1.54-2.12-2.62-1.31L18 6.22v4.98Z"
			fill="#FBBC05"
		/>
	</svg>
);

const InstagramIcon = () => (
	<svg
		width="18"
		height="18"
		viewBox="0 0 24 24"
		fill="none"
		aria-hidden="true"
	>
		<defs>
			<linearGradient
				id="ig-grad"
				x1="2"
				y1="22"
				x2="22"
				y2="2"
				gradientUnits="userSpaceOnUse"
			>
				<stop offset="0%" stopColor="#F58529" />
				<stop offset="35%" stopColor="#DD2A7B" />
				<stop offset="70%" stopColor="#8134AF" />
				<stop offset="100%" stopColor="#515BD4" />
			</linearGradient>
		</defs>
		<rect
			x="2.5"
			y="2.5"
			width="19"
			height="19"
			rx="5.5"
			stroke="url(#ig-grad)"
			strokeWidth="2"
		/>
		<circle cx="12" cy="12" r="4.2" stroke="url(#ig-grad)" strokeWidth="2" />
		<circle cx="17.4" cy="6.6" r="1.2" fill="url(#ig-grad)" />
	</svg>
);

const socials = [
	{
		name: "Email",
		href: "mailto:bhabanisankarjana05@gmail.com",
		icon: <GmailIcon />,
	},
	{
		name: "LinkedIn",
		href: "https://linkedin.com/in/bhabanisankarjana",
		icon: <FaLinkedin size={18} className="text-[#0A66C2]" />,
	},
	{
		name: "GitHub",
		href: "https://github.com/devxbhabani",
		icon: <FaGithub size={18} className="text-white" />,
	},
	{
		name: "Instagram",
		href: "https://instagram.com/bsjana_07",
		icon: <InstagramIcon />,
	},
];

const fireflies = [
	// Left side
	{ left: "5%", top: "74%", size: 6, x: [0, 26, -10, 18, 0], y: [0, -28, -12, -36, 0], duration: 10, delay: 0 },
	{ left: "14%", top: "34%", size: 4, x: [0, -20, 18, -8, 0], y: [0, 22, -16, 10, 0], duration: 12, delay: 1.4 },
	{ left: "23%", top: "62%", size: 5, x: [0, 32, 12, -18, 0], y: [0, -20, -34, -8, 0], duration: 9, delay: 2.2 },
	// Center bottom
	{ left: "41%", top: "84%", size: 4, x: [0, 24, -14, 8, 0], y: [0, -18, -8, -24, 0], duration: 11, delay: 0.7 },
	{ left: "57%", top: "80%", size: 4, x: [0, -22, 14, -6, 0], y: [0, -22, -10, -18, 0], duration: 10.5, delay: 1.8 },
	// Right side
	{ left: "73%", top: "66%", size: 5, x: [0, -26, 14, -12, 0], y: [0, -26, -10, -32, 0], duration: 9.5, delay: 0.4 },
	{ left: "79%", top: "28%", size: 4, x: [0, 24, -16, 12, 0], y: [0, 26, 8, -14, 0], duration: 13, delay: 2.6 },
	{ left: "86%", top: "74%", size: 6, x: [0, -30, -8, 16, 0], y: [0, -24, -38, -12, 0], duration: 11.5, delay: 1.1 },
	{ left: "92%", top: "42%", size: 5, x: [0, -22, 10, -16, 0], y: [0, 20, -18, 8, 0], duration: 10, delay: 3.0 },
	{ left: "95%", top: "80%", size: 4, x: [0, -28, -12, 6, 0], y: [0, -30, -16, -8, 0], duration: 12.5, delay: 0.9 },
	{ left: "68%", top: "22%", size: 4, x: [0, 20, -14, 10, 0], y: [0, 18, -12, 24, 0], duration: 14, delay: 2.0 },
];

const Footer = () => {
	const sigRef = useRef(null);
	const sigInView = useInView(sigRef, { once: false, amount: 0.35 });

	return (
		<footer className="relative w-full bg-black text-white pt-14 pb-16 px-6 border-t border-zinc-800/70 overflow-hidden">
			{/* Floating warm glowworm dots */}
			{fireflies.map((dot, idx) => (
				<motion.span
					key={idx}
					aria-hidden="true"
					style={{
						left: dot.left,
						top: dot.top,
						width: dot.size,
						height: dot.size,
					}}
					initial={{ opacity: 0.25 }}
					animate={{
						x: dot.x,
						y: dot.y,
						opacity: [0.2, 0.95, 0.35, 0.85, 0.2],
						scale: [0.85, 1.3, 0.9, 1.15, 0.85],
					}}
					transition={{
						duration: dot.duration,
						delay: dot.delay,
						repeat: Infinity,
						ease: "easeInOut",
					}}
					className="pointer-events-none absolute rounded-full bg-[#f0d377] shadow-[0_0_12px_3px_rgba(240,211,119,0.7)]"
				/>
			))}

			<div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
				{/* Handwritten Signature with left-to-right writing reveal */}
				<div ref={sigRef} className="relative inline-block mb-4">
					{/* Invisible spacer reserves exact dimensions for reliable in-view detection */}
					<img
						src="/signature.png"
						alt=""
						aria-hidden="true"
						draggable={false}
						className="h-10 sm:h-12 md:h-14 w-auto object-contain select-none opacity-0 pointer-events-none block"
					/>
					{/* Mask expanding left-to-right to reveal signature smoothly */}
					<motion.div
						initial={{ width: "0%" }}
						animate={{ width: sigInView ? "100%" : "0%" }}
						transition={
							sigInView
								? { duration: 2.2, ease: [0.35, 0.05, 0.25, 1] }
								: { duration: 0 }
						}
						className="absolute inset-y-0 left-0 overflow-hidden"
					>
						<img
							src="/signature.png"
							alt="Bhabani Sankar"
							draggable={false}
							className="h-10 sm:h-12 md:h-14 w-auto max-w-none object-contain select-none block"
						/>
					</motion.div>
					{/* Soft pen-tip light sweep synced with the reveal */}
					<motion.span
						aria-hidden="true"
						initial={{ left: "0%", opacity: 0 }}
						animate={
							sigInView
								? { left: "100%", opacity: [0, 0.9, 0.9, 0] }
								: { left: "0%", opacity: 0 }
						}
						transition={
							sigInView
								? {
										duration: 2.2,
										ease: [0.35, 0.05, 0.25, 1],
										opacity: { duration: 2.2, times: [0, 0.08, 0.88, 1] },
									}
								: { duration: 0 }
						}
						className="pointer-events-none absolute top-0 -translate-x-1/2 h-full w-4 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[3px]"
					/>
				</div>

				<p className="text-zinc-500 text-sm font-medium mb-10">
					Thanks for visiting.
				</p>

				{/* Social Links */}
				<div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-10">
					{socials.map((item) => (
						<a
							key={item.name}
							href={item.href}
							target={
								item.href.startsWith("mailto:") ? undefined : "_blank"
							}
							rel={
								item.href.startsWith("mailto:")
									? undefined
									: "noopener noreferrer"
							}
							className="flex items-center gap-2 text-sm font-semibold text-zinc-200 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
						>
							{item.icon}
							<span>{item.name}</span>
						</a>
					))}
				</div>

				{/* Copyright */}
				<p className="text-zinc-500 text-xs sm:text-sm font-medium">
					© {new Date().getFullYear()} Bhabani Sankar Jana. All rights
					reserved.
				</p>
			</div>
		</footer>
	);
};

export default Footer;
