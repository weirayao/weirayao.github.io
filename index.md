---
layout: home
title: Home
---
<div class="intro">
  <a class="intro-photo" href="/photo/"><img src="/images/weiran-yao.jpg" width="1200" height="1200" fetchpriority="high" alt="Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA"></a>
  <div>
    <h1>Weiran Yao <span lang="zh-CN">(姚巍然)</span></h1>
    <p class="email">Email: <a href="mailto:weirayao@gmail.com">weirayao@gmail.com</a></p>
    <p>I am co-founder and CTO of <img class="logo" src="/images/actava-icon.svg" alt=""> <a href="https://www.actava.ai/">ACTAVA</a>, where we are building the agent cloud for production AI. I work on multi-agent systems, post-training, and benchmarks for long-horizon agents.</p>
    <p>Before that I was at <img class="logo" src="/images/salesforce.svg" alt=""> Salesforce AI Research, where I worked on multi-agent systems and later led the post-training team. I did my Ph.D. in Machine Learning at <img class="logo" src="/images/cmu.png" alt=""> Carnegie Mellon University with <a href="https://www.andrew.cmu.edu/user/kunz1/index.html">Kun Zhang</a>, on causal representation learning.</p>
  </div>
</div>

<p class="profile-links"><a href="/resume.pdf"><b>Resume</b></a> / <a href="/cv.pdf"><b>CV</b></a> / <a href="https://scholar.google.com/citations?user=rr_leUAAAAAJ">Google Scholar</a> / <a href="https://github.com/weirayao">GitHub</a> / <a href="https://www.linkedin.com/in/weiranyao">LinkedIn</a> / <a href="https://x.com/iscreamnearby">Twitter</a> / <a href="/zh/" lang="zh-CN" hreflang="zh-CN">中文</a></p>

<h2>News</h2>
<ul class="news">
{% for n in site.data.home.news %}<li>[<b>{{ n.date }}</b>] {{ n.text }}</li>
{% endfor %}</ul>

<h2 id="publications">Selected publications</h2>
<p>* equal contribution, † corresponding author. The rest are in my <a href="/cv/#publications">full list</a> and on <a href="https://scholar.google.com/citations?user=rr_leUAAAAAJ">Google Scholar</a>.</p>
{% for entry in site.data.home.papers %}{% assign link = "papers/" | append: entry.id %}{% for pub in site.categories.papers %}{% if pub.permalink == link %}{% include paper-row.html %}{% endif %}{% endfor %}{% endfor %}

<h2>Systems</h2>
<ul>
<li><a href="https://www.actava.ai/">ACTAVA Agent Cloud</a>: runs thousands of agents at once, with testing before release and tracing for every step.</li>
<li><a href="https://github.com/actava-ai/lattice">Lattice</a>: open-source harness that spreads one research project across 1,000+ coding agents.</li>
<li><a href="/blog/slack-agents">SlackAgents</a>: agents that work together in Slack.</li>
<li><a href="https://engineering.salesforce.com/codegenie-how-salesforce-leveraged-generative-ai-to-enhance-internal-developer-productivity/">CodeGenie</a>: Salesforce's internal coding agent.</li>
<li><a href="/blog/aiops">AIOps</a>: root cause analysis for cloud incidents.</li>
</ul>

<h2>Talks and podcasts</h2>
<ul>
<li>AI实话实说 podcast, in Chinese: <a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000772446208">episode 5</a> on leaving Salesforce to start a company, and <a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000773328216">episode 6</a> on whether healthcare agents can do real work. 2026.</li>
<li><a href="https://www.salesforce.com/plus/experience/dreamforce_2024/series/the_future_of_ai_at_dreamforce_2024/episode/episode-s1e21?t=1667">Large action models in a multi-agent world</a>, Dreamforce, 2024.</li>
<li><a href="https://www.youtube.com/watch?v=-z22izsRLMM">Diversity Empowers Intelligence</a>, CAMEL-AI workshop, 2024.</li>
</ul>

<h2>Service</h2>
<p>I serve on the program committees of NeurIPS, ICML, ICLR, and ACL. I also hold 13 U.S. patents and patent applications.</p>
