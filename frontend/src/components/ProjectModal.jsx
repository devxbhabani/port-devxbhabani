import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Lock, Star, X } from "lucide-react";

export const GithubIcon = ({ size = 18 }) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		className="lucide lucide-github"
	>
		<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
		<path d="M9 18c-4.51 2-5-2-7-2" />
	</svg>
);

export const ProjectModal = ({
	project,
	onClose,
	onGithubClick,
	checkingRepo,
}) => (
	<AnimatePresence>
		{project && (
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm"
				onClick={onClose}
			>
				<motion.div
					initial={{ y: 50, opacity: 0, scale: 0.95 }}
					animate={{ y: 0, opacity: 1, scale: 1 }}
					exit={{ y: 20, opacity: 0, scale: 0.95 }}
					transition={{
						type: "spring",
						damping: 25,
						stiffness: 300,
					}}
					className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-[#1f1f1f] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
					onClick={(e) => e.stopPropagation()}
				>
					{/* Close Button */}
					<button
						onClick={onClose}
						aria-label="Close modal"
						className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-[#181818] hover:bg-black hover:text-white transition-all shadow-lg cursor-pointer"
					>
						<X size={24} />
					</button>

					<div
						className="overflow-y-auto overflow-x-hidden flex-1 no-scrollbar"
						data-lenis-prevent="true"
					>
						{/* Header Image / Clean Typographic Banner */}
						<div className="relative w-full h-[36vh] md:h-[44vh] bg-zinc-900 overflow-hidden">
							{project.image ? (
								<img
									src={project.image}
									alt={project.title}
									className="w-full h-full object-cover opacity-80"
								/>
							) : (
								<div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-[#1f1f1f] to-zinc-800 flex items-center justify-center">
									<span className="text-7xl md:text-9xl font-black uppercase tracking-tighter text-white/5 select-none">
										{project.title}
									</span>
								</div>
							)}
							<div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
							<div className="absolute bottom-8 left-8 right-8">
								<div className="flex flex-wrap items-center gap-2 mb-4">
									{project.featured && (
										<span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#0e3247] text-sky-400 text-[10px] font-semibold rounded-full">
											<Star size={10} className="fill-current" />
											Featured
										</span>
									)}
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full border border-white/20"
										>
											{tag}
										</span>
									))}
								</div>
								<h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none">
									{project.title}
								</h2>
							</div>
						</div>

						{/* Content */}
						<div className="p-8 md:p-12 lg:p-16 bg-white dark:bg-[#1f1f1f]">
							<div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
								<div className="lg:col-span-2">
									<h3 className="text-xl font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
										Overview
									</h3>
									<p className="text-lg text-zinc-800 dark:text-zinc-200 leading-relaxed font-medium mb-12">
										{project.longDesc}
									</p>

									<h3 className="text-xl font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
										Key Features
									</h3>
									<ul className="space-y-4 mb-12">
										{project.features.map((feature, i) => (
											<li key={i} className="flex items-start gap-4">
												<div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2.5 shrink-0" />
												<span className="text-zinc-700 dark:text-zinc-300 text-lg">
													{feature}
												</span>
											</li>
										))}
									</ul>

									<h3 className="text-xl font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
										Technical Challenge
									</h3>
									<p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed italic border-l-4 border-red-600 pl-6">
										"{project.challenges}"
									</p>
								</div>

								{/* Sidebar */}
								<div className="flex flex-col gap-8">
									<div className="p-6 bg-zinc-50 dark:bg-[#181818] rounded-2xl border border-zinc-100 dark:border-zinc-800">
										<h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6">
											Project Links
										</h4>
										<div className="flex flex-col gap-4">
											{project.github !== "#" && (
												<button
													onClick={(e) =>
														onGithubClick(e, project.github)
													}
													className="w-full flex items-center gap-3 p-4 bg-white dark:bg-[#242424] rounded-xl shadow-sm hover:shadow-md transition-shadow border border-zinc-200 dark:border-zinc-700 group cursor-pointer"
												>
													<div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-[#181818] dark:text-white group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#181818] transition-colors">
														{checkingRepo === project.github ? (
															<div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
														) : (
															<GithubIcon />
														)}
													</div>
													<span className="font-bold text-[#181818] dark:text-white">
														View Source
													</span>
												</button>
											)}
											{project.live !== "#" && (
												<a
													href={project.live}
													target="_blank"
													rel="noreferrer"
													className="flex items-center gap-3 p-4 bg-black dark:bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow group"
												>
													<div className="w-10 h-10 rounded-full bg-zinc-800 dark:bg-zinc-200 flex items-center justify-center text-white dark:text-[#181818] group-hover:bg-white group-hover:text-[#181818] dark:group-hover:bg-black dark:group-hover:text-white transition-colors">
														<Globe size={18} />
													</div>
													<span className="font-bold text-white dark:text-[#181818]">
														Live Preview
													</span>
												</a>
											)}
										</div>
									</div>

									<div className="p-6 bg-zinc-50 dark:bg-[#181818] rounded-2xl border border-zinc-100 dark:border-zinc-800">
										<h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">
											Timeline
										</h4>
										<p className="text-2xl font-black text-[#181818] dark:text-white tracking-tighter">
											{project.date || project.year}
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</motion.div>
			</motion.div>
		)}
	</AnimatePresence>
);

export const PrivateRepoModal = ({ open, onClose }) => {
	useEffect(() => {
		if (!open) return;
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose]);

	return (
		<AnimatePresence>
			{open && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.16 }}
					className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
					onClick={(e) => {
						e.stopPropagation();
						onClose();
					}}
				>
					<motion.div
						role="dialog"
						aria-modal="true"
						aria-labelledby="private-repo-title"
						initial={{ scale: 0.96, opacity: 0, y: 6 }}
						animate={{ scale: 1, opacity: 1, y: 0 }}
						exit={{ scale: 0.97, opacity: 0, y: 4 }}
						transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
						style={{ fontFamily: "'GeistSans', sans-serif" }}
						className="bg-white dark:bg-[#161616] rounded-2xl p-5 sm:p-6 max-w-[320px] w-full shadow-[0_24px_60px_rgba(0,0,0,0.45)] text-left relative border border-zinc-200 dark:border-zinc-800"
						onClick={(e) => e.stopPropagation()}
					>
						<div className="flex items-start justify-between mb-3.5">
							<div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/70 flex items-center justify-center text-zinc-700 dark:text-zinc-200">
								<Lock size={16} strokeWidth={1.9} />
							</div>
							<button
								onClick={onClose}
								aria-label="Close dialog"
								className="p-1 -mr-1 -mt-1 rounded-lg text-zinc-400 hover:text-[#181818] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer"
							>
								<X size={15} />
							</button>
						</div>

						<h3
							id="private-repo-title"
							className="text-[15px] font-semibold tracking-tight text-[#181818] dark:text-white mb-1.5"
						>
							Repository is private
						</h3>
						<p className="text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400 mb-5">
							The source code for this project is private and isn&apos;t
							publicly accessible right now.
						</p>

						<div className="flex justify-end">
							<button
								onClick={onClose}
								className="px-4 py-1.5 bg-[#181818] dark:bg-white text-white dark:text-[#181818] text-xs font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
							>
								Got it
							</button>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};
