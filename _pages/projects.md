---
permalink: /projects/
title: "Projects"
layout: section
section_slug: projects
has_detail: true
hero_image: /assets/images/projects-background.webp
image_darkness: 0.55
---

Records, collaborations and ongoing bands. Explore selected releases and my contributions to them, from drumming and composing to recording, mixing and mastering.

Live, Effigy won the Piazza Bertoldi contest in San Marino in 2024, and the prize was recording a song in a professional studio.

<!-- home-cut -->

<style>
/* ── Role badge colours ── */
.role-badge {
  display: inline-block;
  font-size: 0.72em;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 3px 9px;
  border-radius: 3px;
  margin: 2px 3px 2px 0;
  white-space: nowrap;
  text-transform: uppercase;
}
.role-drummer_live      { background:#1a3a5c; color:#8ecae6; }
.role-drummer_studio    { background:#193d2b; color:#80d4a0; }
.role-drummer_both      { background:#1c3050; color:#a8d5f7; }
.role-producer          { background:#3d1f5c; color:#d4aaff; }
.role-mixing_engineer   { background:#5c2c00; color:#ffb86c; }
.role-mastering_engineer{ background:#5c1a1a; color:#ff8a8a; }
.role-vocals    { background:#3d3000; color:#ffe066; }
.role-recording_engineer{ background:#002f5f; color:#a7d8ff; }
.role-lights_technician { background:#2d3d2d; color:#b7f1b0; }
.role-composer          { background:#123f4a; color:#7fe7d4; }
.role-lyricist          { background:#4a2438; color:#f4a6c8; }
.role-backing_vocals    { background:#43324a; color:#e0b3ff; }
.role-guitar            { background:#3b3422; color:#f3d37a; }
.role-bass              { background:#173b3e; color:#8ce2dd; }

/* ── Portfolio grid ── */
.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.6rem;
  margin: 1.5rem 0;
}
.portfolio-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}
.portfolio-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.35);
}
.portfolio-card img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  display: block;
}
.portfolio-card .card-body {
  padding: 0.85rem 1rem 1rem;
}
.portfolio-card h3 {
  margin: 0 0 0.2rem;
  font-size: 1rem;
}
.portfolio-card .artist {
  font-size: 0.85em;
  opacity: 0.65;
  margin-bottom: 0.5rem;
}
.portfolio-card .release-date {
  font-size: 0.78em;
  opacity: 0.55;
  margin-bottom: 0.5rem;
}
.portfolio-card .roles { margin-top: 0.5rem; }

/* ── Current projects ── */
.current-project {
  background: rgba(255,255,255,0.03);
  border-left: 3px solid #f0a500;
  padding: 1rem 1.2rem;
  border-radius: 0 6px 6px 0;
  margin-bottom: 1.2rem;
}
.past-project {
  background: rgba(255,255,255,0.03);
  border-left: 3px solid #777;
  padding: 1rem 1.2rem;
  border-radius: 0 6px 6px 0;
  margin-bottom: 1.2rem;
}
.current-project h3, .past-project h3 { margin: 0 0 0.3rem; }
.current-project .desc, .past-project .desc { opacity: 0.75; font-size: 0.92em; margin-bottom: 0.5rem; }
.project-years { margin-left: 0.35em; font-size: 0.8em; font-weight: 400; opacity: 0.7; }
.current-project h3 {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.15rem 0.4rem;
}
.current-project .social-icons {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  margin-left: 0.1rem;
}
.current-project .social-icons a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  color: inherit;
  text-decoration: none;
  transition: background 0.2s;
}
.current-project .social-icons a:hover { background: rgba(255,255,255,0.16); }
.current-project .social-icons svg { width: 1rem; height: 1rem; }
.current-project .social-icons a:focus-visible {
  outline: 2px solid #f0a500;
  outline-offset: 3px;
}

/* Role label helper */
{% assign role_labels = "drummer_live:Drummer (Live)|drummer_studio:Drummer (Studio)|drummer_both:Drummer (Live & Studio)|producer:Producer|mixing_engineer:Mixing Engineer|mastering_engineer:Mastering Engineer|vocals:Vocals|recording_engineer:Recording Engineer|lights_technician:Lights Technician|composer:Composer|lyricist:Lyricist|backing_vocals:Backing Vocals|guitar:Guitars|bass:Bass" | split: "|" %}
</style>

{% assign role_labels_str = "drummer_live:Drummer (Live)|drummer_studio:Drummer (Studio)|drummer_both:Drummer (Live & Studio)|producer:Producer|mixing_engineer:Mixing Engineer|mastering_engineer:Mastering Engineer|vocals:Vocals|recording_engineer:Recording Engineer|lights_technician:Lights Technician|composer:Composer|lyricist:Lyricist|backing_vocals:Backing Vocals|guitar:Guitars|bass:Bass" %}

## Portfolio

<div class="portfolio-grid">
{% for item in site.data.projects.portfolio %}
  <div class="portfolio-card">
    {% if item.art and item.art != "" %}
      {% if item.link and item.link != "" %}
        <a href="{{ item.link }}" target="_blank" rel="noopener">
          <img src="{{ item.art }}" alt="{{ item.title }} – {{ item.artist }}" loading="lazy">
        </a>
      {% else %}
        <img src="{{ item.art }}" alt="{{ item.title }} – {{ item.artist }}" loading="lazy">
      {% endif %}
    {% endif %}
    <div class="card-body">
      {% if item.link and item.link != "" %}
        <h3><a href="{{ item.link }}" target="_blank" rel="noopener">{{ item.title }}</a></h3>
      {% else %}
        <h3>{{ item.title }}</h3>
      {% endif %}
      <div class="artist">{{ item.artist }}</div>
      {% if item.date and item.date != "" %}
        <div class="release-date">{{ item.date | date: "%B %-d, %Y" }}</div>
      {% endif %}
      <div class="roles">
        {% for role in item.roles %}
          {% assign role_key = role %}
          {% assign role_label = role_key %}
          {% assign pairs = role_labels_str | split: "|" %}
          {% for pair in pairs %}
            {% assign kv = pair | split: ":" %}
            {% if kv[0] == role_key %}{% assign role_label = kv[1] %}{% endif %}
          {% endfor %}
          <span class="role-badge role-{{ role_key }}">{{ role_label }}</span>
        {% endfor %}
      </div>
    </div>
  </div>
{% endfor %}
</div>

---

## Current Projects

<div class="image-backed-panel" style="--section-image: url('{{ '/assets/images/projects-current.webp' | relative_url }}'); --image-darkness: {{ page.image_darkness | default: 0.55 }};">
<p>Projects where Alberto is an active member.</p>

{% for project in site.data.projects.current_projects %}
<div class="current-project">
  <h3>
    {% if project.link and project.link != "" %}
      <a href="{{ project.link }}" target="_blank" rel="noopener">{{ project.name }}</a>
    {% else %}
      {{ project.name }}
    {% endif %}
    {% if project.years %}<span class="project-years">({{ project.years }})</span>{% endif %}
    {% if project.socials and project.socials.size > 0 %}
    <span class="social-icons">
      {% for social in project.socials %}
        <a href="{{ social.url }}" target="_blank" rel="noopener" aria-label="{{ project.name | escape }} on {{ social.platform | capitalize | escape }}">
          {% case social.platform %}
            {% when "instagram" %}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="6" r="1" fill="currentColor"/></svg>
            {% when "facebook" %}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-8h2.8l.4-3h-3.2V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"/></svg>
            {% when "youtube" %}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>
            {% when "spotify" %}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6.5 9c4.1-1.2 8.3-.7 11.3 1.1M7.3 12c3.4-1 6.8-.6 9.4.9M8.1 15c2.6-.7 5.2-.4 7.3.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            {% when "bandcamp" %}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.2 6h13.6l-4.1 12H1.1z"/></svg>
            {% else %}
              <span aria-hidden="true">{{ social.platform | slice: 0 | upcase }}</span>
          {% endcase %}
        </a>
      {% endfor %}
    </span>
    {% endif %}
  </h3>
  {% if project.genre or project.description %}
  <p class="desc">{% if project.genre %}<strong>Genre:</strong> {{ project.genre }}{% endif %}{% if project.description %}{% if project.genre %} · {% endif %}{{ project.description }}{% endif %}</p>
  {% endif %}
  {% include credits.html bills=true project=project.name css=false %}
  {% if project.roles and project.roles.size > 0 %}
  <div class="roles">
    {% for role in project.roles %}
      {% assign role_key = role %}
      {% assign role_label = role_key %}
      {% assign pairs = role_labels_str | split: "|" %}
      {% for pair in pairs %}
        {% assign kv = pair | split: ":" %}
        {% if kv[0] == role_key %}{% assign role_label = kv[1] %}{% endif %}
      {% endfor %}
      <span class="role-badge role-{{ role_key }}">{{ role_label }}</span>
    {% endfor %}
  </div>
  {% endif %}
</div>
{% endfor %}
</div>

---

## Past Projects

{% for project in site.data.projects.past_projects %}
<div class="past-project">
  <h3>{{ project.name }}{% if project.years %} <span class="project-years">({{ project.years }})</span>{% endif %}</h3>
  {% if project.genre or project.description %}
  <p class="desc">{% if project.genre %}<strong>Genre:</strong> {{ project.genre }}{% endif %}{% if project.description %}{% if project.genre %} · {% endif %}{{ project.description }}{% endif %}</p>
  {% endif %}
  {% if project.roles and project.roles.size > 0 %}
  <div class="roles">
    {% for role in project.roles %}
      {% assign role_key = role %}
      {% assign role_label = role_key %}
      {% assign pairs = role_labels_str | split: "|" %}
      {% for pair in pairs %}
        {% assign kv = pair | split: ":" %}
        {% if kv[0] == role_key %}{% assign role_label = kv[1] %}{% endif %}
      {% endfor %}
      <span class="role-badge role-{{ role_key }}">{{ role_label }}</span>
    {% endfor %}
  </div>
  {% endif %}
  {% if project.socials and project.socials.size > 0 %}
  <div class="social-icons">
    {% for social in project.socials %}
      <a href="{{ social.url }}" target="_blank" rel="noopener" title="{{ social.platform | capitalize }}">
        <i class="{{ social.icon }}"></i>
      </a>
    {% endfor %}
  </div>
  {% endif %}
</div>
{% endfor %}

---
