export function safeAssetSrc(src: string) {
  if (!src || src.startsWith("//") || src.includes("\\")) return null;
  if (src.startsWith("/")) return src;
  try {
    const url = new URL(src);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function safeLink(src: string) {
  if (!src.trim()) return null;
  try {
    const url = new URL(src);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

const EMBED_HOSTS = new Set([
  "youtube.com",
  "youtube-nocookie.com",
  "youtu.be",
  "vimeo.com",
  "player.vimeo.com",
]);

function youtubeId(value: string) {
  if (!/^[\w-]{6,}$/.test(value)) return null;
  return value;
}

export function embedSrc(src: string) {
  try {
    const url = new URL(src);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.replace(/^www\./, "");
    if (!EMBED_HOSTS.has(host)) return null;

    if (host === "youtu.be") {
      const id = youtubeId(url.pathname.split("/").filter(Boolean)[0] ?? "");
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }

    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const fromPath = url.pathname.startsWith("/embed/")
        ? url.pathname.split("/")[2]
        : url.pathname.startsWith("/shorts/")
          ? url.pathname.split("/")[2]
          : "";
      const id = youtubeId(fromPath || url.searchParams.get("v") || "");
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }

    const vimeoId = url.pathname.split("/").filter(Boolean).pop() ?? "";
    if (!/^\d+$/.test(vimeoId)) return null;
    return `https://player.vimeo.com/video/${vimeoId}`;
  } catch {
    return null;
  }
}
