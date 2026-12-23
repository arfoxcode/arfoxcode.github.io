(() => {
  const username = "arfoxcode";
  const numberFormat = new Intl.NumberFormat("id-ID");
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };
  const showError = () => {
    const status = document.getElementById("github-performance-status");
    if (status) status.textContent = "Statistik belum dapat dimuat. Coba refresh beberapa saat lagi.";
  };

  async function loadPerformance() {
    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [profileResponse, reposResponse] = await Promise.all([
        fetch("https://api.github.com/users/" + username, { headers }),
        fetch("https://api.github.com/users/" + username + "/repos?type=owner&sort=updated&per_page=100", { headers })
      ]);
      if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub API unavailable");
      const [profile, repositories] = await Promise.all([
        profileResponse.json(),
        reposResponse.json()
      ]);

      const ownRepos = repositories.filter(repo => !repo.fork);
      const totalStars = ownRepos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
      const totalForks = ownRepos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
      const topRepo = [...ownRepos].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))[0];

      setText("github-followers", numberFormat.format(profile.followers || 0));
      setText("github-following", numberFormat.format(profile.following || 0));
      setText("github-public-repos", numberFormat.format(profile.public_repos || 0));
      setText("github-stars", numberFormat.format(totalStars));
      setText("github-forks", numberFormat.format(totalForks));
      setText("github-performance-status", "Data diperbarui langsung dari GitHub API.");
      if (topRepo) {
        const link = document.getElementById("github-top-repo");
        if (link) {
          link.textContent = topRepo.name + " · " + numberFormat.format(topRepo.stargazers_count || 0) + " stars";
          link.href = topRepo.html_url;
          link.hidden = false;
        }
      }
      const avatar = document.getElementById("github-profile-avatar");
      if (avatar && profile.avatar_url) avatar.src = profile.avatar_url;
    } catch (error) {
      showError();
      console.error("GitHub performance could not be loaded:", error);
    }
  }

  loadPerformance();
})();