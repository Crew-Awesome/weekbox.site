const RELEASES_URL = "https://api.github.com/repos/Crew-Awesome/Weekbox/releases?per_page=100";

export async function getReleaseChannels() {
  try {
    const response = await fetch(RELEASES_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "weekbox-site",
        ...(process.env.GITHUB_CONTENT_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_CONTENT_TOKEN}` }
          : {}),
      },
      cache: "force-cache",
    });
    if (!response.ok) return { stableRelease: null, previewRelease: null };

    const releases = (await response.json())
      .filter((release) => !release.draft && release.published_at)
      .sort((left, right) => new Date(right.published_at) - new Date(left.published_at));

    const stableRelease = releases.find(
      (release) => !release.prerelease && /^v?2\./i.test(release.tag_name || ""),
    ) ?? null;
    const previewRelease = releases.find(
      (release) => release.prerelease && /^v?3\./i.test(release.tag_name || ""),
    ) ?? null;

    return { stableRelease, previewRelease };
  } catch {
    return { stableRelease: null, previewRelease: null };
  }
}
