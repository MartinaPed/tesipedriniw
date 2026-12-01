<!--
  LE CARTE DA GIRARE (rubrica "L'approfondimento")
  Un oggetto chiuso (es. il fagotto del Matto) con il bottone "Apri".
  Clicchi → l'oggetto si apre ed escono delle carte coperte, in fila.
  Clicchi una carta → sotto compare la PRIMA METÀ del racconto (il dritto).
  "↻ Gira la carta" → la carta ruota come le pagine del sito,
  sul retro compare la sua frase e il racconto continua con la SECONDA METÀ.
  Quando hai girato tutte le carte, compare il finale.

  Questo componente è GENERICO: non contiene nessun testo.
  I testi glieli passa l'articolo che lo usa, così:
    <CarteDaGirare :contenitore="fagotto" :carte="carte">
      <template #finale> ...il testo di chiusura... </template>
    </CarteDaGirare>

  Com'è fatto "contenitore":
    immagine → l'oggetto chiuso (percorso dentro la cartella public)
    alt      → la sua descrizione per chi non la vede
    bottone  → il testo del bottone (es. "Apri il fagotto")
    invito   → la scritta sotto, per chi non ha ancora cliccato

  Le carte sono disegnate come quelle del mazzo di Arcanamente: cornice nera,
  l'anno nel cartiglio in alto (al posto del numero dell'arcano) e il nome in basso.
  Sotto ogni carta c'è la didascalia con quello che credeva: quando giri la carta,
  la frase viene barrata, perché era l'errore.

  Ogni carta:
    nome, titolo, anno → il nome della persona, il titolo del capitolo, l'anno
    immagine, alt      → il disegno sul davanti della carta e la sua descrizione
    fronte             → la frase breve sul davanti (il dritto)
    retro              → la frase breve sul retro (il rovescio)
    prima, seconda     → i paragrafi del racconto: prima e dopo aver girato la carta
-->
<script setup>
import { ref, computed, nextTick } from 'vue'
import { publicAssetUrl } from '../../utils/publicAssetUrl.js'
import SegnoZampa from '../SegnoZampa.vue'

const props = defineProps({
  contenitore: Object,
  carte: Array
})

// il contenitore è aperto? (all'inizio no: si vede solo l'oggetto chiuso)
const aperto = ref(false)

// la carta che stai leggendo: un numero (0 = la prima) oppure null = nessuna
const attiva = ref(null)

// quali carte hai già girato: una lista di sì/no, una per carta
const girate = ref(props.carte.map(() => false))

// le hai girate tutte? (every = "tutte quante sono vere")
const tutteGirate = computed(() => girate.value.every(Boolean))

const carta = computed(() => (attiva.value === null ? null : props.carte[attiva.value]))

// "ref" ai pezzi della pagina su cui spostiamo il cursore della tastiera.
// Quelli che stanno dentro il v-for diventano delle liste: per questo poi scriviamo [0]
// (il racconto aperto è sempre uno solo, quindi è il primo della lista)
const bottoniCarte = ref([])   // le carte
const titolo = ref([])         // il titolo del racconto aperto
const seguito = ref([])        // la seconda metà del racconto
const finale = ref(null)       // il testo di chiusura (fuori dal v-for: non è una lista)

// due cifre: 1 → "01"
const dueCifre = (n) => String(n).padStart(2, '0')

// LE CARTE POSATE SUL TAVOLO: ognuna un po' storta e un po' più su o più giù,
// come quando si stendono delle carte vere (gradi e pixel, ripetuti se le carte sono di più)
const storte = [-3, 1.5, 4]
const scalini = [0, 28, 10]

// 1. APRI IL CONTENITORE: escono le carte
async function apri() {
  aperto.value = true
  await nextTick()
  // portiamo la tastiera sulla prima carta, così chi usa un lettore di schermo sa dove è finito
  bottoniCarte.value[0]?.focus()
}

// 2. SCEGLI UNA CARTA: si apre il suo racconto
async function scegli(i) {
  attiva.value = i
  await nextTick()
  titolo.value[0]?.focus()
}

