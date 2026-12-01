---
permalink: /it/live/
title: "Live e tour"
description: "Batterista disponibile per concerti e tour, dai piccoli club ai grandi eventi."
layout: section
lang: it
section_slug: live
has_detail: true
hero_image: /assets/images/live-background.webp
image_darkness: 0.55
---

Disponibile per concerti e tour, dai piccoli club ai grandi eventi. Arrivo preparato, studio il repertorio e suono per la canzone. Qui sotto trovi le date recenti; poi [scrivimi per un concerto o un tour](/it/?type=touring#contact).

<!-- home-cut -->

<style>
.concert-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0;
  font-size: 0.93em;
}
.concert-table th:nth-child(2),
.concert-table td:nth-child(2) { width: 25%; }
.concert-table th {
  text-align: left;
  padding: 0.5rem 0.75rem;
  border-bottom: 2px solid rgba(255,255,255,0.15);
  font-size: 0.78em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.55;
}
.concert-table td { padding: 0.6rem 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.06); vertical-align: middle; }
.concert-table tr:hover td { background: rgba(255,255,255,0.03); }
.concert-date { white-space: nowrap; font-variant-numeric: tabular-nums; font-size: 0.88em; opacity: 0.7; }
.concert-project,.concert-location { font-size: 0.82em; opacity: 0.6; display: block; margin-top: 1px; }
.yt-link { display: inline-flex; align-items: center; gap: 4px; color: #ff4444; text-decoration: none; font-size: 0.85em; white-space: nowrap; }
.yt-link:hover { color: #ff2222; }
.concert-notes { font-size: 0.82em; opacity: 0.6; font-style: italic; }
.next-badge { display: inline-block; background: #f0a500; color: #111; font-size: 0.65em; font-weight: 700; letter-spacing: 0.08em; padding: 2px 7px; border-radius: 3px; text-transform: uppercase; vertical-align: middle; margin-left: 6px; }
</style>

{% if site.data.live.upcoming and site.data.live.upcoming.size > 0 %}
## Prossime date

<div class="image-backed-panel" style="--section-image: url('{{ '/assets/images/live-concerts.webp' | relative_url }}'); --image-darkness: {{ page.image_darkness | default: 0.55 }};">
<table class="concert-table">
  <thead><tr><th>Data</th><th>Locale / luogo</th><th>Progetto</th><th>Note / video</th></tr></thead>
  <tbody>
    {% assign sorted_upcoming = site.data.live.upcoming | sort: "date" %}
    {% for concert in sorted_upcoming %}
    {% assign concert_country = site.data.it.countries[concert.country] | default: concert.country %}
    {% assign concert_notes = site.data.it.live_notes[concert.notes] | default: concert.notes %}
    {% assign concert_month = concert.date | date: "%m" | minus: 1 %}
    <tr>
      <td class="concert-date">{{ concert.date | date: "%d" }} {{ site.data.it.months[concert_month] }} {{ concert.date | date: "%Y" }}</td>
      <td><strong>{{ concert.venue }}</strong><span class="concert-location">{{ concert.city }}, {{ concert_country }}</span></td>
      <td><span class="concert-project">{{ concert.project }}</span></td>
      <td>{% if concert_notes and concert_notes != "" %}<span class="concert-notes">{{ concert_notes }}</span>{% endif %}{% if concert.youtube_url and concert.youtube_url != "" %}<a href="{{ concert.youtube_url }}" target="_blank" rel="noopener" class="yt-link"><i class="fab fa-youtube"></i> Guarda</a>{% endif %}</td>
    </tr>
    {% endfor %}
  </tbody>
</table>
</div>
{% endif %}

---

## Concerti passati

{% if site.data.live.past and site.data.live.past.size > 0 %}
<div class="image-backed-panel" style="--section-image: url('{{ '/assets/images/live-concerts.webp' | relative_url }}'); --image-darkness: {{ page.image_darkness | default: 0.55 }};">
<table class="concert-table">
  <thead><tr><th>Data</th><th>Locale / luogo</th><th>Progetto</th><th>Note / video</th></tr></thead>
  <tbody>
    {% assign sorted_past = site.data.live.past | sort: "date" | reverse %}
    {% for concert in sorted_past %}
    {% assign concert_country = site.data.it.countries[concert.country] | default: concert.country %}
    {% assign concert_notes = site.data.it.live_notes[concert.notes] | default: concert.notes %}
    {% assign concert_month = concert.date | date: "%m" | minus: 1 %}
    <tr>
      <td class="concert-date">{{ concert.date | date: "%d" }} {{ site.data.it.months[concert_month] }} {{ concert.date | date: "%Y" }}</td>
      <td><strong>{{ concert.venue }}</strong><span class="concert-location">{{ concert.city }}, {{ concert_country }}</span></td>
      <td><span class="concert-project">{{ concert.project }}</span></td>
      <td>{% if concert_notes and concert_notes != "" %}<span class="concert-notes">{{ concert_notes }}</span><br>{% endif %}{% if concert.youtube_url and concert.youtube_url != "" %}<a href="{{ concert.youtube_url }}" target="_blank" rel="noopener" class="yt-link"><i class="fab fa-youtube"></i> Guarda</a>{% endif %}</td>
    </tr>
    {% endfor %}
  </tbody>
</table>
</div>
{% else %}
<p><em>Non ci sono ancora concerti passati da mostrare.</em></p>
{% endif %}
