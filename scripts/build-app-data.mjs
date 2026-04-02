import fs from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";

const root = process.cwd();
const dataPath = path.join(root, "data", "schools.yaml");
const outputDir = path.join(root, "app-data");
const outputPath = path.join(outputDir, "schools.json");

const readText = (target) => fs.readFile(target, "utf8");

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const toPercent = (value) =>
  typeof value === "number" ? `${Math.round(value * 100)}%` : null;

const prettifyLocation = (school) => {
  const city = school.location?.city;
  const state = school.location?.state;

  return [city, state].filter(Boolean).join(", ");
};

const mapBoardStatus = (school) => {
  if (school.visit_status === "visited") return "in-the-mix";
  if (school.visit_status === "scheduled") return "tour-soon";
  if (school.tier === "reach") return "dream-reach";
  if (school.tier === "target") return "strong-fit";
  if (school.tier === "safety") return "in-the-mix";
  return "need-to-research";
};

const buildWhyStillOnList = (school) => {
  const strengths = school.strengths?.slice(0, 2).join(" + ");

  if (strengths) {
    return `${strengths}; worth keeping active while Owen's preferences sharpen.`;
  }

  if (school.campus_vibe?.length) {
    return `${school.campus_vibe.join(", ")} vibe and overall fit still need a real gut check.`;
  }

  return "Still on the list pending deeper research or a future visit.";
};

const normalizeSchool = (school) => {
  const slug = slugify(school.name);
  const visitFile = path.join(root, "visits", `${slug}-visit.md`);
  const schoolFile = path.join(root, "schools", `${slug}.md`);

  return {
    slug,
    name: school.name,
    boardStatus: mapBoardStatus(school),
    type: school.type ?? "",
    setting: school.setting ?? "",
    location: prettifyLocation(school),
    city: school.location?.city ?? "",
    state: school.location?.state ?? "",
    tags: [...new Set([...(school.campus_vibe ?? []), ...(school.strengths ?? []).slice(0, 2)])].filter(Boolean),
    visitStatus: school.visit_status ?? "not-scheduled",
    tier: school.tier ?? "",
    undergradSize: school.size_undergrad ?? null,
    acceptanceRate: toPercent(school.acceptance_rate),
    middle50Act: school.middle_50_act ?? "",
    middle50Sat: school.middle_50_sat ?? "",
    ranking: school.us_news_ranking ?? null,
    estimatedNetPrice: school.estimated_net_price ?? null,
    owenGut: school.owen_rating ?? null,
    parentGut: school.parent_rating ?? null,
    whyStillOnList: buildWhyStillOnList(school),
    removedReason: "",
    removedAt: "",
    nextStep:
      school.visit_status === "visited"
        ? "Debrief and decide whether to keep it in the mix."
        : "Research more and decide whether to visit.",
    schoolFile: path.relative(root, schoolFile),
    visitFile: path.relative(root, visitFile)
  };
};

const main = async () => {
  const raw = await readText(dataPath);
  const parsed = YAML.parse(raw);
  const schools = (parsed.schools ?? []).map(normalizeSchool);

  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(outputPath, `${JSON.stringify(schools, null, 2)}\n`);
  console.log(`Wrote ${schools.length} schools to ${path.relative(root, outputPath)}`);
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
