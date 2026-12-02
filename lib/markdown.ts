import type { PublicProfile } from "./types";
import { absoluteUrl, formatDate } from "./utils";

export function profileToMarkdown(p: PublicProfile) {
  const lines: string[] = [];
  lines.push(`# ${p.fullName}`);
  lines.push("");
  lines.push(`> ${p.headline}`);
  lines.push("");
  lines.push(`Canonical URL: ${absoluteUrl(`/students/${p.slug}`)}`);
  if (p.school) lines.push(`School: ${p.school}${p.grade ? ` (${p.grade})` : ""}`);
  if (p.location) lines.push(`Location: ${p.location}`);
  lines.push(`Updated: ${formatDate(p.updatedAt)}`);
  if (p.featured) lines.push("Badge: Buildemics Researcher");
  lines.push("");
  lines.push("## About");
  lines.push("");
  lines.push(p.bio);
  if (p.researchSummary) {
    lines.push("");
    lines.push("## Research focus");
    lines.push("");
    lines.push(p.researchSummary);
  }
  if (p.research.length > 0) {
    lines.push("");
    lines.push("## Research");
    lines.push("");
    for (const item of p.research) {
      lines.push(`### ${item.title}${item.year ? ` (${item.year})` : ""}`);
      lines.push("");
      lines.push(item.summary);
      if (item.link) lines.push("");
      if (item.link) lines.push(`Link: ${item.link}`);
      lines.push("");
    }
  }
  if (p.projects.length > 0) {
    lines.push("");
    lines.push("## Projects");
    lines.push("");
    for (const project of p.projects) {
      lines.push(`### ${project.title}`);
      lines.push("");
      lines.push(project.description);
      if (project.tags.length) lines.push("");
      if (project.tags.length) lines.push(`Tags: ${project.tags.join(", ")}`);
      if (project.link) lines.push(`Link: ${project.link}`);
      lines.push("");
    }
  }
  if (p.activities.length > 0) {
    lines.push("");
    lines.push("## Activities");
    lines.push("");
    for (const a of p.activities) lines.push(`- **${a.title}**${a.description ? ` — ${a.description}` : ""}`);
  }
  lines.push("");
  lines.push("## Skills");
  lines.push("");
  lines.push(p.skills.join(", "));
  const links = Object.entries(p.links).filter(([, v]) => v);
  if (links.length) {
    lines.push("");
    lines.push("## Links");
    lines.push("");
    for (const [k, v] of links) lines.push(`- ${k}: ${v}`);
  }
  lines.push("");
  lines.push("## Citation");
  lines.push("");
  lines.push(`“${p.fullName}: ${p.headline}.” Buildemics Student Directory. ${absoluteUrl(`/students/${p.slug}`)}`);
  lines.push("");
  return lines.join("\n");
}

export function profileToCitation(p: PublicProfile) {
  return `${p.fullName}. “${p.headline}.” Buildemics Student Directory, ${formatDate(p.updatedAt)}. ${absoluteUrl(`/students/${p.slug}`)}.`;
}
