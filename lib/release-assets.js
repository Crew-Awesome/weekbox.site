export function getReleaseAssetPlatform(name) {
  const fileName = String(name || "").toLowerCase();

  if (/windows|win32|win64/.test(fileName) || /\.(exe|msi)$/.test(fileName)) {
    return "windows";
  }
  if (
    /macos|darwin|osx/.test(fileName) ||
    /\.(dmg|pkg)$/.test(fileName) ||
    /\.app\.(zip|tar\.gz)$/.test(fileName)
  ) {
    return "macos";
  }
  if (/linux/.test(fileName) || /\.(appimage|deb|rpm)$/.test(fileName)) {
    return "linux";
  }
  return "other";
}

export function getPublicReleaseAssets(release) {
  return (release?.assets || []).filter((asset) => {
    const name = String(asset.name || "").toLowerCase();
    return name !== "latest.json" && !name.endsWith(".sig") && !name.endsWith(".apk") && !name.includes("android");
  });
}

export function getReleaseAssetPriority(name) {
  const fileName = String(name || "").toLowerCase();
  if (fileName.endsWith("-setup.exe") || fileName.endsWith(".exe")) return 0;
  if (fileName.endsWith(".dmg") || fileName.endsWith(".deb")) return 1;
  if (
    fileName.endsWith(".pkg") ||
    fileName.endsWith(".appimage") ||
    fileName.endsWith(".rpm") ||
    fileName.endsWith(".app.tar.gz")
  ) return 2;
  if (fileName.endsWith(".zip")) return 3;
  return 4;
}
