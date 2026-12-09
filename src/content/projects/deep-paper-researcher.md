---
title: "DeepPaperResearcher"
slug: "deep-paper-researcher"
tagline: "把论文上传、精读、总结与追问串成一条工作流"
year: "2026"
role: "独立开发"
status: "持续开发"
featured: false
order: 2
tags: ["LangGraph", "RAG", "PDF 阅读"]
stack: ["FastAPI", "LangGraph", "SQLModel", "PostgreSQL", "Redis", "Next.js"]
---

## 解决什么问题

读论文时，下载、阅读、记笔记、追问分在四五个工具里：阅读器不管笔记，笔记不记得原文在哪一页，想针对某一段提问只能把文字复制到聊天框里再问一遍。另一种做法是用通用研究 Agent 一次性生成调研报告，但报告不知道自己面对的是哪一篇、哪一段，结论无法回到原文。

这个项目把「一篇已解析的论文」当作最小单位：阅读、笔记、总结、脑图、追问都挂在这篇论文和它的分块上，Agent 的每一步输出都要能指回具体位置。使用者是需要反复精读同一批论文的人。

## 怎么做的

后端是 FastAPI，按 Controller / Service / Infrastructure / business_model 四层切开，Controller 不直接访问数据库，Service 返回 DTO 而不是实体，改表结构不至于牵动路由，schema 变更走 alembic 迁移。

上传不阻塞请求：先写记录，再往 Redis 投递 arq 任务，后台任务链做 PDF 解析、语义切分与向量化，用状态字段记录到哪一步。所有 AI 任务统一成 Job：创建 job、轮询状态、订阅 SSE 事件流拿进度和结果，事件统一为 start / progress / end / error 四种。

Agent 层定了一套骨架约定：每个 Agent 一个目录，schema 用 TypedDict 存 messages 和业务上下文，node 是纯处理单元，agent.py 负责编译图与路由；人工介入分强弱两种，强中断用 LangGraph 的 interrupt，恢复靠 Postgres checkpointer。前端是 Next.js 14，在 react-pdf 之上加了一层页面覆盖层承载划选与批注，脑图用 reagraph。

最关键的判断是：把解析产物当成所有 Agent 的公共输入，而不是让每个 Agent 各自去抓 PDF。

## 结果与反思

跑得通的是外围：鉴权、上传与解析、检索与收藏、阅读页的笔记/脑图/报告分页、Job 与 SSE 契约，以及按 Service 与 Agent 分层的测试文件。Agent 层是骨架先行：deep_research_agent 的规划、检索、报告三个节点里是硬编码的占位返回，公共工具里的论文读取与 arxiv 搜索还只回 TODO 文本，job 的 SSE 进度是定时 sleep 出来的模拟流。架构和契约先立住了，能力还没接上。

自审时记下的设计债没有在当期清：不少 service 直接拿 session 而不走 repository，schema 概念散在 controller 和 service 两层。当时理由是模块还在动，改边界会拖住并行开发；代价是每加一个 Agent 都要先猜 DTO 该放哪。

最实在的教训是顺序：先把「上传—解析—分块」这条公共输入做实，再谈多 Agent，否则每个 Agent 都得重复解决 PDF 在哪、块怎么切。
