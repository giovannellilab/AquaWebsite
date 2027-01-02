---
layout: default
title: Team
permalink: /team/
description: AQUA team members and collaborators.
---

<section class="page-hero page-hero--team">
  <p class="eyebrow">Team</p>
  <h1>Exploring together.</h1>
  <p>
    AQUA brings together microbiology, geochemistry, evolutionary biology, planetary science and computational modelling to investigate life as a planetary force. Our research spans field expeditions, experimental microbiology and the reconstruction of processes that operate over geological time.
  </p>
  <figure class="archive-photo archive-team-hero"><img src="{{ '/assets/img/photography/aqua-archive-005-dscf1107.webp' | relative_url }}" alt="Researchers gathered around a laptop outdoors" width="2000" height="1333" loading="eager" decoding="async"><figcaption>Collaborative fieldwork, 2023 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure>
</section>

{% assign pi_members = site.data.team_pi %}
{% assign research_members = site.data.team_research %}
{% assign collaborator_members = site.data.team_collaborators %}

{% if pi_members and pi_members.size > 0 %}
  <section class="team-section" aria-labelledby="team-pi">
    <div>
      <p class="eyebrow">PI</p>
      <h2 id="team-pi">Principal Investigator</h2>
    </div>
    <div class="team-list">
      {% for member in pi_members %}
        {% include team-card.html member=member variant="pi" %}
      {% endfor %}
    </div>
  </section>
{% endif %}

{% if research_members and research_members.size > 0 %}
  <section class="team-section" aria-labelledby="team-research">
    <div>
      <p class="eyebrow">Research Team</p>
      <h2 id="team-research">Research Team</h2>
    </div>
    <div class="team-list">
      {% for member in research_members %}
        {% include team-card.html member=member %}
      {% endfor %}
    </div>
  </section>
{% endif %}

{% if collaborator_members and collaborator_members.size > 0 %}
  <section class="team-section" aria-labelledby="team-collaborators">
    <div>
      <p class="eyebrow">Collaborators</p>
      <h2 id="team-collaborators">Collaborators</h2>
    </div>
    <div class="team-list">
      {% for member in collaborator_members %}
        {% include team-card.html member=member %}
      {% endfor %}
    </div>
  </section>
{% endif %}


<section class="content-grid">
  {% if research_members.size == 0 %}
  <article>
    <h2>Research team</h2>
    <p>The programme is organised around four interconnected work packages: microbial rates and analytical methods, geological hydrogen cycling, the evolution and biochemical basis of hydrogen metabolism, and planetary-scale modelling. Team profiles will be added as appointments are confirmed.</p>
    <p><a href="{{ '/join/' | relative_url }}">Research opportunities</a></p>
  </article>
  {% endif %}
  {% if collaborator_members.size == 0 %}
  <article>
    <h2>Collaborations</h2>
    <p>AQUA builds on the experience and international scientific network of the Giovannelli Lab. The programme welcomes collaborations in field geoscience, experimental microbiology, analytical instrumentation, evolutionary biology and Earth system modelling.</p>
    <p><a href="https://www.donatogiovannelli.com/team/">Explore the Giovannelli Lab</a></p>
  </article>
  {% endif %}
</section>

<section class="archive-section" aria-labelledby="team-archive-title"><h2 id="team-archive-title">Science in the field</h2><p>Scenes from earlier CoEvolve research, illustrating the collaborative work behind AQUA. These photographs do not identify the current AQUA team.</p><div class="archive-grid archive-grid--two"><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-075-artico-3.webp' | relative_url }}" alt="Researchers working together on snow" width="2000" height="1333" loading="lazy" decoding="async"><figcaption>Svalbard, 2022 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure><figure class="archive-photo "><img src="{{ '/assets/img/photography/aqua-archive-231-iceland22-5.webp' | relative_url }}" alt="Researcher working at a laboratory bench" width="1500" height="1000" loading="lazy" decoding="async"><figcaption>Iceland, 2022 · CoEvolve archive · Jacopo Pasotti / ERC CoEvolve</figcaption></figure></div></section>
