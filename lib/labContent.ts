export type ProjectEntry = {
  slug: string;
  name: string;
  oneLiner: string;
  theme: string;
  websiteCopy: string;
  kind: "system" | "scanner" | "website" | "automation";
};

export const projectEntries: ProjectEntry[] = [
  {
    slug: "autoresearch",
    name: "Autoresearch",
    oneLiner:
      "An automated content engine that generates, evaluates, stores, and learns from YouTube content over time.",
    theme: "self-improving content systems",
    websiteCopy:
      "Autoresearch is a content engine built to turn raw ideas into titles, scripts, evaluations, and prompt updates through a structured feedback loop. It combines n8n workflows, PostgreSQL, and prompt versioning to move from simple generation toward a system that can measure performance, learn what works, and evolve its own rules. The core ambition is clear in the docs: not just a brain that can think, but a brain that can learn.",
    kind: "system",
  },
  {
    slug: "march-madness-lab",
    name: "March Madness Lab",
    oneLiner:
      "A real-time March Madness market scanner built to detect pricing edge in Polymarket winner markets.",
    theme: "sports prediction infrastructure",
    websiteCopy:
      "March Madness Lab is a live college basketball market scanner focused on Polymarket winner markets, with edge detection, sport filtering, alerting, and outcome resolution built into the stack. The project evolved through multiple scanner versions, adding dynamic thresholds, enriched alert reasoning, strict market-type filtering, and longshot guardrails to keep the model disciplined. It reads like an active trading experiment: practical, heavily iterated, and engineered around real signal quality rather than noise.",
    kind: "scanner",
  },
  {
    slug: "rick-web",
    name: "Rick Web",
    oneLiner:
      "A dark, atmospheric lab-style website for publishing projects, notes, experiments, and transmissions.",
    theme: "digital lab / personal publishing",
    websiteCopy:
      "Rick Web presents itself as a digital lab for systems, side quests, half-dangerous ideas, and the artifacts worth keeping after the smoke clears. The site is organized around Work, Lab Notes, and Thoughts, framing itself less as a traditional portfolio and more as a place for experiments, process logs, breakdowns, and raw transmissions. It is meant to behave like a personal lab for building, logging, and publishing what survives contact with reality.",
    kind: "website",
  },
  {
    slug: "sk-autoresearch",
    name: "SK Autoresearch",
    oneLiner:
      "A content-intelligence and creative-brief automation system built for Satellite Kitchen.",
    theme: "competitor-driven marketing intelligence",
    websiteCopy:
      "SK Autoresearch is a two-part system for turning competitor content into creative operations for Satellite Kitchen. Upstream, it collects, enriches, and analyzes competitor posts to produce strategy reports; downstream, it generates, scores, rewrites, and delivers creative briefs into Google Sheets and Telegram through n8n. The operating principle is clear: own-account data informs voice and style, but competitor data is the primary intelligence source.",
    kind: "automation",
  },
];

export const labNotes = [
  {
    title: "Autoresearch wants to become a learning system",
    project: "Autoresearch",
    theme: "learning loop",
    body:
      "Autoresearch already handles generation, evaluation, and storage. The unresolved question is how to close the loop so performance data can push prompt changes instead of just piling up in the database.",
  },
  {
    title: "Signal quality matters more than scanner breadth",
    project: "March Madness Lab",
    theme: "market discipline",
    body:
      "The March Madness scanner kept improving by getting stricter, not broader — better filters, better alert reasoning, and tighter guardrails against noisy longshots. The project reads like a reminder that infrastructure gets valuable when it learns what to ignore.",
  },
  {
    title: "The lab site is part archive, part worldbuilding",
    project: "Rick Web",
    theme: "interface as place",
    body:
      "Rick Web is not trying to become a polished startup homepage. The more useful direction is as a digital lab: projects, notes, transmissions, and visual worldbuilding all sharing the same atmosphere.",
  },
  {
    title: "SK Autoresearch works because the pipeline got simpler",
    project: "SK Autoresearch",
    theme: "orchestration design",
    body:
      "The big lesson from SK Autoresearch was that reliability came from removing flaky orchestration branches and letting the runner tolerate empty cases cleanly. The simpler linear pipeline turned out to be the more operationally intelligent design.",
  },
];

export const thoughtsFeed = [
  {
    title: "A system starts getting interesting when it can learn",
    tag: "systems",
    body:
      "Autoresearch frames the difference well: generating output is not the same thing as learning from outcomes. The moment prompt versions start changing because of measured performance, the project stops being a tool and starts becoming a process.",
  },
  {
    title: "Discipline is often a filtering problem",
    tag: "markets",
    body:
      "March Madness Lab kept becoming more useful by tightening what counted as a real opportunity. Better filters beat louder dashboards when the point is decision quality.",
  },
  {
    title: "A lab site should feel inhabited",
    tag: "web",
    body:
      "Rick Web only starts working when the interface stops acting like a portfolio shell and starts acting like a place. Once the page feels inhabited, the content gets easier to believe.",
  },
  {
    title: "Automation gets real when delivery works",
    tag: "ops",
    body:
      "SK Autoresearch crossed the line from experiment to operation when the brief pipeline reliably delivered into Sheets and Telegram. A system feels different once it stops ending at output files and starts arriving somewhere people actually use.",
  },
];
