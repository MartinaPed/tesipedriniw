<!--
  INTERAZIONE: LA CARTA A DUE TESTE
  (usata nel Matto rovesciato, ma vale per qualsiasi arcano)

  Ogni coppia di frasi è una carta grande che si legge dai due versi,
  come le carte da gioco "a due teste": in alto la frase dritta,
  in basso la stessa idea rovesciata, scritta a testa in giù.
  Scorrendo la pagina:
    1. la carta è al centro dello schermo, dritta: leggi la prima frase
    2. la carta gira di 180°: la frase in ombra viene su
    3. la carta slitta a sinistra e a destra compare il seguito del testo

  Il testo non dice "dritto" o "rovesciato": lo dice il verso della carta.

  Props:
    coppie → [{ tema, dritto, rovescio, seguito: ['paragrafo', ...] }]
-->
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SegnoZampa from '../SegnoZampa.vue'

const props = defineProps({
  coppie: { type: Array, required: true }
})

const romani = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

// i blocchi della pagina (uno per coppia) e il loro avanzamento: 0 → 1
const blocchi = ref([])
const avanzamento = ref(props.coppie.map(() => 0))

// chi preferisce meno movimento vede le coppie ferme, già lette dai due lati
const fermo = ref(false)

// da 0 a 1 tra due punti dell'avanzamento
const tra = (p, da, a) => Math.min(Math.max((p - da) / (a - da), 0), 1)
// un movimento morbido, lento all'inizio e alla fine
const morbido = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

// I TEMPI di ogni carta (avanzamento da 0 a 1):
//   0    → 0.22  ferma al centro, dritta
//   0.22 → 0.48  gira
//   0.52 → 0.7   slitta a sinistra, il seguito compare a destra
//   0.7  → 1     ferma, per leggere
function giro(i) {
  return morbido(tra(avanzamento.value[i], 0.22, 0.48)) * 180
}
function slitta(i) {
  return morbido(tra(avanzamento.value[i], 0.52, 0.7))
}
function seguito(i) {
  return tra(avanzamento.value[i], 0.6, 0.72)
}

// quanto deve spostarsi ogni carta per stare al centro dello schermo
// (la carta "vive" nella colonna di sinistra: all'inizio la spingiamo al centro)
const carte = ref([])
const scarto = ref(props.coppie.map(() => 0))
const telefono = ref(false)
function misura() {
  telefono.value = window.innerWidth <= 800
  scarto.value = carte.value.map((c) => window.innerWidth / 2 - (c.offsetLeft + c.offsetWidth / 2))
}
function movimento(i) {
  if (fermo.value) return { rotate: '0deg' }
  const x = telefono.value ? 0 : scarto.value[i] * (1 - slitta(i))
  return { rotate: giro(i) + 'deg', translate: `${x}px 0` }
}

let inAttesa = false
function aggiorna() {
  if (inAttesa) return
  inAttesa = true
  requestAnimationFrame(() => {
    avanzamento.value = blocchi.value.map((b) => {
      const r = b.getBoundingClientRect()
      const corsa = r.height - window.innerHeight
      return corsa > 0 ? tra(-r.top, 0, corsa) : 0
    })
    inAttesa = false
  })
}

onMounted(() => {
  fermo.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.addEventListener('scroll', aggiorna, { passive: true })
  window.addEventListener('resize', aggiorna)
  window.addEventListener('resize', misura)
  misura()
  aggiorna()
})
onUnmounted(() => {
  window.removeEventListener('scroll', aggiorna)
  window.removeEventListener('resize', aggiorna)
  window.removeEventListener('resize', misura)
})
</script>

