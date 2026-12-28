import React, { useMemo, useState } from "react";
import { FolderGit2 } from "lucide-react";

const BACKGROUNDS = [
	"/backgrounds/a.jpeg",
	"/backgrounds/b.jpeg",
	"/backgrounds/c.jpg",
];

// Avoid repeating the exact same wallpaper on consecutive cards/navigations
let lastBackgroundIndex = -1;

const pickRandomBackground = () => {
	if (BACKGROUNDS.length <= 1) return BACKGROUNDS[0];
	let idx = Math.floor(Math.random() * BACKGROUNDS.length);
	if (idx === lastBackgroundIndex) {
		idx =
			(idx + 1 + Math.floor(Math.random() * (BACKGROUNDS.length - 1))) %
			BACKGROUNDS.length;
	}
	lastBackgroundIndex = idx;
	return BACKGROUNDS[idx];
};

const getWindowLabel = (project) => {
	if (project.live && project.live !== "#") {
		try {
			return new URL(project.live).hostname.replace(/^www\./, "");
		} catch {
			return project.live.replace(/^https?:\/\/(www\.)?/, "");
		}
	}
	if (project.github && project.github !== "#") {
		return project.github.replace(/^https?:\/\/(www\.)?/, "");
	}
	return project.title;
};

const getFallbackPreviewUrls = (live) => {
	if (!live || live === "#") return [];
	return [
		`https://api.microlink.io/?url=${encodeURIComponent(live)}&screenshot=true&meta=false&embed=screenshot.url`,
	];
};

const ProjectBannerFrame = ({ project, compact = false, className = "" }) => {
	const backgroundSrc = useMemo(() => pickRandomBackground(), [project.slug]);
	const windowLabel = useMemo(() => getWindowLabel(project), [project]);
	const fallbackUrls = useMemo(
		() => (compact ? getFallbackPreviewUrls(project.live) : []),
		[compact, project.live],
	);
	const [urlIndex, setUrlIndex] = useState(0);
	const [loaded, setLoaded] = useState(false);

	const activeSrc = project.image || fallbackUrls[urlIndex] || null;
	const isLiveSite = Boolean(project.live && project.live !== "#");

	return (
		<div
			className={`relative w-full overflow-hidden rounded-2xl ring-1 ring-[#181818]/10 dark:ring-white/10 shadow-sm ${
				compact
					? "px-3.5 py-4 sm:px-4 sm:py-5"
					: "px-4 py-5 sm:px-7 sm:py-7 md:px-9 md:py-8"
			} ${className}`}
		>
			{/* Random wallpaper backdrop */}
			<img
				src={backgroundSrc}
				alt=""
				aria-hidden="true"
				draggable={false}
				className={`absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none ${
					compact
						? "transition-transform duration-500 group-hover:scale-[1.04]"
						: ""
				}`}
			/>
			{/* Subtle tint so the floating window pops against bright skies */}
			<div
				aria-hidden="true"
				className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 pointer-events-none"
			/>

			{/* Floating macOS-style window */}
			<div
				className={`relative z-10 mx-auto w-full overflow-hidden bg-[#111113] border border-white/15 ring-1 ring-black/40 ${
					compact
						? "rounded-lg shadow-[0_14px_32px_-8px_rgba(0,0,0,0.65),0_4px_12px_-2px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-[1.02]"
						: "rounded-[10px] sm:rounded-xl shadow-[0_28px_60px_-14px_rgba(0,0,0,0.68),0_8px_20px_-4px_rgba(0,0,0,0.4)]"
				}`}
			>
				{/* macOS window chrome */}
				<div
					className={`relative flex items-center bg-[#1b1b1e]/95 border-b border-white/[0.08] select-none ${
						compact ? "h-5 sm:h-[22px] px-2.5" : "h-7 sm:h-8 px-3 sm:px-3.5"
					}`}
				>
					<div
						className={`flex items-center ${
							compact ? "gap-1" : "gap-1.5 sm:gap-2"
						}`}
					>
						<span
							className={`rounded-full bg-[#ff5f57] ring-1 ring-black/20 ${
								compact ? "w-[7px] h-[7px] sm:w-2 sm:h-2" : "w-2.5 h-2.5 sm:w-[11px] sm:h-[11px]"
							}`}
						/>
						<span
							className={`rounded-full bg-[#febc2e] ring-1 ring-black/20 ${
								compact ? "w-[7px] h-[7px] sm:w-2 sm:h-2" : "w-2.5 h-2.5 sm:w-[11px] sm:h-[11px]"
							}`}
						/>
						<span
							className={`rounded-full bg-[#28c840] ring-1 ring-black/20 ${
								compact ? "w-[7px] h-[7px] sm:w-2 sm:h-2" : "w-2.5 h-2.5 sm:w-[11px] sm:h-[11px]"
							}`}
						/>
					</div>
					<span
						className={`absolute left-1/2 -translate-x-1/2 max-w-[58%] truncate font-medium text-zinc-400/90 tracking-tight ${
							compact ? "text-[9px]" : "text-[10px] sm:text-[11px]"
						}`}
					>
						{windowLabel}
					</span>
				</div>

				{/* Window viewport */}
				<div className="relative w-full aspect-[16/9] bg-[#0e0e10] overflow-hidden">
					{activeSrc ? (
						<>
							{compact && !loaded && (
								<div className="absolute inset-0 bg-gradient-to-r from-[#18181b] via-[#232327] to-[#18181b] animate-pulse" />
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
								className={`block w-full h-full object-cover ${
									isLiveSite ? "object-top" : "object-center"
								} ${
									compact
										? `transition-opacity duration-300 ${
												loaded ? "opacity-100" : "opacity-0"
											}`
										: ""
								}`}
							/>
						</>
					) : (
						<div
							className={`w-full h-full flex flex-col items-center justify-center px-5 text-center bg-gradient-to-br from-[#18181b] via-[#111113] to-[#0a0a0b] ${
								compact ? "gap-1.5" : "gap-3 px-6"
							}`}
						>
							<FolderGit2
								size={compact ? 22 : 34}
								className="text-zinc-500"
								strokeWidth={1.5}
							/>
							<span
								className={`font-semibold tracking-tight text-white ${
									compact ? "text-sm sm:text-base" : "text-xl sm:text-3xl"
								}`}
							>
								{project.title}
							</span>
							{project.tags?.length > 0 && (
								<div className="flex flex-wrap justify-center gap-1 mt-0.5">
									{project.tags
										.slice(0, compact ? 3 : 4)
										.map((tag) => (
											<span
												key={tag}
												className={`font-medium uppercase tracking-wider rounded-full bg-white/[0.06] border border-white/10 text-zinc-400 ${
													compact
														? "text-[8px] px-2 py-0.5"
														: "text-[10px] px-2.5 py-0.5"
												}`}
											>
												{tag}
											</span>
										))}
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default ProjectBannerFrame;
