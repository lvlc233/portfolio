import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const CONFIG_PATH = join(ROOT, 'portfolio.config.json');

const DEFAULTS = {
  name: '',
  latin: '',
  title: '',
  description: '',
  email: '',
  github: '',
  location: '',
  school: '',
  status: '',
  intent: ['', '', ''],
  siteUrl: '',
};

const TEXT_FIELDS = ['name', 'latin', 'title', 'description', 'email', 'github', 'location', 'school', 'status', 'siteUrl'];

function readConfig() {
  if (!existsSync(CONFIG_PATH)) return { ...DEFAULTS };
  return { ...DEFAULTS, ...JSON.parse(readFileSync(CONFIG_PATH, 'utf8')) };
}

function validate(input) {
  const errors = [];
  const out = {};
  for (const key of TEXT_FIELDS) {
    out[key] = typeof input[key] === 'string' ? input[key].trim() : '';
  }
  out.intent = Array.isArray(input.intent)
    ? input.intent.slice(0, 3).map((v) => (typeof v === 'string' ? v.trim() : ''))
    : ['', '', ''];

  if (!out.name) errors.push('姓名不能为空');
  if (out.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email)) errors.push('邮箱格式不对');
  if (out.github && !/^https:\/\/github\.com\/[A-Za-z0-9-]+$/.test(out.github))
    errors.push('GitHub 要写成 https://github.com/用户名');
  if (out.siteUrl && !/^https?:\/\/[^\s/]+\.[^\s]+$/.test(out.siteUrl))
    errors.push('域名要写成 https://example.com 这种完整地址');

  return { ok: errors.length === 0, errors, data: out };
}

const PAGE = String.raw`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>作品集控制台</title>
<style>
  :root {
    --paper: #fafafa; --raised: #fff; --ink: #09090b; --muted: #52525b;
    --line: #e4e4e7; --accent: #1d4ed8; --ok: #15803d; --bad: #dc2626;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --paper: #0b0b0d; --raised: #131317; --ink: #f4f4f5; --muted: #a1a1aa;
      --line: #27272a; --accent: #93b0ff; --ok: #4ade80; --bad: #f87171;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--paper); color: var(--ink);
    font: 14px/1.6 "Space Grotesk", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  }
  .wrap { max-width: 860px; margin: 0 auto; padding: 40px 24px 96px; }
  header { display: flex; align-items: baseline; justify-content: space-between; gap: 16px;
    border-bottom: 1px solid var(--line); padding-bottom: 18px; }
  h1 { font-size: 26px; margin: 0; letter-spacing: -0.04em; }
  .eyebrow { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); }
  a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--line); }
  a:hover { border-color: var(--accent); color: var(--accent); }
  section { border-top: 1px solid var(--line); margin-top: 36px; padding-top: 18px; }
  section:first-of-type { border-top: 0; margin-top: 28px; }
  section h2 { font-size: 15px; margin: 0 0 18px; letter-spacing: -0.02em; }
  .field { display: grid; gap: 6px; margin-bottom: 16px; }
  .field label { font-size: 12px; color: var(--muted); letter-spacing: 0.02em; }
  .field .hint { font-size: 12px; color: var(--muted); }
  input, textarea {
    width: 100%; padding: 9px 11px; font: inherit; color: var(--ink);
    background: var(--raised); border: 1px solid var(--line); border-radius: 0;
  }
  input:focus, textarea:focus { outline: 2px solid var(--accent); outline-offset: 1px; border-color: transparent; }
  textarea { min-height: 76px; resize: vertical; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .triple { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .bar { position: sticky; bottom: 0; display: flex; align-items: center; gap: 14px;
    background: var(--paper); border-top: 1px solid var(--line); padding: 14px 0; margin-top: 32px; }
  button {
    font: inherit; font-size: 13px; padding: 9px 20px; border: 1px solid transparent;
    background: var(--ink); color: var(--paper); cursor: pointer;
  }
  button:hover { opacity: 0.86; }
  button.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
  button.ghost:hover { border-color: var(--ink); opacity: 1; }
  #status { font-size: 13px; color: var(--muted); }
  #status.ok { color: var(--ok); }
  #status.bad { color: var(--bad); }
  .note { font-size: 12.5px; color: var(--muted); line-height: 1.7; }
  .note code { background: var(--line); padding: 1px 5px; }
  @media (max-width: 640px) { .row, .triple { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <div class="eyebrow">Portfolio Console</div>
      <h1>作品集控制台</h1>
    </div>
    <div style="text-align:right">
      <a href="http://localhost:4321" target="_blank" rel="noopener">打开站点 ↗</a>
      <div class="eyebrow" style="margin-top:6px">只在本机运行</div>
    </div>
  </header>

  <p class="note">
    保存后写入 <code>portfolio.config.json</code>，正在跑的 dev server 会自己刷新。这里改的是全站共用的信息；项目内容在
    <code>src/content/projects/*.md</code> 里，一个项目一个文件。
  </p>

  <section>
    <h2>01 基本信息</h2>
    <div class="row">
      <div class="field"><label for="name">姓名</label><input id="name" autocomplete="off"></div>
      <div class="field"><label for="latin">英文名（导航里的小字）</label><input id="latin" autocomplete="off"></div>
    </div>
    <div class="field"><label for="title">浏览器标题</label><input id="title" autocomplete="off"></div>
    <div class="field"><label for="description">站点描述（搜索结果与分享卡片）</label><textarea id="description"></textarea></div>
  </section>

  <section>
    <h2>02 联系方式</h2>
    <div class="row">
      <div class="field"><label for="email">邮箱</label><input id="email" autocomplete="off"></div>
      <div class="field">
        <label for="github">GitHub</label>
        <input id="github" autocomplete="off" placeholder="https://github.com/用户名">
        <span class="hint">留空则页面上不显示 GitHub 链接</span>
      </div>
    </div>
    <div class="row">
      <div class="field"><label for="location">所在地</label><input id="location" autocomplete="off"></div>
      <div class="field"><label for="school">学校</label><input id="school" autocomplete="off"></div>
    </div>
  </section>

  <section>
    <h2>03 求职状态</h2>
    <div class="field"><label for="statusText">一句话状态（首页右上角那块）</label><input id="statusText" autocomplete="off"></div>
    <div class="field">
      <label>求职方向（三个词，显示成「A / B / C」）</label>
      <div class="triple">
        <input id="intent0" autocomplete="off" aria-label="方向一">
        <input id="intent1" autocomplete="off" aria-label="方向二">
        <input id="intent2" autocomplete="off" aria-label="方向三">
      </div>
    </div>
  </section>

  <section>
    <h2>04 域名</h2>
    <div class="field">
      <label for="siteUrl">站点域名</label>
      <input id="siteUrl" autocomplete="off" placeholder="https://example.com">
      <span class="hint">填了才会输出 canonical 与分享卡片地址；留空就按当前访问地址跑。</span>
    </div>
  </section>

  <div class="bar">
    <button id="save">保存</button>
    <button id="reload" class="ghost">丢弃修改</button>
    <span id="save-status">未保存</span>
  </div>
</div>

<script>
  var FIELDS = ['name','latin','title','description','email','github','location','school','status','siteUrl'];
  var statusEl = document.getElementById('save-status');

  // status 这个键同时是配置字段名，输入框的 id 叫 statusText，避免和保存提示撞 id
  function fieldEl(key) {
    return document.getElementById(key === 'status' ? 'statusText' : key);
  }

  function setStatus(text, cls) {
    statusEl.textContent = text;
    statusEl.className = cls || '';
  }

  function fill(cfg) {
    FIELDS.forEach(function (key) {
      var el = fieldEl(key);
      if (el) el.value = cfg[key] == null ? '' : cfg[key];
    });
    for (var i = 0; i < 3; i++) {
      var el = document.getElementById('intent' + i);
      if (el) el.value = (cfg.intent && cfg.intent[i]) || '';
    }
  }

  function collect() {
    var out = { intent: [] };
    FIELDS.forEach(function (key) {
      out[key] = fieldEl(key).value;
    });
    for (var i = 0; i < 3; i++) out.intent.push(document.getElementById('intent' + i).value);
    return out;
  }

  function load() {
    setStatus('读取中…');
    fetch('/api/config')
      .then(function (r) { return r.json(); })
      .then(function (cfg) { fill(cfg); setStatus('已载入当前配置'); })
      .catch(function () { setStatus('读取失败，检查控制台服务是否还在跑', 'bad'); });
  }

  document.getElementById('save').addEventListener('click', function () {
    setStatus('保存中…');
    fetch('/api/config', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(collect()),
    })
      .then(function (r) { return r.json().then(function (body) { return { ok: r.ok, body: body }; }); })
      .then(function (res) {
        if (res.ok && res.body.ok) {
          fill(res.body.config);
          setStatus('已保存 · ' + new Date().toLocaleTimeString('zh-CN'));
        } else {
          setStatus((res.body.errors || ['保存失败']).join('；'), 'bad');
        }
      })
      .catch(function () { setStatus('保存失败，检查控制台服务是否还在跑', 'bad'); });
  });

  document.getElementById('reload').addEventListener('click', load);

  load();
</script>
</body>
</html>`;

