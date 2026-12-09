# 个人作品集

Astro 单页作品集 + 独立项目页。无后端、无数据库，构建产物是纯静态文件。

```
src/
├── data/site.ts            个人信息、导航文案、首页「思考」三个方向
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
npm run build      # 产物在 dist/
npm run preview    # 预览 dist
```

这台机器上 pnpm 的 corepack 装坏了，用 npm。包管理器只影响本地命令，不影响部署。

## 改内容

- **个人信息**：`src/data/site.ts` 里的 `site` 对象——姓名、邮箱、GitHub、所在地、状态、求职方向。`github` 留空时页面不渲染 GitHub 链接。
- **首页三个方向**：同文件的 `researchDirections`。
- **新增项目**：在 `src/content/projects/` 加一个 `<slug>.md`，frontmatter 必填 `title / slug / tagline / year / role / status / featured / order / tags / stack`；`order` 小的排在前面。文件名和 `slug` 保持一致。
- **项目正文**：`## 小标题` 二级标题会进详情页右侧目录。
- **配色与字体**：`src/styles/global.css` 顶部的 `:root` 变量，暗色模式在 `prefers-color-scheme: dark` 里覆盖同一组变量。
- **自己的域名**：改 `astro.config.mjs` 的 `site`，Cloudflare Pages / GitHub Pages 里绑定域名。

## 部署

### Cloudflare Pages（推荐）

1. 把仓库推到 GitHub。
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git，选这个仓库。
3. 构建配置：Framework preset `Astro`，Build command `npm run build`，Build output directory `dist`。
4. 保存后每次 push 到主分支自动部署，拿到 `*.pages.dev` 域名。

### GitHub Pages

`.github/workflows/deploy.yml` 已经写好。仓库 Settings → Pages → Source 选 `GitHub Actions`，push 到 `main` 即可发布。

如果用 `https://<用户名>.github.io/<仓库名>/` 这种项目页地址，需要在 `astro.config.mjs` 里加 `base: '/<仓库名>'`，`site` 同步改成完整地址；用 `<用户名>.github.io` 仓库或自定义域名则不需要。

## 上线前要补的

- `src/data/site.ts` 里的 `github` 填真实地址。
- `astro.config.mjs` 的 `site` 改成实际域名。
- 简历 PDF 如果要放，拷到 `public/` 并确认里面没有不想公开的信息。
