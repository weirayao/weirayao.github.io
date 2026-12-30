---
layout: home
title: Home
---
<section class="hero">
  <div class="hero-text">
    <h1>Weiran Yao <span lang="zh-CN">姚巍然</span></h1>
    <p class="hero-role">Co-Founder and CTO at <a href="https://www.actava.ai/">ACTAVA</a></p>
    <p class="hero-lead">I build multi-agent systems, train large models on data drawn from their failures, and design benchmarks that show where frontier agents break.</p>
    <div class="buttons">
      <a class="button is-main" href="/resume.pdf">Resume <span>1 page</span></a>
      <a class="button" href="/cv.pdf">CV <span>2 pages</span></a>
    </div>
    <nav class="links" aria-label="Contact and profiles">
      <a href="mailto:weirayao@gmail.com">Email</a>
      <a href="https://scholar.google.com/citations?user=rr_leUAAAAAJ">Google Scholar</a>
      <a href="https://github.com/weirayao">GitHub</a>
      <a href="https://www.linkedin.com/in/weiranyao">LinkedIn</a>
      <a href="https://x.com/iscreamnearby">X</a>
      <a href="/zh/" lang="zh-CN" hreflang="zh-CN">中文简介</a>
    </nav>
  </div>
  <a class="hero-photo" href="/photo/">
    <img src="/images/weiran-yao.jpg" width="1200" height="1200" fetchpriority="high" alt="Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA">
    <span>Photo and bio</span>
  </a>
</section>

<section class="work" aria-labelledby="work">
  <div class="section-head">
    <h2 id="work">What I've built, and how far it gets</h2>
    <p>Every bar uses the same 0 to 100 scale. Each project is measured on its own benchmark, so compare within a row, not between rows.</p>
  </div>
  {% for group in site.data.work %}
  <div class="group">
    <div class="group-head">
      <h3><a href="{{ group.url }}">{{ group.place }}</a></h3>
      <p>{{ group.role }}</p>
      <p>{{ group.years }}</p>
    </div>
    {% for item in group.items %}
    <article class="item">
      <div class="item-text">
        <h4><a href="{{ item.url }}">{{ item.name }}</a>{% if item.venue %} <span>{{ item.venue }}</span>{% endif %}</h4>
        <p>{{ item.text }}</p>
        <div class="links">{% for l in item.links %}<a href="{{ l.url }}">{{ l.label }}</a>{% endfor %}</div>
      </div>
      <div class="item-result">
        {% for bar in item.bars %}{% include bar.html bar=bar %}{% endfor %}
        {% if item.note %}<p class="note">{{ item.note }}</p>{% endif %}
      </div>
    </article>
    {% endfor %}
  </div>
  {% endfor %}
  <p class="more"><a href="/cv/#publications">See all publications</a></p>
</section>

<section class="about" aria-labelledby="about">
  <h2 id="about">About</h2>
  <div>
    <p>I co-founded <a href="https://www.actava.ai/">ACTAVA</a>, the agent cloud for production AI, and serve as its CTO. We are working toward Operational Superintelligence: AI that learns through experience, masters complex knowledge work, and keeps improving. Before that I led the post-training team at Salesforce AI Research, where I worked on multi-agent systems, Agentforce, and large action models.</p>
    <p>I hold a Ph.D. in Machine Learning from Carnegie Mellon University, advised by <a href="https://www.andrew.cmu.edu/user/kunz1/index.html">Kun Zhang</a>. My papers have over 3,400 citations. I hold 13 U.S. patents and patent applications, and serve on program committees for NeurIPS, ICML, ICLR, and ACL.</p>
    <p>My work has been covered by <a href="https://www.newsweek.com/have-health-cares-ai-ambitions-hit-a-reliability-wall-12235130">Newsweek</a> and <a href="https://www.healthcareitnews.com/news/why-johns-hopkins-benchmarking-ai-agents-deployment">Healthcare IT News</a>. You can watch my talks on <a href="https://www.salesforce.com/plus/experience/dreamforce_2024/series/the_future_of_ai_at_dreamforce_2024/episode/episode-s1e21?t=1667">large action models at Dreamforce</a> and <a href="https://www.youtube.com/watch?v=-z22izsRLMM">DEI at CAMEL-AI</a>, or listen in Chinese on the <span lang="zh-CN">AI实话实说</span> podcast (<a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000772446208">episode 5</a>, <a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000773328216">episode 6</a>). I also write on this <a href="/blog/">blog</a>.</p>
  </div>
</section>
