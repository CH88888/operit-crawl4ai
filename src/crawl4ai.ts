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
        "zh": "直连 Crawl4AI Cloud REST API 的网页抓取工具集：网页转 Markdown、结构化提取、联网搜索、Google SERP、带来源问答。内嵌工具定义，0 秒启动，绕过 MCP 握手。",
        "en": "Web data toolkit calling Crawl4AI Cloud REST API directly: scrape to Markdown, structured extraction, web search, Google SERP, sourced answers. Embedded tool definitions, 0s startup, no MCP handshake."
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
                { "name": "format", "description": { "zh": "返回内容：md/html/both，默认 md（只返回 Markdown，最省 token）", "en": "Output: md/html/both, default md (Markdown only, cheapest on tokens)" }, "type": "string", "required": false, "default": "md" },
                { "name": "engine", "description": { "zh": "抓取引擎：auto/browser-light/browser，默认 auto", "en": "Engine: auto/browser-light/browser, default auto" }, "type": "string", "required": false },
                { "name": "country", "description": { "zh": "抓取地国家两字母代码，如 gb、us、cn", "en": "Two-letter country to fetch from, e.g. gb, us, cn" }, "type": "string", "required": false },
                { "name": "timeout", "description": { "zh": "服务端超时秒数，5-120，默认不限。需要浏览器渲染的页面建议 >=20；超时返回免费 504", "en": "Server-side timeout in seconds, 5-120, default none. Use 20+ for pages needing a full browser; a timeout is a free 504" }, "type": "number", "required": false },
                { "name": "max_chars", "description": { "zh": "返回的 Markdown 与 HTML 各自的最大字符数。超长截断并标 truncated，不影响计费", "en": "Max characters of Markdown and of HTML returned, each. Longer pages are cut and marked truncated; the price does not change" }, "type": "number", "required": false },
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
                { "name": "schema", "description": { "zh": "可选 JSON Schema 字符串，约束抽取结果。官方接 object（每行一个对象）。写成 {\"type\":\"object\",\"properties\":{...}} 即可；若要写数组形式，顶层数组元素也应是「单条记录」的 object。不要外面套一层 {\"items\":...} 这种无意义包装——多半会抽空且照样扣费。拿不准就不传，直接用 instruction 描述字段。", "en": "Optional JSON Schema string for typed rows. The API takes an object (one per row): {\"type\":\"object\",\"properties\":{...}}. An array whose items are the per-record object also works. Do NOT wrap in a meaningless {\"items\":...} container — that usually yields empty rows while still costing credits. If unsure, omit and use instruction." }, "type": "string", "required": false },
                { "name": "example", "description": { "zh": "可选，一个样例对象（结构示意，不是真实值）。比 schema 更好写：只给形状就行", "en": "Optional sample object showing the wanted shape (structure, not values). Easier to write than a schema" }, "type": "string", "required": false },
                { "name": "max_credits", "description": { "zh": "本次调用的费用上限（credits，可带小数）。超出会以 422 停下且不收费——相当于免费熔断", "en": "Max credits this call may charge. A call that would exceed it stops with a FREE 422 invalid_input — a free circuit breaker" }, "type": "number", "required": false }
            ]
        },
        {
            "name": "search",
            "description": { "zh": "联网搜索，返回排序结果；deep=true 时把顶部页面正文也一并返回。", "en": "Search the web for ranked results; deep=true also returns top pages as Markdown." },
            "parameters": [
                { "name": "q", "description": { "zh": "搜索关键词或句子", "en": "Search query" }, "type": "string", "required": true },
                { "name": "deep", "description": { "zh": "是否同时读取顶部页面正文，默认 false", "en": "Also read top pages' content, default false" }, "type": "boolean", "required": false, "default": false },
                { "name": "rich", "description": { "zh": "是否返回更丰富的结果元数据", "en": "Return richer result metadata" }, "type": "boolean", "required": false },
                { "name": "site", "description": { "zh": "只在这些站点的结果里搜：一个域名，或最多 10 个用逗号分隔。可带路径只保留其下页面", "en": "Only results from these sites: one host, or up to 10 comma-separated. A path keeps only pages under it" }, "type": "string", "required": false },
                { "name": "exclude_site", "description": { "zh": "排除这些站点的结果：一个域名，或最多 10 个用逗号分隔", "en": "Leave out results from these sites: one host, or up to 10 comma-separated" }, "type": "string", "required": false }
            ]
        },
        {
            "name": "serp",
            "description": { "zh": "Google 搜索结果页：排名、标题、URL、摘要，可按国家和语言定位。", "en": "Google SERP: rank, title, URL, snippet, by country and language." },
            "parameters": [
                { "name": "q", "description": { "zh": "搜索关键词", "en": "Search query" }, "type": "string", "required": true },
                { "name": "country", "description": { "zh": "国家代码，如 us、cn、gb（默认 us）", "en": "Country code, e.g. us, cn, gb (default us)" }, "type": "string", "required": false },
                { "name": "language", "description": { "zh": "语言代码，如 en、zh（默认 en）", "en": "Language code, e.g. en, zh (default en)" }, "type": "string", "required": false },
                { "name": "num", "description": { "zh": "返回条数（10 的倍数，最大 100，默认 10）。非 10 的倍数会自动就近取整", "en": "Number of results (multiple of 10, max 100, default 10). Rounded to the nearest multiple of 10" }, "type": "number", "required": false, "default": 10 },
                { "name": "location", "description": { "zh": "城市或地区，用于本地化结果", "en": "A city or region, for local results" }, "type": "string", "required": false },
                { "name": "page", "description": { "zh": "按 num 翻页，1-30。如 num=20 且 page=2 即第 21-40 条", "en": "Paging over num, 1-30: num 20 and page 2 are results 21 to 40" }, "type": "number", "required": false },
                { "name": "time", "description": { "zh": "只看该时间段内结果：hour/day/week/month/year", "en": "Only results from that past period: hour/day/week/month/year" }, "type": "string", "required": false }
            ]
        },
        {
            "name": "answer",
            "description": { "zh": "用自然语言提问，返回由全网结果综合作出的带来源答案。注意：官方标注为实验性（experimental），结论需核对 sources。", "en": "Ask a question in plain words; get a written answer with the sources it used. NOTE: officially experimental — verify the sources." },
            "parameters": [
                { "name": "q", "description": { "zh": "要提问的问题", "en": "Question to answer" }, "type": "string", "required": true },
                { "name": "deep", "description": { "zh": "是否深度阅读页面后再回答", "en": "Read pages deeply before answering" }, "type": "boolean", "required": false },
                { "name": "schema", "description": { "zh": "可选的 JSON Schema 字符串约束答案结构", "en": "Optional JSON Schema string to shape the answer" }, "type": "string", "required": false }
            ]
        }
    ]
}
*/
/// <reference path="../types/index.d.ts" />
const crawl4ai = (function () {
    // 官方：scrape / extract 最长 90s，客户端留到 120s。默认超时太短会被当成失败。
    const client = OkHttp.newBuilder()
        .connectTimeout(15000)
        .writeTimeout(15000)
        .readTimeout(120000)
        .retryOnConnectionFailure(false)
        .build();
    const BASE = 'https://api.crawl4ai.com';
    function getKey() {
        const key = typeof getEnv === 'function' ? getEnv('CRAWL4AI_API_KEY') : '';
        if (!key)
            throw new Error('CRAWL4AI_API_KEY is not set. Configure it in the environment settings.');
        return String(key);
    }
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
                if (e.error && e.error !== e.message)
                    detail += ' (' + e.error + ')';
                const f = e.failure;
                if (f) {
                    if (f.failed_by)
                        detail += ' | failed_by=' + f.failed_by;
                    if (f.reason)
                        detail += ' reason=' + f.reason;
                    if (f.retry !== undefined)
                        detail += ' retry=' + f.retry;
                    if (f.retry_after_s !== undefined)
                        detail += ' retry_after=' + f.retry_after_s + 's';
                }
                if (e.request_id)
                    detail += ' | ' + e.request_id;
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
        const knownKeys = ['title', 'name', 'label', 'text', 'url', 'snippet', 'content', 'description', 'rank', 'markdown'];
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
                    else if (k === 'content' || k === 'markdown') {
                        const c = String(v);
                        const LIMIT = 4000;
                        lines.push('    Content: ' + (c.length > LIMIT
                            ? c.substring(0, LIMIT) + '…[truncated, total ' + c.length + ' chars]'
                            : c));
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
        const req: any = { url: p.url, format: p.format || 'md', engine: p.engine, country: p.country };
        if (p.timeout !== undefined && p.timeout !== null && p.timeout !== '')
            req.timeout = Number(p.timeout);
        if (p.max_chars !== undefined && p.max_chars !== null && p.max_chars !== '')
            req.max_chars = Number(p.max_chars);
        const res = await runTool('scrape', req);
        if (p.raw)
            return JSON.stringify(res, null, 2);
        const data = res && res.data ? res.data : {};
        const fmt = (p.format || 'md').toLowerCase();
        const md = data.markdown || '';
        const html = data.html || '';
        // format=html 时服务端只给 data.html（无 markdown），不能只认 markdown。
        let body = '';
        if (fmt === 'html')
            body = html || md;
        else if (fmt === 'both')
            body = [md, html].filter(Boolean).join('\n\n<!-- html -->\n\n');
        else
            body = md || html;
        if (!body && typeof res === 'string')
            body = res;
        if (!body)
            return '(empty body: text_len=' + (data.text_len !== undefined ? data.text_len : '?') + ')' + creditLine(res);
        const cut = data.truncated ? '\n\n[truncated by max_chars]' : '';
        return body + cut + creditLine(res);
    }
    // 官方 schema 类型是 object；顶层数组也合法。只做一件事：
    // 「对象里唯一一个键，且它就是数组」这种典型误写才解包成 [items]，
    // 其余一律原样透传，让 API 自己判定（客户端改坏合法 schema 会白烧 credits）。
    function normalizeExtractSchema(s) {
        let v = s;
        if (typeof v === 'string') {
            try {
                v = JSON.parse(v);
            }
            catch (_) {
                return s;
            }
        }
        if (!v || typeof v !== 'object')
            return s;
        if (Array.isArray(v))
            return v;
        const unwrapped = onlyArrayWrapperItem(v);
        if (unwrapped)
            return [unwrapped];
        return v;
    }
    // 只看顶层：{type:object, properties:{<唯一键>: {type:array, items:{...}}}}。
    // 绝不递归——多字段对象里的 array 字段是用户真实结构，改坏会白烧 credits。
    function onlyArrayWrapperItem(v) {
        if (!v || typeof v !== 'object')
            return null;
        if (v.type !== 'object' || !v.properties || typeof v.properties !== 'object')
            return null;
        const keys = Object.keys(v.properties);
        if (keys.length !== 1)
            return null;
        const only = v.properties[keys[0]];
        if (only && only.type === 'array' && only.items)
            return only.items;
        return null;
    }
    async function extract(p) {
        const input: any = { instruction: p.instruction };
        if (p.url)
            input.url = p.url;
        if (p.content)
            input.content = p.content;
        if (p.schema)
            input.schema = normalizeExtractSchema(parseSchemaArg(p.schema));
        if (p.example)
            input.example = parseSchemaArg(p.example);
        if (p.max_credits !== undefined && p.max_credits !== null && p.max_credits !== '') {
            const mc = Number(p.max_credits);
            if (Number.isFinite(mc) && mc > 0)
                input.max_credits = mc;
        }
        const res = await runTool('extract', input);
        return rowsText(res);
    }
    async function search(p) {
        const res = await runTool('search', {
            q: p.q, deep: p.deep, rich: p.rich,
            site: p.site, exclude_site: p.exclude_site
        });
        return rowsText(res);
    }
    async function serp(p) {
        const res = await runTool('serp', {
            q: p.q, country: p.country, language: p.language,
            num: normalizeSerpNum(p.num), location: p.location, page: p.page, time: p.time
        });
        return rowsText(res);
    }
    // 云端约束：num 必须是 10 的倍数，10-100，默认 10。就近取整，不让用户吃 400。
    function normalizeSerpNum(n) {
        if (n === undefined || n === null || n === '')
            return 10;
        const v = Number(n);
        if (!Number.isFinite(v))
            return 10;
        const rounded = Math.round(v / 10) * 10;
        return Math.min(100, Math.max(10, rounded));
    }
    // 所有工具共用的一套 schema 解析：失败就明确报错，别把坏字符串悄悄传给云端（那是要花钱的）。
    function parseSchemaArg(s) {
        if (typeof s !== 'string')
            return s;
        try {
            return JSON.parse(s);
        }
        catch (_) {
            throw new Error('schema 不是合法 JSON：' + String(s).substring(0, 120));
        }
    }
    async function answer(p) {
        const input: any = { q: p.q };
        if (p.deep !== undefined)
            input.deep = p.deep;
        if (p.schema)
            input.schema = parseSchemaArg(p.schema);
        const res = await runTool('answer', input);
        const data = res && res.data ? res.data : {};
        const ans = data.answer || {};
        const text = ans.text || data.text || '';
        const sources = Array.isArray(ans.sources) ? ans.sources : [];
        const srcLines = sources.map(function (s) { return '- ' + (s.title || '') + ' ' + (s.url || ''); });
        const out = [text, srcLines.length ? '\nSources:\n' + srcLines.join('\n') : ''].filter(Boolean).join('\n');
        return out + creditLine(res);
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
        search: (p) => wrap(search, p, '搜索成功', '搜索失败'),
        serp: (p) => wrap(serp, p, 'SERP 查询成功', 'SERP 查询失败'),
        answer: (p) => wrap(answer, p, '问答成功', '问答失败')
    };
})();
exports.scrape = crawl4ai.scrape;
exports.extract = crawl4ai.extract;
exports.search = crawl4ai.search;
exports.serp = crawl4ai.serp;
exports.answer = crawl4ai.answer;
