<!--
  APPROFONDIMENTO: IL MAZZO COLLEONI
  Le carte del mazzo, sfalsate come sul tavolo. Cliccando una carta
  si apre la "scheda": la carta grande a sinistra, le info a destra.
  Questo componente è DEDICATO solo a questo approfondimento,
  perché il suo contenuto è unico (non si ripete in altri numeri).
-->
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { carteColleoni } from '../../../data/colleoni.js'
import { publicAssetUrl } from '../../../utils/publicAssetUrl.js'

// ── I TESTI DELL'ARTICOLO ──
// ogni testo tra apostrofi è un paragrafo (dentro i testi usa sempre l'apostrofo ’)

// l'attacco: il primo paragrafo è più grande e ha il capolettera
const attacco = [
  'A metà del Quattrocento, alla corte di Milano, Bonifacio Bembo dipinse per gli Sforza un mazzo di settantotto carte. Figure su fondo d’oro, abiti di broccato, stemmi di famiglia: un gioco da tenere in mano, prezioso come un codice miniato.',
  'Ne sono arrivate fino a noi settantaquattro. Tra quelle perdute ci sono il Diavolo e la Torre. Le altre, nei secoli, hanno preso strade diverse: trentacinque sono a New York, alla Morgan Library, ventisei all’Accademia Carrara di Bergamo, e tredici sono rimaste alla famiglia Colleoni, da cui il mazzo prende il nome.'
]

// la citazione grande, fuori dalla colonna
const citazione = 'Un mazzo che si riunisce solo per poco.'

// il paragrafo dopo la citazione, che porta alla griglia
const versoLaGriglia = 'Nella primavera del 2026, per la prima volta dopo più di un secolo, la Carrara le ha rimesse una accanto all’altra. Poi ogni carta è tornata al suo posto. Qui le trovate di nuovo tutte insieme: cliccate una carta per scoprire dove si trova oggi e cosa rappresenta.'

// la chiusa: il Matto del Quattrocento accanto al Matto di Arcanamente
const chiusa = {
  titolo: 'Il Matto, cinque secoli fa',
  testo: [
    'Nel mazzo Colleoni il Matto è un mendicante scalzo, con le calze che gli scivolano sulle gambe e delle piume tra i capelli. Non è un’invenzione dei tarocchi: le piume e il bastone vengono dalla Stoltezza che Giotto dipinse nella Cappella degli Scrovegni, a Padova, intorno al 1305.',
    'Oggi, nella carta di Arcanamente, il Matto è un gatto nero che cammina verso il dirupo con il suo fagotto. Il bastone è rimasto, tutto il resto è cambiato.'
  ],
  carte: [
    { immagine: '/colleoni/matto.jpg', alt: 'Il Matto del mazzo Colleoni: un mendicante scalzo con un bastone e delle piume tra i capelli.', didascalia: 'fig. 1 · Il Matto, mazzo Colleoni, metà del Quattrocento. New York, Morgan Library' },
    { immagine: '/carte/matto.png', alt: 'Il Matto di Arcanamente: un gatto nero con il fagotto cammina verso il dirupo.', didascalia: 'fig. 2 · Il Matto, mazzo di Arcanamente, 2026' }
  ]
}

// i tre numeri in alto: quanto è arrivato fino a noi del mazzo
const numeriMazzo = [
  { cifra: '74', testo: 'carte arrivate fino a noi, su 78' },
  { cifra: String(carteColleoni.filter((c) => !c.perduta).length), testo: 'arcani maggiori: 2 sono andati perduti' },
  { cifra: '2', testo: 'città: New York e Bergamo' }
]

// la città dove si trova la carta, per la didascalia sotto
function citta(carta) {
  if (carta.perduta) return 'carta perduta'
  return carta.conservazione.includes('Bergamo') ? 'Bergamo' : 'New York'
}

// la carta aperta nella scheda (null = nessuna)
const indiceAperto = ref(null)
const cartaAperta = computed(() =>
  indiceAperto.value === null ? null : carteColleoni[indiceAperto.value]
)

function apri(i) {
  indiceAperto.value = i
}

function chiudi() {
  indiceAperto.value = null
}

// frecce: carta precedente / successiva (alla fine ricomincia dall'inizio)
function successiva() {
  indiceAperto.value = (indiceAperto.value + 1) % carteColleoni.length
}
function precedente() {
  indiceAperto.value = (indiceAperto.value - 1 + carteColleoni.length) % carteColleoni.length
}

