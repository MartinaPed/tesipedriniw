<!--
  IL DRINK A STRATI (rubrica "Un arcano al bar")
  Il drink si costruisce mentre scorri la pagina, un ingrediente alla volta.
  A SINISTRA il testo scorre normalmente: un blocco per ogni ingrediente.
  A DESTRA la coppa resta ferma (position: sticky) e si compone man mano:
  quando il blocco di un ingrediente arriva a metà dello schermo,
    1. l'ingrediente entra volando (una bottiglia che versa, un limone che gocciola…);
    2. la foto della coppa sfuma nella successiva: il liquido sale e cambia colore;
    3. l'ingrediente esce, e quando arriva il blocco dopo si passa al successivo.

  Come funziona "dietro le quinte":
  - ogni blocco di testo è alto uno schermo: così sappiamo che il blocco numero i
    è a metà schermo quando hai scorso i schermate dall'inizio della sezione;
  - le foto della coppa hanno tutte la stessa inquadratura e sono una sopra l'altra:
    ne mostriamo una o due alla volta, con l'opacità (così sembra che il liquido cambi);
  - lo sfondo della sezione prende lo stesso blu della foto visibile, così i bordi spariscono.

  Questo componente è GENERICO: i testi e le immagini glieli passa l'articolo, così:
    <DrinkAStrati :coppe="coppe" :passi="passi" :apertura="apertura" />

  coppe:    le foto della coppa in ordine (dalla vuota alla finale). Ognuna: { immagine, fondo }
            fondo = il colore dello sfondo di quella foto (lo usiamo per la sezione)
  passi:    gli ingredienti in ordine. Ognuno:
            ruolo              → (facoltativo) il ruolo nel drink, es. "Strong"
            ingrediente, dose  → es. "Gin", "45 ml"
            titolo, frase      → il titolo grande e il testo del passo
            immagine           → l'ingrediente scontornato (PNG/WEBP trasparente)
            larghezza          → quanto è grande rispetto alla coppa (0.6 = 60% della coppa)
            punta              → { x, y } in %: il punto dell'immagine da cui cade il liquido
            bersaglio          → { x, y } in %: dove deve arrivare quel punto sulla foto della coppa
            tipo               → 'versa' (bottiglie, limone), 'cade' (ciliegia), 'agita' (shaker)
            coppa              → quale foto della coppa si vede DOPO questo passo (0 = la prima)
            luce               → il colore del bagliore intorno alla coppa in questo passo
  apertura: il testo che si vede prima del primo passo: { etichetta, titolo, testo }
-->
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { publicAssetUrl } from '../../utils/publicAssetUrl.js'

const props = defineProps({
  coppe: Array,
  passi: Array,
  apertura: Object
})

const n = computed(() => props.passi.length)

// a che punto sei: sotto 0 = apertura, poi 0 = inizio del primo passo, 1 = inizio del secondo…
const posizione = ref(-1)
const sezione = ref(null)
const fermo = ref(false)     // chi ha chiesto "meno animazioni"

// quando il blocco di un ingrediente è esattamente a metà schermo, il suo passo è a questo punto
// (0.45 = proprio mentre l'ingrediente sta versando nella coppa)
const AL_CENTRO = 0.45

let inAttesa = false
function aggiorna() {
  if (inAttesa) return
  inAttesa = true
  requestAnimationFrame(() => {
    inAttesa = false
    const el = sezione.value
    if (!el) return
    // quante schermate hai scorso dall'inizio della sezione
    const schermate = -el.getBoundingClientRect().top / window.innerHeight
    // il blocco 0 è l'apertura, il blocco 1 è il primo ingrediente…
    posizione.value = schermate - 1 + AL_CENTRO
  })
}

