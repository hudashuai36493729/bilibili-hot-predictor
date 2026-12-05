# 部署成公开网站（Cloudflare Pages）

这个工具已经改造成「拖拽上传即上线」的形态：**一个 Cloudflare 账号**就够了，不需要装 git、不需要命令行、也不需要填代理地址。

原理：前端和代理放在**同一个域名（同源）**下——前端部署到 Cloudflare Pages，代理用根目录的 `_worker.js`（Advanced Mode，拖拽上传和 Wrangler 部署都支持；`functions/` 目录拖拽上传不支持）。上线后前端会自动把 AI 请求发到同源的 `/api/proxy`，由它转发给服务商，从而绕开浏览器跨域（CORS）。

全程免费、不用信用卡，约 5–10 分钟。

---

## 第一步：准备要上传的文件

部署只需要下面这些文件（`源宝看稿/` 文件夹和脚本都不用传）：

```
index.html
style.css
app.js
_worker.js               ← 同源代理（Advanced Mode，放根目录）
```

两种方式任选：

**方式 A（推荐，一键打包）**：本机已装 Python，双击或运行：

```
python prepare_deploy.py
```

它会自动生成一个干净的 `dist/` 文件夹，里面只含上面这些文件。

**方式 B（手动）**：新建一个文件夹，把上面 4 个文件都放进去（`_worker.js` 放在根目录，和 `index.html` 同级）。

---

## 第二步：注册 Cloudflare

打开 https://dash.cloudflare.com/sign-up ，用邮箱注册（选 **Free 免费计划**）。

---

## 第三步：拖拽部署

1. 登录后，左侧点 **Workers & Pages**（工作线程与页面）；
2. 点 **Create**（创建）→ 选 **Pages** 标签 → 点 **Upload assets**（上传资产，即直接上传文件）；
3. 起个项目名（如 `bili-hot-predictor`）；
4. 把 `dist/` 文件夹（或你手动准备的文件夹）**整个拖进上传区**；
5. 点 **Deploy**（部署）。

等几十秒，页面上会显示你的网址，形如：

```
https://bili-hot-predictor.你的用户名.pages.dev
```

打开它，就是你的公开网站了 🎉

> 代码里的 `PROXY_BASE_URL` 保持留空即可——它会在公网环境自动走同源 `/api/proxy`，无需任何手动配置。

---

## 以后想更新网站

改完本地文件后，重新跑一次 `python prepare_deploy.py`，再去 Cloudflare Pages 里对这个项目点 **Upload assets** 重新拖拽上传，覆盖即可，几秒生效。

---

## 可选：绑定你自己的域名

Cloudflare Pages 项目里 → **Custom domains**（自定义域）→ 按提示添加你的域名，会自动配置解析。绑定后网址更美观，非必需。

---

## 说明与安全提示

- **访客的 API Key 会经过同源代理转发**：访客填写的 Key 先发到你的 `/api/proxy`，再由它转发给 AI 服务商。代理代码透明（就在 `_worker.js`），请勿在其中添加记录 Key 的代码，并在页面如实告知访客「Key 仅用于本次调用转发」。
- 本站**不存储**任何 Key 或稿件：它们只保存在访客自己浏览器的 localStorage 里（见 `README.md`）。
- Cloudflare Pages 免费额度：静态页面无限、Functions 每天 10 万次请求，个人使用绰绰有余。
- 不想公开时，在 Cloudflare Pages 里删除该项目即可。
