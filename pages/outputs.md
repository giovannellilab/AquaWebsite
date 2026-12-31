---
layout: default
title: Outputs
permalink: /outputs/
description: Publications, data, talks, and project outputs from AQUA.
editorial_catalogue: true
---
<section class="catalogue-masthead">
  <p class="eyebrow">Outputs</p>
  <h1>Science, data<br>and tools.</h1>
  <p>The research catalogue brings together AQUA publications, datasets, analytical protocols and software, alongside established resources from related Giovannelli Lab research.</p>
</section>
<nav class="catalogue-index" aria-label="Output categories">
  {% for group in site.data.outputs %}
  <a href="#{{ group.id }}">{{ group.title }}</a>
  {% endfor %}
</nav>
<div class="research-catalogue">
{% for group in site.data.outputs %}
<section class="catalogue-section" id="{{ group.id }}">
  <header><h2>{{ group.title }}</h2><p>{{ group.description }}</p></header>
  {% if group.items.size > 0 %}
  <ul class="catalogue-rows">
    {% for item in group.items %}
    <li class="catalogue-row{% unless item.icon %} catalogue-row--plain{% endunless %}">
      {% if item.icon %}<div class="catalogue-icon"><img src="{{ item.icon | relative_url }}" alt="" loading="lazy"></div>{% endif %}
      <div class="catalogue-copy">
        <p class="eyebrow">{{ item.type }}</p>
        <h3>{{ item.title }}</h3>
        {% if item.authors %}<p class="catalogue-citation">{{ item.authors }}{% if item.year %} ({{ item.year }}){% endif %}{% if item.venue %}. {{ item.venue }}{% endif %}</p>{% endif %}
        {% if item.description %}<p>{{ item.description }}</p>{% endif %}
        <dl class="catalogue-links">
          {% for link in item.links %}<div><dt>{{ link.label }}</dt><dd><a href="{{ link.url | escape }}">{{ link.url | escape }}</a></dd></div>{% endfor %}
        </dl>
      </div>
    </li>
    {% endfor %}
  </ul>
  {% else %}<p class="catalogue-empty">{{ group.empty }}</p>{% endif %}
</section>
{% endfor %}
<p class="catalogue-note">Explore the <a href="https://github.com/giovannellilab">Giovannelli Lab on GitHub</a> and the <a href="https://www.donatogiovannelli.com/">laboratory website</a> for related research. Consult individual repositories for citation, licensing and reuse information.</p>
</div>
