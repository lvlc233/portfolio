# 作品集素材 MANIFEST（第二版）

- 生成时间：2026-12-09
- 路径口径：本文件位于 `portfolio-v2/assets/`，表中「文件名」一列均相对 `assets/`。
- 转换参数：Pillow 12，WebP `quality=82`、`method=6`；宽度超过 2000px 才等比缩到 2000。本次入选图最宽 1440px，**没有一张触发缩放**，只做 PNG→WebP 格式转换，未裁剪、未改图内容。
- 素材全部取自当前版本界面的截图（非线性对话取 2026-11-03 抓图的 `.impeccable/review/`；组件演示台取 2026-11-01 抓图的 `.impeccable/review/`）。

## 主视觉

| 项目 | 主视觉文件 | 为什么是它 |
| --- | --- | --- |
| `non-linear-conversation` | `projects/non-linear-conversation/continuous-overview.webp` | 一屏同时出现 5 张讨论卡、卡间连线和讨论索引树，把「对话是画布上的卡片」这个与普通聊天产品最不一样的地方一次说完。 |
| `agent-ui-lab` | `projects/agent-ui-lab/lab-terra-markdown.webp` | 唯一一张把演示台三段式（224px 场景目录 / 中部真实 Markdown 表格与代码 / 260px 组件拆解与状态 JSON）拍全的图，信息密度最高。 |

## 入选素材

| 项目 slug | 文件名（含相对路径） | 原始尺寸 | 转换后 KB | 是否主视觉 | 画面里是什么 | 建议配文 |
| --- | --- | --- | --- | --- | --- | --- |
| non-linear-conversation | projects/non-linear-conversation/continuous-overview.webp | 1440×1000 | 50.6 | 是 | 画布缩到 26% 的「拉远全貌」视图：一屏并列 5 张讨论卡（项目架构讨论、扩展架构、第一版检查清单、哪些任务适合进入队列？、数据与存储边界），卡片之间有连线，左侧是讨论索引树，底部是缩放控件 | 五个讨论，挂在一张画布上 |
| non-linear-conversation | projects/non-linear-conversation/continuous-focused.webp | 1440×1000 | 69.7 | 否 | 单个讨论的聚焦视图：上方用户提问气泡，助手按 1./2./3. 编号分点回答，输入框里留着「画布缩放后仍在这里的草稿」 | 缩到哪，草稿都还在原处 |
| non-linear-conversation | projects/non-linear-conversation/continuous-light.webp | 1440×1000 | 69.6 | 否 | 同一段讨论切到浅色主题：助手回答带浅底块，底部一条「已保存这段讨论中」提示条，右下浮出「已撤销上一次操作」toast | 浅色主题与撤销回执 |
| non-linear-conversation | projects/non-linear-conversation/host-request.webp | 1440×1000 | 29.9 | 否 | 会话里内嵌的宿主请求表单卡：标题「选择内容展示方式」、阅读布局下拉（并排对照）、补充说明多行输入、右下「提交回答」，右上角状态「等待确认」 | AI 反过来向你提要求 |
| non-linear-conversation | projects/non-linear-conversation/continuous-mobile.webp | 390×844 | 27.8 | 否 | 390 宽移动版：一张讨论卡里依次是「来自 项目架构讨论·仅带选中内容」引用块、用户提问、助手回答，底部是输入器 | 手机上还是那张讨论卡 |
| agent-ui-lab | projects/agent-ui-lab/lab-terra-markdown.webp | 1440×900 | 55.4 | 是 | 「消息与 Markdown」场景页：左侧场景目录、中部用户提问加带表格与 `type RunState` 代码的 Markdown 回复、右侧组件拆解与「当前状态」JSON | 七个场景，逐层拆开看 |
| agent-ui-lab | projects/agent-ui-lab/lab-terra-tool.webp | 1440×900 | 44.4 | 否 | 「工具调用与结果」页：展开的工具披露卡显示「正在读取项目说明…」、工具 `read_file`、示例参数 `{"path": "README.md"}`、示例结果待展开 | 一次工具调用，摊开成参数 |
| agent-ui-lab | projects/agent-ui-lab/lab-terra-approval-dialog.webp | 1440×900 | 33.9 | 否 | 「审批与确认」页上叠一层确认弹窗：标题「确认这次演示操作」、命令行 `npm run check`、取消与「仅本次允许（演示）」两个按钮 | 放行之前，先看清命令 |
| agent-ui-lab | projects/agent-ui-lab/lab-terra-error.webp | 1440×900 | 48.9 | 否 | 「错误与恢复」页的连接中断态：正文写已收到内容不清空，红字「连接中断，已收到的内容保留。」，下方「模拟重试」按钮 | 断了也不清空已收到的 |
| agent-ui-lab | projects/agent-ui-lab/lab-composer.webp | 1440×1000 | 50.4 | 否 | 「输入器与配置」页：交互区里已提交一条「第一条演示记录」气泡，输入器底部是「操作前询问」权限选择与「示例轻量模型」模型选择 | 输入框带着权限和模型 |

