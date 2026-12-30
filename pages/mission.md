---
layout: default
visual_mode: vision
title: Mission
permalink: /mission/
description: Investigating the role of life in planetary water retention and the coevolution of life and Earth.
---

<link rel="stylesheet" href="{{ '/assets/css/science-figures.css' | relative_url }}">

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

<section class="figure-block figure-block--mission"><div><p class="eyebrow">From the crust to the atmosphere</p><h2>Hydrogen connects life and the planet.</h2><p>Hydrogen is produced by natural processes in rocks, water and the atmosphere, as well as by living organisms. Microbes can also consume it. AQUA investigates whether that biological activity has helped Earth hold on to its water.</p></div><figure class="science-plate "><a href="{{ '/assets/img/science/hydrogen-sources.webp' | relative_url }}" target="_blank" rel="noopener" aria-label="Open full-size diagram"><img src="{{ '/assets/img/science/hydrogen-sources.webp' | relative_url }}" alt="Eight hydrogen-producing processes across the atmosphere, crust and ocean: photolysis, radiolysis, mechanoradicals, serpentinization, hydrothermal, magmatic, thermogenic and biogenic processes." width="2048" height="1523" loading="lazy" decoding="async"></a><figcaption>Major abiotic and biotic hydrogen-producing processes. Original AQUA proposal figure; the numbered labels identify mechanisms, not relative contributions. Select the image to enlarge.</figcaption></figure></section>
