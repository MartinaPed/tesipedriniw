<!--
  LATO DELLA RIVISTA: una "faccia" della pagina del numero.
  Lo usiamo per il lato A e per il lato B: la struttura è la stessa,
  cambiano solo i contenuti e i colori (che arrivano dai dati).
-->
<script setup>
import { computed } from 'vue'
import { publicAssetUrl } from '../utils/publicAssetUrl.js'
import SitoFooter from './SitoFooter.vue'
import VoceDizionario from './VoceDizionario.vue'
import SegnoZampa from './SegnoZampa.vue'
import { retroCarte } from '../data/numeri.js'

const props = defineProps({
  numero: Object,   // il numero (es. Il Matto)
  lato: Object,     // il lato da mostrare (A o B)
  parole: Array     // le parole del glossario nate in questo numero
})

// "emit" serve per mandare un messaggio alla pagina che ci contiene:
// qui diciamo "hanno cliccato cambia lato!"
const emit = defineEmits(['cambia-lato'])

// siamo sul lato B? (serve per capovolgere la carta)
const latoB = computed(() => props.lato === props.numero.lati.B)

// l'altro lato: il suo nome compare in grande sul bottone in fondo
const altroLato = computed(() => (latoB.value ? props.numero.lati.A : props.numero.lati.B))

// le frasi che scorrono: nei dati sono una lista [ ... ].
// Se non ci sono, usiamo nome del numero e del lato.
// Le ripetiamo finché sono almeno 8, così la fascia è sempre più larga dello schermo
// i numeri romani, come quelli degli arcani: 1 → I, 2 → II...
const romani = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

// IL VENTAGLIO di un approfondimento: sempre 3 carte.
// Nei dati (numeri.js, "ventaglio") ogni carta può essere:
//   '/percorso.png'                    → un'immagine intera (es. una carta Colleoni, la tua carta del Matto)
//   { disegno, nome, anno }            → un disegno dentro la cornice delle tue carte
//   { immagine, capovolta: true }      → un'immagine intera, a testa in giù
//   null                               → una carta coperta
// Se il ventaglio non c'è, mostriamo 3 carte coperte.
// Le carte coperte usano il RETRO DELLE TUE CARTE (retroCarte in numeri.js);
// finché non c'è, usano il dorso disegnato in codice, con la zampa.
function carteVentaglio(app) {
  const lista = app.ventaglio || [null, null, null]
  return lista.map((c) => {
    if (c === null) return retroCarte ? { tipo: 'immagine', src: retroCarte } : { tipo: 'dorso' }
    if (typeof c === 'string') return { tipo: 'immagine', src: c }
    if (c.immagine) return { tipo: 'immagine', src: c.immagine, capovolta: c.capovolta }
    return { tipo: 'disegno', ...c }
  })
}

const frasiFascia = computed(() => {
  const frasi = props.lato.fascia || [props.numero.nome + ' · ' + props.lato.nome]
  let lista = [...frasi]
  while (lista.length < 8) lista = lista.concat(frasi)
  return lista
})
</script>

