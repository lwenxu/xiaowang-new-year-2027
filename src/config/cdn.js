/**
 * 阿里云 OSS 静态资源加速配置（自动无缝回退 GitHub Pages 同源路径）
 *
 * - 线上环境（如 lwenxu.github.io）优先从阿里云 OSS 北京节点加载插画立绘、
 *   新年背景音乐、立体声烟花采样、MediaPipe WASM/手势模型等资源。
 * - 本地开发（localhost / 127.0.0.1）或链接携带 `?source=github` 时直接使用相对路径 `./`。
 * - 任意 OSS 资源请求失败或超时时自动回退到 GitHub Pages 同源路径或公共镜像。
 */

export const OSS_BUCKET = 'lwen-blog-static';
export const OSS_ENDPOINT = 'oss-cn-beijing.aliyuncs.com';
export const OSS_PREFIX = 'xiaowang-new-year-2027/v1/';
export const OSS_BASE = `https://${OSS_BUCKET}.${OSS_ENDPOINT}/${OSS_PREFIX}`;

export function shouldPreferOss(loc = globalThis.location) {
  if (!loc) return false;
  const host = loc.hostname || '';
  if (!host || host === 'localhost' || host === '127.0.0.1' || host === '[::1]') {
    return false;
  }
  try {
    const params = new URLSearchParams(loc.search || '');
    if (params.get('source') === 'github' || params.get('source') === 'local') {
      return false;
    }
  } catch {
    // 忽略非标准 location.search
  }
  return true;
}

export function cleanRelPath(relPath) {
  return String(relPath || '').replace(/^\.?\//, '').replace(/^\/+/, '');
}

/**
 * 返回按优先级排序的资源候选 URL 列表：
 * - 生产环境：[OSS URL, 本地同源 ./ URL, ...extraFallbacks]
 * - 本地开发 / ?source=github：[本地同源 ./ URL, ...extraFallbacks]
 */
export function resolveCdnUrls(relPath, extraFallbacks = [], loc = globalThis.location) {
  const clean = cleanRelPath(relPath);
  const localUrl = `./${clean}`;
  const list = [];
  if (shouldPreferOss(loc)) {
    list.push(`${OSS_BASE}${clean}`);
  }
  list.push(localUrl);
  for (const fb of extraFallbacks) {
    if (typeof fb === 'string' && fb && !list.includes(fb)) {
      list.push(fb);
    }
  }
  return list;
}

export function primaryAssetUrl(relPath, loc = globalThis.location) {
  return resolveCdnUrls(relPath, [], loc)[0];
}

export function loadImageWithFallback(relPath, loc = globalThis.location) {
  const urls = resolveCdnUrls(relPath, [], loc);
  return new Promise((resolve, reject) => {
    let idx = 0;
    const tryNext = () => {
      if (idx >= urls.length) {
        reject(new Error(`Failed to load image: ${relPath}`));
        return;
      }
      const url = urls[idx++];
      const img = new Image();
      if (/^https?:\/\//i.test(url)) img.crossOrigin = 'anonymous';
      img.onload = () => resolve({ img, url });
      img.onerror = () => tryNext();
      img.src = url;
    };
    tryNext();
  });
}

export function applyImageWithFallback(imgEl, relPath, loc = globalThis.location) {
  const urls = resolveCdnUrls(relPath, [], loc);
  let idx = 0;
  const apply = () => {
    if (idx >= urls.length) return;
    const url = urls[idx++];
    if (/^https?:\/\//i.test(url)) imgEl.crossOrigin = 'anonymous';
    imgEl.src = url;
  };
  imgEl.onerror = () => apply();
  apply();
}
