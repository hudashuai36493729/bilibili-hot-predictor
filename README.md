# 📈 B站爆款预测 · 稿件锐评

一个用来判断你的 B站视频稿件能否爆火、并告诉你「先改哪里」的创作工具。

> 灵感来自「源宝看稿」。本工具针对 **B站（哔哩哔哩）口播视频** 场景定制，纯前端实现，无需安装、无需后端、无需构建，打开即可使用（首次需在引导页填入自己的 AI API Key）。

🖥️ **在线演示**：[https://hudashuai36493729.github.io/bilibili-hot-predictor/](https://hudashuai36493729.github.io/bilibili-hot-predictor/)

📦 **下载**：[GitHub Release 下载](https://github.com/hudashuai36493729/bilibili-hot-predictor/releases/latest)

## 它能做什么

| 🎯 分区化判断 | 🔎 定位最大掉点 | ✅ 只给 1–3 个优先动作 |
| :---: | :---: | :---: |
| 按投稿分区用不同标准评判 | 问题直接落到原稿具体句子 | 先解决最影响留存的地方 |

- **爆火概率（热力值）**：0–100 分 + 档位，一眼看出潜力。
- **留存趋势预估**：开场 / 中段 / 结尾 三个阶段的预估留存，看观众在哪一刻想划走。
- **原稿批注**：把「掉点」标注到原文句子，并给出改法。
- **优先修改动作**：只列最关键的 1–3 步，按优先级排序。
- **历史记录**：每次预测结果保存在本机，可随时回看。
- **导出 Word**：一键把「稿件原文 + 修改建议」生成 Word 文档，原文里被建议修改的句子自动黄色高亮、紧跟红色批注。

## 本地运行

> 💡 只想试试看、不想装环境？直接点顶部的 **[在线演示](https://hudashuai36493729.github.io/bilibili-hot-predictor/)**（GitHub Pages 展示版，打开即看）。
> 以下步骤是**在本地运行**，`localhost` 只对运行它的本机有效，别人打不开。

### 1. 打开软件

方式一：直接用浏览器打开 `index.html`（双击即可）。

方式二（推荐，避免个别浏览器对本地文件的限制）：

```bash
# 在本目录启动一个静态服务器
python -m http.server 8000
# 然后浏览器打开 http://localhost:8000
```

### 2. 第一步：配置 AI

首次打开会进入**配置引导页**，先完成 AI 配置才能使用工具：

1. 只粘贴你在**官方开放平台**申请的 API Key；
2. 点「测试连接」，工具会**自动识别并探测服务商**（DeepSeek / OpenAI / Kimi / 通义千问 / 智谱，认到即停）；
3. 看到「✓ 连接成功」后点「进入工具」。

> 无需选择服务商、无需填名称。若自动识别失败，可展开「高级设置」手动指定服务商、地址和模型。页面内自带「如何获取 API Key」的简短指引。

| 服务商 | API 地址 | 常用模型 |
| --- | --- | --- |
| OpenAI | `https://api.openai.com/v1` | `gpt-4o-mini` / `gpt-4o` |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| Kimi | `https://api.moonshot.cn/v1` | `moonshot-v1-8k` / `kimi-k2` |
| 通义千问 | `https://dashscope.aliyuncs.com/compatible-mode/v1` | `qwen-plus` |
| 智谱 GLM | `https://open.bigmodel.cn/api/paas/v4` | `glm-4-flash` |
| 其他 | 任意 OpenAI 兼容地址 | 自定义 |

配置会保存在本机浏览器，之后打开直接进入工具；需要换 Key 时到「设置」页修改。

### 3. 放入稿件，开始预测

选择投稿分区 → 填写标题 → 粘贴口播正文 → 点「开始预测」。

> 不知道怎么写？点预测页右上角的「📄 使用示例」下拉，选一篇示例稿会自动填入，快速体验完整流程。

### 4. 导出 Word（含修改建议标注）

预测出结果后，点结果区右上角的「📄 导出 Word」，会生成一份 `.doc` 文档（Word / WPS 均可直接打开），内容包含：

1. **锐评总览**：综合得分、档位、评分构成表、留存趋势、关键风险；
2. **口播稿件原文**：被建议修改的句子会**黄色高亮**，紧跟红色「📝 修改建议」批注（问题 + 改法）；
3. **优先修改动作**：按优先级列出 1–3 步；
4. **补充修改建议**：未能定位到原文的其余建议。

> 文件名自动带稿件标题和导出时间，方便归档。历史记录里点回任意一次预测，也能重新导出。

## 使用前须知

- API Key 必须来自对应服务商的**官方开放平台**；网页端会员 / 订阅密钥通常不等于 API 额度。
- 预测时稿件正文会直接发送给你选择的 AI 服务商，请勿提交保密、敏感或未授权内容。
- API Key、历史记录、评分结果全部保存在**当前设备浏览器**的 localStorage 中，不会上传到本工具的任何服务器。

## 关于跨域（CORS）

本地直连时，DeepSeek、Kimi、通义千问、智谱等通常允许浏览器直接调用，但 **OpenAI 官方接口会被跨域拦截**。遇到跨域报错时：

- **本地自用**：改用 `python -m http.server` 方式访问，或换用允许直连的服务商；
- **公开部署**：前端会**自动走同源代理** `/api/proxy`（见 [DEPLOY.md](./DEPLOY.md)），统一解决所有服务商的跨域问题。

## 部署成公开网站

想要把它放到网上公开给所有人访问？请阅读 **[DEPLOY.md](./DEPLOY.md)**：

1. 跑一下 `python prepare_deploy.py`，生成干净的 `dist/` 文件夹；
2. 注册 Cloudflare，在 Pages 里「Upload assets」直接拖拽上传 `dist/`；
3. 得到 `https://xxx.pages.dev` 网址，即上线。

> 前端 + 代理同源部署，**无需装 git、无需填代理地址**（`PROXY_BASE_URL` 留空会自动判断）。本地自己用（双击 / `python -m http.server`）也完全不受影响。

## 🖼️ 界面预览

<div align="center">
  <img src="docs/screenshots/01-gate.jpg" width="31%" alt="配置引导" />
  <img src="docs/screenshots/02-workspace.jpg" width="31%" alt="预测工作台" />
  <img src="docs/screenshots/03-result.jpg" width="31%" alt="预测结果" />
</div>
<div align="center">
  <img src="docs/screenshots/04-word.jpg" width="28%" alt="导出的 Word 文档" />
  <img src="docs/screenshots/05-settings.jpg" width="31%" alt="AI 服务商设置" />
</div>

预测结果页给出爆款概率、评分构成和分段留存；导出的 Word 文档里是锐评总览、口播原文批注和优先修改动作。

## 目录结构

```
bilibili-hot-predictor/
├── index.html     # 页面结构（配置引导 / 预测 / 历史 / 设置）
├── style.css      # 样式（B站粉主题）
├── app.js         # 逻辑：AI 调用、三层评分、结果渲染、Word 导出、本地存储
├── _worker.js       # Cloudflare Pages Advanced Mode 同源代理（公开部署时解决跨域）
├── prepare_deploy.py # 一键打包待上传文件到 dist/
├── DEPLOY.md      # 部署成公开网站的步骤（Cloudflare Pages）
└── README.md      # 本文档
```

## 后续扩展建议

这个项目是纯前端、零依赖的结构，方便你随时加功能。可以考虑的方向：

- **接入 B站真实数据**（播放/点赞/弹幕）做回测校准，需要一个后端。
- **支持导入文稿文件**（txt / docx）。
- **批量预测**：一次评测多条标题 / 开头。
- **自定义 Prompt 模板**：不同内容风格（测评、故事、教程）。
- **流式输出**：让结果逐字显示，体验更顺滑。
- **打包成桌面应用**：用 Tauri / Electron 封装。

## 授权

本项目为个人自用工具，仅供学习与创作参考。分析结果由 AI 生成，不构成播放量保证。
