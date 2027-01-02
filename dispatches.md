---
layout: default
visual_mode: exploration
title: Dispatches
permalink: /dispatches/
description: Dispatches from the AQUA hydrogen frontier.
editorial_magazine: true
---
<section class="magazine-masthead">
  <p class="eyebrow">The AQUA magazine</p>
  <h1>Dispatches from the<br><em>Hydrogen Frontier.</em></h1>
  <p>Stories from the field, essays on the science behind AQUA, and updates on our research. From accessible explanations to technical explorations of the hidden biosphere.</p>
</section>
{% assign dispatch_items = site.dispatches | sort: "date" | reverse %}
{% assign featured = dispatch_items | where: "featured", true | first %}
{% unless featured %}{% assign featured = dispatch_items | first %}{% endunless %}
<nav class="magazine-filters" aria-label="Dispatch categories">
  <button type="button" data-dispatch-filter="all" aria-pressed="true">All</button>
  {% for category in site.data.dispatch_categories %}
  <button type="button" data-dispatch-filter="{{ category | escape }}" aria-pressed="false">{{ category }}</button>
  {% endfor %}
</nav>
<div class="magazine-feed" data-dispatch-feed>
{% if featured %}
  <article class="magazine-feature" data-dispatch-category="{{ featured.category | escape }}">
    <div class="magazine-feature__media"><a class="magazine-feature__image" href="{{ featured.url | relative_url }}">{% if featured.image %}<img src="{{ featured.image | relative_url }}" alt="{{ featured.image_alt | escape }}">{% endif %}</a>{% if featured.image_credit %}<p class="photo-credit magazine-photo-credit">{{ featured.image_credit | escape }}</p>{% endif %}</div>
    <div class="magazine-feature__copy">
      <p class="eyebrow">{{ featured.category }}</p>
      <h2><a href="{{ featured.url | relative_url }}">{{ featured.title }}</a></h2>
      <p>{{ featured.summary }}</p>
      <p class="magazine-byline">{{ featured.author | default: "AQUA" }} <span>·</span> <time datetime="{{ featured.date | date_to_xmlschema }}">{{ featured.date | date: "%-d %B %Y" }}</time></p>
      <a class="magazine-read" href="{{ featured.url | relative_url }}">Read the dispatch →</a>
    </div>
  </article>
{% endif %}
<section class="magazine-latest" aria-labelledby="latest-stories">
  <h2 id="latest-stories">Latest stories</h2>
  <div class="magazine-grid">
  {% for dispatch in dispatch_items %}
    {% if dispatch.url != featured.url %}
      {% include magazine-story.html dispatch=dispatch %}
    {% endif %}
  {% endfor %}
  </div>
</section>
<p class="magazine-empty" hidden data-dispatch-empty>No dispatches in this category yet.</p>
</div>
<details class="magazine-archive">
  <summary>Chronological archive</summary>
  <ol>{% for dispatch in dispatch_items %}<li><time datetime="{{ dispatch.date | date_to_xmlschema }}">{{ dispatch.date | date: "%-d %b %Y" }}</time> <a href="{{ dispatch.url | relative_url }}">{{ dispatch.title }}</a></li>{% endfor %}</ol>
</details>
<script defer src="{{ '/assets/js/dispatches.js' | relative_url }}"></script>
