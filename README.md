# Crawl4AI Cloud for Operit

> Operit 脚本包：直连 [Crawl4AI Cloud](https://crawl4ai.com) REST API 的网页抓取工具集。

工具定义内嵌在脚本的 `METADATA` 里，**0 秒启动，无 MCP 握手**。安装后由 AI 直接调用。

## 项目来源

本包是 [Crawl4AI](https://github.com/unclecode/crawl4ai) 的 Operit 适配层，数据能力来自其官方托管服务 [Crawl4AI Cloud](https://crawl4ai.com)（Apache-2.0 开源项目的商业托管版本）。本包本身只做一件事：把 Cloud 的 REST API 封装成 Operit 可直接调用的脚本工具。抓取、提取、搜索等核心能力均由 Crawl4AI 提供，在此致谢上游团队。

- 开源仓库：https://github.com/unclecode/crawl4ai
- 云服务官网：https://crawl4ai.com

当然你通过下面的推荐链接注册获取额外赠送积分：https://crawl4ai.com/r/friend-1dd7

## 为什么是脚本包而不是 MCP / 本地 crawl4ai

- 开源版 crawl4ai 依赖 Python + Playwright + Chromium，与 Operit 的 QuickJS 运行时不兼容，无法直接打包。
- 走 Cloud REST API：零本地依赖，包体只有一个 `.js` 文件。
- 脚本包的工具定义内嵌在文件里，激活即可被 AI 使用；MCP 需要握手注册，体验更重。

## 工具清单

| 工具 | 说明 | 必填参数 |
|---|---|---|
| `scrape` | 网页转干净 Markdown | `url` |
| `extract` | 自然语言描述 → 结构化数据行 | `instruction` + (`url`/`content`) |
| `search` | 联网搜索，可带页面正文 | `q` |
| `serp` | Google 搜索结果（排名/标题/URL/摘要） | `q` |
| `answer` | 带来源的问答 | `q` |

> 旧版的 `site` / `job` 已移除：云端全站爬取结果需要 `GET /tools/jobs/{id}/results` 才能取回，本包未封装该端点，留着只能提交任务却拿不到正文。日常抓单页用 `scrape`，结构化抽取用 `extract` 即可。

### extract 的 schema 写法（重要）

`extract` 可选传 `schema` 约束输出类型。**顶层必须是数组，描述「单条记录」的形状**：

```json
[{"type":"object","properties":{"title":{"type":"string"},"price":{"type":"string"}},"required":["title","price"]}]
```

不要写成 `{"type":"object","properties":{"items":{"type":"array",...}}}` 这种对象套数组——会导致抽取为空且照样扣费。本包已内置防呆：检测到对象套数组会自动解包。拿不准就不传 `schema`，直接用 `instruction` 描述字段，更便宜也更准。

### serp 的 num 参数

必须是 10 的倍数、最大 100（云端 API 约束，默认 10）。

## 安装

1. 下载 `crawl4ai.js`（或 Release 里的同名资产）。
2. Operit → 包管理 → 导入包 → 选择 `crawl4ai.js`。
3. 启用包。
4. 在「环境配置」里设置 `CRAWL4AI_API_KEY`。

## 获取 API Key

在 [crawl4ai.com](https://crawl4ai.com) 注册，免费账户每月 1000 credits。Key 形如 `sk_live_...`。

推荐注册链接（支持本项目）：https://crawl4ai.com/r/friend-1dd7

## 安全 / 脱敏说明

- 脚本**不硬编码任何密钥**；key 仅通过 `getEnv("CRAWL4AI_API_KEY")` 在运行时读取。
- 仓库与成品中不含真实 key；`METADATA` 里的 `sk_live_...` 只是格式示例占位文本。
- 请勿把 key 提交进仓库或发到公开聊天。

## 构建

```bash
npm install
npm run build
# 产物：dist/crawl4ai.js，复制为 crawl4ai.js 即为可导入包
```

TypeScript 源码在 `src/crawl4ai.ts`，类型定义在 `types/`（来自 Operit 随包 SDK）。

## License

MIT
