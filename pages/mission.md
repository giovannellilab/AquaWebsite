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
    <div class="vision-motif" aria-hidden="true"><div class="planet"></div><div class="moon moon--yellow"></div><div class="ocean"></div></div>
  {% endif %}
</section>
