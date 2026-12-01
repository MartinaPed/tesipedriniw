<!--
  LA LINEA DEL TEMPO (rubrica "La carta")
  Una linea dorata ferma sullo schermo. Scorrendo la pagina in giù, lungo la linea
  arrivano le carte, dritte, una alla volta: da lontano, ruotate di tre quarti,
  si raddrizzano al centro e, solo quando sono ferme al centro, accanto compare il testo.
  Poi la carta riparte verso sinistra e il testo sparisce.

  Come funziona "dietro le quinte":
  - la sezione è molto alta (una schermata e mezza per ogni tappa);
  - dentro c'è un "palco" che resta fermo sullo schermo (position: sticky);
  - mentre scorri, calcoliamo a che punto sei (da 0 alla fine)
    e da lì la posizione di ogni carta e quanto si vede il testo;
  - su ogni tappa c'è una PAUSA: per un po' continui a scorrere ma la carta resta ferma,
    così hai il tempo di leggere (vedi PAUSA qui sotto per allungarla o accorciarla).

  Questo componente è GENERICO: le tappe gliele passa l'articolo, così:
    <LineaDelTempo :tappe="tappe" />

  Ogni tappa:
    anno     → l'anno, scritto grande in oro accanto alla carta
    nome     → il titolo della tappa (es. "Nicolas Conver")
    testo    → poche righe
    immagine → la carta (percorso dentro la cartella public). Se l'immagine non c'è ancora,
               compare una carta coperta con l'anno: basta aggiungere il file con quel nome
    alt      → la descrizione della carta per chi non la vede
    crediti  → (facoltativo) da dove viene l'immagine e con che licenza:
               obbligatorio per le immagini Creative Commons (es. CC BY-SA)
    scuro    → true = da questa tappa lo sfondo diventa ottanio (come nella rivista, da de Gébelin)
-->
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { publicAssetUrl } from '../../utils/publicAssetUrl.js'
import SegnoZampa from '../SegnoZampa.vue'

const props = defineProps({
  tappe: Array
})

const n = computed(() => props.tappe.length)

// a che punto sei: 0 = prima carta al centro, 1 = seconda carta al centro... (anche con i decimali)
const posizione = ref(0)

// la sezione (per sapere dove inizia e quanto è alta)
const sezione = ref(null)

// le immagini che non si caricano (file non ancora aggiunto): al loro posto la carta coperta
const mancanti = ref({})

// chi ha chiesto "meno animazioni": niente 3D, le tappe una sotto l'altra
const fermo = ref(false)

// sul telefono la carta sta sopra e il testo sotto
const stretto = ref(false)

// LE PAUSE: per ogni tappa, una parte dello scorrimento tiene la carta FERMA al centro,
// così c'è il tempo di leggere. PAUSA = quanta parte del tragitto tra due carte è "ferma"
// (0.6 = per il 60% dello scorrimento la carta resta ferma, per il 40% si muove)
const PAUSA = 0.6

// il movimento tra una carta e l'altra parte piano, accelera e rallenta di nuovo
const morbido = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

// da "quanto hai scorso" a "dove sono le carte", con le pause sulle tappe
function conPause(grezzo) {
  const i = Math.floor(grezzo)
  const resto = grezzo - i                                  // tra 0 e 1: quanto sei tra la tappa i e la i+1
  const t = Math.min(Math.max((resto - PAUSA / 2) / (1 - PAUSA), 0), 1)
  return i + morbido(t)
}

let inAttesa = false
function aggiorna() {
  if (inAttesa) return
  inAttesa = true
  // requestAnimationFrame: ricalcoliamo una volta per "fotogramma", non a ogni pixel
  requestAnimationFrame(() => {
    inAttesa = false
    const el = sezione.value
    if (!el) return
    const box = el.getBoundingClientRect()
    const corsa = el.offsetHeight - window.innerHeight   // quanto si può scorrere dentro la sezione
    const fatto = Math.min(Math.max(-box.top / corsa, 0), 1)
    posizione.value = conPause(fatto * (n.value - 1))
  })
}

