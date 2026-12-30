---
redirect_to: https://www.actava.ai/benchmarks/chi-bench
title: 我们让 30 种前沿 AI 智能体做医疗行政工作，最好的只完成了 28%
seo-title: 姚巍然：30 种 AI 智能体做医疗行政工作，最好的只完成 28%（χ-Bench）
description: 姚巍然（Weiran Yao）介绍 χ-Bench（NeurIPS 2026）：30 种智能体与模型组合做医疗行政工作，最好的完成了 28.0% 的任务，同一任务三次都成功的比例没有一个超过 20%。
permalink: /zh/chi-bench/
lang: zh-CN
article-schema: true
date: 2026-12-29
photo-alt: 姚巍然（Weiran Yao），ACTAVA 联合创始人兼首席技术官
---

<a class="profile-portrait" href="/zh/">
  <img src="/images/weiran-yao.jpg" width="1200" height="1200" alt="姚巍然（Weiran Yao），ACTAVA 联合创始人兼首席技术官">
  作者：姚巍然
</a>

我是[姚巍然（Weiran Yao）](/zh/)，ACTAVA 联合创始人兼 CTO，卡内基梅隆大学博士，之前在 Salesforce AI Research 做大动作模型和智能体。

这篇文章介绍我们团队的智能体基准 χ-Bench（NeurIPS 2026），以及它告诉我们的一件事：智能体在演示里表现很好，但离独立完成一项完整的工作还有很远。

## 我们测了什么

χ-Bench 覆盖三类医疗行政工作：医院一侧的事前授权（prior authorization）、保险一侧的医疗使用审核（utilization management），以及护理管理（care management）。

每个任务会给智能体一个临床案例，把它放进一个包含 20 个医疗应用的模拟环境。智能体可以调用 87 个 MCP 工具，还要遵守一本由 1290 多份文档组成的操作手册。只有把案例推进到最终状态，才有可能算完成，答对中间某一步不算。

## 结果

我们测试了 30 种智能体框架与模型的组合：

- 最好的组合完成了 28.0% 的任务。
- 按更严格的 pass³ 标准（同一任务三次都要成功），没有一个组合超过 20%。
- 把所有任务放在同一个会话里连续执行，成绩降到 3.8%。

对企业来说，第二个数字可能比第一个更重要。一个今天做对、明天做错的系统，很难交给它独立负责一项工作。

## 难在哪里

**规则太多。** 每个决定都要有医疗、保险和运营政策作依据，智能体得先找到正确的那一条，再正确地使用它。

**角色会切换。** 一个任务里，智能体要先后扮演不同角色，并在角色之间交接信息。

**很多步骤是对话。** 例如医生之间的同行评议、联系患者，都需要多轮沟通，而且说错了往往无法撤回。

## 这说明什么

我不认为这个结果说明智能体没有用。它说明的是，在把工作交给智能体之前，应该先在接近真实的环境里测试它，并且要重复测试。

我们的推测是，金融、保险等规则密集、需要多角色配合、操作难以撤回的行业，也会出现类似的差距。这一点还需要更多实验验证。

论文、代码和数据都已公开：

- 论文：[arXiv 2605.16679](https://arxiv.org/abs/2605.16679)、[NeurIPS 2026 页面](https://neurips.cc/virtual/2026/poster/139361)、[项目介绍](/papers/chi-bench)
- 代码：[GitHub](https://github.com/actava-ai/chi-bench)
- 数据：[Hugging Face](https://huggingface.co/datasets/actava/chi-bench)
