import { execSync } from "node:child_process";
import { formatPublishedDate } from "@/content/writing";

const REPO_URL = "https://github.com/Timileyin-Agbaje/Personal-Website";

function git(args: string) {
  try {
    return execSync(`git ${args}`, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
}

// Read once at build time. Vercel exposes the commit SHA as an env var but may
// not ship the .git folder, so the date falls back to the build date.
const sha = process.env.VERCEL_GIT_COMMIT_SHA || git("rev-parse HEAD");
const updatedAt = (git("log -1 --format=%cs") || new Date().toISOString()).slice(0, 10);

export function SiteFooter() {
  return (
    <footer className="site-footer">
      Last updated {formatPublishedDate(updatedAt)}
      {sha && (
        <>
          {" · "}
          <a className="link" href={`${REPO_URL}/commit/${sha}`} target="_blank" rel="noopener noreferrer">
            {sha.slice(0, 7)}
          </a>
        </>
      )}
    </footer>
  );
}
