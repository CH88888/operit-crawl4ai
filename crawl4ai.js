/*
METADATA
{
    "name": "crawl4ai",
    "api_version": "2.0.0",
    "display_name": {
        "zh": "Crawl4AI 云抓取",
        "en": "Crawl4AI Cloud"
    },
    "description": {
        "zh": "直连 Crawl4AI Cloud REST API 的网页抓取工具集：网页转 Markdown、结构化提取、全站爬取、联网搜索、Google SERP、带来源问答。内嵌工具定义，0 秒启动，绕过 MCP 握手。",
        "en": "Web data toolkit calling Crawl4AI Cloud REST API directly: scrape to Markdown, structured extraction, whole-site crawl, web search, Google SERP, sourced answers. Embedded tool definitions, 0s startup, no MCP handshake."
    },
    "env": [
        {
            "name": "CRAWL4AI_API_KEY",
            "description": {
                "zh": "Crawl4AI Cloud API Key（sk_live_...），在 https://crawl4ai.com 注册获取，每月 1000 免费 credits。",
                "en": "Crawl4AI Cloud API Key (sk_live_...), get one at https://crawl4ai.com, 1000 free credits/month.",
                "default": "Crawl4AI Cloud API Key"
            },
            "required": true
        }
    ],
    "category": "Search",
    "tools": [
        {
            "name": "scrape",
            "description": { "zh": "把任意网页抓成干净的 Markdown。适合读取文档、新闻、文章正文。", "en": "Scrape any URL into clean Markdown. Best for docs, news, article bodies." },
            "parameters": [
                { "name": "url", "description": { "zh": "要抓取的公开 http/https URL", "en": "Public http/https URL to scrape" }, "type": "string", "required": true },
                { "name": "format", "description": { "zh": "返回内容：both/md/html，默认 both", "en": "Output: both/md/html, default both" }, "type": "string", "required": false, "default": "md" },
                { "name": "engine", "description": { "zh": "抓取引擎：auto/browser-light/browser，默认 auto", "en": "Engine: auto/browser-light/browser, default auto" }, "type": "string", "required": false },
                { "name": "country", "description": { "zh": "抓取地国家两字母代码，如 gb、us、cn", "en": "Two-letter country to fetch from, e.g. gb, us, cn" }, "type": "string", "required": false },
                { "name": "raw", "description": { "zh": "为 true 时返回完整原始 JSON，默认只返回 Markdown", "en": "If true return full raw JSON; default returns Markdown only" }, "type": "boolean", "required": false, "default": false }
            ]
        },
        {
            "name": "extract",
            "description": { "zh": "用自然语言描述想要的内容，从网页里抽取结构化数据行。适合列表、表格、定价、条目。", "en": "Describe what you want in plain words and extract typed rows from a page. Best for lists, tables, prices, entries." },
            "parameters": [
                { "name": "url", "description": { "zh": "要抽取的网页 URL（与 content 二选一）", "en": "Page URL to extract from (either url or content)" }, "type": "string", "required": false },
                { "name": "instruction", "description": { "zh": "用自然语言描述要抽取的字段，如‘每本书的标题、价格和库存’", "en": "Plain-language instruction, e.g. 'title, price and availability of every book'" }, "type": "string", "required": true },
                { "name": "content", "description": { "zh": "直接提供要抽取的文本内容（无 URL 时使用）", "en": "Raw text content to extract from (when no URL)" }, "type": "string", "required": false },
                { "name": "schema", "description": { "zh": "可选的 JSON Schema 字符串，约束输出字段类型", "en": "Optional JSON Schema string to shape output types" }, "type": "string", "required": false }
            ]
        },
        {
            "name": "site",
            "description": { "zh": "爬取整站，把所有页面作为 Markdown 汇总为一个异步任务，返回 job_id 后用 job 查询。", "en": "Crawl a whole site; all pages as Markdown in one async job. Returns job_id, poll with job." },
            "parameters": [
                { "name": "url", "description": { "zh": "站点根 URL", "en": "Site root URL" }, "type": "string", "required": true },
                { "name": "max_pages", "description": { "zh": "最多爬取页面数", "en": "Maximum pages to crawl" }, "type": "number", "required": false, "default": 10 },
                { "name": "depth", "description": { "zh": "最大爬取深度", "en": "Maximum crawl depth" }, "type": "number", "required": false },
                { "name": "include", "description": { "zh": "只包含匹配这些模式的链接", "en": "Only follow links matching these patterns" }, "type": "array", "required": false },
                { "name": "exclude", "description": { "zh": "排除匹配这些模式的链接", "en": "Exclude links matching these patterns" }, "type": "array", "required": false }
            ]
        },
        {
            "name": "search",
            "description": { "zh": "联网搜索，返回排序结果；deep=true 时把顶部页面正文也一并返回。", "en": "Search the web for ranked results; deep=true also returns top pages as Markdown." },
            "parameters": [
                { "name": "q", "description": { "zh": "搜索关键词或句子", "en": "Search query" }, "type": "string", "required": true },
                { "name": "deep", "description": { "zh": "是否同时读取顶部页面正文，默认 false", "en": "Also read top pages' content, default false" }, "type": "boolean", "required": false, "default": false },
                { "name": "rich", "description": { "zh": "是否返回更丰富的结果元数据", "en": "Return richer result metadata" }, "type": "boolean", "required": false }
            ]
        },
        {
            "name": "serp",
            "description": { "zh": "Google 搜索结果页：排名、标题、URL、摘要，可按国家和语言定位。", "en": "Google SERP: rank, title, URL, snippet, by country and language." },
            "parameters": [
                { "name": "q", "description": { "zh": "搜索关键词", "en": "Search query" }, "type": "string", "required": true },
                { "name": "country", "description": { "zh": "国家代码，如 us、cn、gb", "en": "Country code, e.g. us, cn, gb" }, "type": "string", "required": false },
                { "name": "language", "description": { "zh": "语言代码，如 en、zh", "en": "Language code, e.g. en, zh" }, "type": "string", "required": false },
                { "name": "num", "description": { "zh": "返回条数", "en": "Number of results" }, "type": "number", "required": false, "default": 10 }
            ]
        },
        {
            "name": "answer",
            "description": { "zh": "用自然语言提问，返回由全网结果综合作出的带来源答案。", "en": "Ask a question in plain words; get a written answer with the sources it used." },
            "parameters": [
                { "name": "q", "description": { "zh": "要提问的问题", "en": "Question to answer" }, "type": "string", "required": true },
                { "name": "deep", "description": { "zh": "是否深度阅读页面后再回答", "en": "Read pages deeply before answering" }, "type": "boolean", "required": false },
                { "name": "schema", "description": { "zh": "可选的 JSON Schema 字符串约束答案结构", "en": "Optional JSON Schema string to shape the answer" }, "type": "string", "required": false }
            ]
        },
        {
            "name": "job",
            "description": { "zh": "查询异步爬取任务（site 返回的 job_id）的状态和结果。", "en": "Poll the status and result of an async crawl job (job_id from site)." },
            "parameters": [
                { "name": "id", "description": { "zh": "任务 ID，形如 job_xxx", "en": "Job ID, e.g. job_xxx" }, "type": "string", "required": true }
            ]
        }
    ]
}
*/
/// <reference path="../types/index.d.ts" />
const crawl4ai = (function () {
    const client = OkHttp.newClient();
    const BASE = 'https://api.crawl4ai.com';
    function getKey() {
        const key = typeof getEnv === 'function' ? getEnv('CRAWL4AI_API_KEY') : '';
        if (!key)
            throw new Error('CRAWL4AI_API_KEY is not set. Configure it in the environment settings.');
        return String(key);
    }
    // Drop keys whose value is undefined / null / empty string. Keep false, 0 and [].
    function clean(input) {
        const out = {};
        Object.keys(input || {}).forEach(function (k) {
            const v = input[k];
            if (v === undefined || v === null || v === '')
                return;
            out[k] = v;
        });
        return out;
    }
    async function runTool(id, input) {
        const body = JSON.stringify(clean(input));
        const request = client.newRequest()
            .url(BASE + '/tools/' + id)
            .method('POST')
            .header('Authorization', 'Bearer ' + getKey())
            .header('Content-Type', 'application/json')
            .header('Accept', 'application/json')
            .body(body, 'json');
        const response = await request.build().execute();
        const text = response.content;
        if (!response.isSuccessful()) {
            let detail = 'HTTP ' + response.statusCode;
            try {
                const e = JSON.parse(text);
                if (e.message)
                    detail += ' - ' + e.message;
                if (e.error)
                    detail += ' (' + e.error + ')';
            }
            catch (_) {
                detail += ' - ' + text;
            }
            throw new Error(detail);
        }
        try {
            return JSON.parse(text);
        }
        catch (_) {
            throw new Error('Invalid JSON from Crawl4AI: ' + String(text).substring(0, 300));
        }
    }
    function creditLine(res) {
        const c = res && res.usage ? res.usage.credits : undefined;
        return c === undefined ? '' : '\n\n[credits: ' + c + ' | request_id: ' + (res.request_id || '') + ']';
    }
    function rowsText(res) {
        const rows = res && Array.isArray(res.rows) ? res.rows : [];
        if (!rows.length)
            return 'No results.' + creditLine(res);
        const titleKeys = ['title', 'name', 'label', 'text', 'url'];
        const knownKeys = ['title', 'name', 'label', 'text', 'url', 'snippet', 'content', 'description', 'rank'];
        const lines = [];
        rows.forEach(function (r, i) {
            let title = '';
            for (let k = 0; k < titleKeys.length; k++) {
                if (r[titleKeys[k]] !== undefined && r[titleKeys[k]] !== null) {
                    title = String(r[titleKeys[k]]);
                    break;
                }
            }
            lines.push('[' + (i + 1) + '] ' + title);
            Object.keys(r || {}).forEach(function (k) {
                const v = r[k];
                if (v === undefined || v === null || v === '')
                    return;
                if (knownKeys.indexOf(k) >= 0) {
                    if (k === 'url')
                        lines.push('    URL: ' + v);
                    else if (k === 'snippet')
                        lines.push('    Snippet: ' + v);
                    else if (k === 'description')
                        lines.push('    Desc: ' + v);
                    else if (k === 'rank')
                        lines.push('    Rank: ' + v);
                    else if (k === 'content') {
                        const c = String(v);
                        lines.push('    Content: ' + (c.length > 600 ? c.substring(0, 600) + '...' : c));
                    }
                    return;
                }
                if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
                    lines.push('    ' + k + ': ' + v);
                }
            });
        });
        return lines.join('\n') + creditLine(res);
    }
    async function scrape(p) {
        const res = await runTool('scrape', { url: p.url, format: p.format || 'md', engine: p.engine, country: p.country });
        if (p.raw)
            return JSON.stringify(res, null, 2);
        const data = res && res.data ? res.data : {};
        const markdown = data.markdown || (typeof res === 'string' ? res : '');
        if (!markdown)
            return JSON.stringify(res, null, 2);
        return markdown + creditLine(res);
    }
    async function extract(p) {
        const input = { instruction: p.instruction };
        if (p.url)
            input.url = p.url;
        if (p.content)
            input.content = p.content;
        if (p.schema) {
            try {
                input.schema = JSON.parse(p.schema);
            }
            catch (_) {
                input.schema = p.schema;
            }
        }
        const res = await runTool('extract', input);
        return rowsText(res);
    }
    async function site(p) {
        const res = await runTool('site', {
            url: p.url,
            max_pages: p.max_pages,
            depth: p.depth,
            include: p.include,
            exclude: p.exclude
        });
        return JSON.stringify(res, null, 2);
    }
    async function search(p) {
        const res = await runTool('search', { q: p.q, deep: p.deep, rich: p.rich });
        return rowsText(res);
    }
    async function serp(p) {
        const res = await runTool('serp', { q: p.q, country: p.country, language: p.language, num: p.num });
        return rowsText(res);
    }
    async function answer(p) {
        const input = { q: p.q };
        if (p.deep !== undefined)
            input.deep = p.deep;
        if (p.schema) {
            try {
                input.schema = JSON.parse(p.schema);
            }
            catch (_) {
                input.schema = p.schema;
            }
        }
        const res = await runTool('answer', input);
        const data = res && res.data ? res.data : {};
        const ans = data.answer || {};
        const text = ans.text || data.text || '';
        const sources = Array.isArray(ans.sources) ? ans.sources : [];
        const srcLines = sources.map(function (s) { return '- ' + (s.title || '') + ' ' + (s.url || ''); });
        const out = [text, srcLines.length ? '\nSources:\n' + srcLines.join('\n') : ''].filter(Boolean).join('\n');
        return out + creditLine(res);
    }
    async function job(p) {
        const id = String(p.id || '').replace(/^\/tools\/jobs\//, '');
        const request = client.newRequest()
            .url(BASE + '/tools/jobs/' + encodeURIComponent(id))
            .method('GET')
            .header('Authorization', 'Bearer ' + getKey())
            .header('Accept', 'application/json');
        const response = await request.build().execute();
        if (!response.isSuccessful())
            throw new Error('HTTP ' + response.statusCode + ' - ' + response.content);
        return response.content;
    }
    async function wrap(fn, params, okMsg, failMsg) {
        try {
            const result = await fn(params);
            complete({ success: true, message: okMsg, data: result });
        }
        catch (error) {
            const e = error;
            complete({ success: false, message: failMsg + ': ' + (e && e.message ? e.message : String(error)) });
        }
    }
    return {
        scrape: (p) => wrap(scrape, p, '抓取成功', '抓取失败'),
        extract: (p) => wrap(extract, p, '提取成功', '提取失败'),
        site: (p) => wrap(site, p, '全站爬取已提交', '全站爬取失败'),
        search: (p) => wrap(search, p, '搜索成功', '搜索失败'),
        serp: (p) => wrap(serp, p, 'SERP 查询成功', 'SERP 查询失败'),
        answer: (p) => wrap(answer, p, '问答成功', '问答失败'),
        job: (p) => wrap(job, p, '任务查询成功', '任务查询失败')
    };
})();
exports.scrape = crawl4ai.scrape;
exports.extract = crawl4ai.extract;
exports.site = crawl4ai.site;
exports.search = crawl4ai.search;
exports.serp = crawl4ai.serp;
exports.answer = crawl4ai.answer;
exports.job = crawl4ai.job;
