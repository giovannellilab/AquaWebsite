---
layout: default
visual_mode: vision
title: Mission
permalink: /mission/
description: Investigating the role of life in planetary water retention and the coevolution of life and Earth.
---

<section class="page-hero page-hero--vision">
  <div class="vision-copy">
  <p class="eyebrow">Mission</p>
  <h1>Life as a planetary force.</h1>
  <p>Our mission is to investigate how life might have contributed to planetary water retention, and to understand how life and Earth have coevolved over geological time.</p>
  </div>
  {% if page.hero_image and page.hero_image != '' %}
    {% include page-feature.html %}
  {% else %}
    <figure class="vision-motif"><img src="{{ '/assets/img/posters/planet-water.svg' | relative_url }}" alt="Conceptual poster of a water world and a rocky shoreline."></figure>
  {% endif %}
</section>

