import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { isSafeId } from "./http-helpers.js";

const ensuredBranches = new Set();

export function getStorageMode() {
  return process.env.STORAGE_MODE === "local" ? "local" : "github";
}

function getLocalDir() {
  return path.resolve(
    process.env.LOCAL_DATA_DIR || path.join(process.cwd(), ".local-data", "confirmacoes")
  );
}

function ensureLocalDir() {
  const dir = getLocalDir();
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function cleanEnvVal(raw) {
  let s = String(raw || "").trim();
  if (
    (s.startsWith('"') && s.endsWith('"') && s.length >= 2) ||
    (s.startsWith("'") && s.endsWith("'") && s.length >= 2)
  ) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function getGitHubConfig() {
  const token = cleanEnvVal(process.env.GITHUB_TOKEN);
  const owner = cleanEnvVal(process.env.GITHUB_OWNER);
  const repo = cleanEnvVal(process.env.GITHUB_REPO);
  const branch = cleanEnvVal(process.env.GITHUB_DATA_BRANCH) || "dados";
  if (!token || !owner || !repo) {
    throw new Error(
      "Configuração do GitHub incompleta (GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO)."
    );
  }
  return { token, owner, repo, branch };
}

function generateRsvpId() {
  const stamp = new Date()
    .toISOString()
    .replace(/[:.]/g, "-")
    .slice(0, 19) + "Z";
  const rand = crypto.randomBytes(3).toString("hex");
  return `${stamp}-${rand}`;
}

function normalizeRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const acompanhantes = Array.isArray(raw.acompanhantes)
    ? raw.acompanhantes.map((x) => String(x || "").trim()).filter(Boolean)
    : [];
  return {
    id: String(raw.id || ""),
    nome: String(raw.nome || ""),
    telefone: String(raw.telefone || ""),
    telefoneDigits: String(raw.telefoneDigits || ""),
    acompanhantes,
    totalPessoas: 1 + acompanhantes.length,
    confirmadoEm: String(raw.confirmadoEm || new Date(0).toISOString()),
    checkedIn: Boolean(raw.checkedIn),
    origem: String(raw.origem || "convite-web"),
    ...(raw.updatedAt ? { updatedAt: String(raw.updatedAt) } : {}),
  };
}

async function githubRequest(cfg, apiPath, options = {}) {
  const url = apiPath.startsWith("https://")
    ? apiPath
    : `https://api.github.com${apiPath}`;
  const res = await fetch(url, {
    method: options.method || "GET",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "cha-do-mateo-rsvp-backend",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const text = await res.text();
  let json = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      json = { message: text };
    }
  }
  return { status: res.status, ok: res.ok, data: json };
}

async function ensureDataBranch(cfg) {
  const cacheKey = `${cfg.owner}/${cfg.repo}#${cfg.branch}`;
  if (ensuredBranches.has(cacheKey)) return;

  const branchRef = await githubRequest(
    cfg,
    `/repos/${cfg.owner}/${cfg.repo}/git/ref/heads/${encodeURIComponent(cfg.branch)}`
  );
  if (branchRef.ok) {
    ensuredBranches.add(cacheKey);
    return;
  }
  if (branchRef.status !== 404) {
    throw new Error(
      `Falha ao verificar branch "${cfg.branch}" no GitHub (${branchRef.status}): ${branchRef.data?.message || ""}`
    );
  }

  const repoInfo = await githubRequest(cfg, `/repos/${cfg.owner}/${cfg.repo}`);
  if (!repoInfo.ok) {
    throw new Error(
      `Falha ao acessar repositório no GitHub (${repoInfo.status}): ${repoInfo.data?.message || ""}`
    );
  }
  const defaultBranch = repoInfo.data?.default_branch || "main";
  const baseRef = await githubRequest(
    cfg,
    `/repos/${cfg.owner}/${cfg.repo}/git/ref/heads/${encodeURIComponent(defaultBranch)}`
  );
  if (!baseRef.ok || !baseRef.data?.object?.sha) {
    throw new Error(
      `Branch padrão "${defaultBranch}" ainda não possui commit inicial no GitHub.`
    );
  }

  const createRef = await githubRequest(cfg, `/repos/${cfg.owner}/${cfg.repo}/git/refs`, {
    method: "POST",
    body: {
      ref: `refs/heads/${cfg.branch}`,
      sha: baseRef.data.object.sha,
    },
  });

  if (!createRef.ok && createRef.status !== 422) {
    throw new Error(
      `Falha ao criar branch "${cfg.branch}" no GitHub (${createRef.status}): ${createRef.data?.message || ""}`
    );
  }
  ensuredBranches.add(cacheKey);
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function createRsvp(cleanData) {
  const id = generateRsvpId();
  const record = {
    id,
    nome: cleanData.nome,
    telefone: cleanData.telefone,
    telefoneDigits: cleanData.telefoneDigits,
    acompanhantes: cleanData.acompanhantes,
    totalPessoas: 1 + cleanData.acompanhantes.length,
    confirmadoEm: new Date().toISOString(),
    checkedIn: false,
    origem: cleanData.origem || "convite-web",
  };

  if (getStorageMode() === "local") {
    const dir = ensureLocalDir();
    fs.writeFileSync(
      path.join(dir, `${id}.json`),
      JSON.stringify(record, null, 2),
      "utf8"
    );
    return record;
  }

  const cfg = getGitHubConfig();
  await ensureDataBranch(cfg);

  const b64 = Buffer.from(JSON.stringify(record, null, 2), "utf8").toString("base64");
  const apiPath = `/repos/${cfg.owner}/${cfg.repo}/contents/confirmacoes/${id}.json`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    const putRes = await githubRequest(cfg, apiPath, {
      method: "PUT",
      body: {
        message: `Nova confirmacao: ${record.nome}`,
        content: b64,
        branch: cfg.branch,
      },
    });
    if (putRes.ok) {
      return record;
    }
    if ((putRes.status === 409 || putRes.status >= 500) && attempt < 3) {
      await sleep(140 * attempt + Math.floor(Math.random() * 120));
      continue;
    }
    throw new Error(
      `Erro ao gravar confirmação no GitHub (${putRes.status}): ${putRes.data?.message || ""}`
    );
  }
  return record;
}

async function listRsvpsViaGraphQL(cfg) {
  const query = `query ($owner: String!, $repo: String!, $expr: String!) {
    repository(owner: $owner, name: $repo) {
      object(expression: $expr) {
        ... on Tree {
          entries {
            name
            type
            object {
              ... on Blob {
                text
              }
            }
          }
        }
      }
    }
  }`;

  const res = await githubRequest(cfg, "https://api.github.com/graphql", {
    method: "POST",
    body: {
      query,
      variables: {
        owner: cfg.owner,
        repo: cfg.repo,
        expr: `${cfg.branch}:confirmacoes`,
      },
    },
  });

  if (!res.ok || res.data?.errors?.length) {
    return null;
  }

  const tree = res.data?.data?.repository?.object;
  if (!tree) {
    return [];
  }

  const entries = Array.isArray(tree.entries) ? tree.entries : [];
  const items = [];
  for (const entry of entries) {
    if (entry.type !== "blob" || !String(entry.name || "").endsWith(".json")) continue;
    const rawText = entry.object?.text;
    if (!rawText) continue;
    try {
      const parsed = normalizeRecord(JSON.parse(rawText));
      if (parsed && parsed.id) items.push(parsed);
    } catch {
      // Ignore malformed file
    }
  }
  return items;
}

async function listRsvpsViaRest(cfg) {
  const listRes = await githubRequest(
    cfg,
    `/repos/${cfg.owner}/${cfg.repo}/contents/confirmacoes?ref=${encodeURIComponent(cfg.branch)}`
  );
  if (listRes.status === 404) {
    return [];
  }
  if (!listRes.ok || !Array.isArray(listRes.data)) {
    throw new Error(
      `Erro ao listar confirmações no GitHub (${listRes.status}): ${listRes.data?.message || ""}`
    );
  }

  const jsonFiles = listRes.data.filter(
    (item) => item.type === "file" && String(item.name || "").endsWith(".json")
  );
  const items = [];
  const chunkSize = 10;
  for (let i = 0; i < jsonFiles.length; i += chunkSize) {
    const batch = jsonFiles.slice(i, i + chunkSize);
    const blobs = await Promise.all(
      batch.map((f) => githubRequest(cfg, `/repos/${cfg.owner}/${cfg.repo}/git/blobs/${f.sha}`))
    );
    for (const blobRes of blobs) {
      if (!blobRes.ok || !blobRes.data?.content) continue;
      try {
        const text = Buffer.from(blobRes.data.content, "base64").toString("utf8");
        const parsed = normalizeRecord(JSON.parse(text));
        if (parsed && parsed.id) items.push(parsed);
      } catch {
        // Ignore malformed file
      }
    }
  }
  return items;
}

export async function listRsvps() {
  let items = [];
  if (getStorageMode() === "local") {
    const dir = getLocalDir();
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
      for (const file of files) {
        try {
          const text = fs.readFileSync(path.join(dir, file), "utf8");
          const parsed = normalizeRecord(JSON.parse(text));
          if (parsed && parsed.id) items.push(parsed);
        } catch {
          // Ignore malformed local file
        }
      }
    }
  } else {
    const cfg = getGitHubConfig();
    await ensureDataBranch(cfg);
    const gqlItems = await listRsvpsViaGraphQL(cfg);
    items = gqlItems !== null ? gqlItems : await listRsvpsViaRest(cfg);
  }

  items.sort((a, b) => Date.parse(b.confirmadoEm) - Date.parse(a.confirmadoEm));
  return items;
}

