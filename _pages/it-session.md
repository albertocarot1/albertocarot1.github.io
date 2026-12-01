---
permalink: /it/session/
title: "Registrazioni"
description: "Sessioni di batteria in studio e tracce di batteria da remoto registrate a Cesena, Italia."
layout: section
lang: it
section_slug: session
has_detail: true
hero_image: /assets/images/session-background.webp
image_darkness: 0.55
---

<div class="session-overview" markdown="1">
Cerchi un batterista per una sessione? Sono disponibile per **sessioni in studio in presenza**, nel tuo studio o nel mio, e per **tracce di batteria da remoto**, registrate nel mio studio e consegnate online. Registro parti di batteria acustica per brani rock, pop, punk e metal, su misura per la tua musica.
</div>

Ho suonato nei dischi di Gremlin Special, Effigy e P(a)fanner's Flying Donkeys.

<!-- home-cut -->

## Il mio metodo

Scrivo e registro parti di batteria per brani **rock**, **pop**, **punk** e **metal**, su una vera batteria acustica. Suono dal 2006, ma quello era solo l'inizio: il desiderio di pubblicare le mie canzoni mi ha spinto a imparare anche chitarra, basso e canto.

Le mie parti lasciano spazio agli altri strumenti, ma si fanno avanti quando la canzone lo chiede. Un brano veloce e pesante, lento e delicato o lento e pesante? Troveremo la parte giusta per renderlo ancora più autentico.

<blockquote class="philosophy"><p>Nessuno è mai uscito da un concerto dicendo: «A quella canzone servivano più fill!»</p></blockquote>

Il mio approccio alla scrittura, registrazione e al mixaggio delle parti di batteria segue alcuni principi:

<ul class="core-principles">
  <li><strong>Al servizio della musica.</strong> Ogni scelta, dalla parte che scrivo al modo in cui la registro, deve servire la canzone e l'intenzione dell'artista. La tecnica non è mai un fine in sé.</li>
  <li><strong>Fidarsi dell'orecchio.</strong> Frequenze di accordatura, materiali dei fusti, risposta in frequenza dei microfoni, misuratori di loudness ed equalizzatori o compressori preimpostati sono punti di partenza utili. Ma il riferimento più importante è ciò che senti davvero e ciò che sentirà chi ascolta.</li>
  <li><strong>Il meno è meglio, finché non lo è più.</strong> L'obiettivo è la chiarezza e l'impatto. A volte significa suonare in modo essenziale, altre volte spingere una sezione al limite. Capire la differenza è un percorso ed è ciò che amo della composizione. Puoi anche dirmi cosa immagini: troverò i punti in cui la canzone ha bisogno di respirare e quelli in cui deve colpire.</li>
  <li><strong>Suono acustico, precisione digitale.</strong> Suono una batteria vera, in una stanza vera, con o senza metronomo: il groove nasce dall'esecuzione. Se vuoi più precisione, allineo le tracce alla griglia nella DAW senza perdere il groove.</li>
</ul>

<section class="session-feature session-feature--image-right session-feature--flow">
  <div class="session-feature__media">{% include figure.html image_path="/assets/images/session-drum-chart.webp" alt="Alberto scrive la struttura di un brano su uno spartito per batteria" caption="" %}</div>
  <div class="session-feature__content" markdown="1">
### Cosa mi serve

Per iniziare mi bastano la tua **base senza batteria** e il **BPM** o una **mappa dei cambi di tempo**, se il brano varia. Posso lavorare anche su registrazioni senza metronomo.

Qualsiasi indicazione utile a farmi sentire la batteria che hai in mente è benvenuta:

- una precedente traccia di batteria o una parte programmata
- un groove e un suono di riferimento
- indicazioni scritte

Parti di chitarra o basso in MIDI, Guitar Pro e altri programmi di tablatura sono più che benvenuti!

## Tracce di batteria da remoto

Tracce di batteria di qualità, registrate in modo trasparente a **48 kHz/24 bit** e consegnate online in formato WAV, come multitraccia di 8 canali allineati in fase.

Se lo desideri, posso anche **allineare l'esecuzione alla griglia** e/o consegnare **stem pre-mixati**, così parti dal suono concordato per il brano.

