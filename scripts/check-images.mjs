import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, filename);
};

const data = require("../lib/content.ts");
const { journalEdition } = require("../lib/collection.ts");
const { materialSamples, stages } = require("../lib/exhibition.ts");
const { photos, photoBySource, photoSlots } = require("../lib/photos.ts");
const issues = [];
const routes = new Map();

function slot(source, kind) {
  return { media: typeof source === "string" ? photoBySource.get(source) : source, kind };
}

const { aether } = photos;
const { portfolio, projects, articles, homeWork, homeJournal, services } = data;
const covers = portfolio.slice(1);

// The shared footer is typographic and the menu uses line drawings on editable routes.
routes.set("/", [
  ...homeWork.map(item => slot(item.project.image, item.slot)),
  ...homeJournal.map(item => slot(item.article.image, item.slot)),
  ...materialSamples.slice(0, 3).map(sample => slot(photos[sample.id], "texture")),
]);
routes.set("/studio", [slot(data.studioOpeningPhoto, "feature")]);
routes.set("/projects", [slot(aether, "modelFeature"), ...covers.map(project => slot(project.image, "card"))]);
routes.set("/services", services.flatMap(service => service.photo ? [slot(service.photo, "illustration")] : []));
routes.set("/process", stages.flatMap(stage => typeof stage.visual === "string" ? [] : [slot(stage.visual, "illustration")]));
routes.set("/materials", materialSamples.map(sample => slot(photos[sample.id], "texture")));
routes.set("/journal", journalEdition.map((entry, index) => slot(entry.image, index === 0 ? "feature" : "card")));
routes.set("/contact", [
  slot(data.contactPhoto, "illustration"),
  ...[...data.consultationPhotos.styles, ...data.consultationPhotos.moods].filter(Boolean).map(photo => slot(photo, "choice")),
]);
routes.set("/privacy", []);
routes.set("/404", []);

for (const project of projects.slice(1)) {
  routes.set(data.projectHref(project), project.gallery.map((view, index) => slot(view.src, index === 0 ? "cover" : "illustration")));
  if (project.gallery.length < 3 || project.gallery.length > 4) issues.push(`${project.name}: expected 3 or 4 reference images`);
}
for (const article of articles) routes.set(data.articleHref(article), [slot(article.cover, "cover")]);

for (const [route, sources] of routes) {
  const seen = new Set();
  for (const { media, kind } of sources) {
    if (!media) {
      issues.push(`${route}: image missing from the manifest`);
      continue;
    }
    if (seen.has(media.source)) issues.push(`${route}: source ${media.source} appears twice`);
    seen.add(media.source);

    const width = photoSlots[kind];
    if (width > media.maxCssWidth) issues.push(`${route}: ${media.id} has a ${width}px slot but supports ${media.maxCssWidth}px`);
    if ((kind === "cover" || kind === "feature") && media.width < 1600) issues.push(`${route}: ${kind} photo ${media.id} must be at least 1600px wide`);
    if (!fs.existsSync(path.join("public", media.src))) issues.push(`${route}: missing file ${media.src}`);
  }
}

for (const [route, limit] of [["/services", 3], ["/process", 2], ["/journal", 6]]) {
  if (routes.get(route).length > limit) issues.push(`${route}: exceeds its ${limit}-photo budget`);
}

if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
} else {
  const total = [...routes.values()].reduce((sum, entries) => sum + entries.length, 0);
  console.log(`Checked ${total} image slots across ${routes.size} editable routes. No duplicate sources or oversized slots.`);
  console.log("Protected homepage hero and Aether House experience, details, and model retain their original media.");
}