// il contatore in alto nella scheda: "01 / 22"
const contatore = computed(() =>
  String(indiceAperto.value + 1).padStart(2, '0') + ' / ' + carteColleoni.length
)

// tastiera: Esc chiude, frecce ← → cambiano carta
function tasto(e) {
  if (indiceAperto.value === null) return
  if (e.key === 'Escape') chiudi()
  if (e.key === 'ArrowRight') successiva()
  if (e.key === 'ArrowLeft') precedente()
}
onMounted(() => window.addEventListener('keydown', tasto))
onUnmounted(() => window.removeEventListener('keydown', tasto))
</script>

<template>
  <!-- L'ATTACCO: due paragrafi, il primo con il capolettera -->
  <section class="testo attacco">
    <p v-for="(paragrafo, i) in attacco" :key="'a' + i" v-reveal>{{ paragrafo }}</p>
  </section>

  <!-- LA CITAZIONE GRANDE, fuori dalla colonna -->
  <blockquote class="citazione" v-reveal>{{ citazione }}</blockquote>

  <section class="testo">
    <p v-reveal>{{ versoLaGriglia }}</p>
  </section>

  <!-- I NUMERI DEL MAZZO -->
  <div class="numeri">
    <div v-for="n in numeriMazzo" :key="n.testo" class="dato">
      <span class="cifra">{{ n.cifra }}</span>
      <span>{{ n.testo }}</span>
    </div>
  </div>

  <!-- LE CARTE, sfalsate come sul tavolo -->
  <section class="sezione">
    <h2 class="etichetta">Le carte</h2>
    <p class="istruzioni">Ventidue arcani, sfalsati come sul tavolo. Clicca una carta per aprire la sua scheda.</p>

    <div class="tavolo">
      <button
        v-for="(carta, i) in carteColleoni"
        :key="carta.id"
        class="posto"
        :class="{ perduta: carta.perduta }"
        @click="apri(i)"
      >
        <span class="carta">
          <img v-if="carta.immagine" :src="publicAssetUrl(carta.immagine)" :alt="carta.nome" />
          <span v-else class="romano">{{ carta.romano }}</span>
          <span v-if="carta.perduta" class="nota">carta perduta</span>
        </span>
        <span class="didascalia">{{ carta.romano }} · {{ carta.nome }}</span>
        <span class="citta">{{ citta(carta) }}</span>
      </button>
    </div>
  </section>

  <!-- LA CHIUSA: il Matto del Quattrocento e il Matto di Arcanamente, uno accanto all'altro -->
  <section class="chiusa">
    <div class="due-matti">
      <figure v-for="(c, i) in chiusa.carte" :key="c.immagine" class="matto" v-reveal="{ tipo: 'carta', ritardo: i * 150 }">
        <img :src="publicAssetUrl(c.immagine)" :alt="c.alt" />
        <figcaption>{{ c.didascalia }}</figcaption>
      </figure>
    </div>
    <div class="testo-chiusa">
      <h2>{{ chiusa.titolo }}</h2>
      <p v-for="(paragrafo, i) in chiusa.testo" :key="'c' + i" v-reveal>{{ paragrafo }}</p>
    </div>
  </section>

  <!-- LA SCHEDA: compare solo se c'è una carta aperta -->
  <div v-if="cartaAperta" class="scheda" @click.self="chiudi">
    <p class="contatore">{{ contatore }}</p>
    <button class="chiudi" @click="chiudi">✕ Chiudi</button>

    <!-- metà sinistra: la carta grande -->
    <div class="scheda-carta">
      <img v-if="cartaAperta.immagine" :src="publicAssetUrl(cartaAperta.immagine)" :alt="cartaAperta.nome" />
      <div v-else class="carta-grande">
        <span class="romano">{{ cartaAperta.romano }}</span>
      </div>
    </div>

    <!-- metà destra: le informazioni -->
    <div class="scheda-info">
      <p class="etichetta">Arcano {{ cartaAperta.romano }}</p>
      <h2>{{ cartaAperta.nome }}</h2>

      <p v-if="cartaAperta.perduta" class="descrizione">
        Questa carta è andata perduta: non è arrivata fino a noi.
      </p>

      <!-- le informazioni, una per riga, con una linea sottile sopra -->
      <dl v-else>
        <div class="riga">
          <dt class="etichetta">Dove è conservata</dt>
          <dd>{{ cartaAperta.conservazione || 'Da completare' }}</dd>
        </div>
        <div class="riga">
          <dt class="etichetta">Autore</dt>
          <dd>{{ cartaAperta.autore }}</dd>
        </div>
        <div class="riga">
          <dt class="etichetta">Datazione</dt>
          <dd>{{ cartaAperta.datazione }}</dd>
        </div>
        <div class="riga lunga">
          <dt class="etichetta">Cosa rappresenta</dt>
          <dd class="descrizione">{{ cartaAperta.descrizione || 'Da completare' }}</dd>
        </div>
      </dl>

      <div class="frecce">
        <button @click="precedente">← Precedente</button>
        <button @click="successiva">Successiva →</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.etichetta {
  font-size: 12px;
  font-weight: normal;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin: 0;
}

