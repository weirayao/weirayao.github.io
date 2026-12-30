---
layout: home
title: Home
---
<div class="intro">
  <div>
    <h1>Weiran Yao <span lang="zh-CN">姚巍然</span></h1>
    <p class="profile-links"><a href="/resume.pdf">Resume</a> <a href="/cv.pdf">CV</a> <a href="https://scholar.google.com/citations?user=rr_leUAAAAAJ">Scholar</a> <a href="https://github.com/weirayao">GitHub</a> <a href="https://www.linkedin.com/in/weiranyao">LinkedIn</a> <a href="https://x.com/iscreamnearby">Twitter</a> <a href="mailto:weirayao@gmail.com">Email</a> <a href="/zh/" lang="zh-CN" hreflang="zh-CN">中文</a></p>
  </div>
  <a class="intro-photo" href="/photo/"><img src="/images/weiran-yao.jpg" width="1200" height="1200" fetchpriority="high" alt="Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA"></a>
</div>

<p>I am co-founder and CTO of <a href="https://www.actava.ai/">ACTAVA</a>, where we are building the agent cloud for production AI. I work on multi-agent systems, post-training, and benchmarks for long-horizon agents.</p>

<p>Before that I was at Salesforce AI Research, where I worked on multi-agent systems and later led the post-training team. I did my Ph.D. in Machine Learning at Carnegie Mellon University with <a href="https://www.andrew.cmu.edu/user/kunz1/index.html">Kun Zhang</a>.</p>

<h2>News</h2>
<ul class="news">
{% for n in site.data.home.news %}<li><span>{{ n.date }}</span><div>{{ n.text }}</div></li>
{% endfor %}</ul>

<h2 id="publications">Papers</h2>
{% for entry in site.data.home.papers %}{% assign link = "papers/" | append: entry.id %}{% for pub in site.categories.papers %}{% if pub.permalink == link %}{% include paper-row.html %}{% endif %}{% endfor %}{% endfor %}
<p><a href="/cv/#publications">All papers</a></p>

<h2>Other things</h2>
<ul class="plain">
<li><a href="https://github.com/actava-ai/lattice">Lattice</a>, an open-source harness for running 1,000+ coding agents on one research project</li>
<li><a href="/blog/slack-agents">SlackAgents</a>, agents that work together in Slack</li>
<li><a href="https://www.salesforce.com/plus/experience/dreamforce_2024/series/the_future_of_ai_at_dreamforce_2024/episode/episode-s1e21?t=1667">Dreamforce talk</a> on large action models, 2024</li>
<li>AI实话实说 podcast, in Chinese: <a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000772446208">episode 5</a> and <a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000773328216">episode 6</a></li>
<li>In the press: <a href="https://www.newsweek.com/have-health-cares-ai-ambitions-hit-a-reliability-wall-12235130">Newsweek</a> and <a href="https://www.healthcareitnews.com/news/why-johns-hopkins-benchmarking-ai-agents-deployment">Healthcare IT News</a></li>
</ul>
