<!--
  PAGINA DELL'APPROFONDIMENTO: si apre all'indirizzo
  /numero/00/mazzo-colleoni, /numero/00/lettura-carte ...
  La cornice (colori, apertura, fascia, footer) è uguale per tutti gli approfondimenti;
  il CONTENUTO invece è un componente dedicato, diverso per ognuno.
-->
<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { numeri } from '../data/numeri.js'
import SitoFooter from '../components/SitoFooter.vue'
import SegnoZampa from '../components/SegnoZampa.vue'
import { publicAssetUrl } from '../utils/publicAssetUrl.js'
// GLI ARTICOLI: ognuno ha il suo file, in una cartella per numero
// (src/components/articoli/00-matto, 01-bagatto...)
// N°00 Il Matto
import Aviation from '../components/articoli/00-matto/Aviation.vue'
import StoriaDelMatto from '../components/articoli/00-matto/StoriaDelMatto.vue'
import IlVoltoDelMatto from '../components/articoli/00-matto/IlVoltoDelMatto.vue'
import InvisibileUmano from '../components/articoli/00-matto/InvisibileUmano.vue'
import MazzoColleoni from '../components/articoli/00-matto/MazzoColleoni.vue'
import LetturaCarte from '../components/articoli/00-matto/LetturaCarte.vue'
import MattoRovesciato from '../components/articoli/00-matto/MattoRovesciato.vue'
// N°01 Il Bagatto
import Bagatelle from '../components/articoli/01-bagatto/Bagatelle.vue'

// quale file usare per ogni articolo: a sinistra l'id che ha in numeri.js,
// a destra il suo componente (quando ne crei uno nuovo, lo aggiungi qui e sopra)
const contenuti = {
  'storia-del-matto': StoriaDelMatto,
  aviation: Aviation,
  'volto-del-matto': IlVoltoDelMatto,
  'invisibile-umano': InvisibileUmano,
  'mazzo-colleoni': MazzoColleoni,
  'lettura-carte': LetturaCarte,
  'matto-rovesciato': MattoRovesciato,
  'bagatelle': Bagatelle
}

const route = useRoute()

const numero = computed(() => numeri.find((n) => n.id === route.params.id))

// cerchiamo in quale lato (A o B) si trova questo approfondimento
const chiaveLato = computed(() =>
  ['A', 'B'].find((l) =>
    numero.value.lati[l].approfondimenti.some((a) => a.id === route.params.approfondimento)
  )
)
const lato = computed(() => numero.value.lati[chiaveLato.value])
const approfondimento = computed(() =>
  lato.value.approfondimenti.find((a) => a.id === route.params.approfondimento)
)

// I COLORI DELLA PAGINA
// Se il lato ha i colori "articoli" in numeri.js (es. il Matto: crema e ottanio),
// l'articolo diventa una pagina stampata. Altrimenti usa i colori del lato, come prima.
const stampata = computed(() => Boolean(lato.value.articoli))
const stilePagina = computed(() => {
  const l = lato.value
  const a = l.articoli
  return {
    background: a ? a.sfondo : `linear-gradient(to bottom, ${l.colore}, ${l.sfumatura || l.colore})`,
    color: a ? a.testo : l.testo,
    '--sfondo': l.colore,                                   // il colore del lato (serve ad alcune interazioni)
    '--sfumatura': l.sfumatura || l.colore,
    '--pagina': a ? a.sfondo : l.colore,                    // il colore di fondo di questa pagina
    // bordeaux: numeri, citazioni, dettagli (se il lato non ce l'ha, non lo scriviamo
    // e ogni elemento usa il suo colore di riserva, es. var(--accento, currentColor))
    '--accento': a ? a.accento : undefined,
    '--cornice': a ? a.inchiostro : 'var(--inchiostro)'     // il nero delle cornici delle carte
  }
})

// L'APERTURA CON IL DETTAGLIO DELLA CARTA (se c'è in numeri.js)
const apertura = computed(() => approfondimento.value.apertura)
const stileDettaglio = computed(() => ({
  // object-position: quale parte della carta resta dentro la finestra (se la carta è più alta della finestra)
  objectPosition: `${apertura.value.x}% ${apertura.value.y}%`,
  transformOrigin: `${apertura.value.x}% ${apertura.value.y}%`,
  transform: `scale(${apertura.value.zoom})`
}))

