import { readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

const { VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID } = process.env;
const ignored = new Set([".github", ".git", ".vercel", ".next", "out", "node_modules"]);

async function api(path, options = {}) {
  const url = new URL(path, "https://api.vercel.com");
  url.searchParams.set("teamId", VERCEL_ORG_ID);
  const response = await fetch(url, {
    ...options,
    headers: { Authorization: "Bearer " + VERCEL_TOKEN, ...options.headers },
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(path + " — HTTP " + response.status + ": " + (data.error?.message ?? response.statusText));
  }
  return response;
}

async function upload(directory, files) {
  for (const entry of await readdir(directory || ".", { withFileTypes: true })) {
    if (ignored.has(entry.name) || entry.name.startsWith(".env")) continue;
    const file = directory ? directory + "/" + entry.name : entry.name;
    if (entry.isDirectory()) {
      await upload(file, files);
    } else if (entry.isFile()) {
      const body = await readFile(file);
      const sha = createHash("sha1").update(body).digest("hex");
      await api("/v2/files", { method: "POST", headers: { "x-vercel-digest": sha, "content-type": "application/octet-stream" }, body });
      files.push({ file, sha, size: body.length });
    }
  }
}

const project = await (await api("/v9/projects/" + VERCEL_PROJECT_ID)).json();
console.log("Acesso confirmado ao projeto", project.name);
const files = [];
await upload("", files);
let deployment = await (await api("/v13/deployments", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: project.name, project: project.id, target: "production", files }),
})).json();
console.log("Deploy criado:", deployment.url);
while (deployment.readyState !== "READY") {
  if (["ERROR", "CANCELED"].includes(deployment.readyState)) throw new Error(deployment.errorMessage || deployment.readyState);
  await wait(5000);
  deployment = await (await api("/v13/deployments/" + deployment.id)).json();
}
console.log("Publicação pronta:", deployment.url);
