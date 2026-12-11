import { site } from "@/data/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `${site.name} · ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: site.role,
    title: site.name,
    subtitle: site.headline,
    tags: ["TypeScript", "Next.js", "Node.js", "React Native", "Applied AI"],
  });
}
