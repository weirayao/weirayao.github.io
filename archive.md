---
layout: page
title: Archive
permalink: archive/
---

Research papers and engineering projects by year.

<div>
{% assign postsByYear = site.posts | group_by_exp:"post", "post.date | date: '%Y'" %}
{% for year in postsByYear %}
  <h2>{{ year.name }}</h2>
    <ul>
      {% for post in year.items %}
        <li><a href="{{ post.redirect_to | default: post.url | escape }}">{{ post.title }}</a></li>
      {% endfor %}
    </ul>
{% endfor %}
</div>
