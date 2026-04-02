import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import YAML from "yaml";

const root = process.cwd();
const appDataPath = path.join(root, "app-data", "schools.json");
const yamlPath = path.join(root, "data", "schools.yaml");

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const toPercent = (value) =>
  typeof value === "number" ? `${Math.round(value * 100)}%` : null;

const buildFallbackSchools = (parsed) =>
  (parsed.schools ?? []).map((school) => {
    const slug = slugify(school.name);

    return {
      slug,
      name: school.name,
      boardStatus:
        school.visit_status === "visited"
          ? "in-the-mix"
          : school.visit_status === "scheduled"
            ? "tour-soon"
            : school.tier === "reach"
              ? "dream-reach"
              : school.tier === "target"
                ? "strong-fit"
                : "in-the-mix",
      type: school.type ?? "",
      setting: school.setting ?? "",
      location: [school.location?.city, school.location?.state].filter(Boolean).join(", "),
      city: school.location?.city ?? "",
      state: school.location?.state ?? "",
      tags: school.campus_vibe ?? [],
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
      whyStillOnList: "Still on the list pending more research or a real visit.",
      removedReason: "",
      removedAt: "",
      nextStep:
        school.visit_status === "visited"
          ? "Debrief and decide whether to keep it in the mix."
          : "Research more and decide whether to visit.",
      schoolFile: `schools/${slug}.md`,
      visitFile: `visits/${slug}-visit.md`
    };
  });

async function fileExists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

export const getSchools = cache(async () => {
  if (await fileExists(appDataPath)) {
    const raw = await fs.readFile(appDataPath, "utf8");
    return JSON.parse(raw);
  }

  const raw = await fs.readFile(yamlPath, "utf8");
  const parsed = YAML.parse(raw);
  return buildFallbackSchools(parsed);
});

export async function getSchoolBySlug(slug) {
  const schools = await getSchools();
  return schools.find((school) => school.slug === slug) ?? null;
}

export async function getSchoolMarkdown(relativePath) {
  const target = path.join(root, relativePath);
  try {
    return await fs.readFile(target, "utf8");
  } catch {
    return "";
  }
}

export function getBoardMeta() {
  return [
    {
      key: "dream-reach",
      title: "Dream / Reach",
      description: "The schools that spark the big what-if energy."
    },
    {
      key: "strong-fit",
      title: "Strong Fit",
      description: "Promising schools that already feel pretty real."
    },
    {
      key: "in-the-mix",
      title: "In the Mix",
      description: "Still alive. Still interesting. Needs more signal."
    },
    {
      key: "need-to-research",
      title: "Need to Research",
      description: "Worth a look, but not yet vivid enough."
    },
    {
      key: "tour-soon",
      title: "Tour Soon",
      description: "The next schools that deserve in-person energy."
    },
    {
      key: "not-a-fit",
      title: "Not a Fit",
      description: "Archived with a reason so we do not relitigate it."
    }
  ];
}

export function groupSchoolsByBoard(schools) {
  return getBoardMeta().map((column) => ({
    ...column,
    schools: schools
      .filter((school) => school.boardStatus === column.key)
      .sort((a, b) => a.name.localeCompare(b.name))
  }));
}

export function summarizeStats(schools) {
  const active = schools.filter((school) => school.boardStatus !== "not-a-fit");
  const visited = schools.filter((school) => school.visitStatus === "visited");
  const needResearch = schools.filter((school) => school.boardStatus === "need-to-research");

  return {
    total: schools.length,
    active: active.length,
    visited: visited.length,
    needResearch: needResearch.length
  };
}