export async function updateRsvp(id, updates) {
  if (!isSafeId(id)) {
    const err = new Error("ID inválido.");
    err.status = 400;
    throw err;
  }

  if (getStorageMode() === "local") {
    const filePath = path.join(getLocalDir(), `${id}.json`);
    if (!fs.existsSync(filePath)) {
      const err = new Error("Confirmação não encontrada.");
      err.status = 404;
      throw err;
    }
    const current = normalizeRecord(JSON.parse(fs.readFileSync(filePath, "utf8")));
    const next = normalizeRecord({
      ...current,
      ...updates,
      id: current.id,
      confirmadoEm: current.confirmadoEm,
      updatedAt: new Date().toISOString(),
    });
    fs.writeFileSync(filePath, JSON.stringify(next, null, 2), "utf8");
    return next;
  }

  const cfg = getGitHubConfig();
  await ensureDataBranch(cfg);
  const apiPath = `/repos/${cfg.owner}/${cfg.repo}/contents/confirmacoes/${id}.json`;

  for (let attempt = 1; attempt <= 2; attempt++) {
    const getRes = await githubRequest(
      cfg,
      `${apiPath}?ref=${encodeURIComponent(cfg.branch)}`
    );
    if (getRes.status === 404) {
      const err = new Error("Confirmação não encontrada.");
      err.status = 404;
      throw err;
    }
    if (!getRes.ok || !getRes.data?.content || !getRes.data?.sha) {
      throw new Error(`Erro ao carregar confirmação (${getRes.status}).`);
    }
    const current = normalizeRecord(
      JSON.parse(Buffer.from(getRes.data.content, "base64").toString("utf8"))
    );
    const next = normalizeRecord({
      ...current,
      ...updates,
      id: current.id,
      confirmadoEm: current.confirmadoEm,
      updatedAt: new Date().toISOString(),
    });
    const b64 = Buffer.from(JSON.stringify(next, null, 2), "utf8").toString("base64");
    const putRes = await githubRequest(cfg, apiPath, {
      method: "PUT",
      body: {
        message: `Atualizar confirmacao: ${next.nome}`,
        content: b64,
        sha: getRes.data.sha,
        branch: cfg.branch,
      },
    });
    if (putRes.ok) return next;
    if (putRes.status === 409 && attempt === 1) continue;
    throw new Error(`Erro ao atualizar confirmação (${putRes.status}).`);
  }
}

