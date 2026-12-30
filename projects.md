---
layout: page
title: Projects
permalink: projects/
---

<p><a href="#research">Research papers</a> · <a href="#engineering">Engineering projects</a></p>

## Research

<div class="project-list">
    {% assign years = site.categories.papers | group_by: 'year' | sort: 'name' | reverse %}
    {% for year in years %}
      {% for project in year.items %}
        {% include project.html project=project %}
      {% endfor %}
    {% endfor %}
</div>

## Engineering

<div class="project-list">
    {% assign sortedArticles = site.data.articles | where: "featured", true %}
    {% for feature in sortedArticles %}
        {% include project.html project=feature %}
    {% endfor %}
</div>
