# 个人作品集

Astro 单页作品集 + 独立项目页。无后端、无数据库，构建产物是纯静态文件。

```
portfolio.config.json       全站共用的个人信息（控制台写这个文件）
scripts/admin.mjs           本地控制台，填信息用，不参与构建
src/
├── data/site.ts            读 portfolio.config.json，另外放首页「思考」三个方向
├── content/projects/*.md   每个项目一篇，frontmatter 决定首页列表的顺序与标签
├── content.config.ts       项目 frontmatter 的字段校验
├── components/             Hero / WorkList / Thinking / About / Nav / Footer
├── layouts/BaseLayout.astro
├── pages/index.astro       首页
├── pages/work/[slug].astro 项目详情页（根据 content 自动生成）
└── styles/global.css       颜色令牌、字体、正文排版
```

## 本地运行

```bash
cd G:\work\portfolio
npm install
npm run dev        # http://localhost:4321
npm run admin      # http://127.0.0.1:4400  控制台
npm run build      # 产物在 dist/
npm run preview    # 预览 dist
```

这台机器上 pnpm 的 corepack 装坏了，用 npm。包管理器只影响本地命令，不影响部署。

## 控制台

`npm run admin` 起一个只监听本机的服务（127.0.0.1:4400），在浏览器里填：姓名、英文名、标题、描述、邮箱、GitHub、所在地、学校、求职状态与三个方向、站点域名。

保存会写 `portfolio.config.json`，正在跑的 dev server 会自己刷新，不用重启。域名也在这个文件里（`siteUrl`），填了之后页面立刻输出 canonical 与分享卡片地址，留空就按当前访问地址跑。

它只改这一个 JSON 文件，不碰代码，不参与构建，也不会被部署上线。

## 改内容

- **个人信息**：用控制台，或直接改 `portfolio.config.json`。`github` 留空时导航与关于里都不显示 GitHub 链接。
- **首页三个方向**：`src/data/site.ts` 里的 `researchDirections`。
- **新增项目**：在 `src/content/projects/` 加一个 `<slug>.md`，frontmatter 必填 `title / slug / tagline / year / role / status / featured / order / tags / stack`；`order` 小的排在前面。文件名和 `slug` 保持一致。
- **项目正文**：`## 小标题` 二级标题会进详情页右侧目录。
- **配色与字体**：`src/styles/global.css` 顶部的 `:root` 变量，暗色模式在 `prefers-color-scheme: dark` 里覆盖同一组变量。

## 部署

### Cloudflare Pages（推荐）

1. 把仓库推到 GitHub。
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git，选这个仓库。
3. 构建配置：Framework preset `Astro`，Build command `npm run build`，Build output directory `dist`。
4. 保存后每次 push 到主分支自动部署，先拿到 `*.pages.dev` 地址。
5. 有自己的域名：项目 → Custom domains → Set up a domain，按提示加 DNS 记录；再把完整地址填进控制台的 `siteUrl`，重新部署一次。

### GitHub Pages

`.github/workflows/deploy.yml` 已经写好。仓库 Settings → Pages → Source 选 `GitHub Actions`，push 到 `main` 即可发布。

如果用 `https://<用户名>.github.io/<仓库名>/` 这种项目页地址，需要在 `astro.config.mjs` 里加 `base: '/<仓库名>'`；用 `<用户名>.github.io` 仓库或自定义域名则不需要。

用自定义域名时，把域名写进 `public/CNAME`（一行，不带 `https://`），控制台里的 `siteUrl` 填同一个地址。

## 上线前要补的

- 简历 PDF 如果要放，拷到 `public/` 并确认里面没有不想公开的信息。
- 项目页目前全是文字，没有截图；要加封面图得先给 `content.config.ts` 加一个 `cover` 字段。
