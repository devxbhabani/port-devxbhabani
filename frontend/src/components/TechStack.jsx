import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, ArrowUpRight } from "lucide-react";
import {
	SiC,
	SiCplusplus,
	SiPython,
	SiJavascript,
	SiTypescript,
	SiHtml5,
	SiCss,
	SiReact,
	SiRedux,
	SiReactrouter,
	SiTailwindcss,
	SiBootstrap,
	SiDrizzle,
	SiVite,
	SiNodedotjs,
	SiExpress,
	SiDjango,
	SiFastapi,
	SiBetterauth,
	SiNumpy,
	SiPandas,
	SiScikitlearn,
	SiTensorflow,
	SiMongodb,
	SiMysql,
	SiSqlite,
	SiSupabase,
	SiFirebase,
	SiVercel,
	SiCloudflare,
	SiPostman,
	SiJsonwebtokens,
	SiNodemon,
	SiZod,
	SiPostgresql,
	SiRedis,
	SiClaude,
	SiHuggingface,
	SiOllama,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";

const techData = [
	// Frontend
	{
		name: "JavaScript",
		icon: SiJavascript,
		color: "#EAB308",
		url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
	},
	{
		name: "TypeScript",
		icon: SiTypescript,
		color: "#3178C6",
		url: "https://www.typescriptlang.org/",
	},
	{
		name: "React",
		icon: SiReact,
		color: "#149ECA",
		url: "https://react.dev/",
	},
	{
		name: "Redux",
		icon: SiRedux,
		color: "#764ABC",
		url: "https://redux.js.org/",
	},
	{
		name: "React Router",
		icon: SiReactrouter,
		color: "#CA4245",
		url: "https://reactrouter.com/",
	},
	{
		name: "Tailwind CSS",
		icon: SiTailwindcss,
		color: "#06B6D4",
		url: "https://tailwindcss.com/",
	},
	{
		name: "HTML5",
		icon: SiHtml5,
		color: "#E34F26",
		url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
	},
	{
		name: "CSS3",
		icon: SiCss,
		color: "#1572B6",
		url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
	},
	{
		name: "Bootstrap",
		icon: SiBootstrap,
		color: "#7952B3",
		url: "https://getbootstrap.com/",
	},
	{
		name: "Zod",
		icon: SiZod,
		color: "#408AFF ",
		url: "https://zod.dev/",
	},
	{
		name: "Vite",
		icon: SiVite,
		color: "#646CFF",
		url: "https://vite.dev/",
	},
	{
		name: "Python",
		icon: SiPython,
		color: "#3776AB",
		url: "https://www.python.org/",
	},
	// Backend
	{
		name: "Node.js",
		icon: SiNodedotjs,
		color: "#339933",
		url: "https://nodejs.org/",
	},
	{
		name: "Express.js",
		icon: SiExpress,
		color: "#000000",
		darkColor: "#FFFFFF",
		url: "https://expressjs.com/",
	},
	{
		name: "Django",
		icon: SiDjango,
		color: "#092E20",
		darkColor: "#44B78B",
		url: "https://www.djangoproject.com/",
	},
	{
		name: "FastAPI",
		icon: SiFastapi,
		color: "#009688",
		url: "https://fastapi.tiangolo.com/",
	},
	{
		name: "Drizzle-ORM",
		icon: SiDrizzle,
		color: "#54B3FA",
		url: "https://orm.drizzle.team",
	},
	{
		name: "Better-Auth",
		icon: SiBetterauth,
		color: "#000000 ",
		url: "https://better-auth.com/",
	},

	// AI / ML
	{
		name: "NumPy",
		icon: SiNumpy,
		color: "#4DABCF",
		url: "https://numpy.org/",
	},
	{
		name: "Pandas",
		icon: SiPandas,
		color: "#150458",
		darkColor: "#8B95FF",
		url: "https://pandas.pydata.org/",
	},
	{
		name: "Matplotlib",
		icon: BarChart3,
		color: "#11557C",
		darkColor: "#5CA4CF",
		url: "https://matplotlib.org/",
	},
	{
		name: "Scikit-Learn",
		icon: SiScikitlearn,
		color: "#F7931E",
		url: "https://scikit-learn.org/",
	},
	{
		name: "TensorFlow",
		icon: SiTensorflow,
		color: "#FF6F00",
		url: "https://www.tensorflow.org/",
	},
	// Databases
	{
		name: "MongoDB",
		icon: SiMongodb,
		color: "#47A248",
		url: "https://www.mongodb.com/",
	},
	{
		name: "Redis",
		icon: SiRedis,
		color: "#DC382C",
		url: "https://redis.io/",
	},
	{
		name: "MySQL",
		icon: SiMysql,
		color: "#4479A1",
		url: "https://www.mysql.com/",
	},
	{
		name: "PostgreSQL",
		icon: SiPostgresql,
		color: "#0064a5",
		url: "https://www.postgresql.org/",
	},
	{
		name: "SQLite",
		icon: SiSqlite,
		color: "#003B57",
		darkColor: "#68B5DC",
		url: "https://www.sqlite.org/",
	},
	{
		name: "Supabase",
		icon: SiSupabase,
		color: "#3FCF8E",
		url: "https://supabase.com/",
	},
	// Cloud
	{
		name: "Firebase",
		icon: SiFirebase,
		color: "#FFA000",
		url: "https://firebase.google.com/",
	},
	{
		name: "Vercel",
		icon: SiVercel,
		color: "#000000",
		darkColor: "#FFFFFF",
		url: "https://vercel.com/",
	},
	{
		name: "Cloudflare",
		icon: SiCloudflare,
		color: "#F38020",
		url: "https://www.cloudflare.com/",
	},
	// Tools
	{
		name: "Postman",
		icon: SiPostman,
		color: "#FF6C37",
		url: "https://www.postman.com/",
	},
	{
		name: "JWT",
		icon: SiJsonwebtokens,
		color: "#FB015B",
		url: "https://jwt.io/",
	},
	{
		name: "Nodemon",
		icon: SiNodemon,
		color: "#76D04B",
		url: "https://nodemon.io/",
	},
	{
		name: "C++",
		icon: SiCplusplus,
		color: "#00599C",
		url: "https://isocpp.org/",
	},
	// AI Tools
	{
		name: "Claude",
		icon: SiClaude,
		color: "#D97757",
		url: "https://claude.ai/",
	},
	{
		name: "OpenAI",
		icon: RiOpenaiFill,
		color: "#10A37F",
		url: "https://openai.com/",
	},
	{
		name: "Hugging Face",
		icon: SiHuggingface,
		color: "#EAB308",
		darkColor: "#FFD21E",
		url: "https://huggingface.co/",
	},
	{
		name: "Ollama",
		icon: SiOllama,
		color: "#000000",
		darkColor: "#FFFFFF",
		url: "https://ollama.com/",
	},
];

const getPreviewUrls = (url) => [
	`https://image.thum.io/get/width/1200/crop/750/${url}`,
	`https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`,
];

const getHostname = (url) => {
	try {
		return new URL(url).hostname.replace(/^www\./, "");
	} catch {
		return url;
	}
};

const TechLinkItem = ({ tech, idx }) => {
	const Icon = tech.icon;
	const [isHovered, setIsHovered] = useState(false);
	const [hasActivated, setHasActivated] = useState(false);
	const [imgLoaded, setImgLoaded] = useState(false);
	const [urlIndex, setUrlIndex] = useState(0);

	const previewUrls = getPreviewUrls(tech.url);
	const allFailed = urlIndex >= previewUrls.length;

	const col = idx % 4;
	const alignClass =
		col === 0
			? "left-0"
			: col === 3
				? "right-0"
				: "left-1/2 -translate-x-1/2";

	const handleEnter = () => {
		setIsHovered(true);
		setHasActivated(true);
	};

	const handleError = () => {
		setImgLoaded(false);
		setUrlIndex((prev) => prev + 1);
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 12 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.35, delay: idx * 0.015 }}
			className={`relative ${isHovered ? "z-50" : "z-10"}`}
			onMouseEnter={handleEnter}
			onMouseLeave={() => setIsHovered(false)}
		>
			<AnimatePresence>
				{isHovered && (
					<motion.div
						initial={{ opacity: 0, y: 10, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 6, scale: 0.94 }}
						transition={{
							type: "spring",
							stiffness: 320,
							damping: 24,
						}}
						className={`hidden md:block pointer-events-none absolute bottom-full mb-3 ${alignClass} w-72 p-1.5 rounded-2xl bg-white dark:bg-[#242424] border border-zinc-200 dark:border-zinc-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.45)]`}
					>
						<div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-zinc-100 dark:bg-[#181818]">
							{/* Loading shimmer / fallback */}
							{(!imgLoaded || allFailed) && (
								<div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
									{!allFailed && (
										<div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-200/40 dark:via-zinc-700/25 to-transparent animate-pulse" />
									)}
									<Icon
										size={28}
										style={{
											"--brand": tech.color,
											"--brand-dark": tech.darkColor || tech.color,
										}}
										className="relative z-10 text-[var(--brand)] dark:text-[var(--brand-dark)]"
									/>
									<span className="relative z-10 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
										{getHostname(tech.url)}
									</span>
								</div>
							)}

							{hasActivated && !allFailed && (
								<img
									key={previewUrls[urlIndex]}
									src={previewUrls[urlIndex]}
									alt={`${tech.name} website preview`}
									onLoad={() => setImgLoaded(true)}
									onError={handleError}
									className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
										imgLoaded ? "opacity-100" : "opacity-0"
									}`}
								/>
							)}
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			<a
				href={tech.url}
				target="_blank"
				rel="noopener noreferrer"
				data-cursor="arrow"
				style={{
					"--brand": tech.color,
					"--brand-dark": tech.darkColor || tech.color,
				}}
				className="group flex items-center gap-3.5 py-2.5 px-3 -mx-3 rounded-xl text-[#181818]/75 dark:text-zinc-300 hover:text-[#181818] dark:hover:text-white hover:bg-zinc-100/80 dark:hover:bg-zinc-800/80 transition-all duration-200"
			>
				<Icon
					size={20}
					className="shrink-0 text-[#181818]/70 dark:text-zinc-400 group-hover:text-[var(--brand)] dark:group-hover:text-[var(--brand-dark)] group-hover:scale-110 transition-all duration-200"
				/>
				<span className="text-sm sm:text-base font-semibold tracking-tight truncate">
					{tech.name}
				</span>
				<ArrowUpRight
					size={14}
					className="ml-auto shrink-0 opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 transition-all duration-200"
				/>
			</a>
		</motion.div>
	);
};

const TechStack = () => {
	return (
		<section
			id="services"
			className="w-full bg-white dark:bg-[#181818] py-24 md:py-32 px-6 border-t border-zinc-100 dark:border-zinc-800/80 transition-colors duration-300"
		>
			<div className="max-w-7xl mx-auto">
				<div className="mb-12 md:mb-16">
					<h2 className="text-[9vw] md:text-[4vw] font-black uppercase tracking-tighter text-[#181818] dark:text-white leading-[0.9] mb-4 transition-colors duration-300">
						<span className="block">Tech</span>
						<span className="block">Stack</span>
					</h2>
					<p className="text-zinc-500 dark:text-zinc-400 text-base md:text-lg font-medium leading-relaxed max-w-md transition-colors duration-300">
						The primary tools and technologies I use to build performant,
						scalable, and intelligent digital products.
					</p>
				</div>

				<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-4 sm:gap-x-10 sm:gap-y-5">
					{techData.map((tech, idx) => (
						<TechLinkItem key={tech.name} tech={tech} idx={idx} />
					))}
				</div>
			</div>
		</section>
	);
};

export default TechStack;
