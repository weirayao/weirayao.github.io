---
layout: home
title: Home
---
<div class="world" id="world">
<section class="side">
<a class="intro-photo" href="/photo/"><img src="/images/weiran-yao.jpg" width="1200" height="1200" fetchpriority="high" alt="Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA"></a>

<h1>Weiran Yao <span lang="zh-CN">姚巍然</span></h1>

<p>I am co-founder and CTO of <a href="https://www.actava.ai/">ACTAVA</a>, where we are building the agent cloud for production AI. I work on multi-agent systems, post-training, and benchmarks for long-horizon agents.</p>

<p>Before that I was at Salesforce AI Research, working on multi-agent systems and leading the post-training team. I did my Ph.D. in Machine Learning at Carnegie Mellon University with <a href="https://www.andrew.cmu.edu/user/kunz1/index.html">Kun Zhang</a>.</p>

<p class="profile-links"><a href="/resume.pdf">Resume</a> <a href="/cv.pdf">CV</a> <a href="https://scholar.google.com/citations?user=rr_leUAAAAAJ">Scholar</a> <a href="https://github.com/weirayao">GitHub</a> <a href="https://www.linkedin.com/in/weiranyao">LinkedIn</a> <a href="https://x.com/iscreamnearby">Twitter</a> <a href="mailto:weirayao@gmail.com">Email</a> <a href="/zh/" lang="zh-CN" hreflang="zh-CN">中文</a></p>

<h2>News</h2>
<ul class="news">
{% for n in site.data.home.news %}<li><span>{{ n.date }}</span><div>{{ n.text }}</div></li>
{% endfor %}</ul>
<p><a href="/cv/#publications">All papers, talks, and press</a></p>
</section>
<div class="boards" id="projects">
{% for board in site.data.home.boards %}<section class="board {{ board.key }}">
<h2>{{ board.name }}</h2>
<div class="pieces">
{% for item in board.items %}{% if item.url %}<a class="piece" href="{{ item.url }}" draggable="false"><img src="{{ item.image }}" alt="" draggable="false"><b>{{ item.name }}</b> <span>{{ item.note }}</span></a>
{% else %}{% assign link = "papers/" | append: item.id %}{% for pub in site.categories.papers %}{% if pub.permalink == link %}<a class="piece" href="{{ pub.url }}" draggable="false"><img src="/images/thumbs/{{ item.id }}.jpg" alt="" draggable="false"><b>{{ item.name }}</b> <span>{% if pub.venue-shorthand contains "Workshop" %}{{ pub.venue-shorthand | replace: " Workshop", "" }} {{ pub.year }} workshop{% else %}{{ pub.venue-shorthand }} {{ pub.year }}{% endif %}</span></a>
{% endif %}{% endfor %}{% endif %}{% endfor %}</div>
</section>
{% endfor %}</div>
</div>
