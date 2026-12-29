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
  <h1>Hydrogen escape is a planetary habit. Biology may interrupt it.</h1>
  <p>
    AQUA connects microbial hydrogen oxidation with atmospheric hydrogen escape
    and the long-term fate of planetary water. Small metabolisms, large budgets.
    Deep time remains rude.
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
      Habitability is not a slogan. It is the result of coupled physical,
      chemical, geological, and biological processes. AQUA studies one coupling
      that is easy to miss if planets are treated as diagrams with labels.
    </p>
  </article>
</section>

<section class="callout">
  <h2>TODO: Methods</h2>
  <p>
    Add project-specific methods: field sites, laboratory incubations, gas flux
    measurements, microbial community analyses, geochemical modelling,
    atmospheric escape modelling, and cross-scale integration.
  </p>
</section>