/* ── I NUMERI ── */
.numeri {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 100px 100px 0;
}

.dato {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 28px;
  border-top: 1px solid currentColor;
  font-size: 15px;
}

.cifra {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(64px, 8vw, 110px);
  line-height: 1;
  color: var(--accento, currentColor);
}

/* ── IL TESTO DA LEGGERE: una colonna stretta al centro ── */
.testo {
  max-width: 680px;
  margin: 0 auto;
  padding: 100px 24px 0;
  font-size: 19px;
  line-height: 1.7;
}

.testo + .testo,
.citazione + .testo {
  padding-top: 0;
}

.testo p {
  margin: 0 0 1.1em;
}

/* l'attacco: il primo paragrafo più grande, in Cormorant */
.attacco p:first-child {
  font-family: var(--titoli);
  font-size: 27px;
  line-height: 1.4;
}

/* il capolettera: la prima lettera grande, nel colore d'accento, su tre righe */
.attacco p:first-child::first-letter {
  float: left;
  font-size: 3.6em;
  line-height: 0.82;
  padding: 0.05em 0.1em 0 0;
  color: var(--accento, currentColor);
}

/* la citazione: enorme, in corsivo, spostata a sinistra rispetto al testo */
.citazione {
  max-width: 1000px;
  margin: 60px auto 70px;
  padding: 0 24px 0 8vw;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(40px, 6vw, 84px);
  line-height: 1.05;
  color: var(--accento, currentColor);
}

/* ── LA CHIUSA: i due Matti a sinistra, il testo a destra ── */
.chiusa {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 520px);
  align-items: center;
  gap: 80px;
  padding: 40px 100px 140px;
  border-top: 1px solid color-mix(in srgb, currentColor 30%, transparent);
}

.due-matti {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 40px;
  padding-top: 60px;
}

.matto {
  margin: 0;
  width: min(220px, 42%);
}

/* le due carte un po' storte, in direzioni diverse, come posate sul tavolo */
.matto:first-child { rotate: -3deg; }
.matto:last-child  { rotate: 2.5deg; margin-top: 48px; }

.matto img {
  display: block;
  width: 100%;
  border-radius: 8px;
  box-shadow: 0 22px 40px -16px rgba(0, 0, 0, 0.5);
}

.matto figcaption {
  margin-top: 14px;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 16px;
  line-height: 1.3;
  color: var(--accento, currentColor);
}

.testo-chiusa {
  font-size: 19px;
  line-height: 1.7;
}

.testo-chiusa h2 {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1;
  margin: 0 0 32px;
}

.testo-chiusa p {
  margin: 0 0 1.1em;
}

/* ── LE CARTE ── */
.sezione {
  padding: 120px 100px;
}

.istruzioni {
  max-width: 420px;
  font-size: 17px;
  line-height: 1.6;
  margin: 16px 0 80px;
}

.tavolo {
  display: grid;
  grid-template-columns: repeat(6, 1fr);   /* 6 carte per riga */
  column-gap: 36px;
  row-gap: 56px;
}

/* ogni carta è un bottone: tolgo l'aspetto da bottone */
.posto {
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: rotate 0.3s ease, translate 0.3s ease;
}

/* come in homepage: ogni colonna scende di più o di meno, e la carta è un po' storta */
.posto:nth-child(6n + 1) { margin-top: 0;    rotate: -1.5deg; }
.posto:nth-child(6n + 2) { margin-top: 72px; rotate: 1deg; }
.posto:nth-child(6n + 3) { margin-top: 24px; rotate: -0.6deg; }
.posto:nth-child(6n + 4) { margin-top: 96px; rotate: 1.4deg; }
.posto:nth-child(6n + 5) { margin-top: 12px; rotate: -1deg; }
.posto:nth-child(6n + 6) { margin-top: 60px; rotate: 0.8deg; }

