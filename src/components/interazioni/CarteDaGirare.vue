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

    <!-- 2. LE CARTE: in fila sul computer, una sotto l'altra sul telefono.
         Il racconto della carta aperta sta subito dopo la sua carta (sul telefono)
         oppure sotto tutta la fila (sul computer): lo decide "order" nel CSS -->
    <div v-else class="tavolo">
      <template v-for="(c, i) in carte" :key="c.nome">
        <!-- LA CARTA: è un bottone, così si apre anche con la tastiera -->
        <button
          ref="bottoniCarte"
          class="carta"
          :class="{ girata: girate[i], attiva: attiva === i }"
          :style="{ '--ritardo-uscita': i * 150 + 'ms' }"
          :aria-expanded="attiva === i"
          :aria-controls="'racconto-' + i"
          :aria-label="c.nome + ', ' + c.anno + (girate[i] ? ': ' + c.retro : ': ' + c.fronte)"
          @click="scegli(i)"
        >
          <!-- l'interno ruota; le due facce stanno una dietro l'altra -->
          <span class="interno" aria-hidden="true">
            <!-- DAVANTI: il dritto, cosa credeva -->
            <span class="faccia davanti">
              <span class="anno">{{ c.anno }}</span>
              <img :src="publicAssetUrl(c.immagine)" alt="" class="disegno" />
              <span class="nome">{{ c.nome }}</span>
              <span class="frase">{{ c.fronte }}</span>
            </span>
            <!-- DIETRO: il rovescio, cosa ci ha lasciato -->
            <span class="faccia dietro">
              <span class="anno">{{ c.anno }}</span>
              <span class="stella">✦</span>
              <span class="frase">{{ c.retro }}</span>
              <span class="nome">{{ c.nome }}</span>
            </span>
          </span>
        </button>

        <!-- IL RACCONTO della carta aperta -->
        <article v-if="attiva === i" :id="'racconto-' + i" class="racconto">
          <p class="etichetta">{{ dueCifre(i + 1) }} / {{ dueCifre(carte.length) }} · {{ c.nome }} · {{ c.anno }}</p>
          <!-- tabindex="-1": il titolo può ricevere il cursore della tastiera (lo usiamo in scegli) -->
          <h2 ref="titolo" tabindex="-1">{{ c.titolo }}</h2>

          <!-- prima metà: cosa credeva -->
          <p v-for="(paragrafo, k) in c.prima" :key="'p' + k">{{ paragrafo }}</p>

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
        </article>
      </template>

      <!-- finché non hai scelto una carta, un invito sotto la fila -->
      <p v-if="attiva === null" class="scegli">Scegli una carta per cominciare.</p>
    </div>

    <!-- 3. IL FINALE: compare solo quando hai girato tutte le carte.
         Il testo lo scrive l'articolo, dentro <template #finale> -->
    <div v-if="tutteGirate" ref="finale" class="finale" tabindex="-1">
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
  opacity: 0.75;
  margin: 0;
}

/* ── 2. IL TAVOLO CON LE CARTE ── */
.tavolo {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 260px));
  justify-content: center;
  gap: 48px;
}

/* sul computer il racconto va sotto tutta la fila di carte:
   "order" lo sposta dopo le carte, "grid-column: 1 / -1" lo allarga su tutta la riga */
.racconto,
.scegli {
  order: 1;
  grid-column: 1 / -1;
}

/* LA CARTA (il bottone): togliamo l'aspetto da bottone */
.carta {
  background: none;
  border: none;
  padding: 0;
  color: inherit;
  cursor: pointer;
  aspect-ratio: 7 / 12;            /* le stesse proporzioni delle carte del sito */
  perspective: 1200px;             /* la "profondità" della rotazione 3D */
  font: inherit;
  /* le carte escono dal contenitore una dopo l'altra (animazione "sale" in style.css) */
  animation: sale var(--dur) var(--ease) var(--ritardo-uscita) both;
  transition: translate 0.4s var(--ease);
}

.carta:hover,
.carta.attiva {
  translate: 0 -12px;              /* la carta si alza dal tavolo */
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

/* le due facce: una sopra l'altra, con il retro nascosto */
.faccia {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 18px;
  border-radius: 14px;
  text-align: center;
  backface-visibility: hidden;     /* quando una faccia è girata di spalle, non si vede */
  -webkit-backface-visibility: hidden;   /* la stessa cosa, per Safari */
  box-shadow: 0 18px 40px -8px rgba(0, 0, 0, 0.45);
}

/* il davanti: color carta con l'inchiostro, come le carte disegnate */
.davanti {
  background: var(--carta);
  color: var(--inchiostro);
}

/* il dietro: il colore scuro del lato, con un bordo sottile */
.dietro {
  background: var(--sfumatura, var(--inchiostro));
  color: var(--carta);
  border: 1px solid currentColor;
  transform: rotateX(180deg);      /* è già girato: si vede quando l'interno ruota */
  justify-content: center;
  gap: 22px;
}

.anno {
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.disegno {
  width: 100%;
  height: 0;
  flex: 1;                         /* prende tutto lo spazio libero della carta */
  object-fit: contain;             /* il disegno resta intero, senza deformarsi */
}

.nome {
  font-family: var(--titoli);
  font-size: 28px;
  line-height: 1;
}

.frase {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 18px;
  line-height: 1.25;
}

.dietro .stella {
  font-size: 28px;
}

.dietro .frase {
  font-size: 24px;
}

.dietro .nome {
  font-size: 14px;
  font-family: var(--testi);
  letter-spacing: 3px;
  text-transform: uppercase;
}

.scegli {
  text-align: center;
  margin-top: 16px;
}

/* ── IL RACCONTO ── */
.racconto {
  max-width: 680px;
  width: 100%;
  justify-self: center;
  margin-top: 56px;
  font-size: 19px;
  line-height: 1.7;
  animation: sale var(--dur) var(--ease) both;
}

.etichetta {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin: 0 0 20px;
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

.gira {
  display: block;
  margin: 40px auto 0;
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

/* la prima riga dopo il giro è la svolta del racconto: la scriviamo più grande */
.seguito p:first-child {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 30px;
  line-height: 1.25;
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
  scroll-margin-top: 80px;         /* quando ci scorri, non resta attaccato al bordo */
  animation: sale var(--dur) var(--ease) both;
}

/* ── SCHERMI PICCOLI: le carte una sotto l'altra, il racconto sotto la sua carta ── */
@media (max-width: 900px) {
  .carte-da-girare {
    padding: 24px 24px 100px;
  }
  .tavolo {
    grid-template-columns: minmax(0, 260px);
    gap: 40px;
  }
  /* qui il racconto resta subito dopo la sua carta */
  .racconto,
  .scegli {
    order: 0;
  }
  .racconto {
    margin-top: 0;
    font-size: 17px;
  }
  .seguito p:first-child {
    font-size: 26px;
  }
}

/* chi ha chiesto "meno animazioni": niente dondolio e niente rotazione animata */
@media (prefers-reduced-motion: reduce) {
  .oggetto {
    animation: none;
  }
  .interno,
  .carta {
    transition: none;
  }
}
</style>