// chi ha chiesto al computer "meno animazioni"? Allora niente scorrimenti morbidi né attese
const pianoPiano = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
// "aspetta" = fermati qualche millisecondo prima di andare avanti
const aspetta = (ms) => new Promise((fatto) => setTimeout(fatto, pianoPiano() ? 0 : ms))
const scorri = () => (pianoPiano() ? 'auto' : 'smooth')

// 3. GIRA LA CARTA: la carta ruota e il racconto continua.
// Il bottone sta sotto il testo, quindi la carta potrebbe essere fuori dallo schermo:
// risaliamo alla carta, così chi legge VEDE la carta girarsi e legge la frase sul retro.
// Poi ci fermiamo: è chi legge a scendere da solo verso la seconda metà, quando vuole.
async function gira() {
  const i = attiva.value
  bottoniCarte.value[i]?.scrollIntoView({ behavior: scorri(), block: 'center' })
  await aspetta(500)                // il tempo di risalire alla carta
  girate.value[i] = true            // la carta ruota
  await nextTick()
  // la tastiera passa alla seconda metà, ma SENZA far scorrere la pagina (preventScroll)
  seguito.value[0]?.focus({ preventScroll: true })
}

// la prossima carta ancora da girare (dopo quella attiva, poi ricomincia dall'inizio)
const prossima = computed(() => {
  const n = props.carte.length
  for (let passo = 1; passo < n; passo++) {
    const i = (attiva.value + passo) % n
    if (!girate.value[i]) return i
  }
  return null
})

// 4. IL FINALE: lo facciamo scorrere fino a vederlo
async function vaiAlFinale() {
  await nextTick()
  finale.value?.scrollIntoView({ behavior: scorri(), block: 'start' })
  finale.value?.focus({ preventScroll: true })
}
</script>

