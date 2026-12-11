<!--
  N°00 IL MATTO · LATO B · rubrica "Il rovescio"
  ARTICOLO: IL MATTO ROVESCIATO, ciò che il viandante non guarda

  Tre momenti:
  1. L'ombra del viandante → la carta si capovolge e le coppie di frasi
     passano dal dritto al rovescio (interazione in interazioni/CartaCapovolta.vue)
  2. Quando esce rovesciato → scegli la carta che gli esce accanto e leggi cosa cambia
  3. Il dono nell'ombra → alla fine la carta si può rimettere dritta

  Tutti i testi stanno in questo file.
  ATTENZIONE AGLI APOSTROFI: dentro i testi usa sempre l'apostrofo tipografico ’
-->
<script setup>
import { ref } from 'vue'
import CartaCapovolta from '../../interazioni/CartaCapovolta.vue'
import { publicAssetUrl } from '../../../utils/publicAssetUrl.js'

// L'INTRODUZIONE (la prima frase, "Una carta rovesciata non è un’altra carta.",
// è già in alto nella pagina: è l'anteprima scritta in numeri.js)
const introduzione = [
  'È la stessa, vista dal lato che di solito le teniamo nascosto. Il Matto capovolto non diventa il suo contrario: diventa la propria ombra.',
  'Tutto ciò che dritto lo rende luminoso, la libertà, il passo verso l’ignoto, il non avere dimora, girato di sotto rivela il suo prezzo. Il rovescio non smentisce l’archetipo. Lo mostra dove non arriva la luce.'
]

// la tua carta del Matto (serve più sotto: sul tavolo e nel finale)
const carta = { immagine: '/carte/matto.png', alt: 'La carta del Matto di Arcanamente.' }

// 1. L'OMBRA DEL VIANDANTE: le quattro carte a due teste
// dritto = la testa in alto, rovescio = la testa in basso (a testa in giù)
const coppie = [
  {
    tema: 'La strada',
    dritto: 'Parte perché si fida.',
    rovescio: 'Parte perché scappa.',
    seguito: [
      'È la stessa strada, ma percorsa per la ragione opposta: non verso qualcosa, ma via da qualcosa che non vuole affrontare. La libertà si fa fuga, il cammino diventa un modo per non restare mai abbastanza a lungo da dover rispondere di sé.'
    ]
  },
  {
    tema: 'La dimora',
    dritto: 'Non ha dimora perché tutto il mondo è casa sua.',
    rovescio: 'Non ha dimora perché non sa costruirne una.',
    seguito: [
      'Ogni volta che qualcosa comincia a mettere radici, riparte. Ciò che sembrava leggerezza si scopre incapacità di fermarsi, e il viandante eterno diventa il fuggitivo che nessun luogo trattiene, perché nessun luogo gli basta.'
    ]
  },
  {
    tema: 'L’istinto',
    dritto: 'Il suo istinto è saggezza che non ha bisogno di ragioni.',
    rovescio: 'Lo stesso istinto è incoscienza.',
    seguito: [
      'Il passo sull’orlo del vuoto non è più fiducia, è cecità. Non guarda dove mette i piedi non perché sa camminare sull’aria, ma perché si rifiuta di vedere il precipizio.'
    ]
  },
  {
    tema: 'Il cane',
    dritto: 'Il cane che gli salta alle gambe sembra un compagno di viaggio.',
    rovescio: 'Il cane morde davvero.',
    seguito: [
      'È il richiamo di tutto ciò che ha ignorato, la realtà che reclama il conto.'
    ]
  }
]

// 2. QUANDO ESCE ROVESCIATO
const notaPratica = 'Nella lettura, il Matto rovesciato raramente parla di follia o di caos, come vorrebbe la tradizione più severa. Più spesso avverte. Segnala una fuga travestita da libertà: una scelta presa per non affrontarne un’altra, un movimento che serve a evitare, non a raggiungere. Invita a chiedersi se il passo che si sta per fare sia davvero un inizio o soltanto una fuga.'

const accantoTesto = 'Accanto ad altre carte, colora più che decidere. Prova: scegli la carta che gli esce vicino.'