function misura() {
  fermo.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  stretto.value = window.innerWidth < 900
  aggiorna()
}

onMounted(() => {
  misura()
  window.addEventListener('scroll', aggiorna, { passive: true })
  window.addEventListener('resize', misura)
})
onUnmounted(() => {
  window.removeEventListener('scroll', aggiorna)
  window.removeEventListener('resize', misura)
})

// la carta più vicina al centro, e quanto è vicina (d = 0 vuol dire proprio al centro)
const attuale = computed(() => Math.round(posizione.value))
const scarto = computed(() => Math.abs(posizione.value - attuale.value))

// IL TESTO: si vede solo quando la carta è (quasi) ferma al centro.
// visibile va da 1 (carta al centro) a 0 (carta già un po' spostata)
const visibile = computed(() => Math.max(0, 1 - scarto.value / 0.28))
const stileTesto = computed(() => ({
  opacity: visibile.value,
  transform: `translateY(${(1 - visibile.value) * 24}px)`,
  visibility: visibile.value > 0.02 ? 'visible' : 'hidden'
}))

// lo sfondo: diventa ottanio dalla prima tappa "scura" in poi
const primaScura = computed(() => props.tappe.findIndex((t) => t.scuro))
const scuro = computed(() => primaScura.value !== -1 && posizione.value >= primaScura.value - 0.5)

// DOVE STA OGNI CARTA, in orizzontale (in vw) rispetto al centro.
// La carta vicina (d = 1) sta già sul bordo dello schermo, "affacciata":
// così al centro resta spazio per il testo. Le altre, più in là, fuori dallo schermo.
function spostamento(d) {
  const a = Math.abs(d)
  const vicina = stretto.value ? 62 : 64   // dove sta la carta accanto (sul bordo dello schermo)
  const oltre = stretto.value ? 40 : 30    // quanto più in là stanno le altre
  const x = a <= 1 ? a * vicina : vicina + (a - 1) * oltre
  return Math.sign(d) * x
}

// LA POSIZIONE DI OGNI CARTA (d = quante tappe dista dal centro; negativo = già passata)
function stileCarta(i) {
  const d = i - posizione.value
  const a = Math.abs(d)
  const giro = Math.max(-60, Math.min(60, -d * 60))     // ruotata di tre quarti finché non arriva
  const indietro = Math.min(a, 2) * 300                  // lontana "dentro" lo schermo
  const luce = a < 1 ? 1 - a * 0.55 : Math.max(0, 0.45 - (a - 1) * 0.45)
  return {
    transform: `translateX(${spostamento(d)}vw) translateZ(${-indietro}px) rotateY(${giro}deg)`,
    opacity: luce,
    zIndex: 100 - Math.round(a * 10),
    visibility: luce > 0.02 ? 'visible' : 'hidden'
  }
}

// GLI ANNI CLICCABILI in basso: portano la pagina alla tappa scelta
function vaiA(i) {
  const el = sezione.value
  const corsa = el.offsetHeight - window.innerHeight
  const inizio = el.getBoundingClientRect().top + window.scrollY
  window.scrollTo({
    top: inizio + (i / (n.value - 1)) * corsa,
    behavior: fermo.value ? 'auto' : 'smooth'
  })
}
</script>

