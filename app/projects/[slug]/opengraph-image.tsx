import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `Case study by ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOg({
    eyebrow: project ? `Case study · ${project.category}` : "Case study",
    title: project?.name ?? site.name,
    subtitle: project?.tagline ?? site.headline,
    tags: project?.stack ?? [],
  });
}
