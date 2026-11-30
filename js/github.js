
(function () {
    const repositoryURL = "https://github.com/23f3003492/Deep-Learning-for-Computer-Vision";

    function addGitHubLink() {
        const header = document.querySelector(".topbar");

        if (!header) return;

        if (header.querySelector(".github-repo-link")) return;

        const link = document.createElement("a");

        link.className = "github-repo-link";
        link.href = repositoryURL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.title = "View source on GitHub";

        link.setAttribute(
            "aria-label",
            "View source on GitHub"
        );

        link.innerHTML = `
            <svg viewBox="0 0 24 24"
                 fill="currentColor"
                 aria-hidden="true">
                <path d="M12 .75a11.25 11.25 0 0 0-3.56
                21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79
                -1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25
                -1.65-1.02-.7.08-.69.08-.69 1.13.08
                1.72 1.16 1.72 1.16 1 1.72 2.63 1.22
                3.27.93.1-.73.39-1.22.71-1.5-2.5-.28
                -5.13-1.25-5.13-5.56 0-1.23.44-2.23
                1.16-3.02-.12-.28-.5-1.43.11-2.98
                0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1
                5.63 0c2.15-1.45 3.09-1.15 3.09-1.15
                .62 1.55.23 2.7.12 2.98.72.79 1.15
                1.79 1.15 3.02 0 4.32-2.63 5.27-5.14
                5.55.4.35.76 1.03.76 2.08v3.11c0
                .3.2.65.78.54A11.25 11.25 0 0 0
                12 .75Z"/>
            </svg>
            <span>GitHub</span>
        `;

        const actions = header.querySelector(".header-actions");

        if (actions) {
            actions.appendChild(link);
        } else {
            header.appendChild(link);
        }
    }

    // The original application re-renders its header
    // during navigation. Restore the link when necessary.

    const observer = new MutationObserver(addGitHubLink);

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    addGitHubLink();
})();
