import React from "react";
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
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
	SiSass,
	SiVite,
	SiNodedotjs,
	SiExpress,
	SiDjango,
	SiFastapi,
	SiEjs,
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
	SiNetlify,
	SiPostman,
	SiJsonwebtokens,
	SiNodemon,
} from "react-icons/si";

const techData = [
	// Languages
	{
		name: "C",
		icon: SiC,
		color: "#00599C",
		url: "https://en.cppreference.com/w/c",
	},
	{
		name: "C++",
		icon: SiCplusplus,
		color: "#00599C",
		url: "https://isocpp.org/",
	},
	{
		name: "Python",
		icon: SiPython,
		color: "#3776AB",
		url: "https://www.python.org/",
	},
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
	// Frontend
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
		name: "Bootstrap",
		icon: SiBootstrap,
		color: "#7952B3",
		url: "https://getbootstrap.com/",
	},
	{
		name: "SASS",
		icon: SiSass,
		color: "#CC6699",
		url: "https://sass-lang.com/",
	},
	{
		name: "Vite",
		icon: SiVite,
		color: "#646CFF",
		url: "https://vite.dev/",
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
		url: "https://expressjs.com/",
	},
	{
		name: "Django",
		icon: SiDjango,
		color: "#092E20",
		url: "https://www.djangoproject.com/",
	},
	{
		name: "FastAPI",
		icon: SiFastapi,
		color: "#009688",
		url: "https://fastapi.tiangolo.com/",
	},
	{
		name: "EJS",
		icon: SiEjs,
		color: "#84A924",
		url: "https://ejs.co/",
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
		url: "https://pandas.pydata.org/",
	},
	{
		name: "Matplotlib",
		icon: BarChart3,
		color: "#11557C",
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
		name: "MySQL",
		icon: SiMysql,
		color: "#4479A1",
		url: "https://www.mysql.com/",
	},
	{
		name: "SQLite",
		icon: SiSqlite,
		color: "#003B57",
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
		url: "https://vercel.com/",
	},
	{
		name: "Netlify",
		icon: SiNetlify,
		color: "#00C7B7",
		url: "https://www.netlify.com/",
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
];

const TechStack = () => {
	return (
		<section
			id="services"
			className="w-full bg-white py-24 md:py-32 px-6 border-t border-zinc-100"
		>
			<div className="max-w-7xl mx-auto">
				<div className="mb-12 md:mb-16">
					<h2 className="text-[9vw] md:text-[4vw] font-black uppercase tracking-tighter text-[#181818] leading-[0.9] mb-4">
						<span className="block">Tech</span>
						<span className="block">Stack</span>
					</h2>
					<p className="text-zinc-500 text-base md:text-lg font-medium leading-relaxed max-w-md">
						The primary tools and technologies I use to build performant,
						scalable, and intelligent digital products.
					</p>
				</div>

				<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-4 sm:gap-x-10 sm:gap-y-5">
					{techData.map((tech, idx) => {
						const Icon = tech.icon;
						return (
							<motion.a
								key={tech.name}
								href={tech.url}
								target="_blank"
								rel="noopener noreferrer"
								style={{ "--brand": tech.color }}
								initial={{ opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.35, delay: idx * 0.015 }}
								className="group flex items-center gap-3.5 py-2.5 px-3 -mx-3 rounded-xl text-[#181818]/75 hover:text-[#181818] hover:bg-zinc-100/80 transition-all duration-200"
							>
								<Icon
									size={20}
									className="shrink-0 text-[#181818]/70 group-hover:text-[var(--brand)] group-hover:scale-110 transition-all duration-200"
								/>
								<span className="text-sm sm:text-base font-semibold tracking-tight truncate">
									{tech.name}
								</span>
							</motion.a>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default TechStack;
