---
layout: home
title: Home
---
<a class="intro-photo" href="/photo/"><img src="/images/weiran-yao.jpg" width="1200" height="1200" fetchpriority="high" alt="Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA"></a>

<h1>Weiran Yao <span lang="zh-CN">姚巍然</span></h1>

<p>I am co-founder and CTO of <a href="https://www.actava.ai/">ACTAVA</a>, where we are building the agent cloud for production AI. I work on multi-agent systems, post-training, and benchmarks for long-horizon agents.</p>

<p>Before that I was at Salesforce AI Research, working on multi-agent systems and leading the post-training team. I did my Ph.D. in Machine Learning at Carnegie Mellon University with <a href="https://www.andrew.cmu.edu/user/kunz1/index.html">Kun Zhang</a>.</p>

<p class="profile-links"><a href="/resume.pdf">Resume</a> <a href="/cv.pdf">CV</a> <a href="https://scholar.google.com/citations?user=rr_leUAAAAAJ">Scholar</a> <a href="https://github.com/weirayao">GitHub</a> <a href="https://www.linkedin.com/in/weiranyao">LinkedIn</a> <a href="https://x.com/iscreamnearby">Twitter</a> <a href="mailto:weirayao@gmail.com">Email</a> <a href="/zh/" lang="zh-CN" hreflang="zh-CN">中文</a></p>

<h2 id="projects">Projects</h2>
<ul class="papers">
<li><a href="https://www.actava.ai/">ACTAVA: The Agent Cloud for Production AI</a> <span>2026 – now</span></li>
{% for entry in site.data.home %}{% assign link = "papers/" | append: entry.id %}{% for pub in site.categories.papers %}{% if pub.permalink == link %}<li><a href="{{ pub.url }}">{{ entry.name }}</a> <span>{{ pub.venue-shorthand | replace: " Workshop", "" }} {{ pub.year }}{% if pub.venue-shorthand contains "Workshop" %} workshop{% endif %}</span></li>
{% endif %}{% endfor %}{% endfor %}<li><a href="/cv/#publications">All papers, talks, and press</a></li>
</ul>
