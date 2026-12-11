<!--
  INTERAZIONE: LA CARTOMANTE
  La scena che apre la lettura delle carte:
    - un sipario che si apre quando la scena arriva sullo schermo
    - dietro, un cerchio con le lampadine accese
    - la gatta cartomante seduta al tavolo (disegnata da Martina, a livelli)
    - le carte del mazzo che le girano intorno, come in un'orbita
  La coda ondeggia, la zampa sollevata si muove appena, la fiamma trema,
  il ciondolo oscilla.

  Quando "ferma" diventa true (la domanda è stata fatta), le carte rallentano
  fino a fermarsi e si fanno da parte.

  Il contenuto messo dentro il componente (lo "slot") compare sopra il tavolo:
  nella lettura delle carte è il campo per scrivere la domanda.

  I disegni stanno in public/cartomante/: ogni livello è ritagliato,
  e qui sotto (in "livelli") c'è dove va messo, in percentuale del quadrato
  della scena (x e y = angolo in alto a sinistra, w = larghezza).
-->
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { publicAssetUrl } from '../../utils/publicAssetUrl.js'

const props = defineProps({
  carte: { type: Array, required: true },   // le immagini delle carte che girano
  ferma: { type: Boolean, default: false }
})

// I LIVELLI DEL DISEGNO, dal fondo verso davanti
const livelli = {
  coda: { x: 13.477, y: 20.574, w: 16.348 },
  gatta: { x: 12.6, y: 7.895, w: 64.115 },
  foulard: { x: 35.566, y: 12.759, w: 45.534 },
  ciondolo: { x: 46.411, y: 41.308, w: 12.121 },
  'zampa-sollevata': { x: 21.93, y: 47.049, w: 24.003 },
  'zampa-appoggiata': { x: 59.809, y: 58.054, w: 14.195 },
  portacandela: { x: 3.349, y: 60.367, w: 13.636 },
  candela: { x: 8.612, y: 46.89, w: 3.987 },
  fiamma: { x: 8.533, y: 40.829, w: 4.466 }
}
const posto = (n) => ({ left: livelli[n].x + '%', top: livelli[n].y + '%', width: livelli[n].w + '%' })
const src = (n) => publicAssetUrl(`/cartomante/${n}.png`)

// LE LAMPADINE intorno al cerchio: sulla metà alta, da sinistra a destra
// (gli angoli sono in gradi: 90 = a sinistra, 180 = in alto, 270 = a destra)
const lampadine = Array.from({ length: 13 }, (_, i) => 90 + i * 15)

// ── L'ORBITA DELLE CARTE ──
const angolo = ref(0)        // di quanto è girata l'orbita
const velocita = ref(1)      // 1 = gira, 0 = ferma
let ultimo = 0
let giro = 0
let visibile = false

// per ogni carta: dove sta sull'orbita, quanto è storta, quanto gira su se stessa
const orbita = computed(() =>
  props.carte.map((immagine, i) => {
    const n = props.carte.length
    const a = angolo.value + (i / n) * Math.PI * 2
    const sin = Math.sin(a)
    const vicinanza = (sin + 1) / 2                      // 0 = lontana (in alto), 1 = vicina (in basso)
    return {
      immagine,
      stile: {
        left: 52 + Math.cos(a) * 62 + '%',
        top: 32 + sin * 25 + '%',
        scale: 0.72 + vicinanza * 0.42,
        rotate: Math.sin(a * 2 + i) * 18 + (i % 2 ? 8 : -8) + 'deg',
        opacity: (props.ferma ? 0.18 : 1) * (0.55 + vicinanza * 0.45)
      }
    }
  })
)

function anima(t) {
  const dt = ultimo ? Math.min(t - ultimo, 50) : 16
  ultimo = t
  // la velocità segue "ferma": rallenta piano fino a 0, o riparte piano
  const obiettivo = props.ferma ? 0 : 1
  velocita.value += (obiettivo - velocita.value) * 0.02
  angolo.value += dt * 0.00018 * velocita.value
  giro = visibile ? requestAnimationFrame(anima) : 0
}

// IL SIPARIO: si apre quando la scena è sullo schermo
const aperto = ref(false)
const scena = ref(null)
let osservatore = null
const fermo = ref(false)   // chi preferisce meno movimento: niente orbita

onMounted(() => {
  fermo.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  osservatore = new IntersectionObserver(([voce]) => {
    visibile = voce.isIntersecting
    if (visibile) {
      setTimeout(() => (aperto.value = true), 250)
      if (!giro && !fermo.value) { ultimo = 0; giro = requestAnimationFrame(anima) }
    }
  }, { threshold: 0.25 })
  osservatore.observe(scena.value)
})
onUnmounted(() => {
  osservatore?.disconnect()
  cancelAnimationFrame(giro)
})