<template>
  <!-- VERSIONE FERMA (meno animazioni): le tappe una sotto l'altra -->
  <section v-if="fermo" class="lista-ferma">
    <article v-for="t in tappe" :key="t.anno" class="tappa-ferma">
      <p class="anno">{{ t.anno }}</p>
      <h3>{{ t.nome }}</h3>
      <p>{{ t.testo }}</p>
    </article>
  </section>

  <!-- VERSIONE IN MOVIMENTO: la sezione alta, con dentro il palco fermo -->
  <section
    v-else
    ref="sezione"
    class="linea-del-tempo"
    :class="{ scuro }"
    :style="{ height: n * 150 + 'vh' }"
  >
    <div class="palco">
      <!-- LA LINEA DORATA, ferma, che passa a metà delle carte -->
      <div class="linea" aria-hidden="true"></div>

      <!-- LE CARTE: solo la carta, dritta, che scorre lungo la linea -->
      <div class="nastro" aria-hidden="true">
        <div
          v-for="(t, i) in tappe"
          :key="t.anno"
          class="posto"
          :style="stileCarta(i)"
        >
          <img
            v-if="t.immagine && !mancanti[i]"
            :src="publicAssetUrl(t.immagine)"
            alt=""
            class="carta"
            @error="mancanti[i] = true"
          />
          <span v-else class="carta coperta">
            <SegnoZampa />
            <small>{{ t.anno }}</small>
          </span>
        </div>
      </div>

      <!-- IL TESTO della carta al centro: compare solo quando la carta si ferma.
           aria-live: chi usa un lettore di schermo sente il testo nuovo quando cambia tappa -->
      <div class="testo" :style="stileTesto" aria-live="polite">
        <p class="anno">{{ tappe[attuale].anno }}</p>
        <h3>{{ tappe[attuale].nome }}</h3>
        <p class="parole">{{ tappe[attuale].testo }}</p>
        <!-- i crediti dell'immagine, piccoli, solo se ci sono -->
        <p v-if="tappe[attuale].crediti" class="crediti">{{ tappe[attuale].crediti }}</p>
        <!-- la descrizione della carta, solo per chi non la vede -->
        <p class="solo-lettori">{{ tappe[attuale].alt }}</p>
      </div>

      <!-- GLI ANNI in basso: cliccandone uno vai a quella tappa -->
      <nav class="anni" aria-label="Le tappe della linea del tempo">
        <button
          v-for="(t, i) in tappe"
          :key="'a' + t.anno"
          :class="{ attivo: i === attuale }"
          :aria-current="i === attuale ? 'step' : undefined"
          @click="vaiA(i)"
        >
          {{ t.anno }}
        </button>
      </nav>

      <!-- l'invito a scorrere, solo all'inizio -->
      <p class="scorri" :class="{ via: posizione > 0.15 }" aria-hidden="true">↓ scorri per attraversare i secoli</p>
    </div>
  </section>
</template>

<style scoped>
/* ── LA SEZIONE E IL PALCO ── */
.linea-del-tempo {
  position: relative;
  /* la carta al centro sta un po' a sinistra, per lasciare posto al testo */
  --centro: 38%;
  /* la larghezza della carta */
  --carta: clamp(170px, 16vw, 250px);
  /* i colori della prima metà: crema con il testo ottanio */
  --fondo: #FBF1DE;
  --scritte: #1E4E5A;
  --oro: #CDA36F;
  background: var(--fondo);
  color: var(--scritte);
  transition: background 0.9s var(--ease), color 0.9s var(--ease);
}

/* la seconda metà (da de Gébelin): ottanio con il testo crema */
.linea-del-tempo.scuro {
  --fondo: #1E4E5A;
  --scritte: #FBF1DE;
}

/* il palco resta fermo sullo schermo mentre la sezione scorre */
.palco {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  perspective: 1400px;              /* la "profondità" del 3D */
  perspective-origin: var(--centro) 50%;
}

/* ── LA LINEA DORATA ── */
.linea {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 2px;
  background: var(--oro);
}

/* ── LE CARTE ── */
.nastro {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;     /* le carte restano nello stesso spazio 3D */
}

/* il posto della carta: centrato sulla linea */
.posto {
  position: absolute;
  left: var(--centro);
  top: 50%;
  width: var(--carta);
  margin-left: calc(var(--carta) / -2);
  translate: 0 -50%;
  will-change: transform, opacity;
}

