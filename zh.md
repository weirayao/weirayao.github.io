---
layout: home
title: 姚巍然（Weiran Yao）
seo-title: 姚巍然（Weiran Yao）- ACTAVA 联合创始人兼 CTO
description: 姚巍然（Weiran Yao），ACTAVA 联合创始人兼 CTO，卡内基梅隆大学机器学习博士。带队开发了面向 AI for Science 的开源智能体框架 Lattice、万亿参数医疗模型 Cura 1T 和智能体评测基准 χ-Bench。
permalink: zh/
lang: zh-CN
photo-alt: 姚巍然（Weiran Yao），ACTAVA 联合创始人兼首席技术官
person-schema: true
---

{% assign lattice = site.data.articles | where: 'id', 'lattice' | first %}
{% capture bio %}
<p>我是 <a href="https://www.actava.ai/">ACTAVA</a> 联合创始人兼 CTO。我带队开发了 {% include mention.html id="lattice" %}，一套面向 AI for Science 的开源智能体框架。它让上千个智能体并行探索同一个科学问题的不同解法。</p>
<p>我还带队开发了万亿参数医疗模型 {% include mention.html id="cura" %}。发布时，它在六项医疗评测中拿到了五项第一。</p>
<p>我们用 {% include mention.html id="chi-bench" %} 测了 30 套系统，最好的也只完成了 28% 的医疗任务。做 {% include mention.html id="vertex" %} 时，我们还发现智能体常利用软件漏洞完成任务，却很少告诉用户。</p>
<p>此前，我在 Salesforce AI Research 负责大模型后训练，参与研发了 {% include mention.html id="xlam" %}、{% include mention.html id="edr" %} 和 {% include mention.html id="agentlite" %}。我在卡内基梅隆大学读机器学习博士，师从<a href="https://www.andrew.cmu.edu/user/kunz1/index.html">张坤教授</a>，研究因果表征学习。</p>
{% endcapture %}
{% include home/intro.html bio=bio %}

<section aria-labelledby="projects">
  <h2 id="projects">其他工作</h2>
  <ul>
    <li>在一次 <a href="{{ lattice.blog }}">Lattice 实验</a>里，60 个智能体分六轮改进了 Qwen3-1.7B，使它在新数学题上的准确率提高了 3.7 个百分点。</li>
    <li>在 Salesforce，我参与开发的 <a href="{% include paper-url.html id='dei' %}">DEI</a> 解决了 SWE-bench Lite 上 55% 的问题。我也参与了 Agentforce 的研发。</li>
    <li>我和合作者用 <a href="{% include paper-url.html id='apigen' %}">APIGen</a>&nbsp;{% include impact.html id="apigen" %} 生成了 6 万条工具调用样本，用 <a href="{% include paper-url.html id='webscale-rl' %}">Webscale-RL</a> 生成了 120 万条强化学习训练样本。</li>
    <li>读博期间，我和合作者提出了 <a href="{% include paper-url.html id='leap' %}">LEAP</a>（{% include impact.html id="leap" %}），从时间序列中识别隐藏变量及其因果关系。</li>
  </ul>
  <p class="more-work"><a href="/cv/#publications">全部论文</a> · <a href="/projects/#engineering">工程项目</a> · <a href="/cv/#talks--podcasts">演讲</a> · <a href="/cv/#press">媒体报道</a>（英文）</p>
</section>

<section aria-labelledby="interviews">
  <h2 id="interviews">中文访谈</h2>
  <ul>
    <li><a href="https://finance.sina.com.cn/cj/2026-05-29/doc-inhzpspr9523949.shtml">CHI Bench 揭开医疗 Agent 最大短板</a>（Z Potentials）</li>
    <li><a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000772446208">从 Salesforce 出走，做 Cursor for Healthcare</a>（AI 实话实说，第 5 期）</li>
    <li><a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000773328216">医疗 Agent 能替真人干活吗？</a>（AI 实话实说，第 6 期）</li>
  </ul>
</section>