/* passandoci sopra, la carta si raddrizza e si alza un po' */
@media (hover: hover) {
  .posto:hover {
    rotate: 0deg;
    translate: 0 -8px;
  }
}

.carta {
  position: relative;
  aspect-ratio: 1 / 2;          /* le carte del mazzo Colleoni sono alte il doppio della larghezza */
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  background: color-mix(in srgb, currentColor 14%, transparent);
  box-shadow: 0 18px 40px -8px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
}

.carta img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.romano {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: 44px;
}

/* le carte perdute: solo il contorno tratteggiato, niente ombra */
.perduta .carta {
  background: none;
  box-shadow: none;
  border: 1px dashed currentColor;
}

.nota {
  position: absolute;
  bottom: 18px;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.didascalia {
  font-size: 13px;
  margin-top: 18px;
}

.citta {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 18px;
  margin-top: 2px;
}

/* ── LA SCHEDA ── */
.scheda {
  position: fixed;              /* sta sopra a tutta la pagina */
  inset: 0;
  z-index: 10;
  background: var(--inchiostro);
  color: var(--carta);
  display: grid;
  grid-template-columns: 1fr 1fr;   /* due metà: carta | info */
  align-items: center;
  gap: 64px;
  padding: 48px 80px;
}

.contatore {
  position: absolute;
  top: 36px;
  left: 40px;
  margin: 0;
  font-size: 13px;
  letter-spacing: 2px;
}

.chiudi {
  position: absolute;
  top: 28px;
  right: 40px;
}

.scheda-carta {
  display: flex;
  justify-content: center;
}

.scheda-carta img,
.carta-grande {
  height: 76vh;
  aspect-ratio: 1 / 2;
  object-fit: cover;
  border-radius: 8px;
  rotate: -2deg;
  box-shadow: 0 18px 40px -8px rgba(0, 0, 0, 0.6);
}

.carta-grande {
  border: 1px dashed var(--carta);
  display: flex;
  align-items: center;
  justify-content: center;
}

.carta-grande .romano {
  font-size: 80px;
}

.scheda-info {
  max-width: 600px;
}

.scheda-info h2 {
  font-family: var(--titoli);
  font-weight: 300;
  font-style: italic;
  font-size: clamp(56px, 7vw, 120px);
  line-height: 1;
  margin: 12px 0 36px;
}

dl {
  margin: 0;
}

/* una riga: etichetta a sinistra, valore a destra */
.riga {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 24px;
  align-items: baseline;
  padding: 14px 0;
  border-top: 1px solid color-mix(in srgb, currentColor 35%, transparent);
}

.riga dd {
  margin: 0;
  font-family: var(--titoli);
  font-size: 24px;
}

/* "Cosa rappresenta": il testo va sotto l'etichetta, su tutta la larghezza */
.riga.lunga {
  grid-template-columns: 1fr;
  gap: 12px;
}

.riga dd.descrizione,
.descrizione {
  font-family: var(--testi);
  font-size: 16px;
  line-height: 1.6;
}

.scheda button {
  background: none;
  border: none;
  color: inherit;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 26px;
  cursor: pointer;
  padding: 0;
}

.scheda button:hover {
  text-decoration: underline;
}

.frecce {
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
}

/* ── SCHERMI PICCOLI ── */
@media (max-width: 900px) {
  .testo {
    padding-top: 64px;
    font-size: 17px;
  }
  .attacco p:first-child {
    font-size: 22px;
  }
  .citazione {
    padding-left: 24px;
    margin: 40px auto 50px;
  }
  .chiusa {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 24px 24px 100px;
  }
  .testo-chiusa {
    font-size: 17px;
  }
  .numeri {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 64px 24px 0;
  }
  .sezione {
    padding: 80px 24px;
  }
  .tavolo {
    grid-template-columns: repeat(3, 1fr);   /* 3 carte per riga */
    column-gap: 16px;
    row-gap: 32px;
  }
  .posto:nth-child(n) { margin-top: 0; }
  .posto:nth-child(3n + 2) { margin-top: 32px; }
  .romano {
    font-size: 28px;
  }
  .citta {
    font-size: 15px;
  }
  /* la scheda va in colonna: carta sopra, info sotto */
  .scheda {
    grid-template-columns: 1fr;
    overflow-y: auto;
    align-items: start;
    gap: 32px;
    padding: 80px 24px 48px;
  }
  .scheda-carta img,
  .carta-grande {
    height: 50vh;
  }
  .riga {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