// che numero ha questo approfondimento nel suo lato: 01, 02...
const indice = computed(() => lato.value.approfondimenti.indexOf(approfondimento.value) + 1)

// ── LA BARRA DI LETTURA ──
// "letto" va da 0 (inizio pagina) a 1 (fine pagina): la barra in alto si allunga di conseguenza
const letto = ref(0)
let inAttesa = false

function aggiornaLettura() {
  // requestAnimationFrame: aggiorniamo una volta per "fotogramma", non a ogni pixel di scroll
  if (inAttesa) return
  inAttesa = true
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    letto.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
    inAttesa = false
  })
}

// quando la pagina si apre iniziamo ad ascoltare lo scroll, quando si chiude smettiamo
onMounted(() => {
  window.addEventListener('scroll', aggiornaLettura, { passive: true })
  aggiornaLettura()
})
onUnmounted(() => window.removeEventListener('scroll', aggiornaLettura))

// le frasi della fascia (ripetute finché sono almeno 8, come nella pagina del numero)
const frasiFascia = computed(() => {
  const frasi = approfondimento.value.fascia || [approfondimento.value.titolo]
  let lista = [...frasi]
  while (lista.length < 8) lista = lista.concat(frasi)
  return lista
})
</script>

<template>
  <div class="pagina" :class="{ stampata }" :style="stilePagina">
    <!-- 0. BARRA DI LETTURA: sottile, in alto, si riempie mentre leggi.
         scaleX va da 0 a 1: la barra è "schiacciata" all'inizio e si allunga -->
    <div class="barra-lettura" aria-hidden="true" :style="{ transform: `scaleX(${letto})` }"></div>

    <!-- 1. APERTURA -->
    <section class="apertura" :class="{ 'con-dettaglio': apertura }">

      <nav class="barra">
        <RouterLink to="/" class="logo sottolinea">Arcanamente</RouterLink>
        <!-- torniamo alla pagina del numero, sul lato giusto -->
        <RouterLink :to="'/numero/' + numero.id + '?lato=' + chiaveLato" class="indietro sottolinea">
          ← N°{{ numero.id }} · {{ lato.nome }}
        </RouterLink>
      </nav>

      <p class="etichetta">
        N°{{ numero.id }} · Lato {{ chiaveLato }} · Approfondimento 0{{ indice }}
      </p>
      <h1>{{ approfondimento.titolo }}</h1>

      <div class="sotto-titolo">
        <p class="sottotitolo">{{ approfondimento.sottotitolo }}</p>
        <p class="intro">{{ approfondimento.anteprima }}</p>
      </div>

      <!-- IL DETTAGLIO DELLA CARTA: una "finestra" storta che mostra solo un pezzo del disegno, ingrandito -->
      <figure v-if="apertura" class="dettaglio" :style="{ rotate: apertura.rotazione + 'deg' }">
        <div class="finestra">
          <img :src="publicAssetUrl(apertura.immagine)" :alt="apertura.alt" :style="stileDettaglio" />
        </div>
        <!-- la didascalia: quella scritta in numeri.js oppure, se non c'è, "Il Matto, dettaglio" -->
        <figcaption>fig. 0{{ indice }} · {{ apertura.didascalia || numero.nome + ', dettaglio' }}</figcaption>
      </figure>
    </section>

    <!-- 2. LA FASCIA CHE SCORRE (stili in style.css) -->
    <div class="fascia con-linee" aria-hidden="true">
      <div class="fascia-binario">
        <template v-for="copia in 2" :key="copia">
          <!-- tra una frase e l'altra, la zampa (il segno di Arcanamente) -->
          <span v-for="(frase, i) in frasiFascia" :key="copia + '-' + i">{{ frase }} <SegnoZampa class="zampa" /></span>
        </template>
      </div>
    </div>

    <!-- 3. IL CONTENUTO: <component :is> mostra il componente giusto per questo approfondimento -->
    <component :is="contenuti[approfondimento.id]" />

    <SitoFooter />
  </div>
</template>

<style scoped>
.pagina {
  min-height: 100vh;
  position: relative;
}

/* LA GRANA DELLA CARTA: un velo di "rumore" leggerissimo sopra tutta la pagina,
   così il crema sembra carta stampata e non uno schermo piatto.
   Il rumore è disegnato da un piccolo SVG (feTurbulence) scritto direttamente qui.
   pointer-events: none = non blocca i clic; mix-blend-mode: multiply = scurisce appena */