.carta {
  display: block;
  width: 100%;
  aspect-ratio: 7 / 12;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 30px 60px -24px rgba(0, 0, 0, 0.55);
}

/* la carta coperta (finché l'immagine non c'è) */
.coperta {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: var(--scritte);
  color: var(--fondo);
  font-size: 34px;
  transition: background 0.9s var(--ease), color 0.9s var(--ease);
}
.coperta small {
  font-size: 12px;
  letter-spacing: 3px;
}

/* ── IL TESTO ACCANTO ALLA CARTA ── */
.testo {
  position: absolute;
  top: 50%;
  left: calc(var(--centro) + var(--carta) / 2 + 56px);
  width: min(420px, 34vw);
  translate: 0 -50%;
  z-index: 200;                     /* sopra le carte che si affacciano dal bordo */
  padding: 18px 26px;
  /* uno sfondo dello stesso colore della pagina: la linea dorata "si ferma" dietro il testo,
     come un'etichetta appoggiata sulla linea */
  background: var(--fondo);
  transition: background 0.9s var(--ease);
  will-change: opacity, transform;
}

.testo .anno {
  margin: 0;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(64px, 7vw, 104px);
  line-height: 0.9;
  color: var(--oro);
}

.testo h3 {
  margin: 14px 0 12px;
  font-family: var(--titoli);
  font-weight: 400;
  font-size: 30px;
}

.testo .parole {
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
}

/* i crediti dell'immagine: piccoli, sotto il testo */
.testo .crediti {
  margin: 14px 0 0;
  font-size: 11px;
  line-height: 1.4;
  opacity: 0.75;
}

/* testo nascosto agli occhi ma letto dai lettori di schermo */
.solo-lettori {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* ── GLI ANNI IN BASSO ── */
.anni {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 28px;
  z-index: 300;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px 22px;
  padding: 0 24px;
}

.anni button {
  background: none;
  border: none;
  padding: 4px 0;
  color: inherit;
  cursor: pointer;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 18px;
  opacity: 0.55;
  transition: opacity 0.3s ease;
}

.anni button:hover,
.anni button.attivo {
  opacity: 1;
}

.anni button.attivo {
  text-decoration: underline;
  text-decoration-color: var(--oro);
  text-underline-offset: 6px;
}

/* l'invito a scorrere: sparisce appena inizi */
.scorri {
  position: absolute;
  top: 28px;
  left: 0;
  right: 0;
  margin: 0;
  text-align: center;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  transition: opacity 0.5s ease;
}
.scorri.via {
  opacity: 0;
}

/* ── TELEFONO: la carta in alto, al centro; il testo sotto ── */
@media (max-width: 900px) {
  .linea-del-tempo {
    --centro: 50%;
    --carta: 38vw;
  }
  .palco {
    perspective-origin: 50% 32%;
  }
  .linea,
  .posto {
    top: 32%;
  }
  /* il testo subito sotto la carta (la carta è alta circa 65vw: metà sono 33vw) */
  .testo {
    top: calc(32% + 33vw + 20px);
    left: 8px;
    right: 8px;
    width: auto;
    translate: none;
    padding: 12px 16px;
  }
  .testo .anno {
    font-size: 56px;
  }
  .testo h3 {
    font-size: 24px;
    margin: 8px 0 6px;
  }
  .testo .parole {
    font-size: 15px;
    line-height: 1.5;
  }
  .anni {
    bottom: 16px;
    gap: 2px 14px;
  }
  .anni button {
    font-size: 15px;
  }
}

/* ── VERSIONE FERMA ── */
.lista-ferma {
  max-width: 680px;
  margin: 0 auto;
  padding: 80px 24px;
}
.tappa-ferma {
  padding: 24px 0;
  border-top: 1px solid currentColor;
}
.tappa-ferma .anno {
  margin: 0;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 40px;
}
.tappa-ferma h3 {
  margin: 0 0 8px;
  font-family: var(--titoli);
  font-size: 24px;
}
</style>