合计 10 张：非线性对话 5 张、组件演示台 5 张。

## 未转换的素材

| 文件 | 原因 |
| --- | --- |
| G:\work\非线性对话\.impeccable\review\continuous-camera.webm | 视频，不是静态图；本机无 ffmpeg，按要求不转码，只登记路径。入库前需在有 ffmpeg 的机器上转 mp4 或抽帧。 |

## 被排除的素材

### G:\work\非线性对话\.impeccable\review

| 文件 | 原因 |
| --- | --- |
| embedded.png | 宿主嵌入测试：一份 360px 宽控件悬在大片灰底上，画面九成是空白 |
| embedded-sidebar.png | 同上，侧栏抽屉打开，右侧大半是空白 |
| embedded-settings.png | 同上，设置面板嵌在灰底，四周全空 |
| harness-live-approval.png | 联调截图：审批参数是测试脚本原文（`approval-e2e.txt`、`HARNESS_TERMINAL_OK`） |
| harness-runs-1440.png | 联调截图：正文是夹具串 `HARNESS_UI_RESULT`，右栏暴露 `.local\tmp` 绝对路径 |
| harness-runs-390.png | 同上内容，390 断点 |
| harness-removal-1440.png | 联调截图：任务名与运行记录是测试夹具（`harness-ui-7yFLQc`） |
| harness-removal-390.png | 同上内容，390 断点 |
| native-harness-runs-1440.png | 联调截图：任务计划为测试夹具，路径含 `.local\tmp\harness-ui-HLpDEU` |
| native-harness-runs-390.png | 同上内容，390 断点 |
| native-harness-plan-1440.png | 443×126 的局部截图，分辨率太低 |
| native-harness-plan-390.png | 353×148 的局部截图，分辨率太低 |

### G:\work\非线性对话\ui\.local

| 文件 | 原因 |
| --- | --- |
| first-canvas.png | 10/24 那版界面（蓝气泡 + 空间总览导航），与 11/03 当前版不是同一套信息架构，混用会前后不一 |
| first-desktop.png | 同上，旧版界面 |
| first-mobile.png | 同上，旧版界面 390 宽 |
| first-relations-mobile.png | 同上；且讨论关系面板盖住正文，右侧文字被裁 |
| local.png | 同上；且浮起的第二个窗口压住表格，元素重叠 |
| local-expanded.png | 同上，子讨论弹窗 |
| light.png | 同上，旧版浅色界面 |
| editor-migration.png | 同上，旧版界面 |
| codex-first.png | 同上，旧版界面（标题栏仍是 Codex） |
| camera-1.png | 录屏回放帧，底部带播放器进度条（0:01/0:06） |
| camera-2.png | 同上，录屏回放帧，带播放器进度条 |
| camera-3.png | 同上，录屏回放帧，带播放器进度条 |
| camera-4.png | 同上，且画面缩成左上一小块、周围大片灰底 |
| camera-5.png | 同上，画面缩成左上一小块 |
| motion-1.png | 录屏回放帧，带播放器进度条，底部还有一圈渐变遮罩 |
| motion-2.png | 同上，录屏回放帧 |
| motion-3.png | 同上，录屏回放帧，正文被浮层模糊 |
| motion-4.png | 同上，录屏回放帧 |
| motion-5.png | 同上，录屏回放帧 |
| host-failure.png | 整张白屏，没有任何界面内容 |

