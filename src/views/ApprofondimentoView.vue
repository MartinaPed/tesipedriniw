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
// GLI ARTICOLI: ognuno ha il suo file, in una cartella per numero
// (src/components/articoli/00-matto, 01-bagatto...)
// N°00 Il Matto
import IlVoltoDelMatto from '../components/articoli/00-matto/IlVoltoDelMatto.vue'
import InvisibileUmano from '../components/articoli/00-matto/InvisibileUmano.vue'
import MazzoColleoni from '../components/articoli/00-matto/MazzoColleoni.vue'
import LetturaCarte from '../components/articoli/00-matto/LetturaCarte.vue'
// N°01 Il Bagatto
import Bagatelle from '../components/articoli/01-bagatto/Bagatelle.vue'

// quale file usare per ogni articolo: a sinistra l'id che ha in numeri.js,
// a destra il suo componente (quando ne crei uno nuovo, lo aggiungi qui e sopra)
const contenuti = {
  'volto-del-matto': IlVoltoDelMatto,
  'invisibile-umano': InvisibileUmano,
  'mazzo-colleoni': MazzoColleoni,
  'lettura-carte': LetturaCarte,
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
  <div
    class="pagina"
    :style="{
      background: `linear-gradient(to bottom, ${lato.colore}, ${lato.sfumatura || lato.colore})`,
      color: lato.testo,
      '--sfondo': lato.colore,
      '--sfumatura': lato.sfumatura || lato.colore
    }"
  >
    <!-- 0. BARRA DI LETTURA: sottile, in alto, si riempie mentre leggi.
         scaleX va da 0 a 1: la barra è "schiacciata" all'inizio e si allunga -->
    <div class="barra-lettura" aria-hidden="true" :style="{ transform: `scaleX(${letto})` }"></div>

    <!-- 1. APERTURA -->
    <section class="apertura">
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
    </section>

    <!-- 2. LA FASCIA CHE SCORRE (stili in style.css) -->
    <div class="fascia con-linee" aria-hidden="true">
      <div class="fascia-binario">
        <template v-for="copia in 2" :key="copia">
          <span v-for="(frase, i) in frasiFascia" :key="copia + '-' + i">{{ frase }} ✦</span>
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
}

/* ── APERTURA ── */
.apertura {
  padding: 36px 40px 100px;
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
