import React, { useEffect, useId, useRef, useState } from "react";
import mermaid from "mermaid";
import {
	Check,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	ChevronUp,
	Copy,
	Maximize2,
	Minimize2,
	RotateCcw,
	ZoomIn,
	ZoomOut,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const MermaidDiagram = ({ chart, title = "Architecture diagram" }) => {
	const { isDark } = useTheme();
	const rawId = useId();
	const renderCountRef = useRef(0);
	const [svg, setSvg] = useState("");
	const [error, setError] = useState(null);
	const [copied, setCopied] = useState(false);
	const [expanded, setExpanded] = useState(false);

	// Pan & zoom state
	const [scale, setScale] = useState(1);
	const [pos, setPos] = useState({ x: 0, y: 0 });
	const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

	useEffect(() => {
		let cancelled = false;
		renderCountRef.current += 1;
		const uniqueId = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, "")}-${renderCountRef.current}`;

		mermaid.initialize({
			startOnLoad: false,
			securityLevel: "strict",
			theme: isDark ? "dark" : "default",
			fontFamily: "'GeistSans', sans-serif",
			flowchart: {
				curve: "basis",
				htmlLabels: true,
				padding: 16,
			},
			themeVariables: isDark
				? {
						background: "#141414",
						primaryColor: "#242424",
						primaryTextColor: "#f4f4f5",
						primaryBorderColor: "#3f3f46",
						lineColor: "#a1a1aa",
						secondaryColor: "#1f1f1f",
						tertiaryColor: "#181818",
						clusterBkg: "#27272a",
						clusterBorder: "#52525b",
						edgeLabelBackground: "#181818",
						actorBkg: "#242424",
						actorBorder: "#52525b",
						actorTextColor: "#f4f4f5",
						signalColor: "#a1a1aa",
						signalTextColor: "#e4e4e7",
						noteBkgColor: "#27272a",
						noteTextColor: "#f4f4f5",
					}
				: {
						background: "#fafafa",
						primaryColor: "#ffffff",
						primaryTextColor: "#181818",
						primaryBorderColor: "#d4d4d8",
						lineColor: "#52525b",
						secondaryColor: "#f4f4f5",
						tertiaryColor: "#e4e4e7",
						clusterBkg: "#f4f4f5",
						clusterBorder: "#d4d4d8",
						edgeLabelBackground: "#fafafa",
						actorBkg: "#ffffff",
						actorBorder: "#d4d4d8",
						actorTextColor: "#181818",
						signalColor: "#52525b",
						signalTextColor: "#181818",
					},
		});

		const renderDiagram = async () => {
			try {
				setError(null);
				const { svg: renderedSvg } = await mermaid.render(uniqueId, chart);
				if (!cancelled) {
					setSvg(renderedSvg);
				}
			} catch (err) {
				if (!cancelled) {
					console.error("Mermaid render error:", err);
					setError("Unable to render diagram preview.");
				}
			}
		};

		renderDiagram();
		return () => {
			cancelled = true;
		};
	}, [chart, isDark, rawId]);

	const handlePointerDown = (e) => {
		if (e.target.closest("button")) return;
		dragRef.current = {
			active: true,
			startX: e.clientX,
			startY: e.clientY,
			origX: pos.x,
			origY: pos.y,
		};
		e.currentTarget.setPointerCapture?.(e.pointerId);
	};

	const handlePointerMove = (e) => {
		if (!dragRef.current.active) return;
		setPos({
			x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
			y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
		});
	};

	const handlePointerUp = () => {
		dragRef.current.active = false;
	};

	const pan = (dx, dy) => setPos((p) => ({ x: p.x + dx, y: p.y + dy }));
	const zoomIn = () => setScale((s) => Math.min(2.6, Number((s + 0.2).toFixed(2))));
	const zoomOut = () => setScale((s) => Math.max(0.45, Number((s - 0.2).toFixed(2))));
	const reset = () => {
		setScale(1);
		setPos({ x: 0, y: 0 });
	};

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(chart);
			setCopied(true);
			setTimeout(() => setCopied(false), 1800);
		} catch {
			// Ignore clipboard failures
		}
	};

	const btnClass =
		"w-7 h-7 rounded-md bg-white/90 dark:bg-[#222222]/90 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 flex items-center justify-center transition-colors shadow-xs";

	return (
		<div
			className={`relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111111] overflow-hidden select-none transition-all duration-300 ${
				expanded ? "fixed inset-4 sm:inset-8 z-[90] shadow-2xl" : "xl:-mx-16"
			}`}
		>
			{/* Top-right utility buttons */}
			<div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
				<button
					type="button"
					onClick={() => setExpanded((v) => !v)}
					title={expanded ? "Exit fullscreen" : "Expand diagram"}
					aria-label={expanded ? "Exit fullscreen" : "Expand diagram"}
					className={btnClass}
				>
					{expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
				</button>
				<button
					type="button"
					onClick={handleCopy}
					title="Copy Mermaid source"
					aria-label="Copy Mermaid source"
					className={btnClass}
				>
					{copied ? <Check size={14} /> : <Copy size={14} />}
				</button>
			</div>

			{/* Pannable / Zoomable SVG canvas */}
			<div
				onPointerDown={handlePointerDown}
				onPointerMove={handlePointerMove}
				onPointerUp={handlePointerUp}
				onPointerLeave={handlePointerUp}
				className={`w-full overflow-hidden flex items-center justify-center touch-none ${
					expanded ? "h-full p-8" : "min-h-[300px] sm:min-h-[380px] p-6"
				}`}
				aria-label={title}
			>
				{error ? (
					<p className="text-sm text-zinc-500 dark:text-zinc-400">{error}</p>
				) : svg ? (
					<div
						style={{
							transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
							transformOrigin: "center center",
						}}
						className="transition-transform duration-150 ease-out max-w-full [&_svg]:max-w-full [&_svg]:h-auto"
						dangerouslySetInnerHTML={{ __html: svg }}
					/>
				) : (
					<div className="text-xs font-medium text-zinc-400 animate-pulse">
						Rendering architecture diagram...
					</div>
				)}
			</div>

			{/* Bottom-right pan / zoom D-pad matching reference */}
			<div className="absolute bottom-3 right-3 z-20 grid grid-cols-3 gap-1">
				<span />
				<button
					type="button"
					onClick={() => pan(0, 40)}
					aria-label="Pan up"
					className={btnClass}
				>
					<ChevronUp size={14} />
				</button>
				<button
					type="button"
					onClick={zoomIn}
					aria-label="Zoom in"
					className={btnClass}
				>
					<ZoomIn size={14} />
				</button>
				<button
					type="button"
					onClick={() => pan(40, 0)}
					aria-label="Pan left"
					className={btnClass}
				>
					<ChevronLeft size={14} />
				</button>
				<button
					type="button"
					onClick={reset}
					aria-label="Reset view"
					title="Reset view"
					className={btnClass}
				>
					<RotateCcw size={13} />
				</button>
				<button
					type="button"
					onClick={() => pan(-40, 0)}
					aria-label="Pan right"
					className={btnClass}
				>
					<ChevronRight size={14} />
				</button>
				<span />
				<button
					type="button"
					onClick={() => pan(0, -40)}
					aria-label="Pan down"
					className={btnClass}
				>
					<ChevronDown size={14} />
				</button>
				<button
					type="button"
					onClick={zoomOut}
					aria-label="Zoom out"
					className={btnClass}
				>
					<ZoomOut size={14} />
				</button>
			</div>

			{/* Backdrop when expanded */}
			{expanded && (
				<button
					type="button"
					aria-label="Close expanded diagram"
					onClick={() => setExpanded(false)}
					className="fixed inset-0 -z-10 bg-black/60 backdrop-blur-xs"
				/>
			)}
		</div>
	);
};

export default MermaidDiagram;
