---
layout: cv
title: CV
permalink: cv/
description: "Resume and CV of Weiran Yao (姚巍然), Co-Founder and CTO of ACTAVA: roles, publications, talks, and press. Download the one-page resume or two-page CV."
---

<h1 id="cv-title">Weiran Yao <span lang="zh-CN">姚巍然</span></h1>

<p id="cv-subtitle">Co-Founder and CTO, ACTAVA</p>

<p class="downloads"><a href="/resume.pdf">Resume {% include icon.html name="external" %}</a> (1 page) <a href="/cv.pdf">CV {% include icon.html name="external" %}</a> (2 pages)</p>

<nav class="cv-index" aria-label="CV sections">
  <a href="#work-experience">Work</a>
  <a href="#education">Education</a>
  <a href="#tech-stack">Skills</a>
  <a href="#publications">Publications</a>
  <a href="#engineering-projects">Projects</a>
  <a href="#talks--podcasts">Talks</a>
  <a href="#press">Press</a>
  <a href="#mentoring">Mentoring</a>
</nav>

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

<h3 id="conference">Conference papers, workshops and preprints</h3>

{% assign conferences = site.categories.papers | where: 'type', 'conference' | group_by: 'year' | sort: 'name' | reverse %}
{% for year in conferences %}
  {% for pub in year.items %}
    {% include cv/publication.html pub=pub %}
  {% endfor %}
{% endfor %}

<h3 id="journal">Journal articles</h3>

{% assign journals = site.categories.papers | where: 'type', 'journal' %}
{% for pub in journals %}
  {% include cv/publication.html pub=pub %}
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