</script>

<template>
  <section ref="scena" class="scena" :class="{ aperto, fermo }">
    <div class="quadrato">
      <!-- IL CERCHIO DIETRO LA GATTA, con le lampadine -->
      <div class="cerchio" aria-hidden="true">
        <span
          v-for="(g, i) in lampadine"
          :key="i"
          class="lampadina"
          :style="{ rotate: g + 'deg', '--ritardo': (i * 0.37) % 2 + 's' }"
        ><i></i></span>
      </div>

      <!-- LE CARTE CHE GIRANO -->
      <img
        v-for="(c, i) in orbita"
        :key="i"
        class="carta-orbita"
        :src="publicAssetUrl(c.immagine)"
        :style="c.stile"
        alt=""
        aria-hidden="true"
      />

      <!-- LA GATTA, livello per livello -->
      <img class="livello coda" :src="src('coda')" :style="posto('coda')" alt="" />
      <img class="livello" :src="src('gatta')" :style="posto('gatta')" alt="La cartomante: una gatta nera con il foulard bordeaux, seduta al tavolo." />
      <img class="livello" :src="src('foulard')" :style="posto('foulard')" alt="" />
      <img class="livello ciondolo" :src="src('ciondolo')" :style="posto('ciondolo')" alt="" />

      <!-- IL TAVOLO: un grande ovale bordeaux -->
      <div class="tavolo" aria-hidden="true"></div>

      <img class="livello zampa-su" :src="src('zampa-sollevata')" :style="posto('zampa-sollevata')" alt="" />
      <img class="livello sopra" :src="src('zampa-appoggiata')" :style="posto('zampa-appoggiata')" alt="" />
      <span class="alone" aria-hidden="true"></span>
      <img class="livello sopra" :src="src('portacandela')" :style="posto('portacandela')" alt="" />
      <img class="livello sopra" :src="src('candela')" :style="posto('candela')" alt="" />
      <img class="livello sopra fiamma" :src="src('fiamma')" :style="posto('fiamma')" alt="" />
    </div>

    <!-- SUL TAVOLO: quello che mettiamo dentro il componente (la domanda) -->
    <div class="sul-tavolo">
      <slot />
    </div>

    <!-- IL SIPARIO -->
    <div class="tenda sinistra" aria-hidden="true"></div>
    <div class="tenda destra" aria-hidden="true"></div>
    <div class="mantovana" aria-hidden="true"></div>
  </section>
</template>