I tempi di consegna sono di circa 3 giorni e includono 2 revisioni. Hai una scadenza più vicina? [Chiedimi pure](/it/?type=remote#contact).
  </div>
</section>

{% include session-audio-samples.html id="session-page" heading="Ascolta alcuni esempi di batteria" %}

## Esperienza

### Discografia

{% assign released = '' | split: '' %}
{% for i in site.data.projects.portfolio %}
  {% if i.roles contains 'drummer_studio' or i.roles contains 'drummer_both' %}
    {% assign released = released | push: i %}
  {% endif %}
{% endfor %}
{% if released.size > 0 %}
La mia batteria è presente in {% for i in released %}{% if forloop.first %}{% elsif forloop.last %} e {% else %}, {% endif %}{% if i.link and i.link != "" %}<a href="{{ i.link }}" target="_blank" rel="noopener"><em>{{ i.title }}</em></a>{% else %}<em>{{ i.title }}</em>{% endif %} di {{ i.artist }}{% endfor %}.
{% endif %}

{% include credits.html testimonials=true home_strip=true heading="Cosa dicono clienti e musicisti" level=3 %}

---

## Generi

Mi trovo a mio agio con tutti i generi rock: soft rock e pop, hard rock, blues, punk e metal, lento o veloce, fino a power e thrash. I blast beat più estremi sono l'unica cosa che evito.

Vuoi ascoltare il mio stile? Dai un'occhiata al [mio canale YouTube](https://www.youtube.com/@albecarolimusic).

<section class="session-feature session-feature--image-left session-feature--flow session-feature--portrait">
  <div class="session-feature__media">{% include figure.html image_path="/assets/images/session-drums.webp" alt="La batteria di Alberto" caption="" %}</div>
  <div class="session-feature__content" markdown="1">
## La batteria

Nel mio studio registro con una **Gretsch Catalina Maple** (22/10/12/16") e pelli **Evans**. Per il rullante scelgo una **Gretsch** in acero 14x6 dal suono caldo, una **Pearl** in acciaio 14x5,5 per maggiori armonici o una **Dixon** piccolo in acero 14x3,5 per un suono più diretto. Uso piatti **Paiste**, **UFIP**, **Zildjian** e **Zultan**, alternando un doppio pedale **Pearl Eliminator** e un singolo **DW7000**.

Ecco l'elenco completo della strumentazione, per il live e lo studio:

<div class="gear-grid">
{% for cat in site.data.studio.drum_gear %}
<div class="gear-block">
  <h4>{% if cat.category == 'Drum Kit' %}Batteria{% elsif cat.category == 'Cymbals' %}Piatti{% elsif cat.category == 'Hardware' %}Ferramenta{% else %}{{ cat.category }}{% endif %}</h4>
  <ul class="gear-list">{% for item in cat.items %}<li>{{ item }}</li>{% endfor %}</ul>
</div>
{% endfor %}
</div>
  </div>
</section>

## Sessioni in studio

Ti serve un batterista in sala? Posso raggiungerti nel tuo studio oppure ospitare la sessione nel mio. [Contattami](/it/?type=studio#contact) con luogo, date e dettagli del progetto.

## Setup di registrazione

Per le tracce da remoto registro nel mio studio, che uso dal 2022, e consegno i file online. Per le sessioni in presenza possiamo registrare nel tuo studio o nel mio.

Mi assicuro che il suono della batteria sia a posto fin dall'inizio: accordo rullante e fusti in base al brano (uso TuneBOT per accordature precise) e risolvo risonanze e rumori **prima** che arrivino ai microfoni.

I microfoni passano da un'interfaccia audio a **8 canali** con preamplificatori trasparenti. Registro e mixo con Reaper, ma posso esportare le tracce per qualsiasi DAW.

<section class="session-feature session-feature--image-right session-feature--flow session-feature--room-photo">
  <div class="session-feature__media">{% include figure.html image_path="/assets/images/session-studio-room.webp" alt="Lo studio di Alberto" caption="" %}</div>
  <div class="session-feature__content" markdown="1">
## Attrezzatura dello studio

Ecco l'elenco completo dell'attrezzatura di registrazione:

<div class="gear-grid">
{% for cat in site.data.studio.gear %}
<div class="gear-block">
  <h4>{% if cat.category == 'DAW & Software' %}DAW e software{% elsif cat.category == 'Converters & Interface' %}Convertitori e interfaccia{% elsif cat.category == 'Microphones' %}Microfoni{% elsif cat.category == 'Monitoring' %}Monitoraggio{% elsif cat.category == 'Acoustic Treatment' %}Trattamento acustico{% else %}{{ cat.category }}{% endif %}</h4>
  <ul class="gear-list">{% for item in cat.items %}<li>{{ item }}</li>{% endfor %}</ul>
</div>
{% endfor %}
</div>
  </div>
</section>

## La stanza

Il mio studio è uno spazio dedicato alla registrazione della batteria, **trattato acusticamente** per valorizzare il suono naturale dello strumento.

Il trattamento controlla l'accumulo delle basse frequenze senza rendere la stanza troppo asciutta o spenta. Conserva profondità e attacco dei fusti, insieme all'apertura e ai dettagli dei piatti.

Il risultato è un suono di batteria naturale ed equilibrato, con risonanze controllate e il giusto carattere ambientale: registrazioni facili da lavorare e che si inseriscono bene nel mix.

## Pronto a iniziare?

Mandami la base senza batteria e la mappa dei BPM tramite la [pagina dei contatti](/it/#contact). Mi trovi anche su [Fiverr](https://www.fiverr.com/albertocaroli/write-and-record-drum-parts-for-your-rock-song). Non hai ancora deciso? [Prenota una chiamata](https://calendly.com/acaroli1990/quickchat) e raccontami del brano.

*Gli elenchi dell'attrezzatura vengono aggiornati periodicamente.*
