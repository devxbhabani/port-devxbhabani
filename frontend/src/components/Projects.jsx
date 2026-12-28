import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Star } from "lucide-react";
import ProjectBannerFrame from "./ProjectBannerFrame";
import { GithubIcon, PrivateRepoModal } from "./ProjectModal";
import { useGithubRepoCheck } from "../hooks/useGithubRepoCheck";
import { featuredProjects } from "../data/projects";

const Projects = () => {
	const navigate = useNavigate();
	const { privateModal, setPrivateModal, checkingRepo, handleGithubClick } =
		useGithubRepoCheck();

	// Lock body scroll when private repo modal is open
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

	return (
		<section
			id="projects"
			className="relative w-full bg-white dark:bg-[#181818] py-24 md:py-32 px-6 overflow-hidden border-t border-zinc-100 dark:border-zinc-800/80 transition-colors duration-300"
		>
			<div className="max-w-7xl mx-auto">
				<div className="mb-12 md:mb-16">
					<h2 className="text-[10vw] md:text-[5vw] font-black leading-[0.9] tracking-tighter uppercase text-[#181818] dark:text-white transition-colors duration-300">
						<span className="block">Selected</span>
						<span className="block">Works</span>
					</h2>
					<div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
						<p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl max-w-md font-medium">
							Featured projects exploring software, artificial
							intelligence, and hardware through purpose-driven
							engineering.
						</p>
						<div className="flex items-center gap-4">
							<div className="flex items-center gap-2 text-sm font-bold tracking-widest text-zinc-400 uppercase">
								<span className="w-10 h-px bg-zinc-200 dark:bg-zinc-700"></span>
								{featuredProjects.length} Featured
								<span className="w-10 h-px bg-zinc-200 dark:bg-zinc-700"></span>
							</div>
							{/* <Link
								to="/projects"
								className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 text-[#181818] dark:text-white hover:bg-[#181818] hover:text-white dark:hover:bg-white dark:hover:text-[#181818] transition-all duration-200 group"
							>
								View all ({projects.length})
								<ArrowUpRight
									size={14}
									className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
								/>
							</Link> */}
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
					{featuredProjects.map((project, idx) => (
						<motion.div
							key={project.id}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: idx * 0.1 }}
							className="group cursor-pointer flex flex-col h-full"
							data-cursor="arrow"
							onClick={() => navigate(`/projects/${project.slug}`)}
						>
							<ProjectBannerFrame
								project={project}
								compact
								className="mb-4 group-hover:shadow-xl transition-shadow duration-500"
							/>
							<div className="flex flex-col flex-1">
								<div className="flex items-center justify-between gap-2 mb-1.5">
									<div className="flex items-center gap-2 min-w-0">
										<h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter text-[#181818] dark:text-white group-hover:text-red-600 transition-colors truncate">
											{project.title}
										</h3>
										<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/15 text-sky-600 dark:bg-[#0e3247] dark:text-sky-400 shrink-0">
											<Star size={10} className="fill-current" />
											Featured
										</span>
									</div>
									<span className="text-xs font-medium text-zinc-400 tabular-nums shrink-0">
										{project.year}
									</span>
								</div>
								<p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium leading-relaxed line-clamp-2 mb-3.5">
									{project.desc}
								</p>
								<div className="flex flex-wrap gap-1.5 mb-4">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-2 py-0.5 border border-zinc-200 dark:border-zinc-700 rounded"
										>
											{tag}
										</span>
									))}
								</div>
								<div className="flex items-center gap-2 mt-auto pt-1">
									{project.github !== "#" && (
										<button
											onClick={(e) =>
												handleGithubClick(e, project.github)
											}
											className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#1f1f1f] text-[11px] font-bold uppercase tracking-wider text-[#181818] dark:text-zinc-200 hover:bg-[#181818] hover:text-white hover:border-[#181818] dark:hover:bg-white dark:hover:text-[#181818] dark:hover:border-white transition-colors cursor-pointer"
										>
											{checkingRepo === project.github ? (
												<div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
											) : (
												<GithubIcon size={13} />
											)}
											GitHub
										</button>
									)}
									{project.live !== "#" && (
										<a
											href={project.live}
											target="_blank"
											rel="noreferrer"
											onClick={(e) => e.stopPropagation()}
											className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#1f1f1f] text-[11px] font-bold uppercase tracking-wider text-[#181818] dark:text-zinc-200 hover:bg-[#181818] hover:text-white hover:border-[#181818] dark:hover:bg-white dark:hover:text-[#181818] dark:hover:border-white transition-colors"
										>
											<Globe size={13} />
											Live
										</a>
									)}
								</div>
							</div>
						</motion.div>
					))}
				</div>

				{/* Bottom CTA to dedicated Projects archive page */}
				<div className="mt-14 flex justify-center">
					<Link
						to="/projects"
						className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#181818] dark:bg-white text-white dark:text-[#181818] text-xs font-bold uppercase tracking-widest hover:scale-[1.03] hover:shadow-lg transition-all duration-200 group"
					>
						Explore all projects
						<ArrowUpRight
							size={15}
							className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
						/>
					</Link>
				</div>
			</div>

			<PrivateRepoModal
				open={privateModal}
				onClose={() => setPrivateModal(false)}
			/>
		</section>
	);
};

export default Projects;