function misura() {
  fermo.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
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

// ── PICCOLI ATTREZZI PER I CALCOLI ──
const tra = (x, a, b) => Math.min(Math.max((x - a) / (b - a), 0), 1)   // da 0 a 1 tra a e b
const morbido = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const mescola = (a, b, t) => a + (b - a) * t

// il passo attuale (0 = primo) e quanto sei avanti nel passo (da 0 a 1)
const passo = computed(() => Math.min(Math.max(Math.floor(posizione.value), 0), n.value - 1))
const avanti = computed(() => {
  if (posizione.value < 0) return 0
  if (posizione.value >= n.value) return 1
  return posizione.value - passo.value
})
const inApertura = computed(() => posizione.value < -0.05)

// ── LA COPPA ──
// "livello" = quale foto della coppa si vede, anche a metà tra due (es. 1.5 = metà gin, metà maraschino)
// La foto cambia nella parte centrale del passo, mentre l'ingrediente sta versando.
const livello = computed(() => {
  if (posizione.value < 0) return 0
  const p = props.passi[passo.value]
  const prima = passo.value === 0 ? 0 : props.passi[passo.value - 1].coppa
  const quando = p.tipo === 'cade' ? [0.4, 0.47] : [0.3, 0.58]
  return mescola(prima, p.coppa, morbido(tra(avanti.value, quando[0], quando[1])))
})

function opacitaCoppa(k) {
  // la foto "k" si vede piena quando il livello è k, e sfuma verso le vicine
  return Math.max(0, 1 - Math.abs(livello.value - k))
}

// lo sfondo della sezione: lo stesso blu delle foto (mescolato tra le due visibili)
function esadecimaleInRgb(h) {
  const v = parseInt(h.slice(1), 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}
const sfondo = computed(() => {
  const a = Math.floor(livello.value)
  const b = Math.min(a + 1, props.coppe.length - 1)
  const t = livello.value - a
  const ca = esadecimaleInRgb(props.coppe[a].fondo)
  const cb = esadecimaleInRgb(props.coppe[b].fondo)
  const c = ca.map((x, i) => Math.round(mescola(x, cb[i], t)))
  return `rgb(${c.join(',')})`
})

// il bagliore intorno alla coppa: prende il colore del passo, più forte quando l'ingrediente versa
const stileLuce = computed(() => {
  if (posizione.value < 0) return { opacity: 0 }
  const p = props.passi[passo.value]
  const forza = Math.sin(Math.PI * tra(avanti.value, 0.15, 0.9))
  return { background: `radial-gradient(closest-side, ${p.luce}, transparent)`, opacity: forza * 0.5 }
})

// ── L'INGREDIENTE CHE ENTRA ──
// Il suo "punto di versata" (punta) viene messo esattamente sul bersaglio della coppa;
// poi lo spostiamo da fuori (entrata) a lì (versa) e di nuovo fuori (uscita).
function stileIngrediente(i) {
  const p = props.passi[i]
  // si vede solo durante il suo passo
  if (posizione.value < 0 || i !== passo.value) return { opacity: 0, visibility: 'hidden' }
  const t = avanti.value
  let dx = 0, dy = 0, giro = 0, luce = 1

  if (p.tipo === 'cade') {
    // la ciliegia cade dall'alto dentro la coppa, poi "entra" nella foto
    const c = morbido(tra(t, 0.08, 0.4))
    dy = mescola(-170, 0, c)
    giro = mescola(-25, 0, c)
    luce = Math.min(tra(t, 0.05, 0.15), 1 - tra(t, 0.4, 0.47))
  } else {
    const dentro = morbido(tra(t, 0.02, 0.28))   // entrata
    const fuori = morbido(tra(t, 0.62, 0.88))    // uscita
    dx = mescola(130, 0, dentro) + mescola(0, 110, fuori)
    dy = mescola(-90, 0, dentro) + mescola(0, -100, fuori)
    giro = mescola(28, 0, dentro) + mescola(0, 24, fuori)
    luce = Math.min(tra(t, 0.02, 0.16), 1 - tra(t, 0.72, 0.88))
    if (p.tipo === 'agita') {
      // lo shaker trema mentre è vicino alla coppa
      const scossa = tra(t, 0.25, 0.32) * (1 - tra(t, 0.58, 0.64))
      giro += Math.sin(t * 160) * 9 * scossa
      dy += Math.cos(t * 160) * 3 * scossa
    }
  }
  return {
    left: p.bersaglio.x + '%',
    top: p.bersaglio.y + '%',
    width: p.larghezza * 100 + '%',
    opacity: luce,
    transform: `translate(${dx}%, ${dy}%) rotate(${giro}deg)`
  }
}

const dueCifre = (x) => String(x).padStart(2, '0')
</script>

<template>
  <!-- VERSIONE FERMA (meno animazioni): i passi uno sotto l'altro, con la coppa finita -->
  <section v-if="fermo" class="lista-ferma">
    <img :src="publicAssetUrl(coppe[coppe.length - 1].immagine)" alt="La coppa di Aviation finita" class="coppa-ferma" />
    <ol>
      <li v-for="p in passi" :key="p.ingrediente">
        <strong>{{ p.ingrediente }}, {{ p.dose }}</strong> · <em>{{ p.titolo }}</em>. {{ p.frase }}
      </li>
    </ol>
  </section>

  <!-- VERSIONE IN MOVIMENTO: testo a sinistra che scorre, coppa a destra ferma -->
  <section v-else ref="sezione" class="drink" :style="{ '--fondo-drink': sfondo }">
    <!-- A SINISTRA: i blocchi di testo, uno per schermata -->
    <div class="testi">
      <div class="blocco apertura">
        <p class="numero">{{ apertura.etichetta }}</p>
        <h2>{{ apertura.titolo }}</h2>
        <p class="frase">{{ apertura.testo }}</p>
        <p class="scorri">↓ scorri per prepararlo</p>
      </div>

      <div v-for="(p, i) in passi" :key="'t' + i" class="blocco" :class="{ ora: i === passo && !inApertura }">
        <p class="numero">{{ dueCifre(i + 1) }} / {{ dueCifre(n) }}</p>
        <p class="ingrediente-nome">
          <em v-if="p.ruolo" class="ruolo">{{ p.ruolo }}</em>
          {{ p.ingrediente }} <span>{{ p.dose }}</span>
        </p>
        <h2>{{ p.titolo }}</h2>
        <p class="frase">{{ p.frase }}</p>
      </div>
    </div>

    <!-- A DESTRA: la coppa, ferma mentre il testo scorre -->
    <div class="palco" aria-hidden="true">
      <div class="coppa">
        <div class="luce" :style="stileLuce"></div>
        <img
          v-for="(c, k) in coppe"
          :key="c.immagine"
          :src="publicAssetUrl(c.immagine)"
          alt=""
          class="foto-coppa"
          :style="{ opacity: opacitaCoppa(k) }"
        />
        <!-- GLI INGREDIENTI: entrano, versano, escono -->
        <div
          v-for="(p, i) in passi"
          :key="p.ingrediente"
          class="ingrediente"
          :style="stileIngrediente(i)"
        >
          <img :src="publicAssetUrl(p.immagine)" alt="" :style="{ translate: `-${p.punta.x}% -${p.punta.y}%` }" />
        </div>
      </div>

      <!-- I PUNTINI DEI PASSI, sotto la coppa -->
      <ol class="puntini">
        <li v-for="(p, i) in passi" :key="'d' + i" :class="{ fatto: posizione >= i + 0.5, ora: i === passo && !inApertura }"></li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* ── LA SEZIONE: due colonne, testo a sinistra e coppa a destra ── */
.drink {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr);
  background: var(--fondo-drink);
  color: #FBF1DE;
}

/* ── A SINISTRA: I BLOCCHI DI TESTO ── */
.testi {
  position: relative;
  z-index: 2;
  padding: 0 4vw 0 7vw;
}

/* ogni blocco è alto uno schermo, con il testo a metà */
.blocco {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 480px;
  opacity: 0.35;               /* i blocchi lontani sono un po' spenti… */
  transition: opacity 0.5s ease;
}
.blocco.ora,
.blocco.apertura {
  opacity: 1;                  /* …quello del passo attuale è acceso */
}
/* l'ultimo blocco ha un po' di spazio in più sotto, per vedere la ciliegia cadere */
.blocco:last-child {
  min-height: 130vh;
}

.numero {
  margin: 0 0 18px;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.8;
}

.ingrediente-nome {
  margin: 0 0 10px;
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
}
.ingrediente-nome span {
  margin-left: 10px;
  color: #CDA36F;
}

/* il ruolo (strong, sweet, sour…): in oro, in corsivo, prima del nome */
.ingrediente-nome .ruolo {
  margin-right: 10px;
  padding-right: 12px;
  border-right: 1px solid rgba(251, 241, 222, 0.4);
  font-family: var(--titoli);
  font-size: 18px;
  letter-spacing: 1px;
  text-transform: none;
  color: #CDA36F;
}

h2 {
  margin: 0 0 22px;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(52px, 6.4vw, 96px);
  line-height: 0.95;
}

.frase {
  margin: 0;
  font-family: var(--titoli);
  font-size: 22px;
  line-height: 1.4;
  color: #E9D8B8;
}

.scorri {
  margin: 34px 0 0;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.7;
}

/* ── A DESTRA: LA COPPA FERMA ── */
.palco {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
}

.coppa {
  position: absolute;
  top: 56%;                  /* un po' sotto il centro: sopra resta spazio per le bottiglie che versano */
  left: 50%;
  height: min(76vh, 760px);
  aspect-ratio: 4 / 5;
  translate: -50% -50%;
}

/* le foto della coppa: una sopra l'altra.
   La maschera sfuma i bordi della foto nello sfondo della sezione, così non si vede il rettangolo */
.foto-coppa {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  -webkit-mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%);
  mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%);
}

