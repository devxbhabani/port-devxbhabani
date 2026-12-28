import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";

const RESUME_URL = "/resume.pdf";
const RESUME_DOWNLOAD_NAME = "Bhabani_Sankar_Jana_Resume.pdf";

const ResumeModal = ({ open, onClose }) => {
	useEffect(() => {
		if (!open) return;

		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.__lenis?.stop();

		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			window.__lenis?.start();
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [open, onClose]);

	if (typeof document === "undefined") return null;

	return createPortal(
		<AnimatePresence>
			{open && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.18 }}
					className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm"
					onClick={onClose}
				>
					<motion.div
						role="dialog"
						aria-modal="true"
						aria-label="Resume viewer"
						initial={{ scale: 0.96, opacity: 0, y: 12 }}
						animate={{ scale: 1, opacity: 1, y: 0 }}
						exit={{ scale: 0.97, opacity: 0, y: 8 }}
						transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
						style={{ fontFamily: "'GeistSans', sans-serif" }}
						className="relative w-full max-w-3xl h-[92vh] max-h-[980px] flex flex-col overflow-hidden rounded-xl bg-[#141416] border border-white/15 ring-1 ring-black/40 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.75)]"
						onClick={(e) => e.stopPropagation()}
					>
						{/* macOS window title bar (no wallpaper background behind) */}
						<div className="relative flex items-center justify-between gap-3 h-11 px-3.5 sm:px-4 bg-[#1b1b1e]/95 border-b border-white/[0.08] shrink-0 select-none">
							<div className="flex items-center gap-1.5 sm:gap-2">
								<button
									type="button"
									onClick={onClose}
									aria-label="Close resume viewer"
									className="w-3 h-3 rounded-full bg-[#ff5f57] ring-1 ring-black/20 hover:brightness-90 transition cursor-pointer"
								/>
								<span className="w-3 h-3 rounded-full bg-[#febc2e] ring-1 ring-black/20" />
								<span className="w-3 h-3 rounded-full bg-[#28c840] ring-1 ring-black/20" />
							</div>

							<span className="hidden sm:inline-flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2 max-w-[45%] truncate text-xs font-medium text-zinc-400 tracking-tight">
								<FileText size={13} className="shrink-0 text-zinc-500" />
								resume.pdf
							</span>

							<div className="flex items-center gap-1.5 sm:gap-2">
								<a
									href={RESUME_URL}
									download={RESUME_DOWNLOAD_NAME}
									aria-label="Download resume"
									title="Download resume"
									className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
								>
									<Download size={15} />
								</a>
								<a
									href={RESUME_URL}
									target="_blank"
									rel="noopener noreferrer"
									aria-label="Open resume in new tab"
									title="Open in new tab"
									className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
								>
									<ExternalLink size={14} />
								</a>
								<button
									type="button"
									onClick={onClose}
									aria-label="Close resume viewer"
									className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
								>
									<X size={15} />
								</button>
							</div>
						</div>

						{/* PDF viewport */}
						<div
							className="relative flex-1 w-full bg-[#0e0e10] overflow-hidden"
							data-lenis-prevent="true"
						>
							<iframe
								src={`${RESUME_URL}#view=FitH&toolbar=0&navpanes=0`}
								title="Bhabani Sankar Jana Resume"
								className="w-full h-full border-0 bg-white"
							/>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>,
		document.body,
	);
};

export default ResumeModal;
