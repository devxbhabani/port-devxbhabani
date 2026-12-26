import { useState } from "react";

export const useGithubRepoCheck = () => {
	const [privateModal, setPrivateModal] = useState(false);
	const [checkingRepo, setCheckingRepo] = useState(null);

	const handleGithubClick = async (e, url) => {
		e.preventDefault();
		e.stopPropagation();

		if (!url || url === "#") return;

		setCheckingRepo(url);
		const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);

		if (match) {
			try {
				const res = await fetch(
					`https://api.github.com/repos/${match[1]}/${match[2]}`,
				);
				if (res.status === 404) {
					setPrivateModal(true);
					setCheckingRepo(null);
					return;
				}
			} catch (err) {
				console.error("Error checking github repo:", err);
			}
		}

		setCheckingRepo(null);
		window.open(url, "_blank", "noopener,noreferrer");
	};

	return { privateModal, setPrivateModal, checkingRepo, handleGithubClick };
};