<template>
  <div class="due-teste" :class="{ fermo }">
    <section
      v-for="(c, i) in coppie"
      :key="i"
      ref="blocchi"
      class="blocco"
      :style="{ '--ombra': fermo ? 0 : tra(avanzamento[i], 0.22, 0.48) }"
    >
      <div class="palco">
        <!-- LA CARTA: al centro, gira, poi slitta a sinistra (vedi "movimento") -->
        <div ref="carte" class="carta" :style="movimento(i)">
          <!-- gli indici negli angoli, come nelle carte da gioco: uno dritto, uno capovolto -->
          <span class="indice alto">{{ romani[i] }}<small>{{ c.tema }}</small></span>
          <span class="indice basso">{{ romani[i] }}<small>{{ c.tema }}</small></span>

          <p class="testa dritta">{{ c.dritto }}</p>

          <div class="cintura" aria-hidden="true">
            <span></span><SegnoZampa class="zampa" /><span></span>
          </div>

          <p class="testa capovolta">{{ c.rovescio }}</p>
        </div>

        <!-- il seguito, sotto la carta, quando è girata -->
        <div class="seguito" :style="{ opacity: fermo ? 1 : seguito(i), translate: fermo ? '0' : `0 ${(1 - seguito(i)) * 14}px` }">
          <p v-for="(p, k) in c.seguito" :key="k">{{ p }}</p>
        </div>

        <p v-if="i === 0 && !fermo" class="invito" :style="{ opacity: 1 - tra(avanzamento[0], 0.05, 0.25) }">
          Scorri: la carta si capovolge
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ogni coppia occupa più di uno schermo: lo spazio per leggere, girare, leggere */
.due-teste {
  overflow-x: clip;   /* mentre gira, la carta non deve allargare la pagina */
}

.blocco {
  position: relative;
  height: 260vh;
}

/* l'ombra: scende sulla pagina mentre la carta si rovescia */
.blocco::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.28);
  opacity: var(--ombra, 0);
  -webkit-mask-image: linear-gradient(transparent, #000 15%, #000 85%, transparent);
  mask-image: linear-gradient(transparent, #000 15%, #000 85%, transparent);
  pointer-events: none;
}

.palco {
  position: sticky;
  top: 0;
  height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  column-gap: 6vw;
  align-items: center;
  padding: 0 5vw;
}
.carta { justify-self: center; }

/* ── LA CARTA A DUE TESTE ── */
.carta {
  position: relative;
  /* in verticale, con le proporzioni di una carta */
  height: min(70vh, 700px);
  aspect-ratio: 2 / 3;
  max-width: 100%;
  display: grid;
  grid-template-rows: 1fr auto 1fr;
  padding: 0 52px;
  border: 10px solid var(--cornice, #040707);
  border-radius: 20px;
  background: #FBF1DE;
  color: var(--sfondo, #80246F);
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6);
}

/* le due frasi: una per metà carta */
.testa {
  margin: 0;
  align-self: center;
  text-align: center;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(24px, 2.1vw, 32px);
  line-height: 1.15;
  text-wrap: balance;
}
.capovolta { rotate: 180deg; }

/* la cintura: la linea che divide le due teste, con la zampa */
.cintura {
  display: flex;
  align-items: center;
  gap: 14px;
}
.cintura span {
  flex: 1;
  height: 1px;
  background: currentColor;
  opacity: 0.35;
}
.zampa {
  font-size: 20px;
  opacity: 0.7;
}

/* gli indici negli angoli */
.indice {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: var(--titoli);
  font-size: 26px;
  line-height: 1;
}
.indice small {
  margin-top: 6px;
  font-family: var(--testi);
  font-size: 9px;
  letter-spacing: 2px;
  text-transform: uppercase;
  writing-mode: vertical-rl;
  rotate: 180deg;
}
.indice.alto { top: 14px; left: 14px; }
.indice.basso { bottom: 14px; right: 14px; rotate: 180deg; }

/* ── IL SEGUITO ── */
.seguito {
  max-width: 600px;
  font-size: 20px;
  line-height: 1.7;
}
.seguito p { margin: 0 0 0.6em; }

.invito {
  position: absolute;
  bottom: 5vh;
  left: 5vw;
  margin: 0;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.7;
}

/* ── TELEFONO ── */
@media (max-width: 800px) {
  .carta {
    height: 52vh;
    padding: 0 28px;
    border-width: 7px;
    border-radius: 16px;
  }
  .indice { font-size: 20px; }
  .indice.alto { top: 10px; left: 9px; }
  .indice.basso { bottom: 10px; right: 9px; }
  .testa { font-size: 21px; }
  .palco {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
    padding: 0 20px;
  }
  .seguito { font-size: 15px; min-height: 9em; }
  .invito { left: 0; right: 0; text-align: center; }
}

/* ── MENO MOVIMENTO: le carte non girano, si leggono tutte e due le frasi dritte ── */
.fermo .blocco { height: auto; padding: 50px 0; }
.fermo .palco { position: static; height: auto; }
.fermo .capovolta { rotate: 0deg; }
</style>
