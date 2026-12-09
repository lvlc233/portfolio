# 作品集

Astro 静态站。首页是「门厅 + 索引」：先给主张，再给一张可聚焦的目录（悬停出预览、按类聚焦），不是一次把所有作品摊开。点进作品才是一条可选的深度轴（结论 / 判断 / 流程）。

```
src/
├── data/
│   ├── site.ts              全站主张、三条判断、联系方式
│   ├── media.ts             图片尺寸表（由 public/media 实际文件生成）
│   └── works/
│       ├── types.ts         Work 类型定义（唯一的字段契约）
│       ├── index.ts         汇总与排序
│       └── <slug>.ts        每件作品一个文件（categories 决定归类，pick 标「从这里开始」）
├── components/              MediaFigure / SiteHeader / SiteFooter
├── layouts/Base.astro       ClientRouter、颗粒与暗角、滚动进场、顶部进度条
├── pages/
│   ├── index.astro          首页：主张 + 索引 + 判断 + 联系
│   └── work/[slug].astro    作品页（三层深度面板，吸顶切换）
└── styles/global.css        颜色令牌、字体、排版原语、动效
public/media/<slug>/         作品截图（WebP）
assets/                      素材源与 MANIFEST.md（不参与构建）
```

## 本地运行

```bash
cd G:\work\portfolio-v2
npm install
npm run dev        # http://localhost:4321
npm run build
npm run preview
```

这台机器 pnpm 的 corepack 装坏了，用 npm。

## 改内容

- **全站主张**：`src/data/site.ts` 的 `claim`。首页大标题就是它，改之前先确认三件作品都能印证。
- **三条判断**：同文件 `stances`，每条的 `slug` 要指向真实存在的作品文件。
- **作品**：在 `src/data/works/` 加一个 `<slug>.ts`，默认导出 `Work` 对象，字段看 `types.ts`。`order` 小的排前面，`featured: true` 进首页。
- **截图**：放到 `public/media/<slug>/`，在 `evidence` 里用 `/media/<slug>/文件名.webp` 引用；加了新图要同步 `src/data/media.ts` 里的尺寸表（否则图片加载会撑开布局）。
- **配色**：`src/styles/global.css` 顶部 `:root`，亮色在 `prefers-color-scheme: light` 里覆盖同一组变量。
- **深度面板**：三个面板的内容分别来自作品数据的 `conclusion` / `judgment` / `process`，`boundary` 固定在结论面板底部。

## 部署

线上走 Cloudflare Pages，项目 `lxz-portfolio`，已接 GitHub 仓库 `lvlc233/portfolio`。

- 生产地址：<https://lxz-portfolio.pages.dev>（构建命令 `npm run build`，输出 `dist`）
- 推 `main` → 自动构建上线；推其他分支 → 生成该分支的预览地址 `<分支名>.lxz-portfolio.pages.dev`，不覆盖生产
- 不想走 Git 也可以直接传产物：`npx wrangler pages deploy dist --project-name lxz-portfolio --branch main`（需要 `CLOUDFLARE_API_TOKEN`）

仓库里不放 GitHub Pages 的 workflow：它会在每次 push 时跑一遍然后失败，只会往邮箱里塞失败通知。

## 上线前要补的

- New Harness 的正式截图：现在首页第三件是「没有截图，只讲机制」，补图后把图放进 `public/media/new-harness/`，填进 `evidence` 即可。
- `assets/MANIFEST.md` 里登记了一个未转码的 `continuous-camera.webm`，本机没有 ffmpeg；要放录制视频，先在别的机器转成 mp4。
