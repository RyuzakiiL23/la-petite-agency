import fs from "fs";
import path from "path";

export function getGsapPages() {
  const gsapPath = path.join(process.cwd(), "app/gsap");

  return fs
    .readdirSync(gsapPath, { withFileTypes: true })
    .filter(
      (dir) =>
        dir.isDirectory() &&
        !dir.name.startsWith("(") &&
        !dir.name.startsWith("_")
    )
    .map((dir) => ({
      slug: dir.name,
      href: `/gsap/${dir.name}`,
      title: dir.name.toUpperCase(),
    }));
}
