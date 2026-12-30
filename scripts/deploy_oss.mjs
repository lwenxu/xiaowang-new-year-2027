#!/usr/bin/env node
/**
 * 零依赖阿里云 OSS 静态资源加速上传脚本（支持单文件 PUT 与大文件分片上传 + 可选 CORS 规则配置）
 * 默认 Bucket: lwen-blog-static (oss-cn-beijing.aliyuncs.com)
 * 默认前缀: xiaowang-new-year-2027/v1/
 *
 * 用法：
 *   OSS_ACCESS_KEY_ID=xxx OSS_ACCESS_KEY_SECRET=yyy node scripts/deploy_oss.mjs --cors
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { OSS_BUCKET, OSS_ENDPOINT, OSS_PREFIX } from '../src/config/cdn.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const BUCKET = process.env.OSS_BUCKET || OSS_BUCKET;
const ENDPOINT = process.env.OSS_ENDPOINT || OSS_ENDPOINT;
const PREFIX = (process.env.OSS_PREFIX || OSS_PREFIX).replace(/^\/+/, '');
const AK = process.env.OSS_ACCESS_KEY_ID || process.env.ALIYUN_ACCESS_KEY_ID || '';
const SK = process.env.OSS_ACCESS_KEY_SECRET || process.env.ALIYUN_ACCESS_KEY_SECRET || '';
const CONFIGURE_CORS = process.argv.includes('--cors');

if (!AK || !SK) {
  console.error('缺少环境变量 OSS_ACCESS_KEY_ID / OSS_ACCESS_KEY_SECRET。');
  console.error('示例：OSS_ACCESS_KEY_ID=你的AK OSS_ACCESS_KEY_SECRET=你的SK node scripts/deploy_oss.mjs --cors');
  process.exit(1);
}

if (!fs.existsSync(DIST)) {
  console.error('未找到 dist/ 目录，请先执行 npm run build。');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.task': 'application/octet-stream',
};

function signOss(method, contentMd5, contentType, dateStr, canonicalResource, ossHeaders = {}) {
  const canonHdrs = Object.keys(ossHeaders)
    .map((k) => k.toLowerCase())
    .sort()
    .map((k) => `${k}:${ossHeaders[k].trim()}\n`)
    .join('');
  const strToSign = `${method}\n${contentMd5}\n${contentType}\n${dateStr}\n${canonHdrs}${canonicalResource}`;
  const sig = crypto.createHmac('sha1', SK).update(strToSign).digest('base64');
  return `OSS ${AK}:${sig}`;
}

async function ossRequest(method, key, { query = '', body = null, contentType = '', extraHeaders = {} } = {}) {
  const dateStr = new Date().toUTCString();
  const canonRes = `/${BUCKET}/${key}${query ? '?' + query : ''}`;
  const ossHeaders = {};
  for (const [k, v] of Object.entries(extraHeaders)) {
    if (k.toLowerCase().startsWith('x-oss-')) ossHeaders[k.toLowerCase()] = String(v);
  }
  const contentMd5 = extraHeaders['Content-MD5'] || '';
  const auth = signOss(method, contentMd5, contentType, dateStr, canonRes, ossHeaders);
  const encodedKey = key ? key.split('/').map(encodeURIComponent).join('/') : '';
  const url = `https://${BUCKET}.${ENDPOINT}/${encodedKey}${query ? '?' + query : ''}`;
  const headers = { Date: dateStr, Authorization: auth, ...extraHeaders };
  if (contentType) headers['Content-Type'] = contentType;
  const res = await fetch(url, { method, headers, body });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`OSS ${method} ${key}${query ? '?' + query : ''} failed (${res.status}): ${text.slice(0, 320)}`);
  }
  return { status: res.status, headers: res.headers, text };
}

async function ensureCors() {
  const corsXml = `<?xml version="1.0" encoding="UTF-8"?>
<CORSConfiguration>
  <CORSRule>
    <AllowedOrigin>*</AllowedOrigin>
    <AllowedMethod>GET</AllowedMethod>
    <AllowedMethod>HEAD</AllowedMethod>
    <AllowedHeader>*</AllowedHeader>
    <ExposeHeader>ETag</ExposeHeader>
    <ExposeHeader>Content-Length</ExposeHeader>
    <MaxAgeSeconds>86400</MaxAgeSeconds>
  </CORSRule>
</CORSConfiguration>`;
  const md5 = crypto.createHash('md5').update(corsXml).digest('base64');
  await ossRequest('PUT', '', {
    query: 'cors',
    body: corsXml,
    contentType: 'application/xml',
    extraHeaders: { 'Content-MD5': md5 },
  });
  console.log(`Configured public GET/HEAD CORS rule on oss://${BUCKET}`);
}

async function putSmallFile(localPath, key) {
  const ext = path.extname(localPath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const body = fs.readFileSync(localPath);
  const cacheControl = ext === '.html' ? 'public, max-age=300' : 'public, max-age=31536000, immutable';
  await ossRequest('PUT', key, {
    body,
    contentType,
    extraHeaders: { 'Cache-Control': cacheControl, 'x-oss-object-acl': 'public-read' },
  });
}

async function putMultipartFile(localPath, key) {
  const ext = path.extname(localPath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const stat = fs.statSync(localPath);
  const init = await ossRequest('POST', key, {
    query: 'uploads',
    contentType,
    extraHeaders: { 'Cache-Control': 'public, max-age=31536000, immutable', 'x-oss-object-acl': 'public-read' },
  });
  const m = init.text.match(/<UploadId>([^<]+)<\/UploadId>/);
  if (!m) throw new Error('Missing UploadId from OSS initiate multipart');
  const uploadId = m[1];

  const PART_SIZE = 16 * 1024 * 1024;
  const totalParts = Math.ceil(stat.size / PART_SIZE);
  const fd = fs.openSync(localPath, 'r');
  const parts = [];
  try {
    for (let p = 1; p <= totalParts; p++) {
      const start = (p - 1) * PART_SIZE;
      const len = Math.min(PART_SIZE, stat.size - start);
      const buf = Buffer.allocUnsafe(len);
      fs.readSync(fd, buf, 0, len, start);
      const res = await ossRequest('PUT', key, {
        query: `partNumber=${p}&uploadId=${uploadId}`,
        body: buf,
        contentType: 'application/octet-stream',
      });
      parts.push({ partNumber: p, etag: res.headers.get('etag') });
      console.log(`  [multipart] ${key}: part ${p}/${totalParts} uploaded`);
    }
  } finally {
    fs.closeSync(fd);
  }

  const xml = `<CompleteMultipartUpload>${parts.map((x) => `<Part><PartNumber>${x.partNumber}</PartNumber><ETag>${x.etag}</ETag></Part>`).join('')}</CompleteMultipartUpload>`;
  await ossRequest('POST', key, {
    query: `uploadId=${uploadId}`,
    body: xml,
    contentType: 'application/xml',
  });
}

async function uploadFile(localPath, relKey) {
  const key = PREFIX + relKey.replace(/^\/+/, '');
  const sz = fs.statSync(localPath).size;
  const mb = (sz / 1048576).toFixed(2);
  if (sz > 20 * 1024 * 1024) {
    console.log(`Uploading large file (${mb} MB) -> oss://${BUCKET}/${key}`);
    await putMultipartFile(localPath, key);
  } else {
    await putSmallFile(localPath, key);
    console.log(`Uploaded (${mb} MB) -> https://${BUCKET}.${ENDPOINT}/${key}`);
  }
}

if (CONFIGURE_CORS) {
  await ensureCors();
}

const files = [];
function collect(dir, baseRel = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const full = path.join(dir, e.name);
    const rel = baseRel ? `${baseRel}/${e.name}` : e.name;
    if (e.isDirectory()) collect(full, rel);
    else files.push({ full, rel });
  }
}
collect(DIST);

for (const f of files) {
  await uploadFile(f.full, f.rel);
}
console.log(`\nALL ${files.length} files uploaded to https://${BUCKET}.${ENDPOINT}/${PREFIX}`);