function send(res, code, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(body);
}

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/') {
    return send(res, 200, PAGE, 'text/html; charset=utf-8');
  }

  if (req.method === 'GET' && url.pathname === '/api/config') {
    return send(res, 200, JSON.stringify(readConfig()), 'application/json; charset=utf-8');
  }

  if (req.method === 'POST' && url.pathname === '/api/config') {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 200000) req.destroy();
    });
    req.on('end', () => {
      let input;
      try {
        input = JSON.parse(raw);
      } catch {
        return send(res, 400, JSON.stringify({ ok: false, errors: ['请求体不是 JSON'] }), 'application/json; charset=utf-8');
      }
      const { ok, errors, data } = validate(input);
      if (!ok) {
        return send(res, 400, JSON.stringify({ ok: false, errors }), 'application/json; charset=utf-8');
      }
      writeFileSync(CONFIG_PATH, JSON.stringify(data, null, 2) + '\n', 'utf8');
      console.log(`[admin] 已保存 ${CONFIG_PATH}`);
      return send(res, 200, JSON.stringify({ ok: true, config: data }), 'application/json; charset=utf-8');
    });
    return;
  }

  send(res, 404, 'not found');
});

const basePort = Number(process.env.PORT) || 4400;
let attempt = 0;

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && attempt < 5) {
    attempt += 1;
    server.listen(basePort + attempt, '127.0.0.1');
    return;
  }
  console.error(err);
  process.exitCode = 1;
});

server.on('listening', () => {
  const port = server.address().port;
  console.log(`\n  作品集控制台  http://127.0.0.1:${port}\n`);
  console.log(`  写文件       ${CONFIG_PATH}`);
  console.log('  Ctrl-C 结束\n');
});

server.listen(basePort, '127.0.0.1');