<template>
  <section class="carte-da-girare">
    <!-- 1. IL CONTENITORE CHIUSO: si vede finché non lo apri -->
    <div v-if="!aperto" class="contenitore" v-reveal>
      <img :src="publicAssetUrl(contenitore.immagine)" :alt="contenitore.alt" class="oggetto" />
      <button class="apri sottolinea" @click="apri">{{ contenitore.bottone }}</button>
      <p class="invito">{{ contenitore.invito }}</p>
    </div>

    <!-- 2. LE CARTE: sparse sul tavolo sul computer, una sotto l'altra sul telefono.
         Il racconto della carta aperta sta subito dopo la sua carta (sul telefono)
         oppure sotto tutte le carte (sul computer): lo decide "order" nel CSS -->
    <div v-else class="tavolo">
      <template v-for="(c, i) in carte" :key="c.nome">
        <!-- IL POSTO della carta sul tavolo: la carta + la didascalia sotto -->
        <div
          class="posto"
          :class="{ girata: girate[i], attiva: attiva === i }"
          :style="{
            '--storta': storte[i % storte.length] + 'deg',
            '--scalino': scalini[i % scalini.length] + 'px',
            '--ritardo-uscita': i * 150 + 'ms'
          }"
        >
          <!-- LA CARTA: è un bottone, così si apre anche con la tastiera -->
          <button
            ref="bottoniCarte"
            class="carta"
            :aria-expanded="attiva === i"
            :aria-controls="'racconto-' + i"
            :aria-label="c.nome + ', ' + c.anno + (girate[i] ? ': ' + c.retro : ': ' + c.fronte)"
            @click="scegli(i)"
          >
            <!-- l'interno ruota; le due facce stanno una dietro l'altra -->
            <span class="interno" aria-hidden="true">
              <!-- DAVANTI: come le carte del mazzo -->
              <span class="faccia davanti">
                <span class="cartiglio">{{ c.anno }}</span>
                <span class="riquadro">
                  <img :src="publicAssetUrl(c.immagine)" alt="" class="disegno" />
                </span>
                <span class="nome">{{ c.nome }}</span>
              </span>
              <!-- DIETRO: il dorso del mazzo, con la zampa e la scoperta -->
              <span class="faccia dietro">
                <span class="dorso">
                  <SegnoZampa class="zampa" />
                  <span class="frase">{{ c.retro }}</span>
                  <span class="firma">{{ c.nome }}</span>
                </span>
              </span>
            </span>
          </button>

          <!-- LA DIDASCALIA: cosa credeva. Quando giri la carta, viene barrata -->
          <p class="didascalia" aria-hidden="true">
            <span class="credeva">Credeva:</span> <s v-if="girate[i]">{{ c.fronte }}</s><template v-else>{{ c.fronte }}</template>
          </p>
        </div>

        <!-- IL RACCONTO della carta aperta: a sinistra la nota a margine, a destra il testo -->
        <article v-if="attiva === i" :id="'racconto-' + i" class="racconto">
          <aside class="margine" aria-hidden="true">
            <span class="anno-grande">{{ c.anno }}</span>
            <span class="chi">{{ c.nome }}</span>
            <span class="quale">{{ dueCifre(i + 1) }} / {{ dueCifre(carte.length) }}</span>
          </aside>

          <div class="corpo">
            <!-- tabindex="-1": il titolo può ricevere il cursore della tastiera (lo usiamo in scegli) -->
            <h2 ref="titolo" tabindex="-1">{{ c.titolo }}</h2>

            <!-- prima metà: cosa credeva (la prima lettera diventa un capolettera) -->
            <div class="prima">
              <p v-for="(paragrafo, k) in c.prima" :key="'p' + k">{{ paragrafo }}</p>
            </div>

            <!-- il bottone per girare la carta: sparisce quando l'hai girata -->
            <button v-if="!girate[i]" class="gira" @click="gira">
              <span class="giro">↻</span> Gira la carta
            </button>

            <!-- seconda metà: cosa ha trovato davvero (compare dopo aver girato) -->
            <div v-else ref="seguito" class="seguito" tabindex="-1">
              <p v-for="(paragrafo, k) in c.seconda" :key="'s' + k">{{ paragrafo }}</p>

              <!-- dopo: la prossima carta, oppure il finale se le hai girate tutte -->
              <button v-if="prossima !== null" class="avanti" @click="scegli(prossima)">
                Prossima carta: {{ carte[prossima].nome }} <span class="freccia">→</span>
              </button>
              <button v-else class="avanti" @click="vaiAlFinale">
                Hai girato tutte le carte <span class="freccia">↓</span>
              </button>
            </div>
          </div>
        </article>
      </template>

      <!-- finché non hai scelto una carta, un invito sotto le carte -->
      <p v-if="attiva === null" class="scegli">Scegli una carta per cominciare.</p>
    </div>

    <!-- 3. IL FINALE: compare solo quando hai girato tutte le carte.
         Il testo lo scrive l'articolo, dentro <template #finale> -->
    <div v-if="tutteGirate" ref="finale" class="finale" tabindex="-1">
      <SegnoZampa class="zampa-finale" />
      <slot name="finale" />
    </div>
  </section>
</template>

<style scoped>
.carte-da-girare {
  padding: 40px 100px 140px;
}

/* ── 1. IL CONTENITORE ── */
.contenitore {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 28px;
}

.oggetto {
  width: min(320px, 70%);
  /* il fagotto "dondola" piano, come se aspettasse di essere aperto */
  animation: dondola 3.5s ease-in-out infinite;
  transform-origin: 50% 0;
}

@keyframes dondola {
  50% { rotate: -3deg; }
}

/* i bottoni di questa interazione: testo in corsivo, senza sfondo, come nel resto del sito */
.apri,
.gira,
.avanti {
  background: none;
  border: none;
  color: inherit;
  font-family: var(--titoli);
  font-style: italic;
  cursor: pointer;
  padding: 0;
}

.apri {
  font-size: 40px;
  padding-bottom: 4px;
}

.invito,
.scegli {
  font-size: 14px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0;
}

/* ── 2. IL TAVOLO CON LE CARTE ── */
.tavolo {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 250px));
  justify-content: center;
  column-gap: 64px;
  row-gap: 40px;
}

/* sul computer il racconto va sotto tutte le carte:
   "order" lo sposta dopo le carte, "grid-column: 1 / -1" lo allarga su tutta la riga */
.racconto,
.scegli {
  order: 1;
  grid-column: 1 / -1;
}

