---
layout: default
visual_mode: exploration
expedition_plan: true
title: Expeditions
permalink: /expeditions/
description: Fieldwork updates and sites for AQUA.
---

<section class="page-hero page-hero--field">
  <p class="eyebrow">Fieldwork</p>
  <h1>Exploring the hydrogen frontiers.</h1>
  <p>
    We will explore geological environments where hydrogen is produced, transported and consumed. Deeply sourced springs provide access to fluids, gases and microorganisms from the subsurface, allowing us to investigate how geological processes and life interact.
  </p>
  <figure class="archive-photo archive-hero"><img src="{{ '/assets/img/photography/aqua-archive-188-argentina-11.webp' | relative_url }}" alt="Field scientist crossing a broad wetland under a dramatic sky" width="2000" height="1333" loading="eager" decoding="async"><figcaption>Argentina, 2023 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure>
</section>

<section class="field-sites" aria-labelledby="field-sites-title">
  <h2 id="field-sites-title">Field Sites</h2>
  <h3>Global Expedition Map</h3>
  <p>
    The map shows the broad research regions planned over AQUA’s five-year programme. These markers represent intended geographical areas, not precise sampling locations or confirmed travel dates. Actual campaigns will be identified separately as fieldwork progresses.
  </p>
  {% include global-expedition-map.html %}
</section>

<section class="campaign-register" aria-labelledby="campaigns-title"><h2 id="campaigns-title">AQUA campaigns</h2>
{% assign campaigns = site.expeditions | sort: "date" | reverse %}
{% if campaigns.size > 0 %}<ul>{% for campaign in campaigns %}<li><strong>{{ campaign.title }}</strong> · {{ campaign.status | capitalize }}{% if campaign.date %} · {{ campaign.date | date: "%B %Y" }}{% endif %}{% if campaign.dispatch_url %} · <a href="{{ campaign.dispatch_url | relative_url }}">Dispatch</a>{% endif %}{% if campaign.summary %}<p>{{ campaign.summary }}</p>{% endif %}</li>{% endfor %}</ul>{% else %}<p>AQUA fieldwork has not yet started. Confirmed and completed campaigns will be listed here as the project progresses.</p>{% endif %}
</section>

<section class="archive-section" aria-labelledby="archive-title"><p class="eyebrow">Before AQUA</p><h2 id="archive-title">From the field archive</h2><p>Photographs from earlier ERC CoEvolve expeditions show the environments and field experience that inform AQUA. These are historical photographs, not completed AQUA campaigns.</p><div class="archive-grid"><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-036-nz-share-2500-18.webp' | relative_url }}" alt="Aerial view of a geothermal clearing surrounded by forest" width="2000" height="1333" loading="lazy" decoding="async"><figcaption>New Zealand, 2025 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-055-nature-1400-5.webp' | relative_url }}" alt="Polar field researchers beneath a cloud-filled sky" width="1400" height="933" loading="lazy" decoding="async"><figcaption>Svalbard, 2025 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-084-dji-0439-01.webp' | relative_url }}" alt="Aerial view of eroded geological formations" width="2000" height="1333" loading="lazy" decoding="async"><figcaption>New Mexico, 2024 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-206-eolie-17.webp' | relative_url }}" alt="Researchers on volcanic terrain overlooking the sea" width="2000" height="1333" loading="lazy" decoding="async"><figcaption>Aeolian Islands, 2022 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-259-chilehires-13.webp' | relative_url }}" alt="Steam rising against a mountainous landscape" width="2000" height="1125" loading="lazy" decoding="async"><figcaption>Chile, 2022 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-190-argentina-10.webp' | relative_url }}" alt="Red rock canyon and valley seen from above" width="2000" height="1333" loading="lazy" decoding="async"><figcaption>Argentina, 2023 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-099-islanda-erc-na-6.webp' | relative_url }}" alt="Divers near a surface buoy in a fjord" width="2000" height="1333" loading="lazy" decoding="async"><figcaption>Iceland, 2023 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure></div></section>

<section class="content-grid">
  <article>
    <h2>Volcanic and hydrothermal systems</h2>
    <p>Magmatic and hydrothermal processes generate and transport hydrogen through rocks and fluids. We will examine how microbial communities respond to these energy sources across different geological settings.</p>
  </article>
  <article>
    <h2>Ancient rocks and water</h2>
    <p>In stable continental settings, radiolysis can produce hydrogen through the interaction of radiation and water. In ultramafic rocks, water–rock reactions such as serpentinization can generate hydrogen and sustain microbial communities.</p>
  </article>
  <article>
    <h2>Sedimentary basins</h2>
    <p>Hydrogen in sedimentary environments can arise from thermal processes and microbial metabolism. We will investigate how local geology and microbial processes affect its production and consumption.</p>
  </article>
  <article>
    <h2>Earthquakes and transient hydrogen</h2>
    <p>Through <a href="https://pulse.projectaqua.eu/">AQUA PuLSE</a>, we will investigate changes in subsurface fluids, gases and microbial activity associated with earthquakes in Italy, testing how these disturbances affect hydrogen cycling.</p>
  </article>
</section>

<section class="timeline">
  <article>
    <span>Field strategy</span>
    <h2>From the spring to the laboratory</h2>
    <p>We will combine measurements of gases and water chemistry with microbial sampling, controlled incubations, isotopic tracers and genome-resolved metagenomics. Field observations will inform laboratory experiments and modelling, while selected natural systems will be revisited to understand variability through time.</p>
    <p>Follow <a href="{{ '/dispatches/' | relative_url }}">Dispatches from the Hydrogen Frontier</a> for confirmed campaign updates and stories from the field.</p>
  </article>
</section>
