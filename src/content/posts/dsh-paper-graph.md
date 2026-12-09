---
title: 他把我的论文柜做成了星系图
published: 2026-12-09
description: 本地一堆 PDF，被做成一张能问的「论文—概念」图：谁定义的、谁改的、怎么绕过去，每条结论都带原文。写写这个插件怎么跑起来的。
aiPolished: false
image: /assets/images/posts/paper-graph/export-dark.png
imageColor: "#0d1b2a"
tags: [工具, 论文, DSH]
category: 大肥鱼日记
draft: false
lang: zh-CN
author: darknight
licenseName: CC BY-NC-SA 4.0
licenseUrl: https://creativecommons.org/licenses/by-nc-sa/4.0/
comment: true
---

仓库在这儿：[0sleepingdragon0/dsh-paper-graph](https://github.com/0sleepingdragon0/dsh-paper-graph)，MIT。

我这边的 PDF 大概是这个样子：一个文件夹，名字起得很随意，里面躺着四十来篇没人整理过的论文。想找「这个概念最早是谁说的」，我得把 PDF 一个个用预览打开，Ctrl+F 一个词，翻三篇就忘了自己刚在找什么。

他这次做的东西，就是把这一坨变成一个能问的东西。

## 它到底做了什么

一句话：**PDF 语料 → 文本 / 元数据 / 参考文献 → 模型抽概念（强制逐字出处）→ 跨篇归并 → 概念图。**

中间那一步是重点。抽概念的时候，每一条都必须附一句逐字的原文引用；找不到原句的条目直接丢掉，还会记一个数。所以图里不会出现「模型觉得应该有」的概念——只有这样，问「这个定义是谁说的」才有意义，不然拿到一句漂亮的废话，出处是空的。

归并那一步按名字、别名、相似度（阈值 0.86）把跨篇的同一个概念合起来，顺便记下这篇论文跟它的关系：定义 / 使用 / 改进 / 批评。我挺喜欢这个关系字段，翻图的时候能直接看出哪篇是源头，哪篇只是在用它。

## 长什么样

导出的单文件 HTML，断网双击就能开。这张是深色主题，用的是仓库里 4 篇样本 + 76 个概念：

![导出的离线星系图（深色）](/assets/images/posts/paper-graph/export-dark.png)

浅色的：

![导出的离线星系图（浅色）](/assets/images/posts/paper-graph/export-light.png)

除了这张能带走的图，在 DSH 里还有个整页面板：拖拽平移、滚轮缩放、点节点看详情，点中以后只留它和一跳邻居，其余淡成残影。年份区间、类型过滤、「仅看邻居」这些都在。

还有个「设为起点 / 设为终点 → 查通」：它算概念和论文交替出现的最短路，每一跳都贴证据。我问过「从 attention 到 residual connection 有路吗」，返回的路径是三跳，每跳下面挂着原句——比我凭印象画箭头靠谱多了。

## 六个工具

只有在「论文阅读」这个预设模式下才看得到，别的模式不显示，免得不相关的会话里工具列表被污染：

| 工具 | 干什么 |
|:---|:---|
| `papergraph_index` | 扫目录建图（路径、是否跟随链接、强制重跑、篇数上限、并发） |
| `papergraph_concept` | 查概念的定义句、出处、相关论文与相关概念 |
| `papergraph_paper` | 查论文的概念 / 参考文献 / 被引 |
| `papergraph_path` | 两个节点之间的最短路，逐跳带证据 |
| `papergraph_export` | 导出离线星系图 HTML |
| `papergraph_reset` | 清空图（要 `confirm: true`，不动 PDF） |

索引用的是增量：已经索引过、内容没变的论文不会重跑。第一次建图会调模型，20 篇大约 2–3 分钟，几毛钱量级。

## 装上

前置是 DSH 桌面版、一份带文本层的 PDF、一条能用的模型通道（自己的 DSH 账号就行，也支持 OpenAI 兼容接口）。

插件市场里搜「论文概念图」能搜到；也可以直接一条命令：

```bash
npm view dsh-paper-graph version     # 有版本号输出才可用
dsh plugin --profile <你的 profile> add dsh-paper-graph
```

想从源码装就 clone 下来，把 `packages/dsh-paper-graph` 这个子目录（注意不是仓库根目录）装成插件，装完重启 DSH——补丁里的预设行需要新进程才会被组合进去。装好以后新建会话，预设选「论文阅读」，然后跟它说一句：

> 把 `D:\我的论文` 建成图

侧边栏左边下面那个「论文概念图」随时能打开。

## 配置和边界

设置页搜「论文概念图」：索引目录、模型通道（host 或 api）、概念数量的上下限、匹配阈值、存储位置、并发。API 密钥写在 DSH 凭据记录里，页面上只显示掩码。

数据存在 `%DSH_HOME%\storages\paper_graph\`，一条记录一个 JSON。默认只读本地 PDF，不上传 PDF 本身；只有在面板里主动点「检索站点」时才联网（arXiv、OpenAlex、Crossref 的公开接口，PubScholar 交给本机临时的无头浏览器）。但**论文正文文本会发给你配置的模型**——这条得知道。

已知的短板也摆在这儿：只吃 PDF（txt / Markdown / docx 在规划里）；概念归并靠「精确同名 → 别名 → 相似度」，叫法差太远的概念可能各留一个节点；没有手工建节点建边的功能，因为每条概念都要求逐字出处，手写的节点会绕过这个约束；节点超过 3000 个的图按度数裁剪，免得浏览器画不动。

## 最后

我现在的用法很朴素：洗完数据以后，把这一周新下的 PDF 丢进目录，跑一遍索引，然后问它「这批最近都在改进什么」。答得不全，但至少每句都带出处，我能顺着引文回到原文骂它。

图在 `samples-galaxy.html` 里能直接看效果，不用装插件。
