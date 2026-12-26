import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	ArrowUpRight,
	Globe,
	LayoutGrid,
	List,
	Star,
	FolderGit2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
	GithubIcon,
	ProjectModal,
	PrivateRepoModal,
} from "../components/ProjectModal";
import { useGithubRepoCheck } from "../hooks/useGithubRepoCheck";
import { projects } from "../data/projects";

const FILTERS = ["All", "Featured", "Full-Stack", "AI / ML", "Tools"];

const getPreviewUrls = (live) => {
	if (!live || live === "#") return [];
	return [
		`https://api.microlink.io/?url=${encodeURIComponent(live)}&screenshot=true&meta=false&embed=screenshot.url`,
	];
};

const getRepoPath = (url) => {
	if (!url || url === "#") return "";
	return url.replace(/^https?:\/\/(www\.)?/, "");
};

const ProjectThumb = ({ project }) => {
	const fallbackUrls = useMemo(() => getPreviewUrls(project.live), [project.live]);
	const [urlIndex, setUrlIndex] = useState(0);
	const [loaded, setLoaded] = useState(false);

	// Use local/custom image first, then auto-screenshot live site, else clean repo preview
	const activeSrc = project.image || fallbackUrls[urlIndex] || null;
	const showFallbackCard = !activeSrc;

	return (
		<div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-[#222222] border border-zinc-200/80 dark:border-zinc-800 mb-3.5">
			{showFallbackCard ? (
				<div className="absolute inset-0 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200/70 dark:from-[#262626] dark:via-[#1e1e1e] dark:to-[#141414] flex flex-col items-center justify-center p-6">
					<div className="w-full h-full rounded-xl border border-zinc-200/90 dark:border-zinc-700/70 bg-white/80 dark:bg-[#181818]/90 shadow-lg flex flex-col overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
						{/* Subtle window dots */}
						<div className="flex items-center gap-1.5 px-3.5 py-2.5 border-b border-zinc-100 dark:border-zinc-800">
							<span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
							<span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
							<span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
							<span className="ml-2 text-[10px] font-medium text-zinc-400 truncate">
								{getRepoPath(project.github)}
							</span>
						</div>
						<div className="flex-1 flex flex-col items-center justify-center px-5 text-center gap-2">
							<FolderGit2
								size={26}
								className="text-zinc-400 dark:text-zinc-500"
								strokeWidth={1.6}
							/>
							<span
								style={{ fontFamily: "'GeistSans', sans-serif" }}
								className="text-lg sm:text-xl font-bold tracking-tight text-[#181818] dark:text-white"
							>
								{project.title}
							</span>
							<div className="flex flex-wrap justify-center gap-1.5 mt-1">
								{project.tags.slice(0, 3).map((tag) => (
									<span
										key={tag}
										className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
									>
										{tag}
									</span>
								))}
							</div>
						</div>
					</div>
				</div>
			) : (
				<>
					{!loaded && (
						<div className="absolute inset-0 bg-gradient-to-r from-zinc-100 via-zinc-200/70 to-zinc-100 dark:from-[#202020] dark:via-[#2a2a2a] dark:to-[#202020] animate-pulse" />
					)}
					<img
						key={activeSrc}
						src={activeSrc}
						alt={project.title}
						onLoad={() => setLoaded(true)}
						onError={() => {
							setLoaded(false);
							if (!project.image) {
								setUrlIndex((i) => i + 1);
							}
						}}
						className={`w-full h-full object-cover object-top group-hover:scale-[1.03] transition-all duration-500 ${
							loaded ? "opacity-100" : "opacity-0"
						}`}
					/>
				</>
			)}
		</div>
	);
};

const StatusBadge = ({ status }) => {
	if (status === "Featured") {
		return (
			<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/25 shrink-0">
				<Star size={10} className="fill-current" />
				Featured
			</span>
		);
	}
	if (status === "Completed") {
		return (
			<span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
				Completed
			</span>
		);
	}
	return (
		<span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-zinc-100 text-zinc-500 dark:bg-zinc-800/80 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 shrink-0">
			Archive
		</span>
	);
};

const ProjectsPage = () => {
	const [activeFilter, setActiveFilter] = useState("All");
	const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"
	const [selectedProject, setSelectedProject] = useState(null);
	const { privateModal, setPrivateModal, checkingRepo, handleGithubClick } =
		useGithubRepoCheck();

	// Lock body scroll when a modal is open
	useEffect(() => {
		if (selectedProject || privateModal) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "auto";
		}
		return () => {
			document.body.style.overflow = "auto";
		};
	}, [selectedProject, privateModal]);

	const filtered = useMemo(() => {
		if (activeFilter === "All") return projects;
		if (activeFilter === "Featured") return projects.filter((p) => p.featured);
		return projects.filter((p) => p.category === activeFilter);
	}, [activeFilter]);

	return (
		<div className="min-h-screen bg-white dark:bg-[#181818] text-[#181818] dark:text-white transition-colors duration-300 flex flex-col">
			{/* Floating Navigation */}
			<div className="relative z-50">
				<Navbar />
			</div>

			<main className="flex-1 w-full max-w-4xl mx-auto px-6 pt-36 pb-20">
				{/* Back link */}
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4 }}
					className="mb-10"
				>
					<Link
						to="/"
						className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 hover:text-[#181818] dark:hover:text-white transition-colors group"
					>
						<ArrowLeft
							size={14}
							className="group-hover:-translate-x-1 transition-transform"
						/>
						Back to home
					</Link>
				</motion.div>

				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.05 }}
					className="mb-10"
				>
					<h1
						style={{ fontFamily: "'GeistSans', sans-serif" }}
						className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[#181818] dark:text-white mb-4"
					>
						Projects
					</h1>
					<p className="text-zinc-500 dark:text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
						Products and experiments I've built, from shipped full-stack
						apps to AI/ML models and developer tools. Most of it is open
						source, and feedback is always welcome.
					</p>
				</motion.div>

				{/* Filter Tabs + View Switcher */}
				<motion.div
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-200 dark:border-zinc-800/80"
				>
					<div className="flex flex-wrap items-center gap-2">
						{FILTERS.map((filter) => {
							const active = activeFilter === filter;
							return (
								<button
									key={filter}
									type="button"
									onClick={() => setActiveFilter(filter)}
									className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
										active
											? "text-white dark:text-[#181818]"
											: "text-zinc-500 dark:text-zinc-400 hover:text-[#181818] dark:hover:text-white border border-zinc-200 dark:border-zinc-800"
									}`}
								>
									{active && (
										<motion.span
											layoutId="projectFilterPill"
											transition={{
												type: "spring",
												stiffness: 380,
												damping: 30,
											}}
											className="absolute inset-0 rounded-full bg-[#181818] dark:bg-white"
										/>
									)}
									<span className="relative z-10">{filter}</span>
								</button>
							);
						})}
					</div>

					{/* List / Grid View Toggle */}
					<div className="flex items-center gap-3">
						<span className="hidden sm:inline text-xs font-semibold text-zinc-400 tabular-nums">
							{filtered.length}{" "}
							{filtered.length === 1 ? "project" : "projects"}
						</span>
						<div className="flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#1f1f1f]">
							<button
								type="button"
								onClick={() => setViewMode("list")}
								aria-label="List view"
								title="List view"
								className={`p-1.5 rounded-md transition-colors cursor-pointer ${
									viewMode === "list"
										? "bg-white dark:bg-zinc-800 text-[#181818] dark:text-white shadow-xs"
										: "text-zinc-400 hover:text-[#181818] dark:hover:text-white"
								}`}
							>
								<List size={16} />
							</button>
							<button
								type="button"
								onClick={() => setViewMode("grid")}
								aria-label="Grid view"
								title="Grid view"
								className={`p-1.5 rounded-md transition-colors cursor-pointer ${
									viewMode === "grid"
										? "bg-white dark:bg-zinc-800 text-[#181818] dark:text-white shadow-xs"
										: "text-zinc-400 hover:text-[#181818] dark:hover:text-white"
								}`}
							>
								<LayoutGrid size={16} />
							</button>
						</div>
					</div>
				</motion.div>

				{/* ── Grid View (default, matching reference) ── */}
				{viewMode === "grid" ? (
					<div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-8">
						{filtered.map((project, idx) => (
							<motion.article
								key={project.id}
								initial={{ opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.35, delay: idx * 0.03 }}
								data-cursor="arrow"
								onClick={() => setSelectedProject(project)}
								className="group cursor-pointer flex flex-col"
							>
								<ProjectThumb project={project} />

								<div className="flex items-center justify-between gap-3 mb-1.5">
									<div className="flex items-center gap-2 min-w-0">
										<h2
											style={{ fontFamily: "'GeistSans', sans-serif" }}
											className="text-base sm:text-lg font-bold tracking-tight text-[#181818] dark:text-white truncate group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors"
										>
											{project.title}
										</h2>
										<StatusBadge status={project.status} />
									</div>
									<span className="text-xs font-medium text-zinc-400 tabular-nums shrink-0">
										{project.date}
									</span>
								</div>

								<p className="text-sm text-zinc-500 dark:text-zinc-400 truncate">
									{project.desc}
								</p>
							</motion.article>
						))}
					</div>
				) : (
					/* ── List View ── */
					<div className="divide-y divide-zinc-200 dark:divide-zinc-800/80">
						{filtered.map((project, idx) => (
							<motion.article
								key={project.id}
								initial={{ opacity: 0, y: 12 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.3, delay: idx * 0.02 }}
								data-cursor="arrow"
								onClick={() => setSelectedProject(project)}
								className="group py-6 px-3 -mx-3 rounded-2xl cursor-pointer hover:bg-zinc-50 dark:hover:bg-[#1f1f1f]/80 transition-colors duration-200"
							>
								<div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
									<div className="flex flex-wrap items-center gap-2.5">
										<h2
											style={{ fontFamily: "'GeistSans', sans-serif" }}
											className="text-lg sm:text-xl font-bold tracking-tight text-[#181818] dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors"
										>
											{project.title}
										</h2>
										<StatusBadge status={project.status} />
									</div>

									<div className="flex items-center gap-3 shrink-0">
										<span className="text-xs font-medium text-zinc-400 tabular-nums">
											{project.date}
										</span>
										<div className="flex items-center gap-1.5">
											{project.github && project.github !== "#" && (
												<button
													type="button"
													aria-label={`${project.title} GitHub repository`}
													onClick={(e) =>
														handleGithubClick(e, project.github)
													}
													className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-[#181818] dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
												>
													{checkingRepo === project.github ? (
														<div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
													) : (
														<GithubIcon size={15} />
													)}
												</button>
											)}
											{project.live && project.live !== "#" && (
												<a
													href={project.live}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={`${project.title} live site`}
													onClick={(e) => e.stopPropagation()}
													className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-[#181818] dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors"
												>
													<Globe size={15} />
												</a>
											)}
											<ArrowUpRight
												size={15}
												className="text-zinc-400 group-hover:text-[#181818] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
											/>
										</div>
									</div>
								</div>

								<p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl mb-3">
									{project.desc}
								</p>

								<div className="flex flex-wrap gap-1.5">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-2 py-0.5 border border-zinc-200 dark:border-zinc-700/80 rounded"
										>
											{tag}
										</span>
									))}
								</div>
							</motion.article>
						))}
					</div>
				)}

				{/* More on GitHub button */}
				<div className="mt-14 flex justify-center">
					<a
						href="https://github.com/devxbhabani?tab=repositories"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#181818] text-white dark:bg-zinc-200 dark:text-[#181818] text-sm font-semibold hover:bg-[#181818]/90 dark:hover:bg-white shadow-sm hover:scale-[1.02] transition-all duration-200"
					>
						<GithubIcon size={16} />
						More on GitHub
					</a>
				</div>
			</main>

			<Footer />

			<ProjectModal
				project={selectedProject}
				onClose={() => setSelectedProject(null)}
				onGithubClick={handleGithubClick}
				checkingRepo={checkingRepo}
			/>
			<PrivateRepoModal
				open={privateModal}
				onClose={() => setPrivateModal(false)}
			/>
		</div>
	);
};

export default ProjectsPage;
