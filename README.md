# 作品集 v2

Astro 静态站。首页是主张与作品，作品页是一条可选的深度轴（结论 / 判断 / 流程），不是长文。

```
src/
├── data/
│   ├── site.ts              全站主张、三条判断、联系方式
│   ├── media.ts             图片尺寸表（由 public/media 实际文件生成）
│   └── works/
│       ├── types.ts         Work 类型定义（唯一的字段契约）
│       ├── index.ts         汇总与排序
│       └── <slug>.ts        每件作品一个文件
├── components/              WorkSlide / MediaFigure / SiteHeader / SiteFooter
├── layouts/Base.astro
├── pages/
│   ├── index.astro          首页
│   └── work/[slug].astro    作品页（三层深度面板）
└── styles/global.css        颜色令牌、字体、排版原语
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

Cloudflare Pages：连接仓库，Framework preset `Astro`，Build command `npm run build`，输出目录 `dist`。

GitHub Pages：`.github/workflows/deploy.yml` 已就绪，仓库 Settings → Pages → Source 选 `GitHub Actions`。用 `/<仓库名>/` 这种项目页地址时，需要在 `astro.config.mjs` 里加 `base`。

## 上线前要补的

- `astro.config.mjs` 的 `site`（绑域名后写，canonical 与 og:url 才会输出）。
- New Harness 的正式截图：现在首页第三件是「没有截图，只讲机制」，补图后把图放进 `public/media/new-harness/`，填进 `evidence` 即可。
- `assets/MANIFEST.md` 里登记了一个未转码的 `continuous-camera.webm`，本机没有 ffmpeg；要放录制视频，先在别的机器转成 mp4。
