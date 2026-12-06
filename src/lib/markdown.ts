import fs from "node:fs/promises";
import path from "node:path";
import type { ProjectCaseStudySection } from "@/types/portfolio";

function toSectionId(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export async function getProjectCaseStudySections(
  slug: string,
): Promise<ProjectCaseStudySection[]> {
  "use cache";
  const safeSlug = path.basename(slug);
  const filePath = path.join(
    process.cwd(),
    "src",
    "content",
    "projects",
    `${safeSlug}.md`,
  );

  try {
    const raw = await fs.readFile(filePath, "utf8");
    const lines = raw.split(/\r?\n/);
    const sections: ProjectCaseStudySection[] = [];
    let currentTitle: string | null = null;
    let buffer: string[] = [];

    const flush = () => {
      if (currentTitle) {
        const content = buffer.join("\n").trim();
        if (content.length > 0) {
          sections.push({
            id: toSectionId(currentTitle),
            title: currentTitle,
            content,
          });
        }
      }
    };

    for (const line of lines) {
      if (line.startsWith("## ")) {
        flush();
        currentTitle = line.replace(/^##\s+/, "").trim();
        buffer = [];
      } else if (currentTitle) {
        buffer.push(line);
      }
    }

    flush();
    return sections;
  } catch {
    return [];
  }
}