<template>
  <!-- --sfondo è una variabile CSS: ci serve per il tasto quando ci passi sopra -->
  <!-- lo sfondo sfuma dall'alto (colore) al basso (sfumatura): colori presi dai dati -->
  <div
    class="lato"
    :style="{
      background: `linear-gradient(to bottom, ${lato.colore}, ${lato.sfumatura || lato.colore})`,
      color: lato.testo,
      '--sfondo': lato.colore,
      '--sfumatura': lato.sfumatura || lato.colore
    }"
  >

    <!-- 1. APERTURA: a tutto schermo, come la copertina -->
    <section class="apertura">
      <nav class="barra">
        <RouterLink to="/" class="logo">Arcanamente</RouterLink>
        <RouterLink to="/" class="indietro sottolinea">← La collana</RouterLink>
      </nav>

      <!-- carta a sinistra e testi a destra, uno accanto all'altro -->
      <div class="titolo">
        <!-- sul lato B aggiungiamo la classe "capovolta": la rivista è girata, quindi anche la carta -->
        <img
          v-if="numero.carta"
          :src="publicAssetUrl(numero.carta)"
          :alt="numero.nome"
          class="carta"
          :class="{ capovolta: latoB }"
        />
        <div class="testi">
          <p class="etichetta">N°{{ numero.id }} · {{ latoB ? 'Lato B' : 'Lato A' }}</p>
          <p class="romano">{{ numero.romano }}</p>
          <h1>{{ lato.nome.startsWith('Lato') ? numero.nome : lato.nome }}</h1>
        </div>
      </div>

      <div class="piede">
        <p>↓ scorri</p>
        <button class="gira-piccolo sottolinea" @click="emit('cambia-lato')">
          <span class="giro">↻</span> Gira la rivista
        </button>
      </div>
    </section>

    <!-- 2. LA FASCIA CHE SCORRE (gli stili sono in style.css)
         come in homepage, la lista è scritta due volte per l'effetto infinito.
         :key="lato.nome" = quando giri la rivista, la fascia riparte da capo con le frasi nuove -->
    <div class="fascia con-linee" aria-hidden="true">
      <div class="fascia-binario" :key="lato.nome">
        <template v-for="copia in 2" :key="copia">
          <!-- tra una frase e l'altra, la zampa (il segno di Arcanamente) -->
          <span v-for="(frase, i) in frasiFascia" :key="copia + '-' + i">{{ frase }} <SegnoZampa class="zampa-fascia" /></span>
        </template>
      </div>
    </div>

    <!-- 3. EDITORIALE: la frase d'apertura in grande, poi il testo su due colonne -->
    <section class="sezione">
      <h2 class="etichetta">Editoriale</h2>
      <p v-if="lato.citazione" class="citazione" v-reveal>{{ lato.citazione }}</p>
      <div class="editoriale" v-reveal="{ tipo: 'up', ritardo: 150 }">
        <p v-for="(paragrafo, i) in lato.editoriale" :key="i">{{ paragrafo }}</p>
      </div>
    </section>

    <!-- 4. APPROFONDIMENTI: uno per riga, numerati come gli arcani (I, II, III…).
         Le righe si alternano: carte a destra, poi a sinistra, poi di nuovo a destra -->
    <section class="sezione">
      <h2 class="etichetta">Approfondimenti</h2>

      <!-- ogni approfondimento è un link alla sua pagina -->
      <RouterLink
        v-for="(app, i) in lato.approfondimenti"
        :key="app.id"
        :to="'/numero/' + numero.id + '/' + app.id"
        class="approfondimento"
        :class="{ rovescio: i % 2 === 1 }"
        v-reveal
      >
        <div class="testo-app">
          <!-- il numero romano con, accanto, la rubrica in piccolo -->
          <p class="indice">
            <span class="romano-app">{{ romani[i] }}</span>
            <!-- la rubrica (se non c'è, il sottotitolo) -->
            <span class="rubrica">{{ app.rubrica || app.sottotitolo }}</span>
          </p>
          <h3>{{ app.titolo }}</h3>
          <!-- il sottotitolo in corsivo, solo se è diverso dalla rubrica -->
          <p v-if="app.rubrica && app.sottotitolo !== app.rubrica" class="sottotitolo">{{ app.sottotitolo }}</p>
          <p class="anteprima">{{ app.anteprima }}</p>
          <p class="leggi"><span class="sottolinea-finta">Leggi</span> <span class="freccia">→</span></p>
        </div>

        <!-- IL VENTAGLIO: 3 carte aperte a ventaglio (vedi carteVentaglio qui sopra) -->
        <div class="ventaglio" aria-hidden="true">
          <template v-for="(c, k) in carteVentaglio(app)" :key="k">
            <!-- un'immagine intera -->
            <img v-if="c.tipo === 'immagine'" :src="publicAssetUrl(c.src)" alt="" class="carta-ventaglio" :class="{ 'a-testa-in-giu': c.capovolta }" />

            <!-- un disegno nella cornice delle tue carte: anno in alto, nome in basso -->
            <span v-else-if="c.tipo === 'disegno'" class="carta-ventaglio incorniciata">
              <span class="cartiglio">{{ c.anno }}</span>
              <span class="riquadro"><img :src="publicAssetUrl(c.disegno)" alt="" /></span>
              <span class="nome-carta">{{ c.nome }}</span>
            </span>

            <!-- una carta coperta: il dorso del mazzo con la zampa -->
            <span v-else class="carta-ventaglio incorniciata coperta">
              <span class="dorso"><SegnoZampa /></span>
            </span>
          </template>
        </div>
      </RouterLink>
    </section>

    <!-- 5. LE PAROLE DI QUESTO LATO (dal glossario) -->
    <section v-if="parole.length" class="sezione">
      <h2 class="etichetta">Le parole di questo lato</h2>
      <div class="parole" v-reveal>
        <VoceDizionario v-for="voce in parole" :key="voce.id" :voce="voce" />
      </div>
    </section>

    <!-- 6. CAMBIA LATO: il nome dell'altro lato, in grande -->
    <section class="sezione cambia">
      <p class="etichetta">Gira la rivista per scoprire l'altra metà del numero</p>
      <!-- al click mandiamo il messaggio "cambia-lato" alla pagina -->
      <button v-reveal @click="emit('cambia-lato')">
        <span class="giro">↻</span>
        {{ altroLato.nome }}
      </button>
    </section>

    <SitoFooter />
  </div>
</template>

<style scoped>
.lato {
  min-height: 100vh;
}

/* tutti i titoletti piccoli in maiuscolo spaziato */
.etichetta {
  font-size: 12px;
  font-weight: normal;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin: 0 0 48px;
}

/* il simbolo ↻: Cormorant non ce l'ha, quindi usiamo DM Sans sottile */
.giro {
  font-family: var(--testi);
  font-weight: 200;
}

/* ── 1. APERTURA ── */
.apertura {
  min-height: 100vh;            /* alta quanto lo schermo */
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.barra {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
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

/* flex mette carta e testi uno ACCANTO all'altro */
.titolo {
  display: flex;
  align-items: center;          /* carta e testi centrati in verticale tra loro */
  justify-content: center;      /* il gruppo sta al centro della pagina */
  gap: clamp(32px, 9vw, 140px); /* spazio tra carta e testi */
}

.carta {
  width: clamp(130px, 21vw, 300px);   /* si rimpicciolisce sugli schermi piccoli */
  flex-shrink: 0;                     /* la carta non si schiaccia */
  display: block;
  border-radius: 14px;
  rotate: -2deg;                      /* un po' storta, come posata sul tavolo */
  box-shadow: 0 18px 40px -8px rgba(0, 0, 0, 0.45);
}

/* lato B: la carta è a testa in giù, come quando giri la rivista */
.capovolta {
  rotate: 182deg;
}

.testi .etichetta {
  margin-bottom: 0;
}

.romano {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(120px, 26vw, 400px);   /* gigante, ma si adatta allo schermo */
  line-height: 0.8;
  margin: 0;
}

h1 {
  font-family: var(--titoli);
  font-weight: 300;
  font-style: italic;
  font-size: clamp(44px, 8vw, 120px);
  line-height: 1;
  margin: 0;
}

.piede {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}

.piede p {
  margin: 0;
}

/* il piccolo "Gira la rivista" in basso a destra */
.gira-piccolo {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 22px;
  padding: 0;
}



/* qui le frasi sono lunghe: la fascia scorre più piano che in homepage */
.fascia-binario {
  animation-duration: 180s;
}

/* la zampa nella fascia: più piccola del testo */
.zampa-fascia {
  font-size: 0.55em;
  margin-left: 18px;
  vertical-align: 0.15em;
}

/* la fascia qui ha una riga sopra e una sotto */
.con-linee {
  border-top: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
}

/* ── SEZIONI ── */
.sezione {
  padding: 120px 100px;
}

/* dalla seconda sezione in poi, una riga sottile sopra */
.sezione + .sezione {
  border-top: 1px solid currentColor;
}

/* ── 3. EDITORIALE ── */
.citazione {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(36px, 4.5vw, 64px);
  line-height: 1.1;
  max-width: 1040px;
  margin: 0 0 56px;
}

.editoriale {
  column-count: 2;          /* il testo va su due colonne, come in rivista */
  column-gap: 64px;
  font-size: 17px;
  line-height: 1.65;
  max-width: 920px;
  margin-left: auto;        /* spinge le colonne verso destra, sotto la citazione */
  margin-right: 60px;
}

.editoriale p {
  margin-top: 0;
}

/* ── 4. APPROFONDIMENTI ── */
.approfondimento {
  color: inherit;              /* il link non diventa blu */
  text-decoration: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

/* una riga sì e una no: le carte passano a sinistra e il testo a destra */
.approfondimento.rovescio {
  flex-direction: row-reverse;
}

/* tra un approfondimento e l'altro, una riga sottile */
.approfondimento + .approfondimento {
  margin-top: 64px;
  padding-top: 64px;
  border-top: 1px solid color-mix(in srgb, currentColor 30%, transparent);
}

.testo-app {
  max-width: 520px;
}

/* il numero romano, come gli arcani, con la rubrica accanto */
.indice {
  display: flex;
  align-items: baseline;
  gap: 18px;
  margin: 0 0 20px;
}

.romano-app {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(56px, 6vw, 88px);
  line-height: 1;
}

.rubrica {
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.approfondimento h3 {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(40px, 4.5vw, 64px);
  line-height: 1;
  margin: 0;
}

.sottotitolo {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 24px;
  margin: 10px 0 0;
}

.anteprima {
  font-size: 17px;
  line-height: 1.6;
  margin: 24px 0 0;
}

.leggi {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 28px;
  margin: 28px 0 0;
}

/* "Leggi": la sottolineatura si disegna quando passi su TUTTA la riga */
.sottolinea-finta {
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 0% 1px;
  transition: background-size 0.5s var(--ease);
}
.approfondimento:hover .sottolinea-finta {
  background-size: 100% 1px;
}
.approfondimento:hover .freccia {
  translate: 6px 0;
}

/* IL VENTAGLIO: le 3 carte stanno una sopra l'altra (grid, tutte nella stessa cella)
   e ognuna è ruotata e spostata in modo diverso */
.ventaglio {
  display: grid;
  place-items: center;
  width: 440px;
  height: 420px;
  flex-shrink: 0;
}

.carta-ventaglio {
  grid-area: 1 / 1;            /* tutte nella stessa cella: si sovrappongono */
  width: 200px;
  aspect-ratio: 7 / 12;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 18px 40px -8px rgba(0, 0, 0, 0.45);
  transition: translate 0.4s ease, rotate 0.4s ease;
}

.carta-ventaglio:nth-child(1) { translate: -110px 20px; rotate: -12deg; }
.carta-ventaglio:nth-child(2) { translate: 0 0;         rotate: 0deg; }
.carta-ventaglio:nth-child(3) { translate: 110px 20px;  rotate: 12deg; }

/* una carta a testa in giù (es. il Matto rovesciato) */
.carta-ventaglio.a-testa-in-giu { scale: -1; }

/* passandoci sopra, il ventaglio si apre un po' di più */
@media (hover: hover) {
  .approfondimento:hover .carta-ventaglio:nth-child(1) { translate: -150px 30px; rotate: -18deg; }
  .approfondimento:hover .carta-ventaglio:nth-child(3) { translate: 150px 30px;  rotate: 18deg; }
}

/* LE CARTE CON LA CORNICE delle tue carte: bordo nero, pannello color carta */
.incorniciata {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 8px;
  background: #040707;
}

.riquadro {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 26px 10px 10px;
  border-radius: 4px;
  background: #FCF3E0;
  box-shadow: inset 0 0 0 1px #4D1726;   /* il filo bordeaux */
}

.riquadro img {
  width: 100%;
  max-height: 100%;
  object-fit: contain;
}

/* l'anno in alto, nel cartiglio, come il numero dei tuoi arcani */
.cartiglio {
  position: absolute;
  top: 14px;
  left: 50%;
  translate: -50% 0;
  z-index: 1;
  padding: 0 10px;
  border: 1px solid #040707;
  border-radius: 6px;
  background: #FCF3E0;
  color: #040707;
  font-family: var(--titoli);
  font-size: 14px;
}

.nome-carta {
  padding: 8px 0 2px;
  text-align: center;
  color: #FCF3E0;
  font-family: var(--titoli);
  font-size: 15px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* LA CARTA COPERTA: il dorso del mazzo, ottanio scuro a puntini con la zampa al centro */
.dorso {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  color: #FCF3E0;
  font-size: 30px;
  background:
    radial-gradient(circle, rgba(252, 243, 224, 0.16) 1.1px, transparent 1.5px) 0 0 / 12px 12px,
    var(--sfumatura, var(--sfondo));
  box-shadow: inset 0 0 0 1px rgba(252, 243, 224, 0.55), inset 0 0 0 6px var(--sfumatura, var(--sfondo)), inset 0 0 0 7px rgba(252, 243, 224, 0.3);
}

/* ── 5. PAROLE ── */
.parole {
  column-count: 2;          /* due colonne, come la pagina di un dizionario */
  column-gap: 96px;
  max-width: 1240px;
}

/* ── 6. CAMBIA LATO ── */
.cambia {
  text-align: center;
}

.cambia .etichetta {
  margin-bottom: 20px;
}

button {
  font-family: var(--titoli);
  font-weight: 300;
  font-style: italic;
  font-size: clamp(56px, 8vw, 120px);
  line-height: 1.1;
  background: transparent;
  color: inherit;                       /* stesso colore del testo */
  border: none;
  cursor: pointer;                      /* manina quando passi sopra */
  padding: 0;
}

.cambia button:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 12px;
}

/* ── SCHERMI PICCOLI ── */
@media (max-width: 900px) {
  .apertura {
    padding: 28px 24px;
  }
  .sezione {
    padding: 80px 24px;
  }
  .editoriale,
  .parole {
    column-count: 1;        /* una colonna sola */
    margin-right: 0;
  }
  .approfondimento,
  .approfondimento.rovescio {
    flex-direction: column;   /* il ventaglio va sotto il testo */
    align-items: flex-start;
  }
  .ventaglio {
    width: 100%;
    height: 300px;
  }
  .carta-ventaglio {
    width: 140px;
  }
  .carta-ventaglio:nth-child(1) { translate: -80px 14px; }
  .carta-ventaglio:nth-child(3) { translate: 80px 14px; }
}

/* ── ANIMAZIONE D'APERTURA (sale e svela sono in style.css) ──
   la carta si scopre dal basso, poi arrivano etichetta, numero romano e titolo */
.carta        { animation: svela 1.3s var(--ease) 0.1s both; }
.testi .etichetta { animation: sale var(--dur) var(--ease) 0.4s both; }
.romano       { animation: sale var(--dur) var(--ease) 0.5s both; }
.testi h1     { animation: sale var(--dur) var(--ease) 0.65s both; }
.piede        { animation: sale var(--dur) var(--ease) 0.9s both; }
</style>
