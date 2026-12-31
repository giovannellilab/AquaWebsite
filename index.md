---
layout: default
visual_mode: vision
editorial_magazine: true
title: Home
description: AQUA investigates how microbial hydrogen oxidation modulates hydrogen escape and the long-term fate of planetary water.
---

<section class="hero hero--poster">
  <div class="hero__content">
    <p class="eyebrow">ERC AQUA · Exploring the Hydrogen Frontiers</p>
    <h1><span class="hero__project">AQUA</span><span class="hero__headline">Planets have a<br><em>water <b>problem.</b></em></span></h1>
    <p class="tagline">Could life be part of the solution?</p>
    <div class="hero__actions" aria-label="Featured site sections">
      <a class="button button--primary" href="{{ '/science/' | relative_url }}">Explore the hypothesis</a>
      <a class="button button--ghost" href="{{ '/mission/' | relative_url }}">Discover our mission</a>
    </div>
  </div>
  <div class="hero__visual">
    <img src="{{ '/assets/img/posters/hero-geothermal.webp' | relative_url }}" alt="Retro poster illustration of a field scientist exploring a terrestrial geothermal landscape beneath a symbolic Earth." width="1672" height="941" fetchpriority="high" decoding="async">
  </div>
  <aside class="hero__ribbon">
    <strong>Possibly a bad idea.</strong>
    <span>Definitely worth testing.</span>
  </aside>

  <div class="hero__stats" aria-label="Project framing">
    <div>
      <span class="stat-icon stat-icon--globe" aria-hidden="true"></span>
      <strong>H2</strong>
      <span>Hydrogen escape</span>
    </div>
    <div>
      <span class="stat-icon stat-icon--flask" aria-hidden="true"></span>
      <strong>Microbes</strong>
      <span>Hydrogen cycling</span>
    </div>
    <div>
      <span class="stat-icon stat-icon--drop" aria-hidden="true"></span>
      <strong>Water</strong>
      <span>Planetary water</span>
    </div>
    <div>
      <span class="stat-icon stat-icon--burst" aria-hidden="true"></span>
      <strong>Life</strong>
      <span>Planetary habitability</span>
    </div>
  </div>
</section>

<section class="intro-band">
  <div class="intro-band__text">
    <p class="eyebrow">Mission</p>
    <h2>Earth has retained liquid water for billions of years.</h2>
    <p>
      Other planets have lost much of theirs. Could microscopic life, hidden deep beneath our feet, have helped make the difference? AQUA explores the connection between microbes, hydrogen and the fate of planetary water.
    </p>
  </div>
  <div class="intro-band__art"><img src="{{ '/assets/img/posters/escape.svg' | relative_url }}" alt="Conceptual illustration of hydrogen escaping above a rocky water world."></div>
  <div class="intro-band__note">
    <p>From the depths of Earth's crust to the atmospheres of distant worlds, we investigate how life may shape the habitability of planets.</p>
  </div>
</section>

<section class="cards poster-panels" aria-label="AQUA research themes">
  <a class="card interactive-panel card--red" href="{{ '/science/' | relative_url }}">
    <img class="card__art" src="{{ '/assets/img/posters/card-hypothesis.webp' | relative_url }}" alt="" width="931" height="960" loading="lazy" decoding="async">
    <h2>Hypothesis</h2>
    <p>
      Could microbial hydrogen consumption help planets retain their water?
    </p>
  </a>
  <a class="card interactive-panel card--blue" href="{{ '/expeditions/' | relative_url }}">
    <img class="card__art" src="{{ '/assets/img/posters/card-expeditions.webp' | relative_url }}" alt="" width="960" height="640" loading="lazy" decoding="async">
    <h2>Expeditions</h2>
    <p>
      Explore the places where we investigate hydrogen, water, rock and microbial life.
    </p>
  </a>
  <a class="card interactive-panel card--yellow" href="{{ '/approach/' | relative_url }}">
    <img class="card__art" src="{{ '/assets/img/posters/card-approach.webp' | relative_url }}" alt="" width="895" height="960" loading="lazy" decoding="async">
    <h2>Approach</h2>
    <p>
      From laboratory experiments and field observations to the evolution of life and models of planetary water.
    </p>
  </a>
  <a class="card interactive-panel card--red" href="{{ '/team/' | relative_url }}">
    <img class="card__art" src="{{ '/assets/img/posters/card-team.webp' | relative_url }}" alt="" width="960" height="640" loading="lazy" decoding="async">
    <h2>Team</h2>
    <p>
      Meet the scientists and collaborators investigating the connections between life and planetary processes.
    </p>
  </a>
</section>

<section class="callout pulse-home" aria-labelledby="pulse-home-title">
  <p class="eyebrow">AQUA PuLSE</p>
  <h2 id="pulse-home-title">We hunt for earthquakes.</h2>
  <p>Earthquakes can release hydrogen and alter the movement of fluids and gases deep underground. But how does the microbial life beneath our feet respond?</p>
  <p>PuLSE is AQUA's earthquake fast-response research team. Working across Italy, we investigate these natural disturbances to understand how geological events influence the hidden biosphere.</p>
  <p><a class="pulse-home__link" href="https://pulse.projectaqua.eu/">Explore AQUA PuLSE</a></p>
</section>

<section class="split-section" aria-label="AQUA dispatches and opportunities">
  <article class="split-panel split-panel--dispatches">
    <p class="eyebrow">Dispatches</p>
    <h2>Dispatches from the Hydrogen Frontier</h2>
    {% assign latest_dispatches = site.dispatches | sort: "date" | reverse %}
    <div class="magazine-grid magazine-grid--home" aria-label="Latest AQUA dispatches">
      {% for dispatch in latest_dispatches limit: 3 %}
        {% include magazine-story.html dispatch=dispatch %}
      {% endfor %}
    </div>
    <p><a href="{{ '/dispatches/' | relative_url }}">All dispatches</a></p>
  </article>
  <article class="split-panel split-panel--join">
    <p class="eyebrow">Join</p>
    <h2>The Hydrogen Frontier Needs You</h2>
    <p>
      Explore opportunities to join the AQUA research community.
    </p>
    <p><a href="{{ '/join/' | relative_url }}">Join the team!</a></p>
  </article>
</section>

