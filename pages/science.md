---
layout: default
visual_mode: vision
title: Science
permalink: /science/
description: The scientific basis for AQUA's work on microbial hydrogen oxidation, hydrogen escape, and planetary water loss.
---

<section class="page-hero page-hero--vision">
  <div class="vision-copy">
  <p class="eyebrow">Science</p>
  <h1>Could life help planets retain water?</h1>
  <p>
    AQUA tests whether microbes that consume hydrogen can influence the long-term fate of planetary water.
  </p>
  </div>
  {% if page.hero_image and page.hero_image != '' %}
    {% include page-feature.html %}
  {% else %}
    <figure class="vision-motif"><img src="{{ '/assets/img/posters/escape.svg' | relative_url }}" alt="Conceptual poster illustration of hydrogen escaping above a water world."></figure>
  {% endif %}
</section>

<section class="content-grid">
  <article>
    <h2>The problem</h2>
    <p>
      Water-bearing planets can lose hydrogen to space, especially when hydrogen
      is produced or liberated near the surface and transported upward. Over
      geological timescales, hydrogen escape can contribute to irreversible water
      loss.
    </p>
  </article>
  <article>
    <h2>The microbial question</h2>
    <p>
      Hydrogen-oxidizing microbes use molecular hydrogen as an electron donor.
      AQUA asks whether that metabolism changes hydrogen availability, redox
      gradients, and the boundary conditions that matter for atmospheric escape.
    </p>
  </article>
  <article>
    <h2>The planetary stakes</h2>
    <p>
      Habitability depends on coupled physical, chemical, geological and biological processes. AQUA asks whether the biological hydrogen cycle has helped shape Earth's water inventory over geological time.
    </p>
  </article>
</section>

<section class="callout">
  <h2>The AQUA hypothesis</h2>
  <p>“AQUA hypothesises that biological hydrogen oxidation is one of the major processes preventing planetary water loss and that it played a key role during Earth's evolutionary history.”</p>
  <p class="eyebrow">ERC AQUA grant agreement · 101229475</p>
  <p><a href="{{ '/approach/' | relative_url }}">How we will test the hypothesis</a></p>
</section>