<style scoped>
.scena {
  --lato: min(88vh, 820px, 100vw);
  --tavolo: #6B0C2A;
  --velluto: #4D1726;
  position: relative;
  height: var(--lato);
  overflow: hidden;
  background:
    radial-gradient(ellipse 60% 70% at 50% 40%, color-mix(in srgb, var(--sfondo, #80246F) 70%, #000) 0%, #1c0716 100%);
}

/* il quadrato del disegno: tutte le misure qui dentro sono in % del suo lato */
.quadrato {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: var(--lato);
  height: var(--lato);
  translate: -50% 0;
}

/* ── IL CERCHIO E LE LAMPADINE ── */
.cerchio {
  position: absolute;
  left: 52%;
  top: 33%;
  width: 74%;
  aspect-ratio: 1;
  translate: -50% -50%;
  border-radius: 50%;
  background: radial-gradient(circle, #2a6573 0%, #1E4E5A 55%, #163c45 100%);
  box-shadow:
    inset 0 0 0 10px #163c45,
    inset 0 0 0 12px #CDA36F,
    inset 0 0 0 22px #163c45,
    inset 0 0 0 23px color-mix(in srgb, #CDA36F 60%, transparent),
    0 0 80px rgba(0, 0, 0, 0.5);
}

/* ogni lampadina è un braccio che parte dal centro: la lampadina sta in cima */
.lampadina {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 54%;
  transform-origin: 0 0;
}
.lampadina i {
  position: absolute;
  bottom: 0;
  left: -7px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #FFE9B8;
  box-shadow: 0 0 10px 3px rgba(255, 214, 140, 0.8), 0 0 28px 8px rgba(255, 190, 100, 0.35);
  animation: brilla 2.4s ease-in-out var(--ritardo) infinite;
}
@keyframes brilla {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

/* ── LE CARTE CHE GIRANO ── */
.carta-orbita {
  position: absolute;
  z-index: 1;
  width: 11%;
  translate: -50% -50%;
  filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.5));
  transition: opacity 1.2s;
  pointer-events: none;
}

/* ── LA GATTA ── */
.livello {
  position: absolute;
  z-index: 3;
  height: auto;
  pointer-events: none;
}
.coda { z-index: 2; transform-origin: 60% 100%; animation: coda 4s ease-in-out infinite; }
@keyframes coda {
  0%, 100% { rotate: -3deg; }
  50% { rotate: 4deg; }
}
.ciondolo { transform-origin: 50% 0; animation: ciondolo 3.2s ease-in-out infinite; }
@keyframes ciondolo {
  0%, 100% { rotate: -4deg; }
  50% { rotate: 4deg; }
}
.zampa-su { z-index: 8; animation: zampa 3.6s ease-in-out infinite; }
@keyframes zampa {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -1.2%; }
}
.sopra { z-index: 8; }
.fiamma { transform-origin: 50% 100%; animation: fiamma 0.9s ease-in-out infinite alternate; }
@keyframes fiamma {
  0% { scale: 1 1; rotate: -2deg; }
  50% { scale: 0.92 1.08; }
  100% { scale: 1.04 0.95; rotate: 2deg; }
}
/* la luce della candela sul tavolo */
.alone {
  position: absolute;
  z-index: 7;
  left: 10.6%;
  top: 45%;
  width: 30%;
  aspect-ratio: 1;
  translate: -50% -50%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 200, 120, 0.28), transparent 65%);
  animation: brilla 1.8s ease-in-out infinite;
  pointer-events: none;
}

/* ── IL TAVOLO ── */
.tavolo {
  position: absolute;
  z-index: 6;
  left: 50%;
  top: 61.4%;
  width: 176%;
  height: 63%;
  translate: -50% 0;
  border-radius: 50%;
  background: radial-gradient(ellipse 50% 40% at 50% 10%, #7a1232, var(--tavolo) 70%);
}

/* ── SUL TAVOLO: la domanda ── */
.sul-tavolo {
  position: absolute;
  z-index: 9;
  left: 50%;
  top: calc(100% - var(--lato) * 0.32);   /* poco sotto il bordo del tavolo */
  width: min(560px, 70%);
  translate: -50% 0;
  text-align: center;
  color: #FBF1DE;
}

/* ── IL SIPARIO ── */
.tenda {
  position: absolute;
  z-index: 10;
  top: 0;
  bottom: 0;
  width: 51%;
  background:
    repeating-linear-gradient(90deg,
      rgba(0, 0, 0, 0.35) 0, rgba(0, 0, 0, 0) 3%,
      rgba(255, 255, 255, 0.07) 5%, rgba(0, 0, 0, 0) 7%,
      rgba(0, 0, 0, 0.35) 10%),
    linear-gradient(var(--velluto), #3a0f1c);
  transition: scale 2.2s cubic-bezier(0.7, 0, 0.2, 1);
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.6);
}
.sinistra { left: 0; transform-origin: 0 50%; }
.destra { right: 0; transform-origin: 100% 50%; }
/* aperto: le tende si raccolgono ai lati */
.aperto .tenda { scale: 0.14 1; }

.mantovana {
  position: absolute;
  z-index: 11;
  left: 0;
  right: 0;
  top: 0;
  height: 9%;
  background:
    radial-gradient(ellipse 50% 100% at 50% 0, var(--velluto) 70%, transparent 71%) 0 0 / 120px 100%,
    linear-gradient(var(--velluto), var(--velluto)) 0 0 / 100% 45% no-repeat;
  filter: drop-shadow(0 8px 10px rgba(0, 0, 0, 0.5));
}

/* ── SCHERMI PIÙ STRETTI E TELEFONO: la domanda va sotto il disegno, sul tavolo che continua ── */
@media (max-width: 1299px) {
  .scena { height: auto; }
  .quadrato { position: relative; left: auto; translate: none; margin: 0 auto; }
  .sul-tavolo {
    position: relative;
    left: auto;
    top: auto;
    width: auto;
    translate: none;
    margin-top: -2px;
    z-index: 9;
    padding: 10px 22px 44px;
    background: var(--tavolo);
  }
  .sul-tavolo > * { max-width: 560px; margin: 0 auto; }
  .tenda { height: var(--lato); bottom: auto; }
}
@media (max-width: 800px) {
  .lampadina i { width: 9px; height: 9px; left: -4.5px; }
  .mantovana { height: 6%; background-size: 70px 100%, 100% 45%; }
}

/* ── MENO MOVIMENTO ── */
.fermo .tenda { scale: 0.14 1; transition: none; }
.fermo .coda, .fermo .ciondolo, .fermo .zampa-su, .fermo .fiamma, .fermo .lampadina i, .fermo .alone { animation: none; }
</style>
