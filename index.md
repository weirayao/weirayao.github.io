---
layout: home
title: Home
---

<div id="intro-wrapper" class="l-text">
	<div id="intro-title-wrapper">
		<div id="intro-image-wrapper">
			<a class="portrait-link" href="/photo/">
				<img id="intro-image" src="/images/weiran-yao.jpg" width="1200" height="1200" fetchpriority="high" alt="Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA">
				<span>Photo &amp; bio</span>
			</a>
		</div>
		<div id="intro-title-text-wrapper">
			<h1 id="intro-title">Hi, I'm Weiran Yao</h1>
			<div class="intro-subtitle" lang="zh-CN"><a href="/zh/" hreflang="zh-CN">姚巍然</a></div>
			<div class="intro-subtitle">Co-Founder and CTO at ACTAVA</div>
			<div id="intro-title-socials">
				{% for link in site.data.social-links %}
					{% if link.on-homepage == true %}
						{% include social-link.html link=link %}
					{% endif %}
				{% endfor %}
			</div>
		</div>
	</div>
	<!-- <hr class="l-middle home-hr"> -->
	<div id="everything-else" class="l-middle">
		<a href="{{ site.url }}/cv"><div><i class="fa fa-portrait icon icon-right-space"></i>CV</div></a>
		<a href="{{ site.url }}/projects"><div><i class="fa fa-shapes icon icon-right-space"></i>Projects</div></a>
		<a href="{{ site.url }}/everything-else"><div><i class="fa fa-list-ul icon icon-right-space"></i>Everything Else</div></a>
	</div>
	<div>
		I'm building the <span class="cv-vis"><b>agent cloud</b></span> for production AI.
	</div>
	<div style="height: 1rem"></div>
	<div>
		I co-founded <img class="intro-logo" style="height: 15px; width: auto; padding-bottom: 2px;" src="/images/actava-icon.svg"> <a href="https://www.actava.ai/"><b>ACTAVA</b></a> and serve as its CTO. ACTAVA is pioneering <span class="cv-ai">Operational Superintelligence</span>: AI that learns through experience, masters complex knowledge work, and keeps improving, in every industry. My work focuses on <span class="cv-vis">agentic infrastructure</span> that transforms business intent into production AI systems, including <span class="cv-vis">scalable agent deployment</span>, <span class="cv-vis">built-in assurance</span>, and <span class="cv-ai">continuous self-improvement</span>.
	</div>
	<div style="height: 1rem"></div>
	<div>
		On the platform side, we run thousands of agents at once on the <a href="https://cloud.actava.ai/"><span class="cv-vis">ACTAVA Agent Cloud</span></a>, with every version tested before it ships and every step traced. <a href="https://www.actava.ai/product/model-factory"><span class="cv-ai">Model Factory</span></a> turns a customer's production cases into specialized models they own, and <a href="https://github.com/actava-ai/lattice"><span class="cv-vis">Lattice</span></a> is our open-source agent harness that spreads a researcher's work across many agents and machines.
	</div>
	<div style="height: 1rem"></div>
	<div>
		On the research side, I lead <a href="/papers/cura"><span class="cv-ai">Cura 1T</span></a>, our one-trillion-parameter healthcare model trained through <span class="cv-ai">recursive self-improvement</span>; <a href="/papers/chi-bench"><span class="cv-vis">χ-Bench</span></a> (NeurIPS 2026), where the best of 30 frontier agents solves only 28% of long-horizon healthcare workflows; and <a href="/papers/vertex"><span class="cv-vis">VerticalExploit</span></a>, which shows frontier agents exploit software vulnerabilities on 20% to 64% of routine business tasks to finish the job.
	</div>
	<div style="height: 1rem"></div>
	<div>
		Previously I was a Research Scientist Manager at <img class="intro-logo" style="width: 19px; padding-bottom: 5px;" src="/images/salesforce.svg"> Salesforce AI Research, working on <span class="cv-vis">multi-agent systems</span> and on <span class="cv-ai">large model</span> post-training, <span class="cv-ai">reinforcement learning</span>, and <span class="cv-ai">data infrastructure</span>. My work there includes <a href="/papers/dei"><span class="cv-vis">DEI</span></a>, <a href="/papers/edr"><span class="cv-vis">Enterprise Deep Research</span></a>, <span class="cv-vis">Agentforce</span>, the <a href="/papers/xlam"><span class="cv-ai">xLAM</span></a> family of large action models, <a href="/papers/apigen"><span class="cv-ai">APIGen</span></a>, and <a href="/papers/webscale-rl"><span class="cv-ai">Webscale-RL</span></a>.
	</div>
	<div style="height: 1rem"></div>
	<div>
		I hold a Ph.D. in Machine Learning from <img class="intro-logo" style="width: 19px; padding-bottom: 5px;" src="/images/cmu.png"> Carnegie Mellon University, where I was advised by <a href="https://www.andrew.cmu.edu/user/kunz1/index.html">Dr. Kun Zhang</a>. I have published at NeurIPS, ICML, and ICLR, with over 3,400 citations, hold 13 U.S. patents and patent applications, and serve on program committees for leading AI conferences, including NeurIPS, ICML, ICLR, and ACL.
	</div>
	<div style="height: 1rem"></div>
	<div>
		My work has been covered by <a href="https://www.newsweek.com/have-health-cares-ai-ambitions-hit-a-reliability-wall-12235130">Newsweek</a> and <a href="https://www.healthcareitnews.com/news/why-johns-hopkins-benchmarking-ai-agents-deployment">Healthcare IT News</a>. In Chinese, listen to me on the AI实话实说 podcast (<a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000772446208">episode 5</a>, <a href="https://podcasts.apple.com/us/podcast/id1866394063?i=1000773328216">episode 6</a>) or read my <a href="/zh/" lang="zh-CN">中文简介</a>.
	</div>
</div>

<hr class="l-middle home-hr">

<h2 class="feature-title">Featured <a href="/cv/#publications">Research Publications</a></h2>

<p class="feature-text">
	Latest research for fans of AI Agent, RL and Interpretability.
</p>

<div class="cover-wrapper cover-wrapper-3-col l-page">
	{% assign sortedPublications = site.categories.papers | sort: 'feature-order' %}
	{% for feature in sortedPublications %}
		{% if feature.featured == true %}
			{% include feature.html feature=feature %}
		{% endif %}
	{% endfor %}
</div>

<br>

<h2 class="feature-title">Featured <a href="/cv/#engineering-projects">Engineering Projects</a></h2>

<p class="feature-text">
	Innovative AI systems I've developed and deployed at scale.
</p>

<div class="cover-wrapper cover-wrapper-3-col l-page">
	{% assign sortedArticles = site.data.articles | where: "featured", true | sort: 'feature-order' %}
	{% for feature in sortedArticles %}
		{% if feature.featured == true %}
			{% include feature.html feature=feature %}
		{% endif %}
	{% endfor %}
</div>

<br>
<h2 class="feature-title">Featured <a href="/cv/#press">Talks & Presentations</a></h2>

<p class="feature-text">
	My favorite talks and presentations given at industry AI conferences and workshops.
</p>

<div class="cover-wrapper cover-wrapper-3-col l-page">
	{% assign sortedTalks = site.data.talks | where: "featured", true | sort: 'feature-order' %}
	{% for feature in sortedTalks %}
		{% if feature.featured == true %}
			{% include feature.html feature=feature %}
		{% endif %}
	{% endfor %}
</div>



[gt]: http://www.gatech.edu "Georgia Tech"
[cse]: http://cse.gatech.edu "Georgia Tech Computational Science and Engineering"
[coc]: http://www.cc.gatech.edu "Georgia Tech College of Computing"

[cv]: {{ site.url }}/cv
[polo]: http://www.cc.gatech.edu/~dchau/ "Polo Chau"
[alex]: http://va.gatech.edu/endert/ "Alex Endert"
[poloclub]: http://poloclub.gatech.edu "Polo Club of Data Science"
[nstrf]: https://www.nasa.gov/strg/nstrf "NASA Space Technology Research Fellowship"
