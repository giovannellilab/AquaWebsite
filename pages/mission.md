---
layout: default
visual_mode: vision
title: Mission
permalink: /mission/
description: AQUA mission placeholder.
---

<section class="page-hero page-hero--vision">
  <div class="vision-copy">
  <p class="eyebrow">Mission</p>
  <h1>Microbes, hydrogen, planets, water.</h1>
  <p>TODO: Add the confirmed AQUA mission statement.</p>
  </div>
  {% if page.hero_image and page.hero_image != '' %}
    {% include page-feature.html %}
  {% else %}
    <figure class="vision-motif"><img src="{{ '/assets/img/posters/planet-water.svg' | relative_url }}" alt="Conceptual poster of a water world and a rocky shoreline."></figure>
  {% endif %}
</section>