export async function deleteRsvp(id) {
  if (!isSafeId(id)) {
    const err = new Error("ID inválido.");
    err.status = 400;
    throw err;
  }

  if (getStorageMode() === "local") {
    const filePath = path.join(getLocalDir(), `${id}.json`);
    if (!fs.existsSync(filePath)) {
      const err = new Error("Confirmação não encontrada.");
      err.status = 404;
      throw err;
    }
    fs.unlinkSync(filePath);
    return { deleted: true, id };
  }

  const cfg = getGitHubConfig();
  await ensureDataBranch(cfg);
  const apiPath = `/repos/${cfg.owner}/${cfg.repo}/contents/confirmacoes/${id}.json`;
  const getRes = await githubRequest(
    cfg,
    `${apiPath}?ref=${encodeURIComponent(cfg.branch)}`
  );
  if (getRes.status === 404) {
    const err = new Error("Confirmação não encontrada.");
    err.status = 404;
    throw err;
  }
  if (!getRes.ok || !getRes.data?.sha) {
    throw new Error(`Erro ao localizar confirmação (${getRes.status}).`);
  }

  const delRes = await githubRequest(cfg, apiPath, {
    method: "DELETE",
    body: {
      message: `Remover confirmacao: ${id}`,
      sha: getRes.data.sha,
      branch: cfg.branch,
    },
  });
  if (!delRes.ok) {
    throw new Error(`Erro ao remover confirmação (${delRes.status}).`);
  }
  return { deleted: true, id };
}

export function computeStats(rsvps) {
  const dayFmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  let totalConfirmacoes = 0;
  let totalPessoas = 0;
  let totalAcompanhantes = 0;
  let totalComAcompanhantes = 0;
  let totalIndividuais = 0;
  let totalCheckInConfirmacoes = 0;
  let totalCheckInPessoas = 0;
  const dayMap = new Map();

  for (const r of rsvps) {
    totalConfirmacoes += 1;
    const acompCount = Array.isArray(r.acompanhantes) ? r.acompanhantes.length : 0;
    const pessoas = 1 + acompCount;
    totalPessoas += pessoas;
    totalAcompanhantes += acompCount;
    if (acompCount > 0) totalComAcompanhantes += 1;
    else totalIndividuais += 1;

    if (r.checkedIn) {
      totalCheckInConfirmacoes += 1;
      totalCheckInPessoas += pessoas;
    }

    const dt = new Date(r.confirmadoEm);
    const dayKey = Number.isNaN(dt.getTime()) ? "0000-00-00" : dayFmt.format(dt);
    const prev = dayMap.get(dayKey) || { date: dayKey, confirmacoes: 0, pessoas: 0 };
    prev.confirmacoes += 1;
    prev.pessoas += pessoas;
    dayMap.set(dayKey, prev);
  }

  const porDia = Array.from(dayMap.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  return {
    totalConfirmacoes,
    totalPessoas,
    totalAcompanhantes,
    totalComAcompanhantes,
    totalIndividuais,
    totalCheckInConfirmacoes,
    totalCheckInPessoas,
    porDia,
  };
}
