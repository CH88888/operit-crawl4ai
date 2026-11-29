# Crawl4AI Cloud for Operit

> Operit 脚本包：直连 [Crawl4AI Cloud](https://crawl4ai.com) REST API 的网页抓取工具集。

工具定义内嵌在脚本的 `METADATA` 里，**0 秒启动，无 MCP 握手**。安装后由 AI 直接调用，跟你装的其他网络脚本包（tavily / firecrawl / anysearch）用法一致。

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
| `site` | 全站爬取（异步任务） | `url` |
| `search` | 联网搜索，可带页面正文 | `q` |
| `serp` | Google 搜索结果（排名/标题/URL/摘要） | `q` |
| `answer` | 带来源的问答 | `q` |
| `job` | 查询异步爬取任务状态 | `id` |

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