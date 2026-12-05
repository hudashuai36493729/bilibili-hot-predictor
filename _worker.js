// ============================================================
//  B站爆款预测 · Cloudflare Pages Advanced Mode Worker
// ------------------------------------------------------------
//  本文件放在 Pages 项目「输出目录」根目录下（与 index.html 同级），
//  文件名必须叫 _worker.js。它接管站点的所有请求：
//    · /api/proxy  → 转发 AI 请求（绕开浏览器跨域 CORS 限制）
//    · 其他路径     → 回退到 Pages 静态资产（index.html/style.css/app.js）
//
//  为什么用 _worker.js 而不是 functions/ 目录：
//    Cloudflare Pages 的「拖拽上传」不支持编译 functions/ 文件夹，
//    而根目录 _worker.js（Advanced Mode）拖拽上传和 Wrangler 部署都支持。
//  部署方式见 DEPLOY.md。
// ============================================================

// 允许转发的服务商域名白名单。自定义 OpenAI 兼容服务商请在此追加域名。
const ALLOWED_HOSTS = [
  "api.openai.com",          // OpenAI
  "api.deepseek.com",        // DeepSeek
  "api.moonshot.cn",         // Kimi（Moonshot）
  "dashscope.aliyuncs.com",  // 通义千问
  "open.bigmodel.cn",        // 智谱 GLM
  // 例如自定义服务商： "my-llm.example.com"
];

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function isAllowed(rawUrl) {
  try {
    const host = new URL(rawUrl).hostname;
    return ALLOWED_HOSTS.some((h) => host === h || host.endsWith("." + h));
  } catch (e) {
    return false;
  }
}

async function handleProxy(request) {
  // 浏览器跨域预检
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405, headers: corsHeaders() });
  }

  let payload;
  try {
    payload = await request.json();
  } catch (e) {
    return new Response(
      JSON.stringify({ error: "invalid json body" }),
      { status: 400, headers: { ...corsHeaders(), "Content-Type": "application/json" } }
    );
  }

  const targetUrl = payload && payload.url;
  const method = payload.method || "POST";
  const headers = payload.headers || {};
  const body = payload.body != null ? payload.body : undefined;

  if (!targetUrl || !isAllowed(targetUrl)) {
    return new Response(
      JSON.stringify({ error: "target host not allowed" }),
      { status: 403, headers: { ...corsHeaders(), "Content-Type": "application/json" } }
    );
  }

  try {
    const upstream = await fetch(targetUrl, { method, headers, body });
    const respHeaders = corsHeaders();
    const ct = upstream.headers.get("content-type");
    if (ct) respHeaders["Content-Type"] = ct;
    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: respHeaders,
    });
  } catch (e) {
    return new Response(
      JSON.stringify({ error: String((e && e.message) || e) }),
      { status: 502, headers: { ...corsHeaders(), "Content-Type": "application/json" } }
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/proxy") {
      return handleProxy(request);
    }
    // 其余请求回退到 Pages 静态资产；缺这一行会导致所有页面 500。
    return env.ASSETS.fetch(request);
  },
};
