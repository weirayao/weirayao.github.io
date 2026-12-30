---
layout: home
title: Home
---
{% capture bio %}
<p>I’m co-founder and CTO of <a href="https://www.actava.ai/">ACTAVA</a>. I work on AI&nbsp;for&nbsp;Science. We built {% include mention.html id="lattice" %}, an open-source agent harness that lets a swarm of 1,000+ agents explore different solutions in parallel.</p>
<p>I led work on {% include mention.html id="cura" %}, a trillion-parameter model that ranked first on five of six healthcare benchmarks at launch.</p>
<p>I study how agents fail. On {% include mention.html id="chi-bench" %}, the best of 30 systems completed just 28% of the healthcare tasks. In {% include mention.html id="vertex" %}, agents often used software bugs to finish tasks without telling the user.</p>
<p>Previously, I led post-training at Salesforce AI Research. I worked on {% include mention.html id="xlam" %}, {% include mention.html id="edr" %} and {% include mention.html id="agentlite" %}. I did my Ph.D. in machine learning at Carnegie Mellon University with <a href="https://www.andrew.cmu.edu/user/kunz1/index.html">Kun Zhang</a>.</p>
{% endcapture %}
{% include home/intro.html bio=bio %}

<section aria-labelledby="news">
  <h2 id="news">News</h2>
  <ul class="news">
    {% for n in site.data.home.news %}
    <li><time datetime="{{ n.date }}">{{ n.date | append: '-01' | date: '%b %Y' }}</time><span>{{ n.text }}</span></li>
    {% endfor %}
  </ul>
</section>

<section id="projects" aria-labelledby="papers">
  <h2 id="papers">Selected papers</h2>
  {% for item in site.data.home.papers %}
    {% assign pub = site.categories.papers | where: "slug", item.id | first %}
    {% if pub %}{% include home/paper.html %}{% endif %}
  {% endfor %}
  <p class="more-work"><a href="/cv/#publications">All papers</a> · <a href="/projects/#engineering">Engineering projects</a> · <a href="/cv/#talks--podcasts">Talks</a> · <a href="/cv/#press">Press</a></p>
</section>
