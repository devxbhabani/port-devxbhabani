import React from "react";
import { motion } from "framer-motion";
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

const Footer = () => {
	return (
		<footer className="relative w-full bg-black text-white pt-14 pb-16 px-6 border-t border-zinc-800/70 overflow-hidden">
			{/* Subtle warm ambient sparkles */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute bottom-10 left-[4%] w-1.5 h-1.5 rounded-full bg-[#e6c86e] shadow-[0_0_12px_3px_rgba(230,200,110,0.65)] opacity-80 animate-pulse"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute bottom-6 left-[44%] w-1 h-1 rounded-full bg-[#e6c86e] shadow-[0_0_10px_2px_rgba(230,200,110,0.55)] opacity-60 animate-pulse"
				style={{ animationDelay: "0.7s" }}
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute bottom-7 right-[41%] w-1 h-1 rounded-full bg-[#e6c86e] shadow-[0_0_10px_2px_rgba(230,200,110,0.55)] opacity-70 animate-pulse"
				style={{ animationDelay: "1.3s" }}
			/>

			<div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
				{/* Handwritten Signature */}
				<motion.img
					src="/signature.png"
					alt="Bhabani Sankar"
					draggable={false}
					initial={{ opacity: 0, y: 12 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="h-10 sm:h-12 md:h-14 w-auto object-contain select-none mb-4"
				/>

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
