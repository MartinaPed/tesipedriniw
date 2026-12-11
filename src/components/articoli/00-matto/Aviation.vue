<!--
  N°00 IL MATTO · LATO A · rubrica "Un arcano al bar"
  ARTICOLO: AVIATION, IL COCKTAIL CHE HA IL COLORE DEL CIELO PRIMA DEL SALTO

  I testi sono quelli della rivista. L'articolo ha sei parti:
  1. L'attacco
  2. Un barman e il suo libro (con la ricetta originale di Ensslin, 1916)
  3. Il cielo scomparso (con le quattro date del viaggio del drink)
  4. Perché proprio questo? (le tre ragioni: il salto, il colore, il viaggio)
  5. Dentro il bicchiere: il drink si compone scorrendo, un ingrediente alla volta
     (l'interazione sta in src/components/interazioni/DrinkAStrati.vue)
  6. Guardalo contro luce, e la ricetta

  Le immagini sono in public/aviation/ (per ora generate con l'IA: quando avrai le foto vere,
  salvale con lo stesso nome sopra queste).

  ATTENZIONE AGLI APOSTROFI: ogni testo è chiuso tra due apostrofi dritti ' ... '
  Dentro i testi usa sempre l'apostrofo tipografico ’ (l’Aviation, c’è),
  altrimenti il computer pensa che il testo sia finito lì e la pagina si rompe.
-->
<script setup>
import { ref } from 'vue'
import DrinkAStrati from '../../interazioni/DrinkAStrati.vue'
import { publicAssetUrl } from '../../../utils/publicAssetUrl.js'

// ── 1. L'ATTACCO ──
// (la prima frase, "Un solo passo avanti…", è già in alto nella pagina: è l'anteprima in numeri.js)
const attacco = [
  'Sono i primi anni del Novecento e volare è ancora una follia: gli aerei sono solo macchine di legno e tela, che non garantiscono l’atterraggio.',
  'In questi stessi anni, a New York, un barman versa in una coppa un drink chiaro, azzurro come il cielo, e lo chiama come la meraviglia del momento: Aviation.'
]

// ── 2. UN BARMAN E IL SUO LIBRO ──
const barman = {
  titolo: 'Un barman e il suo libro',
  testo: [
    'Inizio Novecento, New York. Il capo barman dell’Hotel Wallick è Hugo Ensslin, che nel 1916 pubblica Recipes for Mixed Drinks, un ricettario uscito pochi anni prima che il Proibizionismo chiudesse i bar degli Stati Uniti.',
    'Tra le sue pagine compare per la prima volta l’Aviation.',
    'Ensslin non spiegherà mai l’origine del nome, ma erano passati solo tredici anni dal primo volo a motore dei fratelli Wright, e gli aeroplani erano la grande novità del secolo. Il drink riesce a portare quel cielo tanto ambito in un bicchiere, grazie a poche gocce di violetta che lo tingono di un azzurro tenue.'
  ],
  // la ricetta originale, come un ritaglio del libro di Ensslin
  originale: {
    titolo: 'Aviation Cocktail',
    fonte: 'Hugo Ensslin, Recipes for Mixed Drinks, 1916',
    righe: ['2/3 di gin', '1/3 di succo di limone', '2 dash di maraschino', '2 dash di crème de violette']
  }
}

// ── 3. IL CIELO SCOMPARSO ──
const scomparso = {
  titolo: 'Il cielo scomparso',
  testo: [
    'La storia dell’Aviation è quella di un drink che si “perde per strada”.',
    'Nel 1930 Harry Craddock, barman del Savoy di Londra, lo inserisce nel Savoy Cocktail Book, un ricettario che raccoglie tutti i grandi classici dell’epoca. Viene però riportato senza la crème de violette: questo non intacca il gusto del drink, ma gli toglie il suo caratteristico colore azzurrino. Molti barman seguono la versione del Savoy, soprattutto per la difficoltà di trovare il liquore alla violetta.',
    'Negli anni Sessanta, poi, la crème de violette sparisce dal mercato americano, e per quasi mezzo secolo l’Aviation viene servito semplicemente trasparente, perdendo il cielo che lo rappresentava.',
    'Le cose restano così fino al 2007, quando l’importatore Haus Alpenz riporta negli Stati Uniti la crème de violette, questa volta prodotta in Austria da Rothman & Winter con violette delle Alpi. Così il drink torna del suo colore originale.'
  ],
  // le quattro tappe del viaggio del drink (spenta = il drink senza il suo colore)
  date: [
    { anno: '1916', luogo: 'New York', cosa: 'Nasce, azzurro' },
    { anno: '1930', luogo: 'Londra', cosa: 'Perde la violetta', spenta: true },
    { anno: 'Anni ’60', luogo: 'Stati Uniti', cosa: 'Il cielo sparisce', spenta: true },
    { anno: '2007', luogo: 'Dalle Alpi', cosa: 'Torna il colore' }
  ]
}
const citazione = 'Per quasi mezzo secolo l’Aviation viene servito trasparente, perdendo il cielo che lo rappresentava.'

// ── 4. PERCHÉ PROPRIO QUESTO? ──
const perche = {
  titolo: 'Perché proprio questo?',
  intro: 'Sono tre le ragioni per cui questo drink è associabile al Matto.',
  ragioni: [
    { nome: 'Il salto', testo: 'Nel mazzo “classico” il Matto si trova sull’orlo di un precipizio, con lo sguardo al cielo, un passo prima del vuoto. L’Aviation nasce con lo stesso slancio: è il drink di un’epoca che aveva deciso di staccare i piedi da terra senza sapere dove sarebbe atterrata.' },
    { nome: 'Il colore', testo: 'Un azzurro pallido che sfuma nel lilla: il colore del cielo visto dal ciglio, prima del passo decisivo.' },
    { nome: 'Il viaggio', testo: 'Il Matto è il viandante che parte senza una meta precisa, sparisce e torna quando nessuno lo aspetta più. L’Aviation ha fatto un percorso simile: nasce a New York, finisce a Londra senza il suo colore, scompare per mezzo secolo e infine torna, con il cielo nel bicchiere.' }
  ]
}

// ── 5. DENTRO IL BICCHIERE ──
const dentro = {
  titolo: 'Dentro il bicchiere',
  testo: [
    'L’Aviation appartiene alla famiglia dei sour, i cocktail costruiti su tre elementi: un distillato, una parte dolce e una parte acida. È come un gin sour in cui lo zucchero è sostituito dal maraschino.',
    'Per capirlo bene possiamo scomporlo, dando un ruolo a ogni ingrediente, proprio come fanno i baristi: l’alcol che fa da struttura (strong), la parte dolce che ammorbidisce (sweet), la parte amara con più carattere (bitter), l’acqua del ghiaccio sciolto che allunga (weak) e la parte acida che rinfresca (sour). Componiamolo un ingrediente alla volta.'
  ]
}

// le foto della coppa, dalla vuota alla finita. fondo = il colore dello sfondo di quella foto
// (le foto erano su fondo blu: le abbiamo ricolorate con l'ottanio del lato A del Matto, #1E4E5A)
const coppe = [
  { immagine: '/aviation/coppa-1-vuota.jpg', fondo: '#1E4E5A' },
  { immagine: '/aviation/coppa-2-gin.jpg', fondo: '#1E4E5A' },
  { immagine: '/aviation/coppa-3-maraschino.jpg', fondo: '#1E4E5A' },
  { immagine: '/aviation/coppa-4-limone.jpg', fondo: '#1E4E5A' },
  { immagine: '/aviation/coppa-5-violette.jpg', fondo: '#1E4E5A' },
  { immagine: '/aviation/coppa-6-finale.jpg', fondo: '#1E4E5A' }
]

const apertura = {
  etichetta: 'Un arcano al bar',
  titolo: 'Il cielo in un bicchiere',
  testo: 'Strong, sweet, sour, weak. E il bitter? Nell’Aviation non c’è: manca la parte amara. Scorri e componi il drink.'
}

// i passi, nell'ordine in cui si prepara il drink.
// punta = il punto dell'immagine da cui cade il liquido (in %);
// bersaglio = dove deve arrivare sulla foto della coppa (in %)
const passi = [
  {
    ruolo: 'Strong', ingrediente: 'Gin', dose: '45 ml',
    titolo: 'La struttura',
    frase: 'È la struttura alcolica e occupa metà del bicchiere. È preferibile un gin secco.',
    immagine: '/aviation/gin.webp', larghezza: 0.4,
    punta: { x: 98, y: 99 }, bersaglio: { x: 50, y: 24 },
    tipo: 'versa', coppa: 1, luce: '#DCE6FF'
  },
  {
    ruolo: 'Sweet', ingrediente: 'Maraschino', dose: '15 ml',
    titolo: 'Dalla Dalmazia',
    frase: 'Un liquore trasparente che si ottiene da piccole ciliegie aspre che crescono sulle coste della Dalmazia. Dal 1759 viene prodotto su scala industriale a Zara, dove nel 1821 Girolamo Luxardo fonda la sua distilleria; alla fine della Seconda guerra mondiale la famiglia sposta la produzione a Torreglia, vicino a Padova. Nonostante venga dalle ciliegie, ha un sapore che ricorda le mandorle: è dolce, morbido e profumato.',
    immagine: '/aviation/maraschino.webp', larghezza: 0.4,
    punta: { x: 98, y: 99 }, bersaglio: { x: 50, y: 24 },
    tipo: 'versa', coppa: 2, luce: '#FFE2B0'
  },
  {
    ruolo: 'Sour', ingrediente: 'Succo di limone', dose: '15 ml',
    titolo: 'La parte acida',
    frase: 'La parte fresca e acida che bilancia la dolcezza del maraschino.',
    immagine: '/aviation/limone.webp', larghezza: 0.46,
    punta: { x: 38, y: 99 }, bersaglio: { x: 50, y: 22 },
    tipo: 'versa', coppa: 3, luce: '#FFF0A0'
  },
  {
    ruolo: 'Il cielo', ingrediente: 'Crème de violette', dose: '1 cucchiaino',
    titolo: 'E il cielo?',
    frase: 'Resta l’ultimo ingrediente: un cucchiaino di crème de violette, un liquore dolce e profumato di fiori. Nel gusto lo si sente appena, ma nel colore cambia tutto: trasforma l’Aviation da un semplice drink trasparente in un pezzo di cielo.',
    immagine: '/aviation/violette.webp', larghezza: 0.36,
    punta: { x: 77, y: 99 }, bersaglio: { x: 50, y: 24 },
    tipo: 'versa', coppa: 4, luce: '#B9A7FF'
  },
  {
    ruolo: 'Weak', ingrediente: 'Ghiaccio e shaker', dose: '10-15 secondi',
    titolo: 'Il salto, non l’attesa',
    frase: 'In questo drink la diluizione arriva dallo shaker. Il ghiaccio sbattuto con forza raffredda il drink e lo allunga, rendendolo più leggero. Il gesto è energico: è il salto, non l’attesa.',
    immagine: '/aviation/shaker.webp', larghezza: 0.32,
    punta: { x: 7, y: 96 }, bersaglio: { x: 70, y: 46 },
    tipo: 'agita', coppa: 4, luce: '#E8F0FF'
  },
  {
    ingrediente: 'Ciliegia al maraschino', dose: 'facoltativa',
    titolo: 'L’ultimo tocco',
    frase: 'Una ciliegia al maraschino lasciata cadere sul fondo della coppa.',
    immagine: '/aviation/ciliegia.webp', larghezza: 0.14,
    punta: { x: 36, y: 99 }, bersaglio: { x: 50, y: 30 },
    tipo: 'cade', coppa: 5, luce: '#9C1F3A'
  }
]

// ── 6. GUARDALO CONTRO LUCE, E LA RICETTA ──
const controLuce = 'Osservatelo contro luce prima di berlo: solo così vedrete lo stesso cielo che vede il Matto prima del vuoto.'
const accesa = ref(false)

const ricetta = {
  fonte: 'Ricetta ufficiale IBA, dalla versione di Hugo Ensslin',
  ingredienti: [
    '45 ml di gin',
    '15 ml di maraschino',
    '15 ml di succo di limone',
    '1 cucchiaino di crème de violette',
    '1 ciliegia al maraschino'
  ],
  strumenti: ['Shaker', 'Strainer', 'Jigger', 'Coppa da cocktail'],
  preparazione: [
    'Raffreddare la coppa.',
    'Versare nello shaker gin, maraschino, succo di limone e crème de violette.',
    'Aggiungere ghiaccio allo shaker e shakerare con forza per 10-15 secondi.',
    'Prendere la coppa e filtrare il drink con lo strainer.',
    'Aggiungere una ciliegia al maraschino (facoltativa).'
  ]
}
</script>

<template>
  <div class="articolo">
    <!-- 1. L'ATTACCO -->
    <section class="testo attacco">
      <p v-for="(paragrafo, i) in attacco" :key="'a' + i" v-reveal>{{ paragrafo }}</p>
    </section>

    <!-- 2. UN BARMAN E IL SUO LIBRO: testo a sinistra, la ricetta originale come un ritaglio a destra -->
    <section class="capitolo con-ritaglio">
      <div class="testo">
        <h2 v-reveal>{{ barman.titolo }}</h2>
        <p v-for="(paragrafo, i) in barman.testo" :key="'b' + i" v-reveal>{{ paragrafo }}</p>
      </div>
      <aside class="ritaglio" v-reveal>
        <p class="ritaglio-titolo">{{ barman.originale.titolo }}</p>
        <ul>
          <li v-for="r in barman.originale.righe" :key="r">{{ r }}</li>
        </ul>
        <p class="ritaglio-fonte">{{ barman.originale.fonte }}</p>
      </aside>
    </section>

    <!-- 3. IL CIELO SCOMPARSO -->
    <section class="capitolo">
      <div class="testo">
        <h2 v-reveal>{{ scomparso.titolo }}</h2>
        <p v-for="(paragrafo, i) in scomparso.testo" :key="'s' + i" v-reveal>{{ paragrafo }}</p>
      </div>
      <!-- le quattro tappe: un pallino azzurro quando il drink ha il suo colore, vuoto quando l'ha perso -->
      <ol class="tappe" v-reveal>
        <li v-for="d in scomparso.date" :key="d.anno" :class="{ spenta: d.spenta }">
          <span class="pallino" aria-hidden="true"></span>
          <span class="anno">{{ d.anno }}</span>
          <span class="luogo">{{ d.luogo }}</span>
          <span class="cosa">{{ d.cosa }}</span>
        </li>
      </ol>
    </section>

    <blockquote class="citazione" v-reveal>{{ citazione }}</blockquote>

    <!-- 4. PERCHÉ PROPRIO QUESTO? -->
    <section class="capitolo">
      <div class="testo">
        <h2 v-reveal>{{ perche.titolo }}</h2>
        <p v-reveal>{{ perche.intro }}</p>
      </div>
    </section>
    <!-- le tre ragioni stanno fuori dalla colonna del testo, così hanno più spazio -->
    <section class="ragioni-fuori">
      <div class="ragioni">
        <article v-for="(r, i) in perche.ragioni" :key="r.nome" class="ragione" v-reveal>
          <span class="romano">{{ ['I', 'II', 'III'][i] }}</span>
          <h3>{{ r.nome }}</h3>
          <p>{{ r.testo }}</p>
        </article>
      </div>
    </section>

    <!-- 5. DENTRO IL BICCHIERE -->
    <section class="capitolo ultimo">
      <div class="testo">
        <h2 v-reveal>{{ dentro.titolo }}</h2>
        <p v-for="(paragrafo, i) in dentro.testo" :key="'d' + i" v-reveal>{{ paragrafo }}</p>
      </div>
    </section>

    <DrinkAStrati :coppe="coppe" :passi="passi" :apertura="apertura" />

    <!-- 6. GUARDALO CONTRO LUCE -->
    <section class="contro-luce">
      <div class="contro-luce-testo">
        <p class="frase-rivista" v-reveal>{{ controLuce }}</p>
        <!-- il bottone: un piccolo sole disegnato (non un'emoji, che sul telefono cambia aspetto) -->
        <button class="accendi" :aria-pressed="accesa" @click="accesa = !accesa">
          <svg v-if="!accesa" class="icona" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
          </svg>
          <svg v-else class="icona" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" />
            <path d="M4 3.5v4h4" />
          </svg>
          {{ accesa ? 'Torna alla coppa' : 'Guardalo contro luce' }}
        </button>
      </div>
      <figure class="cornice" :class="{ accesa }">
        <img :src="publicAssetUrl('/aviation/coppa-6-finale.jpg')" alt="La coppa di Aviation finita, su fondo blu notte" class="prima" />
        <img :src="publicAssetUrl('/aviation/contro-luce.jpg')" alt="La coppa di Aviation illuminata da dietro: il liquido brilla come un cielo al tramonto" class="dopo" />
        <span class="lampo" aria-hidden="true"></span>
      </figure>
    </section>

    <!-- LA RICETTA -->
    <section class="ricetta">
      <h2>La ricetta</h2>
      <p class="fonte">{{ ricetta.fonte }}</p>
      <div class="colonne">
        <div>
          <p class="etichetta">Ingredienti</p>
          <ul>
            <li v-for="x in ricetta.ingredienti" :key="x">{{ x }}</li>
          </ul>
          <p class="etichetta">Strumenti</p>
          <p class="strumenti">{{ ricetta.strumenti.join(' · ') }}</p>
        </div>
        <div>
          <p class="etichetta">Preparazione</p>
          <ol>
            <li v-for="x in ricetta.preparazione" :key="x">{{ x }}</li>
          </ol>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ── IL TESTO: una colonna stretta, comoda da leggere ── */
.testo {
  max-width: 780px;
  font-size: 19px;
  line-height: 1.7;
}
.testo p {
  margin: 0 0 1.1em;
}

/* l'attacco: centrato, il primo paragrafo più grande con il capolettera */
.attacco {
  margin: 0 auto;
  padding: 100px 24px 40px;
}
.attacco p:first-child {
  font-family: var(--titoli);
  font-size: 27px;
  line-height: 1.4;
}
.attacco p:first-child::first-letter {
  float: left;
  font-size: 3.6em;
  line-height: 0.82;
  padding: 0.05em 0.1em 0 0;
  color: var(--accento, currentColor);
}

/* ── I CAPITOLI: un titolo e il testo; alcuni hanno qualcosa accanto ── */
.capitolo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 24px 0;
  display: grid;
  grid-template-columns: minmax(0, 780px);
  justify-content: center;
  gap: 48px;
}
.capitolo.ultimo {
  padding-bottom: 100px;
}

/* il capitolo con il ritaglio: testo a sinistra, ritaglio a destra */
.capitolo.con-ritaglio {
  grid-template-columns: minmax(0, 720px) minmax(0, 320px);
  align-items: start;
  gap: 72px;
}

.capitolo h2 {
  margin: 0 0 28px;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1;
}

/* ── IL RITAGLIO: la ricetta originale di Ensslin, come una pagina del suo libro ── */
.ritaglio {
  margin-top: 90px;
  padding: 28px 28px 22px;
  background: #FCF3E0;
  border: 1px solid var(--accento, currentColor);
  box-shadow: 0 0 0 6px #FCF3E0, 0 0 0 7px var(--accento, currentColor), 0 22px 40px -20px rgba(0, 0, 0, 0.35);
  rotate: 2deg;                /* un po' storto, come un foglio appoggiato */
  text-align: center;
}
.ritaglio-titolo {
  margin: 0 0 16px;
  font-family: var(--titoli);
  font-size: 26px;
  font-variant: small-caps;
  letter-spacing: 2px;
  color: var(--accento, currentColor);
}
.ritaglio ul {
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--titoli);
  font-size: 20px;
  line-height: 1.6;
}
.ritaglio-fonte {
  margin: 16px 0 0;
  padding-top: 12px;
  border-top: 1px solid currentColor;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* ── LE TAPPE DEL CIELO: quattro date su una linea ── */
.tappe {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  text-align: center;
}
/* la linea che unisce le date */
.tappe::before {
  content: '';
  position: absolute;
  top: 9px;
  left: 12%;
  right: 12%;
  height: 1px;
  background: currentColor;
  opacity: 0.4;
}
.tappe li {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
/* il pallino: pieno e azzurro-lilla quando il drink ha il suo colore, vuoto quando l'ha perso */
.pallino {
  width: 18px;
  height: 18px;
  margin-bottom: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9DB8F0, #B9A7E8);
  box-shadow: 0 0 0 4px var(--pagina, #FBF1DE);
}
.spenta .pallino {
  background: var(--pagina, #FBF1DE);
  border: 1px solid currentColor;
}
.tappe .anno {
  font-family: var(--titoli);
  font-size: 34px;
  line-height: 1;
  color: var(--accento, currentColor);
}
.spenta .anno {
  opacity: 0.55;
}
.tappe .luogo {
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
}
.tappe .cosa {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 17px;
}

/* ── LA CITAZIONE: enorme, in corsivo, spostata a sinistra ── */
.citazione {
  max-width: 1000px;
  margin: 110px auto 30px;
  padding: 0 24px 0 8vw;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(36px, 5vw, 72px);
  line-height: 1.08;
  color: var(--accento, currentColor);
}

/* ── LE TRE RAGIONI: tre colonne numerate come arcani ── */
.ragioni-fuori {
  padding: 48px 24px 0;
}
.ragioni {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 48px;
  max-width: 1120px;
  margin: 0 auto;
}
.ragione {
  padding-top: 18px;
  border-top: 1px solid currentColor;
}
.romano {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: 56px;
  line-height: 1;
  color: var(--accento, currentColor);
}
.ragione h3 {
  margin: 10px 0 12px;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 400;
  font-size: 30px;
}
.ragione p {
  margin: 0;
  font-size: 17px;
  line-height: 1.65;
}

/* ── GUARDALO CONTRO LUCE: frase e bottone a sinistra, foto a destra (tutto in una schermata) ── */
.contro-luce {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 56px;
  max-width: 1240px;
  margin: 0 auto;
  padding: 90px 4vw 40px;
}
.frase-rivista {
  margin: 0 0 32px;
  font-family: var(--titoli);
  font-style: italic;
  font-size: clamp(26px, 2.6vw, 36px);
  line-height: 1.3;
}
.cornice {
  position: relative;
  width: 100%;
  max-height: 72vh;            /* così foto e testo stanno nello schermo insieme */
  aspect-ratio: 3 / 2;
  margin: 0;
  overflow: hidden;
  border: 10px solid var(--cornice, #040707);
  border-radius: 14px;
  background: #1E4E5A;          /* lo stesso ottanio delle coppe */
  box-shadow: 0 30px 60px -24px rgba(0, 0, 0, 0.5);
}
.cornice img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: opacity 1.4s var(--ease), scale 2.4s var(--ease), filter 1.4s var(--ease);
}
.prima {
  object-fit: contain;
  /* sfuma i bordi della foto nell'ottanio della cornice, così non si vede il rettangolo */
  -webkit-mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 60%, transparent 100%);
  mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 60%, transparent 100%);
}
.dopo {
  object-fit: cover;
  opacity: 0;
  scale: 1.08;
  filter: brightness(0.4);
}
.accesa .prima {
  opacity: 0;
}
.accesa .dopo {
  opacity: 1;
  scale: 1;
  filter: brightness(1);
}
.lampo {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 45%, rgba(255, 210, 140, 0.9), transparent 55%);
  opacity: 0;
  pointer-events: none;
}
.accesa .lampo {
  animation: lampo 1.4s var(--ease);
}
@keyframes lampo {
  30% { opacity: 1; }
  100% { opacity: 0; }
}
.accendi {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: none;
  border: none;
  border-bottom: 1px solid currentColor;
  color: inherit;
  cursor: pointer;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 28px;
  padding: 4px 0;
}
/* l'icona disegnata: linee sottili nel colore del testo */
.icona {
  width: 0.95em;
  height: 0.95em;
  flex-shrink: 0;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: rotate 0.8s var(--ease);
}
.accendi:hover .icona {
  rotate: 45deg;
}

/* ── LA RICETTA ── */
.ricetta {
  max-width: 1000px;
  margin: 0 auto;
  padding: 80px 24px 140px;
}
.ricetta h2 {
  margin: 0;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1;
}
.fonte {
  margin: 10px 0 40px;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 19px;
  color: var(--accento, currentColor);
}
.colonne {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 64px;
  font-size: 18px;
  line-height: 1.6;
}
.etichetta {
  margin: 0 0 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid currentColor;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
}
.colonne ul,
.colonne ol {
  margin: 0 0 32px;
  padding-left: 1.2em;
}
.colonne li {
  margin-bottom: 8px;
}
.colonne li::marker {
  color: var(--accento, currentColor);
}
.strumenti {
  margin: 0;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 20px;
}

/* ── TELEFONO ── */
@media (max-width: 900px) {
  .testo {
    font-size: 17px;
  }
  .attacco {
    padding-top: 64px;
  }
  .attacco p:first-child {
    font-size: 22px;
  }
  .capitolo,
  .capitolo.con-ritaglio {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    padding: 56px 20px 0;
  }
  .attacco {
    padding-left: 20px;
    padding-right: 20px;
  }
  .ritaglio {
    margin-top: 0;
    rotate: 1deg;
  }
  .tappe {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 32px;
  }
  .tappe::before {
    display: none;
  }
  .citazione {
    padding-left: 24px;
    margin-top: 72px;
  }
  .ragioni {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .contro-luce {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding: 64px 20px 32px;
  }
  .cornice {
    aspect-ratio: 1 / 1;
    max-height: 60vh;
  }
  .accendi {
    font-size: 24px;
  }
  .colonne {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    font-size: 17px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cornice img {
    transition: none;
  }
  .accesa .lampo {
    animation: none;
  }
}
</style>