/* IL POSTO: la carta + la didascalia, storti e sfalsati come sul tavolo */
.posto {
  margin-top: var(--scalino);
  rotate: var(--storta);
  transition: rotate 0.5s var(--ease), translate 0.5s var(--ease);
  /* le carte escono dal fagotto una dopo l'altra (animazione "sale" in style.css) */
  animation: sale var(--dur) var(--ease) var(--ritardo-uscita) both;
}

/* passandoci sopra, o quando la stai leggendo, la carta si raddrizza e si alza dal tavolo */
.posto.attiva,
.posto:hover {
  rotate: 0deg;
  translate: 0 -10px;
}

/* LA CARTA (il bottone): togliamo l'aspetto da bottone */
.carta {
  display: block;
  width: 100%;
  background: none;
  border: none;
  padding: 0;
  color: inherit;
  cursor: pointer;
  aspect-ratio: 7 / 12;            /* le stesse proporzioni delle carte del sito */
  perspective: 1200px;             /* la "profondità" della rotazione 3D */
  font: inherit;
}

/* l'interno è quello che ruota davvero */
.interno {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;    /* le due facce restano in 3D, una dietro l'altra */
  /* stessa rotazione del sito: in verticale, lenta ed elegante */
  transition: transform calc(var(--dur) * 1.1) var(--ease);
}

.girata .interno {
  transform: rotateX(180deg);
}

