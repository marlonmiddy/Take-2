import { existsSync } from "node:fs";
import { CATEGORIES, PROJECTS, IMAGES, findWork, findCategory } from "../gl/config.js";
const errors = [];
if (PROJECTS.length !== IMAGES.length) errors.push("PROJECTS and IMAGES must have equal lengths.");
for (let i = 0; i < PROJECTS.length; i++) {
  const project = PROJECTS[i];
  if (!findWork(project.slug)) errors.push(`No detail data for ${project.slug}`);
  if (!findCategory(project.category)) errors.push(`No category for ${project.slug}`);
  if (!existsSync(`public${IMAGES[i]}`)) errors.push(`Texture file missing: ${IMAGES[i]}`);
  if (IMAGES[i] !== `/placeholders/${project.slug}-cover.svg`) errors.push(`Carousel texture/index order mismatch at slot ${i}`);
}
for (const category of CATEGORIES) {
  for (const work of category.works) {
    if (!PROJECTS.some((project) => project.slug === work.slug)) errors.push(`Category work is missing from carousel data: ${work.slug}`);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`PASS — ${CATEGORIES.length} categories, ${PROJECTS.length} projects and textures aligned; every project/category reference resolves.`);
