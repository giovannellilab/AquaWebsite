---
layout: default
visual_mode: exploration
title: Dispatches
permalink: /dispatches/
description: Dispatches from the AQUA hydrogen frontier.
---

<section class="page-hero page-hero--news">
  <p class="eyebrow">Dispatches</p>
  <h1>Dispatches from the Hydrogen Frontier</h1>
  <p>
    Stories from the field, essays on the science behind AQUA, and updates on our research. Some dispatches are written for anyone curious about life and planets; others explore scientific questions and methods in greater depth. This is where we share the reasoning, observations and uncertainties behind the project.
  </p>
  {% include page-feature.html %}
</section>

{% assign dispatch_items = site.dispatches | default: empty | sort: "date" | reverse %}

<section class="dispatch-grid" aria-label="All AQUA dispatches">
  {% for dispatch in dispatch_items %}
    {% include dispatch-card.html dispatch=dispatch %}
  {% endfor %}
</section>