/* LE DUE FACCE: cornice nera come le carte del mazzo, una sopra l'altra, con il retro nascosto */
.faccia {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 10px;
  border-radius: 14px;
  background: var(--cornice, #040707);
  backface-visibility: hidden;     /* quando una faccia è girata di spalle, non si vede */
  -webkit-backface-visibility: hidden;   /* la stessa cosa, per Safari */
  box-shadow: 0 22px 40px -16px rgba(0, 0, 0, 0.5);
}

/* ── DAVANTI ── */
/* il pannello color carta con il disegno, con un filo bordeaux intorno */
.riquadro {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 36px 14px 18px;
  border-radius: 6px;
  background: #FCF3E0;
  box-shadow: inset 0 0 0 1.5px var(--accento, #4D1726);
}

.disegno {
  width: 100%;
  max-height: 100%;
  object-fit: contain;             /* il disegno resta intero, senza deformarsi */
}

/* il cartiglio in alto con l'anno, come il numero dei tuoi arcani */
.cartiglio {
  position: absolute;
  top: 18px;
  left: 50%;
  translate: -50% 0;
  z-index: 1;
  padding: 2px 16px;
  border: 1.5px solid var(--cornice, #040707);
  border-radius: 8px;
  background: #FCF3E0;
  color: var(--cornice, #040707);
  font-family: var(--titoli);
  font-size: 18px;
  line-height: 1.2;
}

/* il nome in basso, sul nero, in maiuscolo come "IL MATTO" */
.nome {
  padding: 12px 0 6px;
  text-align: center;
  color: #FCF3E0;
  font-family: var(--titoli);
  font-size: 21px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* ── DIETRO: il dorso del mazzo ── */
.dietro {
  transform: rotateX(180deg);      /* è già girato: si vede quando l'interno ruota */
}

.dorso {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 24px 18px;
  border-radius: 6px;
  text-align: center;
  color: #FCF3E0;
  /* il colore del lato (ottanio) con una trama di puntini, come il retro di un mazzo */
  background:
    radial-gradient(circle, rgba(252, 243, 224, 0.16) 1.2px, transparent 1.6px) 0 0 / 14px 14px,
    var(--sfondo, #1E4E5A);
  box-shadow: inset 0 0 0 1px rgba(252, 243, 224, 0.6), inset 0 0 0 7px var(--sfondo, #1E4E5A), inset 0 0 0 8px rgba(252, 243, 224, 0.35);
}

.zampa {
  font-size: 26px;
}

.frase {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 23px;
  line-height: 1.2;
}

.firma {
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

/* LA DIDASCALIA sotto la carta: cosa credeva (barrato dopo il giro) */
.didascalia {
  margin: 18px 4px 0;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 19px;
  line-height: 1.3;
}

.credeva {
  font-family: var(--testi);
  font-style: normal;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--accento, currentColor);
}

/* la riga che barra l'errore, nel colore d'accento */
.didascalia s {
  text-decoration-color: var(--accento, currentColor);
  text-decoration-thickness: 1.5px;
  opacity: 0.75;
}

.scegli {
  text-align: center;
  margin-top: 24px;
}

/* ── IL RACCONTO: nota a margine a sinistra, testo a destra ── */
.racconto {
  display: grid;
  grid-template-columns: 180px minmax(0, 640px);
  justify-content: center;
  gap: 56px;
  margin-top: 64px;
  font-size: 19px;
  line-height: 1.7;
  animation: sale var(--dur) var(--ease) both;
}

/* la nota a margine: l'anno grande, il nome, il numero della carta */
.margine {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  gap: 6px;
  padding-top: 10px;
  border-top: 1px solid currentColor;
}

.anno-grande {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: 64px;
  line-height: 1;
  color: var(--accento, currentColor);
}

.chi {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 22px;
}

.quale {
  font-size: 11px;
  letter-spacing: 3px;
}

h2 {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1;
  margin: 0 0 32px;
}

h2:focus,
.seguito:focus,
.finale:focus {
  outline: none;                   /* ricevono il cursore, ma senza contorno */
}

.racconto p {
  margin: 0 0 1.1em;
}

/* IL CAPOLETTERA: la prima lettera del racconto, grande e bordeaux, su tre righe */
.prima p:first-child::first-letter {
  float: left;
  font-family: var(--titoli);
  font-size: 5.2em;
  line-height: 0.8;
  padding: 0.06em 0.1em 0 0;
  color: var(--accento, currentColor);
}

.gira {
  display: block;
  margin: 40px 0 0;
  font-size: 34px;
}

/* la freccia del giro ruota quando ci passi sopra */
.giro {
  display: inline-block;
  transition: rotate 0.6s var(--ease);
}
.gira:hover .giro {
  rotate: 180deg;
}

/* la seconda metà entra piano, dopo che la carta si è girata */
.seguito {
  animation: sale var(--dur) var(--ease) 0.5s both;
}

/* la prima riga dopo il giro è la svolta del racconto: grande, in corsivo, bordeaux */
.seguito p:first-child {
  margin: 0.6em 0 0.9em -0.6em;    /* esce un po' dalla colonna, come una citazione */
  font-family: var(--titoli);
  font-style: italic;
  font-size: 34px;
  line-height: 1.2;
  color: var(--accento, currentColor);
}

.avanti {
  margin-top: 24px;
  font-size: 26px;
}

/* ── 3. IL FINALE ── */
.finale {
  max-width: 820px;
  margin: 140px auto 0;
  text-align: center;
  animation: sale var(--dur) var(--ease) both;
}

.zampa-finale {
  font-size: 30px;
  margin-bottom: 28px;
  color: var(--accento, currentColor);
}

/* ── SCHERMI PICCOLI: le carte una sotto l'altra, il racconto sotto la sua carta ── */
@media (max-width: 900px) {
  .carte-da-girare {
    padding: 24px 24px 100px;
  }
  .tavolo {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 48px;
  }
  /* la carta resta larga al massimo 250px, al centro; il racconto invece usa tutta la larghezza */
  .posto {
    width: min(250px, 80%);
    justify-self: center;
    margin-top: 0;
  }
  /* qui il racconto resta subito dopo la sua carta, e la nota a margine va sopra */
  .racconto,
  .scegli {
    order: 0;
  }
  .racconto {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    margin-top: 0;
    font-size: 17px;
  }
  .margine {
    flex-direction: row;
    align-items: baseline;
    gap: 14px;
    text-align: left;
  }
  .anno-grande {
    font-size: 40px;
  }
  .seguito p:first-child {
    margin-left: 0;
    font-size: 27px;
  }
}

/* chi ha chiesto "meno animazioni": niente dondolio e niente rotazione animata */
@media (prefers-reduced-motion: reduce) {
  .oggetto {
    animation: none;
  }
  .interno,
  .posto {
    transition: none;
  }
}
</style>
