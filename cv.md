---
layout: cv
title: CV
permalink: cv/
description: "Resume and CV of Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA: roles, publications, talks, press, and patents. Download the one-page resume or two-page CV."
---

<h1 id="cv-title">Curriculum vitae</h1>

<p id="cv-subtitle">Weiran Yao (<span lang="zh-CN">姚巍然</span>), Co-Founder and CTO at ACTAVA</p>

<div class="buttons">
  <a class="button is-main" href="/resume.pdf">Resume <span>PDF, 1 page</span></a>
  <a class="button" href="/cv.pdf">CV <span>PDF, 2 pages</span></a>
</div>

<div class="cv-intro">This page has more detail than either PDF, including talks, press, and mentoring. There is also a <a href="/photo/">photo and short bio</a>, in English and <a href="/zh/photo/" lang="zh-CN" hreflang="zh-CN">中文</a>.</div>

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


## Publications

### Selected

{% assign selectedBoolForBibtex = true %}

{% assign selected = site.categories.papers | where: 'selected', true %}
{% for pub in selected %}
{% include cv/publication.html pub=pub %}
{% endfor %}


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





## Talks & Podcasts

{% assign talktitles = site.data.talks | group_by:"title" %}
{% for title in talktitles %}
{% include cv/talk.html talk=title %}
{% endfor %}

## Press

{% for press in site.data.press %}
{% include cv/press.html press=press %}
{% endfor %}


## Mentoring

{::nomarkdown}
{% for mentee in site.data.mentoring %}
{% include cv/mentee.html mentee=mentee %}
{% endfor %}
{:/}







[cv]: {{ site.url }}/cv.pdf "My CV."