// le tre carte del tuo mazzo che possono uscirgli accanto
// (un esempio per ogni tipo di carta di cui parla il testo)
const vicine = [
  { nome: 'Gli Amanti', accanto: 'Accanto agli Amanti', tipo: 'una carta di legami', immagine: '/carte/amanti.png', frase: 'dice paura di restare.' },
  { nome: 'La Giustizia', accanto: 'Accanto alla Giustizia', tipo: 'una carta di scelte', immagine: '/carte/giustizia.png', frase: 'dice il rischio di decidere alla leggera.' },
  { nome: 'La Luna', accanto: 'Accanto alla Luna', tipo: 'una carta d’ombra', immagine: '/carte/luna.png', frase: 'chiede prudenza.' }
]
const scelta = ref(null)

const chiusaNota = 'Non è mai una carta che chiude: è una che rallenta, e chiede di guardare meglio prima di ripartire.'

// 3. IL DONO NELL'OMBRA (la frase tra * * diventa corsivo)
const dono = [
  'Eppure il rovescio non è una condanna. C’è un momento, nella vita di chiunque, in cui il Matto rovesciato è la carta più onesta che possa uscire. Dice: guarda cosa stai fuggendo. Dice che non ogni partenza è coraggio, e che a volte il gesto più difficile non è saltare, ma restare.',
  'Il viandante capovolto è l’unico che può insegnare al Matto dritto ciò che da solo non imparerebbe mai: che la libertà senza radici è solo un altro modo di essere prigionieri, e che riconoscere l’ombra è il primo passo per non esserne comandati.',
  'Chi accetta la propria faccia in ombra smette di temerla.'
]

// IL FINALE: la carta torna dritta, l'ombra si alza
// e tornano le quattro frasi dritte, una dopo l'altra
const finale = 'E allora anche il rovescio, come ogni cosa, può tornare dritto.'
const raddrizzata = ref(false)
const frasiDritte = coppie.map((c) => c.dritto)
</script>

<template>
  <article class="rovesciato">
    <!-- L'INTRODUZIONE: l'attacco largo, il secondo paragrafo nella colonna di destra -->
    <section class="riga introduzione">
      <p class="attacco" v-reveal>{{ introduzione[0] }}</p>
      <p class="destra" v-reveal>{{ introduzione[1] }}</p>
    </section>

    <!-- 1. L'OMBRA DEL VIANDANTE -->
    <header class="riga capitolo" v-reveal>
      <h2>L’ombra del viandante</h2>
      <p class="destra sottovoce">È la stessa strada, letta dai due versi della carta.</p>
    </header>
    <CartaCapovolta :coppie="coppie" />

    <!-- 2. QUANDO ESCE ROVESCIATO -->
    <section class="riga capitolo">
      <h2 v-reveal>Quando esce rovesciato</h2>
      <div class="destra">
        <p v-reveal>{{ notaPratica }}</p>
        <p v-reveal>{{ accantoTesto }}</p>
      </div>
    </section>

    <!-- il tavolo: il Matto rovesciato e tre carte del mazzo da mettergli accanto -->
    <section class="riga tavolo-riga">
      <div class="destra">
        <div class="tavolo" v-reveal>
          <img class="matto-tavolo" :src="publicAssetUrl(carta.immagine)" alt="Il Matto, uscito rovesciato." />

          <div class="vicine" role="group" aria-label="Scegli la carta che esce accanto al Matto">
            <button
              v-for="(v, i) in vicine"
              :key="i"
              class="vicina"
              :class="{ scelta: scelta === i, spenta: scelta !== null && scelta !== i }"
              :aria-pressed="scelta === i"
              @click="scelta = i"
            >
              <img :src="publicAssetUrl(v.immagine)" :alt="v.nome" />
              <span class="tipo">{{ v.tipo }}</span>
            </button>
          </div>
        </div>

        <!-- la risposta -->
        <p class="lettura" aria-live="polite">
          <Transition name="appare" mode="out-in">
            <span v-if="scelta !== null" :key="scelta">
              {{ vicine[scelta].accanto }}, {{ vicine[scelta].tipo }}, il Matto rovesciato {{ vicine[scelta].frase }}
            </span>
          </Transition>
        </p>

        <p v-reveal>{{ chiusaNota }}</p>
      </div>
    </section>

    <!-- 3. IL DONO NELL'OMBRA -->
    <section class="riga capitolo">
      <h2 v-reveal>Il dono nell’ombra</h2>
      <div class="destra">
        <p v-for="(p, i) in dono" :key="i" v-reveal>{{ p }}</p>
      </div>
    </section>

    <!-- IL FINALE: la carta torna dritta.
         (v-reveal sta sul contenitore interno: se stesse sullo stesso elemento
          della classe "raddrizzata", Vue gli toglierebbe la classe che lo fa vedere) -->
    <section class="finale" :class="{ raddrizzata }">
      <div class="luce" aria-hidden="true"></div>
      <div class="finale-dentro" v-reveal>
        <p class="frase-finale">{{ finale }}</p>

        <img class="carta-finale" :src="publicAssetUrl(carta.immagine)" alt="La carta del Matto." />

        <button v-if="!raddrizzata" class="tasto" @click="raddrizzata = true">Rimetti dritta la carta</button>

        <!-- quando la carta è dritta tornano le quattro frasi, una dopo l'altra -->
        <ul v-else class="frasi-dritte">
          <li v-for="(f, i) in frasiDritte" :key="i" :style="{ animationDelay: 0.9 + i * 0.45 + 's' }">{{ f }}</li>
          <li class="pesca" :style="{ animationDelay: 0.9 + frasiDritte.length * 0.45 + 0.3 + 's' }">
            <RouterLink to="/numero/00/lettura-carte" class="tasto">Pesca le tue carte →</RouterLink>
          </li>
        </ul>
      </div>
    </section>
  </article>
