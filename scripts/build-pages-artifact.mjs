#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WIREFRAME = path.join(ROOT, "WIREFRAME");
const OUTPUT = path.join(ROOT, "_site");
const DOCUMENTED_PROJECT_REF = "aodikrxcczbogjpsjwjt";

function parseEnv(source) {
  const values = {};
  for (const rawLine of source.split(/\r?\n/u)) {
    let line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("export ")) line = line.slice(7).trimStart();
    const separator = line.indexOf("=");
    if (separator < 1) continue;
    const name = line.slice(0, separator).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/u.test(name)) continue;
    let value = line.slice(separator + 1).trim();
    if (value.length >= 2 && value[0] === value.at(-1) && ['"', "'"].includes(value[0])) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/u, "").trimEnd();
    }
    values[name] = value;
  }
  return values;
}

async function localEnvironment() {
  try {
    return parseEnv(await readFile(path.join(ROOT, ".env.local"), "utf8"));
  } catch (error) {
    if (error?.code === "ENOENT") return {};
    throw error;
  }
}

function projectRef(value, expectedPath) {
  try {
    const url = new URL(value);
    const normalizedPath = url.pathname.replace(/\/+$/u, "");
    const host = url.hostname.match(/^([a-z0-9]+)\.supabase\.co$/u);
    if (
      url.protocol !== "https:" || url.username || url.password || url.port ||
      url.search || url.hash || normalizedPath !== expectedPath.replace(/\/+$/u, "") || !host
    ) return null;
    return host[1];
  } catch {
    return null;
  }
}

function isBrowserPublishableKey(value) {
  if (/^sb_publishable_[A-Za-z0-9_-]{20,}$/u.test(value)) return true;
  if (!/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/u.test(value)) return false;
  try {
    return JSON.parse(Buffer.from(value.split(".")[1], "base64url").toString("utf8"))?.role === "anon";
  } catch {
    return false;
  }
}

const fileValues = await localEnvironment();
const value = (name, fallback = "") => String(process.env[name] ?? fileValues[name] ?? fallback).trim();
const runtimeMode = value("RMS_RUNTIME_MODE", "live").toLowerCase();
if (!["demo", "live"].includes(runtimeMode)) {
  throw new Error("Pages runtime mode must be demo or live.");
}
const deploymentChannel = value("RMS_DEPLOYMENT_CHANNEL", "production").toLowerCase();
if (!["production", "preview"].includes(deploymentChannel)) {
  throw new Error("Deployment channel must be production or preview.");
}

let config;
let projectReference = null;
if (runtimeMode === "demo") {
  config = { mode: "demo" };
} else {
  config = {
    mode: "live",
    apiBaseUrl: value("RMS_API_BASE_URL").replace(/\/+$/u, ""),
    supabaseUrl: value("SUPABASE_URL").replace(/\/+$/u, ""),
    supabasePublishableKey: value("SUPABASE_PUBLISHABLE_KEY"),
    sessionPersistence: value("RMS_SESSION_PERSISTENCE", "session").toLowerCase(),
    deploymentChannel,
    featureFlags: { roomFixedMemoBatch: value("RMS_ROOM_FIXED_MEMO_BATCH", "true") === "true", cleaningPerformerCorrections: value("RMS_CLEANING_PERFORMER_CORRECTIONS", "true") === "true", manualPayrollAdditions: value("RMS_MANUAL_PAYROLL_ADDITIONS", "true") === "true", manualPenalties: value("RMS_MANUAL_PENALTIES", "true") === "true", assignmentInstructionMemo: value("RMS_ASSIGNMENT_INSTRUCTION_MEMO", "true") === "true", optionalCleaningWorkflow: true, photoUploadBatch: value("RMS_PHOTO_UPLOAD_BATCH", "false") === "true", photoThumbnails: value("RMS_PHOTO_THUMBNAILS", "false") === "true", photoUploadSnapshot: value("RMS_PHOTO_UPLOAD_SNAPSHOT", "true") === "true", assignmentPlanningDate: value("RMS_ASSIGNMENT_PLANNING_DATE", "true") === "true", roomPinExport: value("RMS_ROOM_PIN_EXPORT", "true") === "true", roomPinTransfer: value("RMS_ROOM_PIN_TRANSFER", "false") === "true", supplementalMemoOnly: value("RMS_SUPPLEMENTAL_MEMO_ONLY", "true") === "true" },
  };
  const refs = [
    projectRef(config.apiBaseUrl, "/functions/v1/api"),
    projectRef(config.supabaseUrl, ""),
  ];
  if (
    !refs.every(Boolean) || new Set(refs).size !== 1 || refs[0] !== DOCUMENTED_PROJECT_REF ||
    !isBrowserPublishableKey(config.supabasePublishableKey) ||
    !["local", "session"].includes(config.sessionPersistence)
  ) {
    throw new Error("Pages runtime configuration is missing or not browser-safe.");
  }
  projectReference = refs[0];
}

await rm(OUTPUT, { recursive: true, force: true });
await mkdir(OUTPUT, { recursive: true });
const excluded = new Set(["QA", "QA 2", "screenshots", "QA.md", "README.md", "cleaning-api.d.ts"]);
await cp(WIREFRAME, OUTPUT, {
  recursive: true,
  filter: source => {
    const relative = path.relative(WIREFRAME, source);
    return !relative || !relative.split(path.sep).some(part => part.startsWith(".") || excluded.has(part));
  },
});
await writeFile(
  path.join(OUTPUT, "runtime-config.json"),
  `${JSON.stringify(config)}\n`,
  { encoding: "utf8", mode: 0o600 },
);
const sourceCommit = value("VERCEL_GIT_COMMIT_SHA") || execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim();
if (!/^[a-f0-9]{40}$/u.test(sourceCommit)) throw new Error("A full source commit is required for deployment traceability.");
const indexPath = path.join(OUTPUT, "index.html");
if (runtimeMode === "live" && value("RMS_OPTIMIZE_LIVE") === "true") {
  const { optimizeLiveHtml } = await import("./optimize-live-html.mjs");
  const source = await readFile(indexPath, "utf8");
  await writeFile(indexPath, await optimizeLiveHtml(source));
}
const html = await readFile(indexPath);
const worker = await readFile(path.join(OUTPUT, "sw.js"), "utf8");
await writeFile(path.join(OUTPUT, "build-info.json"), `${JSON.stringify({ sourceCommit, indexSha256: createHash("sha256").update(html).digest("hex"), serviceWorkerVersion: worker.match(/2026-\d{2}-\d{2}-\d+/u)?.[0] || null, deploymentChannel })}\n`);
console.log(
  runtimeMode === "demo"
    ? "Pages artifact prepared in demo mode without production credentials."
    : `Pages artifact prepared for Supabase project ${projectReference}.`,
);
