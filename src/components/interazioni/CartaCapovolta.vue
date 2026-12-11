<!--
  INTERAZIONE: LA CARTA CAPOVOLTA
  (usata nel Matto rovesciato, ma vale per qualsiasi arcano)

  A sinistra la carta, con il bottone "Capovolgi".
  A destra le coppie di frasi: ogni coppia ha una frase DRITTA e una ROVESCIATA.
  La frase del verso attivo si legge in grande; l'altra resta lì, piccola e
  letteralmente a testa in giù. Capovolgendo la carta le due si scambiano,
  e sotto la frase rovesciata si apre il seguito del testo.

  Il testo è lo stesso: cambia solo il verso da cui lo guardi.

  Props:
    carta   → { immagine, alt }
    coppie  → [{ tema, dritto, rovescio, seguito: ['paragrafo', ...] }]
-->
<script setup>
import { ref } from 'vue'
import { publicAssetUrl } from '../../utils/publicAssetUrl.js'

defineProps({
  carta: { type: Object, required: true },
  coppie: { type: Array, required: true }
})

// false = la carta è dritta, true = è rovesciata
const rovescio = ref(false)

const romani = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
</script>

<template>
  <section class="capovolta" :class="{ rovescio }">
    <!-- L'OMBRA: quando la carta si rovescia, la pagina si scurisce un poco -->
    <div class="ombra" aria-hidden="true"></div>

    <!-- LA CARTA E IL BOTTONE (resta ferma mentre leggi le coppie) -->
    <div class="palco">
      <figure class="carta">
        <img :src="publicAssetUrl(carta.immagine)" :alt="carta.alt" />
      </figure>

      <div class="comandi">
        <p class="verso" aria-live="polite">{{ rovescio ? 'Rovesciato' : 'Dritto' }}</p>
        <button class="tasto" :aria-pressed="rovescio" @click="rovescio = !rovescio">
          <!-- due frecce che girano: il disegno del gesto -->
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 9a7 7 0 0 1 12.5-3.2M19 15a7 7 0 0 1-12.5 3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            <path d="M18.5 2.5v3.8h-3.8M5.5 21.5v-3.8h3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          {{ rovescio ? 'Rimetti dritta' : 'Capovolgi' }}
        </button>
      </div>
    </div>

    <!-- LE COPPIE DI FRASI -->
    <ol class="coppie">
      <li v-for="(c, i) in coppie" :key="i" class="coppia" v-reveal>
        <p class="tema">{{ romani[i] }} · {{ c.tema }}</p>

        <div class="frasi">
          <p class="frase dritto" :aria-hidden="rovescio">{{ c.dritto }}</p>
          <p class="frase rovescio" :aria-hidden="!rovescio">{{ c.rovescio }}</p>
        </div>

        <!-- il seguito si apre solo dal lato rovesciato -->
        <div class="seguito" :aria-hidden="!rovescio">
          <div>
            <p v-for="(p, k) in c.seguito" :key="k">{{ p }}</p>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.capovolta {
  position: relative;
  display: grid;
  grid-template-columns: minmax(220px, 300px) minmax(0, 640px);
  justify-content: center;
  gap: 7vw;
  padding: 40px 5vw 80px;
}

/* l'ombra che cala sulla pagina quando la carta è rovesciata */
.ombra {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 30% 40%, transparent 10%, rgba(0, 0, 0, 0.35) 75%);
  opacity: 0;
  transition: opacity 1.2s var(--ease, ease);
  pointer-events: none;
  /* l'ombra sfuma in alto e in basso, così non ha un bordo netto */
  -webkit-mask-image: linear-gradient(transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(transparent, #000 12%, #000 88%, transparent);
}
.rovescio .ombra { opacity: 1; }

/* ── LA CARTA ── */
.palco {
  position: sticky;
  top: 14vh;
  align-self: start;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 26px;
  z-index: 1;
}

.carta {
  margin: 0;
  width: 100%;
  max-width: 260px;
  rotate: -2deg;
  transition: rotate 1.1s cubic-bezier(0.6, -0.25, 0.3, 1.3);
}
.carta img {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 22px 30px rgba(0, 0, 0, 0.45));
}
.rovescio .carta { rotate: 178deg; }

.comandi {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.verso {
  margin: 0;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--accento, #CDA36F);
}

.tasto {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border: 1px solid currentColor;
  border-radius: 40px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: background var(--dur, 0.3s), color var(--dur, 0.3s);
}
.tasto svg {
  width: 20px;
  height: 20px;
  transition: rotate 0.8s var(--ease, ease);
}
.tasto:hover { background: color-mix(in srgb, currentColor 14%, transparent); }
.tasto:hover svg { rotate: 180deg; }
.tasto:focus-visible { outline: 2px solid var(--accento, #CDA36F); outline-offset: 4px; }

/* ── LE COPPIE ── */
.coppie {
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
}

.coppia {
  padding: 34px 0 30px;
  border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent);
}

.tema {
  margin: 0 0 18px;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--accento, #CDA36F);
}

.frasi {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* tutte e due le frasi: di base quella "spenta", piccola e a testa in giù */
.frase {
  margin: 0;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: 18px;
  line-height: 1.3;
  opacity: 0.32;
  rotate: 180deg;
  transform-origin: center;
  transition:
    rotate 0.9s var(--ease, ease),
    opacity 0.9s var(--ease, ease),
    font-size 0.6s var(--ease, ease);
}

/* la frase del verso attivo: dritta, grande, in corsivo */
.capovolta:not(.rovescio) .dritto,
.rovescio .frase.rovescio {
  font-size: clamp(26px, 2.6vw, 36px);
  font-style: italic;
  opacity: 1;
  rotate: 0deg;
}

/* la frase attiva sta sempre sopra, quella spenta sotto */
.rovescio .frase.rovescio { order: -1; }

/* IL SEGUITO: chiuso finché la carta è dritta (si apre con grid-template-rows da 0 a 1) */
.seguito {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.8s var(--ease, ease), opacity 0.8s var(--ease, ease);
}
.seguito > div { overflow: hidden; }
.seguito p {
  margin: 18px 0 0;
  font-size: 18px;
  line-height: 1.7;
}
.rovescio .seguito {
  grid-template-rows: 1fr;
  opacity: 1;
}

/* ── TELEFONO: la carta diventa una striscia ferma in alto ── */
@media (max-width: 800px) {
  .capovolta {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 0 20px 60px;
  }
  .palco {
    top: 0;
    flex-direction: row;
    justify-content: center;
    gap: 22px;
    padding: 14px 0;
    margin: 0 -20px;
    background: color-mix(in srgb, var(--sfondo, #80246F) 88%, transparent);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.6);
  }
  .carta { width: 64px; }
  .comandi { align-items: flex-start; gap: 8px; }
  .tasto { padding: 10px 18px; font-size: 14px; }
  .seguito p { font-size: 17px; }
}

@media (prefers-reduced-motion: reduce) {
  .carta, .frase, .seguito, .ombra, .tasto svg { transition: none; }
}
</style>