.stampata::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 20;
  pointer-events: none;
  opacity: 0.22;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.2 0 0 0 0 0.1 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
}

/* la zampa nella fascia: più piccola del testo, nel colore d'accento */
.zampa {
  font-size: 0.55em;
  margin-left: 18px;
  color: var(--accento, currentColor);
  vertical-align: 0.15em;
}

/* ── APERTURA ── */
.apertura {
  position: relative;       /* il dettaglio della carta si posiziona rispetto a questa sezione */
  padding: 36px 40px 100px;
}

/* il titolo sta SOPRA il dettaglio della carta: può sovrapporsi, come in una rivista */
.apertura h1,
.apertura .etichetta,
.apertura .sotto-titolo {
  position: relative;
  z-index: 1;
}

/* IL DETTAGLIO DELLA CARTA, a destra */
.dettaglio {
  position: absolute;
  top: 100px;
  right: 7vw;
  width: min(28vw, 390px);
  margin: 0;
}

/* la finestra: cornice nera come le tue carte, e dentro solo un pezzo del disegno */
.finestra {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 10px solid var(--cornice);
  border-radius: 14px;
  background: var(--cornice);
  box-shadow: 0 24px 50px -18px rgba(0, 0, 0, 0.45);
}

.finestra img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* all'apertura il dettaglio si "avvicina" piano */
  animation: avvicina 1.6s var(--ease) both;
}

@keyframes avvicina {
  from { scale: 0.85; opacity: 0; }
}

.dettaglio figcaption {
  margin-top: 14px;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 16px;
  color: var(--accento, currentColor);
}

/* con il dettaglio a destra, il titolo va a capo prima (es. "Il volto / del Matto")
   così tocca appena il disegno, senza coprirlo */
.con-dettaglio h1 {
  max-width: 64%;
}

/* e il sottotitolo e l'introduzione stanno a sinistra, uno sotto l'altro */
.con-dettaglio .sotto-titolo {
  flex-direction: column;
  max-width: 52%;
  gap: 20px;
}

/* il sottotitolo nel colore d'accento */
.stampata .sottotitolo {
  color: var(--accento, currentColor);
}

.barra {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 150px;
}

.barra a {
  color: inherit;
  text-decoration: none;
}



.logo {
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 3px;
}

.etichetta {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin: 0 0 0 60px;
}

h1 {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(64px, 11.5vw, 168px);
  line-height: 0.92;
  letter-spacing: -0.01em;
  margin: 24px 0 0 52px;
  max-width: 1240px;
}

.sotto-titolo {
  display: flex;
  justify-content: space-between;   /* sottotitolo a sinistra, intro a destra */
  align-items: flex-start;
  gap: 40px;
  flex-wrap: wrap;
  margin: 28px 60px 0;
}

.sottotitolo {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 32px;
  margin: 0;
}

.intro {
  max-width: 460px;
  font-size: 17px;
  line-height: 1.6;
  margin: 6px 0 0;
}

/* la fascia qui ha una riga sopra e una sotto, e scorre piano */
.con-linee {
  border-top: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
}

.fascia-binario {
  animation-duration: 135s;
}

@media (max-width: 900px) {
  .apertura {
    padding: 28px 24px 64px;
  }
  /* sul telefono il dettaglio della carta va sotto il titolo */
  .con-dettaglio h1 {
    max-width: none;
  }
  .dettaglio {
    position: static;
    width: 70%;
    margin: 40px auto 0;
  }
  .con-dettaglio .sotto-titolo {
    max-width: none;
  }
  .barra {
    margin-bottom: 80px;
  }
  .etichetta,
  h1,
  .sotto-titolo {
    margin-left: 0;
    margin-right: 0;
  }
}

/* ── BARRA DI LETTURA ── */
.barra-lettura {
  position: fixed;          /* resta ferma in alto anche quando scorri */
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: currentColor; /* il colore del testo del lato */
  transform-origin: left;   /* si allunga da sinistra verso destra */
  transform: scaleX(0);
  z-index: 10;
}

/* ── ANIMAZIONE D'APERTURA (sale è in style.css) ── */
.apertura .etichetta    { animation: sale var(--dur) var(--ease) 0.1s both; }
.apertura h1            { animation: sale var(--dur) var(--ease) 0.25s both; }
.apertura .sotto-titolo { animation: sale var(--dur) var(--ease) 0.45s both; }
</style>
