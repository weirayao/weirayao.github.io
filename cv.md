---
layout: cv
title: CV
permalink: cv/
jsarr:
- js/scripts.js
---

<h1 id="cv-title"><a href="{{ site.url }}">Weiran Yao (姚巍然)</a></h1>

<p id="cv-subtitle"><i>Co-Founder and CTO, ACTAVA (<span class="cv-vis">Agentic Infrastructure</span> + <span class="cv-ai">Self-Improving AI</span>)</i></p>

<div class="cv-portrait-links"><a href="/photo/">Photo &amp; short bio</a> · <a href="/zh/photo/" lang="zh-CN" hreflang="zh-CN">个人照片与简介</a></div>

<!-- <div id="cv-toc">
<ul class="cv-description">
	<li>Education</li>
	<li>Industry Research</li>
	<li>Academic Research</li>
	<li>Honors and Awards</li>
	<li>Publications</li>
	<li>Talks</li>
	<li>Press</li>
	<li>Teaching</li>
	<li>Mentoring</li>
	<li>Grants and Funding</li>
	<li>Interactive Articles</li>
	<li>Service</li>
	<li>Design</li>
	<li>References</li>
</ul>
</div> -->

<div>
I'm building the <span class="cv-vis">agent cloud</span> for production AI. As Co-Founder and CTO of <a href="https://www.actava.ai/">ACTAVA</a>, I focus on <span class="cv-vis">agentic infrastructure</span> that transforms business intent into production AI systems, including <span class="cv-vis">scalable agent deployment</span>, <span class="cv-vis">built-in assurance</span>, and <span class="cv-ai">continuous self-improvement</span>, and lead <span class="cv-ai">Cura 1T</span>, <span class="cv-vis">χ-Bench</span>, and <span class="cv-vis">VerticalExploit</span>. Previously I was a Research Scientist Manager at Salesforce AI Research, working on <span class="cv-vis">multi-agent systems</span> and on <span class="cv-ai">large model</span> post-training, <span class="cv-ai">reinforcement learning</span>, and <span class="cv-ai">data infrastructure</span>; my work there includes DEI, Enterprise Deep Research, Agentforce, the xLAM family of large action models, APIGen, and Webscale-RL. I hold a Ph.D. in Machine Learning from Carnegie Mellon University, have published at NeurIPS, ICML, and ICLR, with over 3,400 citations, and hold 13 U.S. patents and patent applications.
</div>

<div class="cv-spacer"></div>

<div class="cv-spacer"></div>

<div class="cv-image-links-wrapper">
	<div class="cv-image-links">
		{% for link in site.data.social-links %}
			{% if link.cv-group == 1 %}
				{% include cv-social-link.html link=link %}
			{% endif %}
		{% endfor %}
	</div>
	<div class="cv-image-links">
		{% for link in site.data.social-links %}
			{% if link.cv-group == 2 %}
				{% include cv-social-link.html link=link %}
			{% endif %}
		{% endfor %}
	</div>
</div>

***


## Work Experience

{% for experience in site.data.experiences %}
{% if experience.type == 'industry' %}
{% include cv/experience.html experience=experience %}
{% endif %}
{% endfor %}

{% for experience in site.data.experiences %}
{% if experience.type == 'academic' %}
{% include cv/experience.html experience=experience %}
{% endif %}
{% endfor %}

## Education

{::nomarkdown}
{% for degree in site.data.education %}
{% include cv/degree.html degree=degree %}
{% endfor %}
{:/}


## Tech Stack

{% for skill in site.data.skills %}
{% include cv/skill.html skill=skill %}
{% endfor %}

<!-- ## Honors and Awards

{% for award in site.data.awards %}
{% include cv/award.html award=award %}
{% endfor %} -->

## Publications

### Selected: Latest & Greatest

{% assign selectedBoolForBibtex = true %}

{% assign selected = site.categories.papers | where: 'selected', true %}
{% for pub in selected %}
{% include cv/publication.html pub=pub %}
{% endfor %}

<!-- ### All Publications -->

{% assign selectedBoolForBibtex = false %}

### Conference

{% assign conference = site.categories.papers | where: 'type', "conference" %}
{% for pub in conference %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %}

### Journal

{% assign journal = site.categories.papers | where: 'type', "journal" %}
{% for pub in journal %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %}

## Engineering Projects

{% for article in site.data.articles %}
{% unless article.feature-only %}
{% include cv/article.html article=article %}
{% endunless %}
{% endfor %}

<!-- ### Preprint

{% assign preprint = site.categories.papers | where: 'type', "preprint" %}
{% for pub in preprint %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %} -->

<!-- ### Workshop

{% assign workshop = site.categories.papers | where: 'type', "workshop" %}
{% for pub in workshop %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %}

### Poster

{% assign poster = site.categories.papers | where: 'type', "poster" %}
{% for pub in poster %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %} -->

<!-- ### Demo

{% assign demo = site.categories.papers | where: 'type', "demo" %}
{% for pub in demo %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %} -->

<!-- ### Miscellaneous

{% assign preprint = site.categories.papers | where: 'type', "misc" %}
{% for pub in preprint %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %} -->

## Talks & Podcasts

{% assign talktitles = site.data.talks | group_by:"title" %}
{% for title in talktitles %}
{% include cv/talk.html talk=title %}
{% endfor %}

## Press

{% for press in site.data.press %}
{% include cv/press.html press=press %}
{% endfor %}

<!-- ## Teaching

{% for teach in site.data.teaching %}
{% include cv/teaching.html teach=teach %}
{% endfor %} -->

## Mentoring

{::nomarkdown}
{% for mentee in site.data.mentoring %}
{% include cv/mentee.html mentee=mentee %}
{% endfor %}
{:/}

<!-- ## Grants and Funding

{% for fund in site.data.funding %}
{% include cv/fund.html fund=fund %}
{% endfor %} -->


<!-- ## Service

<div class="cv-service-title"><b>Organizer</b></div>
{% for venue in site.data.organizer %}
{% include cv/venue.html venue=venue %}
{% endfor %}

<div class="cv-service-title"><b>Program Commitee</b></div>
{% for venue in site.data.pc %}
{% include cv/venue.html venue=venue %}
{% endfor %}

<div class="cv-service-title"><b>Reviewer</b></div>
{% for venue in site.data.reviewer %}
{% include cv/venue.html venue=venue %}
{% endfor %}

<div class="cv-service-title"><b>Institutional</b></div>
{% for institution in site.data.institutional %}
{% include cv/institutional.html institution=institution %}
{% endfor %}

<div class="cv-service-title"><b>Member</b></div>
{% for member in site.data.memberships %}
{% include cv/member.html member=member %}
{% endfor %}

## Design

{% for design in site.data.designs %}
{% include cv/design.html design=design %}
{% endfor %} -->

<!-- ## References

{% for reference in site.data.references %}
{% include cv/reference.html reference=reference %}
{% endfor %} -->

<!-- 
## Contact

Weiran Yao  
`weirayao.yao@salesforce.com`  
Salesforce AI Research  
181 Lytton Ave  
Palo Alto, CA 94301
<span style="background: linear-gradient(0deg, #34495e, #3498db); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: block">
—  
USA  
Earth  
Solar System  
Milky Way  
Local Group  
Universe  
</span> -->


[cv]: {{ site.url }}/cv.pdf "My CV."
