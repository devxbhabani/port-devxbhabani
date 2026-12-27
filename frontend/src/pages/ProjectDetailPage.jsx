import React, { useState, useEffect, useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	ArrowRight,
	Check,
	FolderGit2,
	Globe,
	Lock,
	Share2,
	Star,
	Undo2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MermaidDiagram from "../components/MermaidDiagram";
import TableOfContentsPill from "../components/TableOfContentsPill";
import { GithubIcon, PrivateRepoModal } from "../components/ProjectModal";
import { useGithubRepoCheck } from "../hooks/useGithubRepoCheck";
import { projects } from "../data/projects";

const ProjectDetailPage = () => {
	const { slug } = useParams();
	const [copied, setCopied] = useState(false);
	const { privateModal, setPrivateModal, checkingRepo, handleGithubClick } =
		useGithubRepoCheck();

	const projectIndex = useMemo(
		() => projects.findIndex((p) => p.slug === slug),
		[slug],
	);
	const project = projectIndex >= 0 ? projects[projectIndex] : null;
	const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
	const nextProject =
		projectIndex >= 0 && projectIndex < projects.length - 1
			? projects[projectIndex + 1]
			: null;

	const tocSections = useMemo(() => {
		if (!project) return [];
		const list = [];
		if (project.atAGlance?.length) {
			list.push({ id: "section-at-a-glance", label: "At a glance" });
		}
		if (project.overview) {
			list.push({ id: "section-overview", label: "Overview" });
		}
		if (project.problem?.length) {
			list.push({ id: "section-problem", label: "The problem" });
		}
		if (project.highlights?.length) {
			list.push({ id: "section-highlights", label: "Highlights" });
		}
		if (project.mermaid || project.architecture?.length) {
			list.push({ id: "section-architecture", label: "Architecture" });
		}
		if (project.challenges) {
			list.push({
				id: "section-challenges",
				label: "Technical challenge",
			});
		}
		if (project.tags?.length) {
			list.push({ id: "section-stack", label: "Tech stack" });
		}
		return list;
	}, [project]);

	useEffect(() => {
		if (privateModal) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "auto";
		}
		return () => {
			document.body.style.overflow = "auto";
		};
	}, [privateModal]);

	if (!project) {
		return <Navigate to="/projects" replace />;
	}

	const handleShare = async () => {
		try {
			await navigator.clipboard.writeText(window.location.href);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Ignore clipboard failures
		}
	};

	const repoPath =
		project.github && project.github !== "#"
			? project.github.replace(/^https?:\/\/(www\.)?/, "")
			: "";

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
				{/* Back to Projects */}
				<motion.div
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3 }}
					className="mb-10"
				>
					<Link
						to="/projects"
						className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-[#181818] dark:hover:text-white transition-colors group"
					>
						<Undo2
							size={15}
							className="transition-transform group-hover:-translate-x-1"
						/>
						Back to Projects
					</Link>
				</motion.div>

				{/* Header */}
				<motion.header
					initial={{ opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, delay: 0.04 }}
				>
					<div className="flex flex-wrap items-center gap-2.5 mb-4">
						{project.featured ? (
							<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-600 dark:bg-[#0e3247] dark:text-sky-400">
								<Star size={10} className="fill-current" />
								Featured
							</span>
						) : (
							<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
								{project.status}
							</span>
						)}
						<span className="text-sm text-zinc-500 dark:text-zinc-400">
							{project.year} · {project.category.toLowerCase()}
						</span>
						{project.repoPrivate && (
							<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
								<Lock size={10} />
								Private repo
							</span>
						)}
					</div>

					<h1 className="text-4xl sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#181818] dark:text-white mb-4">
						{project.title}
					</h1>

					<p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-[17px] leading-[1.65] tracking-[-0.01em] mb-7">
						{project.desc}
					</p>

					{/* Action Row (Visit site · GitHub ··· Share right-aligned) */}
					<div className="flex flex-wrap items-center gap-2.5">
						{project.live && project.live !== "#" && (
							<a
								href={project.live}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-xl bg-[#181818] text-white dark:bg-white dark:text-[#181818] px-3.5 py-2 text-sm font-medium tracking-tight hover:opacity-90 transition-opacity"
							>
								<Globe size={15} />
								Visit site
							</a>
						)}
						{project.github && project.github !== "#" && (
							<button
								type="button"
								onClick={(e) => handleGithubClick(e, project.github)}
								className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-sm font-medium tracking-tight text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
							>
								{checkingRepo === project.github ? (
									<div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
								) : (
									<GithubIcon size={15} />
								)}
								GitHub
							</button>
						)}

						<div className="ml-auto">
							<button
								type="button"
								onClick={handleShare}
								aria-live="polite"
								className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-sm font-medium tracking-tight text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
							>
								{copied ? <Check size={15} /> : <Share2 size={15} />}
								{copied ? "Copied" : "Share"}
							</button>
						</div>
					</div>
				</motion.header>

				{/* Breakout Preview Media Frame (matches xl:-mx-16 from reference) */}
				<motion.figure
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.45, delay: 0.08 }}
					className="mt-10 xl:-mx-16"
				>
					<div className="overflow-hidden rounded-2xl ring-1 ring-[#181818]/10 dark:ring-white/10 shadow-sm bg-zinc-100 dark:bg-[#222222]">
						{project.image ? (
							<img
								src={project.image}
								alt={project.title}
								className="block w-full h-auto max-h-[520px] object-cover object-top"
							/>
						) : (
							<div className="aspect-[16/9] w-full bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200/70 dark:from-[#262626] dark:via-[#1e1e1e] dark:to-[#141414] flex flex-col items-center justify-center p-8">
								<div className="w-full h-full rounded-xl border border-zinc-200 dark:border-zinc-700/70 bg-white/80 dark:bg-[#181818]/90 shadow-lg flex flex-col overflow-hidden">
									<div className="flex items-center gap-1.5 px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
										<span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
										<span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
										<span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
										<span className="ml-2 text-xs font-medium text-zinc-400 truncate">
											{repoPath}
										</span>
									</div>
									<div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-3">
										<FolderGit2
											size={34}
											className="text-zinc-400 dark:text-zinc-500"
											strokeWidth={1.5}
										/>
										<span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#181818] dark:text-white">
											{project.title}
										</span>
									</div>
								</div>
							</div>
						)}
					</div>
				</motion.figure>

				{/* At a glance (hairline border-y row, no boxes) */}
				{project.atAGlance && project.atAGlance.length > 0 && (
					<section
						id="section-at-a-glance"
						className="mt-12 sm:mt-14 scroll-mt-28"
					>
						<h2 className="mb-4 text-[22px] font-medium tracking-tight text-[#181818] dark:text-white">
							At a glance
						</h2>
						<div className="flex flex-wrap gap-x-10 gap-y-6 border-y border-zinc-200 dark:border-zinc-800 py-6">
							{project.atAGlance.map((item) => (
								<div
									key={item.label}
									className="flex min-w-28 flex-1 flex-col gap-1"
								>
									<span className="text-[#181818] dark:text-white text-2xl sm:text-3xl font-medium tabular-nums tracking-tight">
										{item.value}
									</span>
									<span className="text-zinc-500 dark:text-zinc-400 text-sm tracking-tight">
										{item.label}
									</span>
								</div>
							))}
						</div>
					</section>
				)}

				{/* Overview */}
				<section
					id="section-overview"
					className="mt-12 sm:mt-14 scroll-mt-28"
				>
					<h2 className="mb-4 text-[22px] font-medium tracking-tight text-[#181818] dark:text-white">
						Overview
					</h2>
					<div className="flex flex-col gap-4">
						{(Array.isArray(project.overview)
							? project.overview
							: [project.overview]
						).map((para, i) => (
							<p
								key={i}
								className="text-zinc-700 dark:text-zinc-300 text-base sm:text-[17px] leading-[1.75] tracking-[-0.012em] text-pretty"
							>
								{para}
							</p>
						))}
					</div>
				</section>

				{/* The problem */}
				{project.problem && project.problem.length > 0 && (
					<section
						id="section-problem"
						className="mt-12 sm:mt-14 scroll-mt-28"
					>
						<h2 className="mb-4 text-[22px] font-medium tracking-tight text-[#181818] dark:text-white">
							The problem
						</h2>
						<div className="flex flex-col gap-4">
							{project.problem.map((para, i) => (
								<p
									key={i}
									className="text-zinc-700 dark:text-zinc-300 text-base sm:text-[17px] leading-[1.75] tracking-[-0.012em] text-pretty"
								>
									{para}
								</p>
							))}
						</div>
					</section>
				)}

				{/* Highlights (clean borderless 2-col <dl>) */}
				{project.highlights && project.highlights.length > 0 && (
					<section
						id="section-highlights"
						className="mt-12 sm:mt-14 scroll-mt-28"
					>
						<h2 className="mb-4 text-[22px] font-medium tracking-tight text-[#181818] dark:text-white">
							Highlights
						</h2>
						<dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
							{project.highlights.map((item) => (
								<div key={item.title}>
									<dt className="text-[#181818] dark:text-white text-[15px] font-medium tracking-tight">
										{item.title}
									</dt>
									<dd className="mt-1 text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed tracking-tight">
										{item.desc}
									</dd>
								</div>
							))}
						</dl>
					</section>
				)}

				{/* Architecture */}
				{(project.mermaid ||
					(project.architecture && project.architecture.length > 0)) && (
					<section
						id="section-architecture"
						className="mt-12 sm:mt-14 scroll-mt-28"
					>
						<h2 className="mb-4 text-[22px] font-medium tracking-tight text-[#181818] dark:text-white">
							Architecture
						</h2>
						{project.mermaid ? (
							<MermaidDiagram
								chart={project.mermaid}
								title={`${project.title} architecture diagram`}
							/>
						) : (
							<div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 border-y border-zinc-200 dark:border-zinc-800 py-6">
								{project.architecture.map((node, i) => (
									<React.Fragment key={node}>
										<span className="px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-[#1f1f1f] border border-zinc-200 dark:border-zinc-800 text-xs sm:text-[13px] font-medium text-[#181818] dark:text-zinc-200 text-center">
											{node}
										</span>
										{i < project.architecture.length - 1 && (
											<span
												aria-hidden="true"
												className="text-zinc-400 text-sm text-center rotate-90 sm:rotate-0"
											>
												→
											</span>
										)}
									</React.Fragment>
								))}
							</div>
						)}
					</section>
				)}

				{/* Technical challenge */}
				{project.challenges && (
					<section
						id="section-challenges"
						className="mt-12 sm:mt-14 scroll-mt-28"
					>
						<h2 className="mb-4 text-[22px] font-medium tracking-tight text-[#181818] dark:text-white">
							Technical challenge
						</h2>
						<p className="text-zinc-700 dark:text-zinc-300 text-base sm:text-[17px] leading-[1.75] tracking-[-0.012em] border-l-2 border-zinc-300 dark:border-zinc-700 pl-5">
							{project.challenges}
						</p>
					</section>
				)}

				{/* Tech stack */}
				<section
					id="section-stack"
					className="mt-12 sm:mt-14 pb-12 border-b border-zinc-200 dark:border-zinc-800 scroll-mt-28"
				>
					<h2 className="mb-4 text-[22px] font-medium tracking-tight text-[#181818] dark:text-white">
						Tech stack
					</h2>
					<div className="flex flex-wrap gap-2">
						{project.tags.map((tag) => (
							<span
								key={tag}
								className="px-3 py-1 rounded-full text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-[#1f1f1f]"
							>
								{tag}
							</span>
						))}
					</div>
					{project.repoPrivate && (
						<p className="mt-6 text-xs text-zinc-400 flex items-center gap-1.5">
							<Lock size={12} />
							This repository is currently private
							{/* <code className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
								src/data/projects.js
							</code> */}
							.
						</p>
					)}
				</section>

				{/* Previous / Next Navigation */}
				<nav className="mt-10 flex items-start justify-between gap-6">
					{prevProject ? (
						<Link
							to={`/projects/${prevProject.slug}`}
							data-cursor="arrow"
							className="group flex flex-col gap-1"
						>
							<span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400">
								<ArrowLeft
									size={12}
									className="group-hover:-translate-x-0.5 transition-transform"
								/>
								Previous
							</span>
							<span className="text-[15px] font-medium tracking-tight text-[#181818] dark:text-white group-hover:underline underline-offset-4">
								{prevProject.title}
							</span>
						</Link>
					) : (
						<div />
					)}
					{nextProject && (
						<Link
							to={`/projects/${nextProject.slug}`}
							data-cursor="arrow"
							className="group flex flex-col items-end gap-1 text-right"
						>
							<span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400">
								Next
								<ArrowRight
									size={12}
									className="group-hover:translate-x-0.5 transition-transform"
								/>
							</span>
							<span className="text-[15px] font-medium tracking-tight text-[#181818] dark:text-white group-hover:underline underline-offset-4">
								{nextProject.title}
							</span>
						</Link>
					)}
				</nav>
			</main>

			<Footer />

			<TableOfContentsPill sections={tocSections} />

			<PrivateRepoModal
				open={privateModal}
				onClose={() => setPrivateModal(false)}
			/>
		</div>
	);
};

export default ProjectDetailPage;