/* il bagliore colorato intorno alla coppa: schiarisce lo sfondo con il colore del passo */
.luce {
  position: absolute;
  inset: -10%;
  z-index: 2;
  pointer-events: none;
  mix-blend-mode: screen;
}

/* l'ingrediente: il suo punto di versata è posizionato sul bersaglio della coppa */
.ingrediente {
  position: absolute;
  z-index: 3;
  /* l'angolo in alto a sinistra è il punto di versata: ruota intorno a quello */
  transform-origin: 0 0;
  will-change: transform, opacity;
}
.ingrediente img {
  display: block;
  width: 100%;
  filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.45));
}

/* ── I PUNTINI DEI PASSI ── */
.puntini {
  position: absolute;
  left: 50%;
  bottom: 32px;
  translate: -50% 0;
  display: flex;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.puntini li {
  width: 26px;
  height: 2px;
  background: rgba(251, 241, 222, 0.25);
  transition: background 0.4s ease;
}
.puntini li.fatto,
.puntini li.ora {
  background: #CDA36F;
}

/* ── TELEFONO: la coppa ferma in alto, il testo che scorre sotto ── */
@media (max-width: 900px) {
  .drink {
    grid-template-columns: 1fr;
  }
  /* la coppa viene prima (in alto) e resta ferma; il testo le passa sotto */
  .palco {
    grid-row: 1;
    grid-column: 1;
    height: 56vh;
    z-index: 3;
    background: var(--fondo-drink);
  }
  .testi {
    grid-row: 1;
    grid-column: 1;
    padding: 0 24px;
  }
  .coppa {
    top: 54%;
    height: 46vh;
  }
  .blocco {
    padding-top: 58vh;         /* il testo compare nella metà bassa, sotto la coppa */
    justify-content: flex-start;
  }
  .blocco:last-child {
    min-height: 120vh;
  }
  h2 {
    font-size: 42px;
    margin-bottom: 12px;
  }
  .frase {
    font-size: 17px;
  }
  .numero {
    margin-bottom: 10px;
  }
  .puntini {
    bottom: 10px;
  }
}

/* ── VERSIONE FERMA ── */
.lista-ferma {
  max-width: 680px;
  margin: 0 auto;
  padding: 60px 24px;
}
.coppa-ferma {
  display: block;
  width: min(360px, 80%);
  margin: 0 auto 32px;
  border-radius: 12px;
}
.lista-ferma li {
  margin-bottom: 14px;
  line-height: 1.6;
}
</style>
