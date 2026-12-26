import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Star } from "lucide-react";
import { GithubIcon, PrivateRepoModal } from "./ProjectModal";
import { useGithubRepoCheck } from "../hooks/useGithubRepoCheck";
import { projects, featuredProjects } from "../data/projects";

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
							<div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 mb-4 group-hover:shadow-2xl transition-all duration-500">
								<div className="absolute inset-0 bg-zinc-800 flex items-center justify-center overflow-hidden">
									<h3 className="text-3xl font-black text-zinc-700 opacity-20 uppercase tracking-tighter scale-150 rotate-12 transition-transform duration-700 group-hover:scale-110">
										{project.title}
									</h3>
								</div>

								<img
									src={project.image}
									alt={project.title}
									className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
								/>

								<div className="absolute top-4 left-4 z-20 flex gap-2">
									<span className="px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-[#181818] uppercase tracking-widest">
										{project.year}
									</span>
								</div>
								<div className="absolute top-4 right-4 z-20 flex gap-2">
									{project.github !== "#" && (
										<button
											onClick={(e) =>
												handleGithubClick(e, project.github)
											}
											className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#181818] hover:bg-black hover:text-white transition-all shadow-lg cursor-pointer"
										>
											{checkingRepo === project.github ? (
												<div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
											) : (
												<GithubIcon />
											)}
										</button>
									)}
									{project.live !== "#" && (
										<a
											href={project.live}
											target="_blank"
											rel="noreferrer"
											onClick={(e) => e.stopPropagation()}
											className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#181818] hover:bg-black hover:text-white transition-all shadow-lg"
										>
											<Globe size={16} />
										</a>
									)}
								</div>

								<div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
							</div>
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
								</div>
								<p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium leading-relaxed line-clamp-2 mb-4">
									{project.desc}
								</p>
								<div className="flex flex-wrap gap-1.5 mt-auto">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-2 py-0.5 border border-zinc-200 dark:border-zinc-700 rounded"
										>
											{tag}
										</span>
									))}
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