### G:\work\agent-ui-lab\.impeccable\review

| 文件 | 原因 |
| --- | --- |
| lab-first.png | 空状态「从一个问题开始」，交互区没有内容 |
| lab-chat.png | 同上，空状态 |
| lab-terra-first.png | 同上，空状态 |
| lab-terra-320-first.png | 同上空状态，320 断点，底部说明被裁 |
| lab-terra-390-first.png | 同上空状态，390 断点 |
| lab-recovery.png | 正文漏出未转义的 `\n\n`，是渲染残留 |
| lab-terra-stream.png | 用户消息是测试串「这是测试」，回复是固定演示串，没有可展示的内容 |
| lab-terra-stopped.png | 同上，「这是测试」加上「你刚才操作」，内容不成话 |
| lab-terra-code.png | 文件名与内容不符：实际是「错误与恢复」页的接入代码片段，不是代码渲染场景 |
| lab-terra-composer.png | 输入器未提交，交互区为空 |
| lab-mobile-composer.png | 同上，390 断点，交互区为空 |
| lab-terra-menu.png | 交互区只有「尚未选择动作」，等同空状态 |
| lab-mobile-menus.png | 同上，390 断点 |
| lab-terra-approval.png | 与已选 `lab-terra-approval-dialog` 同一状态，但没有那层确认弹窗 |
| lab-approval.png | 与已选 `lab-terra-approval-dialog` 同一状态，无弹窗（另一抓图批次） |
| lab-light.png | 文件名叫 light，截图仍是深色主题，名不副实 |
| lab-compact.png | 320 断点，顶部标题栏挤成三行，版式破了 |
| lab-mobile.png | 390 浅色版输入器，与已选 `lab-composer` 同场景，按断点变体只留桌面版 |
| lab-mobile-chat.png | 390 空状态 |
| lab-mobile-approval.png | 390 审批态，底部说明文字被裁掉半行 |
| lab-terra-390-dialog.png | 390 断点，与已选 `lab-terra-approval-dialog` 同状态 |
| lab-terra-390-retry.png | 390 断点，与已选 `lab-terra-error` 同状态，底部说明被裁 |
| lab-terra-320-dialog.png | 320 断点，与已选 `lab-terra-approval-dialog` 同状态，底部说明被裁 |
| lab-terra-320-retry.png | 320 断点，与已选 `lab-terra-error` 同状态，底部说明被裁 |

## 没有可用截图的项目

| 项目 | 情况 |
| --- | --- |
| New Harness（`G:\work\harness`） | 无成套装图。该目录没有 `.impeccable`、`docs` 下的截图目录，也没有 `assets`；png 全部散在 `tmp/studio-shot/`（约 90 张，文件名如 `empty.png`、`paper-filter.png`、`final2-*.png`，多为构建过程抓图）、`tmp/surfaces/shots/`（55 张，带 `err-`/`ex-` 前缀的异常与示例态）、`tmp/verify-shots/`（验收抓图），以及 `.oil-ui/frontend-pass/bench/`（对照测试图，其中 `chatgpt-desktop.png` 是别家的界面）。逐一看过的三张里：`tmp/surfaces/shots/00-hero-dark.png` 是启动空状态；`tmp/studio-shot/final2-settings.png` 是设置弹窗、背景全模糊，单张撑不起一个项目；`.oil-ui/frontend-pass/bench/dsh-desktop.png` 是唯一一张完整工作区，但右侧被裁、正文断在句子中间。结论：**无可用截图**。 |
| Noetikos | 本轮指定的只读来源里没有这个项目的任何截图目录，未收录。 |
| DeepPaperResearcher | 同上，未收录。 |

## 缺口说明（给排版的提示）

- 两个项目的主视觉都是深色主题；浅色只有 `continuous-light.webp` 一张，浅色版首屏没有第二选项。
- 组件演示台 5 张里有 4 张是同一套「左目录 + 中部预览 + 右检查器」版式，靠页面标题区分；并排铺图时会显重复，建议一张一个屏或用局部裁切。
- 移动版只有非线性对话的 `continuous-mobile.webp` 一张；组件演示台的窄屏图全都存在空状态、重复状态或底部说明被裁的问题，没有入围。
