---
layout: default
visual_mode: vision
title: Hypothesis
permalink: /science/
description: The scientific basis for AQUA's work on microbial hydrogen oxidation, hydrogen escape, and planetary water loss.
---

<link rel="stylesheet" href="{{ '/assets/css/science-figures.css' | relative_url }}">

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

<section class="figure-block figure-block--hypothesis"><div class="figure-title"><p class="eyebrow">The mechanism</p><h2>Two hypothetical worlds.</h2><p>Could microbial consumption of geological hydrogen reduce the amount that reaches the atmosphere and ultimately escapes to space?</p></div><figure class="science-plate "><a href="{{ '/assets/img/science/life-comparison.webp' | relative_url }}" target="_blank" rel="noopener" aria-label="Open full-size diagram"><img src="{{ '/assets/img/science/life-comparison.webp' | relative_url }}" alt="Conceptual comparison of hydrogen escape without life and with hydrogen-metabolising life; upward arrows indicate hydrogen transport and the microbial inset indicates possible metabolic transformations." width="2048" height="1522" loading="lazy" decoding="async"><div class="comparison-mobile"><div><img src="{{ '/assets/img/science/life-comparison.webp' | relative_url }}" alt="Without life panel of original comparison" width="2048" height="1522" loading="lazy" decoding="async"></div><div><img src="{{ '/assets/img/science/life-comparison.webp' | relative_url }}" alt="With life panel of original comparison" width="2048" height="1522" loading="lazy" decoding="async"></div></div></a><figcaption>Original ERC interview schematic illustrating the hypothesis. Arrow counts and sizes are qualitative, not flux estimates. The two sides illustrate possible pathways, not a controlled comparison of identical planets. Microbial oxidation diverts hydrogen into water and other products; reduced escape is the outcome to be tested. Marker 5 denotes hydrothermal systems. The inset shows possible metabolic products, not balanced reactions: iron reduction produces Fe(II), and hydrogenotrophic methanogenesis uses CO₂. Select to enlarge.</figcaption></figure></section>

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