</template>

<style scoped>
/* ── LA GRIGLIA DELL'ARTICOLO ──
   Due colonne su tutta la larghezza: a sinistra i titoli, a destra il testo.
   Un solo stile di titolo, un solo stile di testo. */
.riga {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  column-gap: 6vw;
  padding: 0 5vw;
  font-size: 19px;
  line-height: 1.7;
}
.riga p { margin: 0 0 1.1em; }
.destra { grid-column: 2; max-width: 760px; }

/* L'INTRODUZIONE */
.introduzione { padding-top: 100px; padding-bottom: 20px; }
.attacco {
  grid-column: 1 / -1;
  max-width: 1150px;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(30px, 3.6vw, 50px);
  line-height: 1.2;
}
.attacco::first-letter {
  float: left;
  font-size: 3.2em;
  line-height: 0.8;
  padding: 0.04em 0.1em 0 0;
  color: var(--accento, #CDA36F);
}

/* I CAPITOLI: il titolo a sinistra, il testo a destra */
.capitolo {
  padding-top: 110px;
  padding-bottom: 20px;
  align-items: start;
}
.capitolo h2 {
  margin: 0 0 20px;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(38px, 4vw, 58px);
  line-height: 1.02;
}
.sottovoce {
  align-self: end;
  font-size: 15px;
  opacity: 0.75;
}

/* ── IL TAVOLO ── */
.tavolo-riga { padding-bottom: 20px; }

.tavolo {
  display: flex;
  align-items: flex-end;
  gap: 36px;
  margin: 10px 0 34px;
}

.matto-tavolo {
  width: 150px;
  flex-shrink: 0;
  rotate: 181deg;
  filter: drop-shadow(0 16px 22px rgba(0, 0, 0, 0.45));
}

.vicine {
  display: flex;
  gap: 16px;
}

.vicina {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: opacity 0.5s, translate 0.5s var(--ease, ease);
}
.vicina img {
  width: 116px;
  filter: drop-shadow(0 12px 18px rgba(0, 0, 0, 0.4));
  transition: rotate 0.5s var(--ease, ease), filter 0.5s;
}
.vicina:nth-child(1) img { rotate: -3deg; }
.vicina:nth-child(2) img { rotate: 2deg; }
.vicina:nth-child(3) img { rotate: 4deg; }
.vicina:hover { translate: 0 -6px; }
.vicina.scelta { translate: 0 -18px; }
.vicina.scelta img { rotate: 0deg; filter: drop-shadow(0 0 0 #CDA36F) drop-shadow(0 18px 24px rgba(0, 0, 0, 0.55)); }
.vicina.spenta { opacity: 0.4; }
.vicina:focus-visible { outline: 2px solid #CDA36F; outline-offset: 6px; border-radius: 8px; }

.tipo {
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  opacity: 0.8;
}
.vicina.scelta .tipo { opacity: 1; color: var(--accento, #CDA36F); }

/* la risposta: l'unico corsivo grande di questa parte */
.lettura {
  min-height: 2.6em;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 28px;
  line-height: 1.25;
  color: var(--accento, #CDA36F);
}

.appare-enter-active, .appare-leave-active { transition: opacity 0.4s, translate 0.4s; }
.appare-enter-from { opacity: 0; translate: 0 10px; }
.appare-leave-to { opacity: 0; }

/* ── IL FINALE ── */
.finale {
  position: relative;
  padding: 120px 5vw 140px;
  text-align: center;
  overflow: hidden;
}

/* la luce: quando la carta torna dritta, dietro di lei si accende un chiarore oro */
.luce {
  position: absolute;
  left: 50%;
  top: 52%;
  width: 900px;
  aspect-ratio: 1;
  translate: -50% -50%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(205, 163, 111, 0.45), rgba(205, 163, 111, 0) 65%);
  opacity: 0;
  scale: 0.4;
  transition: opacity 1.6s ease 0.5s, scale 2s var(--ease, ease) 0.5s;
  pointer-events: none;
}
.raddrizzata .luce { opacity: 1; scale: 1; }

.finale-dentro {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.frase-finale {
  max-width: 760px;
  margin: 0 0 56px;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(32px, 3.6vw, 50px);
  line-height: 1.12;
}

.carta-finale {
  width: 210px;
  rotate: 180deg;
  filter: drop-shadow(0 18px 26px rgba(0, 0, 0, 0.5));
  transition: rotate 1.4s cubic-bezier(0.6, -0.2, 0.3, 1.25), filter 1.4s;
}
.raddrizzata .carta-finale {
  rotate: 0deg;
  filter: drop-shadow(0 0 40px rgba(205, 163, 111, 0.55)) drop-shadow(0 18px 26px rgba(0, 0, 0, 0.35));
}

.finale .tasto { margin-top: 44px; }

/* le quattro frasi dritte che tornano */
.frasi-dritte {
  list-style: none;
  margin: 44px 0 0;
  padding: 0;
}
.frasi-dritte li {
  margin: 0 0 10px;
  font-family: var(--titoli);
  font-style: italic;
  font-size: 26px;
  line-height: 1.3;
  opacity: 0;
  animation: torna 0.9s var(--ease, ease) forwards;
}
.frasi-dritte .pesca { margin-top: 30px; font-family: var(--testi); font-style: normal; }
.frasi-dritte .pesca .tasto { margin-top: 0; }

@keyframes torna {
  from { opacity: 0; translate: 0 14px; }
  to { opacity: 1; translate: 0 0; }
}

.tasto {
  display: inline-block;
  padding: 12px 24px;
  border: 1px solid currentColor;
  border-radius: 40px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  text-decoration: none;
  cursor: pointer;
  transition: background var(--dur, 0.3s);
}
.tasto:hover { background: color-mix(in srgb, currentColor 14%, transparent); }

/* ── TABLET ── */
@media (max-width: 1100px) {
  .tavolo { flex-direction: column; align-items: center; }
}

/* ── TELEFONO: una colonna sola ── */
@media (max-width: 800px) {
  .riga {
    grid-template-columns: 1fr;
    padding: 0 22px;
    font-size: 17px;
  }
  .destra { grid-column: 1; }
  .introduzione { padding-top: 64px; }
  .capitolo { padding-top: 70px; }
  .sottovoce { align-self: start; }
  .matto-tavolo { width: 110px; }
  .vicine { gap: 10px; }
  .vicina img { width: 92px; }
  .tipo { font-size: 9px; letter-spacing: 1px; max-width: 92px; }
  .lettura { font-size: 23px; }
  .finale { padding: 80px 22px 100px; }
  .carta-finale { width: 150px; }
  .frasi-dritte li { font-size: 21px; }
  .luce { width: 600px; }
}

@media (prefers-reduced-motion: reduce) {
  .carta-finale, .vicina, .vicina img, .luce { transition: none; }
  .frasi-dritte li { animation: none; opacity: 1; }
}
</style>
