#!/usr/bin/env node
/**
 * 基于 GitHub 官方 Git Data REST API（调用已登录的 `gh auth token`）发布源码到 main 分支，
 * 并将 dist/ 构建产物发布到 gh-pages 分支且自动开启 GitHub Pages。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OWNER = process.env.GH_OWNER || 'lwenxu';
const REPO = process.env.GH_REPO || 'xiaowang-new-year-2027';
const PAGES_URL = `https://${OWNER}.github.io/${REPO}/`;

const TOKEN = execFileSync('/opt/homebrew/bin/gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
if (!TOKEN) {
  console.error('未获取到 gh auth token，请先执行 gh auth login');
  process.exit(1);
}

async function ghApi(endpoint, { method = 'GET', body = null, allow404 = false } = {}) {
  const res = await fetch(`https://api.github.com${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : null,
  });
  const text = await res.text();
  if (allow404 && res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`GitHub API ${method} ${endpoint} failed (${res.status}): ${text.slice(0, 320)}`);
  }
  return text ? JSON.parse(text) : {};
}

function collectFiles(dir, { ignore = new Set(), base = '' } = {}) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignore.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...collectFiles(full, { ignore, base: rel }));
    } else if (entry.isFile()) {
      out.push({ full, rel, size: fs.statSync(full).size });
    }
  }
  return out;
}

async function ensureRepo() {
  const existing = await ghApi(`/repos/${OWNER}/${REPO}`, { allow404: true });
  if (!existing) {
    console.log(`Creating public repository ${OWNER}/${REPO}...`);
    await ghApi('/user/repos', {
      method: 'POST',
      body: {
        name: REPO,
        description: '致小王 · 2027 元旦三天假期萌宠星河 3D 互动邀请函（线条小狗 × 布布和一二 × 建议Cat，支持阿里云 OSS 加速）',
        homepage: PAGES_URL,
        private: false,
        auto_init: true,
      },
    });
    // 等待 GitHub 初始化默认分支
    await new Promise((r) => setTimeout(r, 1800));
  } else {
    console.log(`Repository ${OWNER}/${REPO} already exists.`);
    await ghApi(`/repos/${OWNER}/${REPO}`, {
      method: 'PATCH',
      body: {
        description: '致小王 · 2027 元旦三天假期萌宠星河 3D 互动邀请函（线条小狗 × 布布和一二 × 建议Cat，支持阿里云 OSS 加速）',
        homepage: PAGES_URL,
      },
    });
  }
}

async function createBlobsAndTree(files, blobCache) {
  const tree = [];
  const queue = [...files];
  const workers = Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const f = queue.shift();
      const buf = fs.readFileSync(f.full);
      const b64 = buf.toString('base64');
      const cacheKey = `${buf.length}:${f.rel}:${b64.slice(0, 32)}:${b64.slice(-32)}`;
      let sha = blobCache.get(cacheKey);
      if (!sha) {
        const res = await ghApi(`/repos/${OWNER}/${REPO}/git/blobs`, {
          method: 'POST',
          body: { content: b64, encoding: 'base64' },
        });
        sha = res.sha;
        blobCache.set(cacheKey, sha);
      }
      tree.push({
        path: f.rel,
        mode: '100644',
        type: 'blob',
        sha,
      });
    }
  });
  await Promise.all(workers);

  const treeRes = await ghApi(`/repos/${OWNER}/${REPO}/git/trees`, {
    method: 'POST',
    body: { tree },
  });
  return treeRes.sha;
}

async function publishBranch(branch, files, message, blobCache) {
  console.log(`Publishing ${files.length} files to branch '${branch}'...`);
  const treeSha = await createBlobsAndTree(files, blobCache);
  const ref = await ghApi(`/repos/${OWNER}/${REPO}/git/ref/heads/${branch}`, { allow404: true });
  const parents = ref?.object?.sha ? [ref.object.sha] : [];
  const commit = await ghApi(`/repos/${OWNER}/${REPO}/git/commits`, {
    method: 'POST',
    body: { message, tree: treeSha, parents },
  });

  if (ref) {
    await ghApi(`/repos/${OWNER}/${REPO}/git/refs/heads/${branch}`, {
      method: 'PATCH',
      body: { sha: commit.sha, force: true },
    });
  } else {
    await ghApi(`/repos/${OWNER}/${REPO}/git/refs`, {
      method: 'POST',
      body: { ref: `refs/heads/${branch}`, sha: commit.sha },
    });
  }
  console.log(`Branch '${branch}' updated -> ${commit.sha.slice(0, 8)}`);
}

async function ensurePages() {
  const existing = await ghApi(`/repos/${OWNER}/${REPO}/pages`, { allow404: true });
  if (!existing) {
    try {
      await ghApi(`/repos/${OWNER}/${REPO}/pages`, {
        method: 'POST',
        body: { source: { branch: 'gh-pages', path: '/' } },
      });
      console.log(`GitHub Pages enabled on branch 'gh-pages' -> ${PAGES_URL}`);
    } catch (err) {
      if (!String(err.message).includes('(409)')) throw err;
      console.log(`GitHub Pages already enabled -> ${PAGES_URL}`);
    }
  } else {
    await ghApi(`/repos/${OWNER}/${REPO}/pages`, {
      method: 'PUT',
      body: { source: { branch: 'gh-pages', path: '/' } },
    });
    console.log(`GitHub Pages updated -> ${existing.html_url || PAGES_URL}`);
  }
}

if (!fs.existsSync(DIST)) {
  console.error('未找到 dist/ 目录，请先执行 npm run build');
  process.exit(1);
}

await ensureRepo();
const blobCache = new Map();

const sourceFiles = collectFiles(ROOT, {
  ignore: new Set(['.git', 'node_modules', 'dist', '.DS_Store']),
});
const distFiles = collectFiles(DIST, {
  ignore: new Set(['.DS_Store']),
});

await publishBranch('main', sourceFiles, 'feat: 致小王 2027 元旦三天萌宠星河互动邀请函（支持阿里云 OSS 加速）', blobCache);
await publishBranch('gh-pages', distFiles, 'deploy: build 2027 New Year invitation for GitHub Pages', blobCache);
await ensurePages();
console.log(`\nDONE! GitHub Pages URL: ${PAGES_URL}`);
