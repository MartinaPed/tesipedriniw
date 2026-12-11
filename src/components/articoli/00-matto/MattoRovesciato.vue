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
import SegnoZampa from '../../SegnoZampa.vue'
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

// le tre carte che possono uscirgli accanto
const vicine = [
  { nome: 'Un arcano di legami', frase: 'vicino a un arcano di legami, dice paura di restare.' },
  { nome: 'Un arcano di scelte', frase: 'vicino a uno di scelte, dice il rischio di deciderle alla leggera.' },
  { nome: 'Una carta d’ombra', frase: 'vicino a una carta d’ombra, chiede prudenza.' }
]
const scelta = ref(null)

const chiusaNota = 'Non è mai una carta che chiude: è una che rallenta, e chiede di guardare meglio prima di ripartire.'

// 3. IL DONO NELL'OMBRA
const dono = [
  'Eppure il rovescio non è una condanna. C’è un momento, nella vita di chiunque, in cui il Matto rovesciato è la carta più onesta che possa uscire. Dice: guarda cosa stai fuggendo. Dice che non ogni partenza è coraggio.'
]
const citazione = 'A volte il gesto più difficile non è saltare, ma restare.'
const dono2 = [
  'Il viandante capovolto è l’unico che può insegnare al Matto dritto ciò che da solo non imparerebbe mai: che la libertà senza radici è solo un altro modo di essere prigionieri, e che riconoscere l’ombra è il primo passo per non esserne comandati.',
  'Chi accetta la propria faccia in ombra smette di temerla.'
]
const finale = 'E allora anche il rovescio, come ogni cosa, può tornare dritto.'
const raddrizzata = ref(false)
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
      <p class="destra istruzione">È la stessa strada, letta dai due versi della carta.</p>
    </header>
    <CartaCapovolta :coppie="coppie" />

    <!-- 2. QUANDO ESCE ROVESCIATO: titolo a sinistra, testo a destra -->
    <section class="riga capitolo nota" v-reveal>
      <div>
        <p class="etichetta-nota">Nota pratica</p>
        <h2>Quando esce rovesciato</h2>
      </div>
      <p class="destra">{{ notaPratica }}</p>
    </section>

    <!-- le carte vicine: a sinistra la domanda e la risposta, a destra il tavolo -->
    <section class="riga accanto">
      <div class="colonna-accanto">
        <p class="domanda-accanto" v-reveal>Accanto ad altre carte, colora più che decidere. Quale gli esce vicino?</p>

        <p class="lettura" aria-live="polite">
          <Transition name="appare" mode="out-in">
            <span v-if="scelta !== null" :key="scelta"><em>Il Matto rovesciato,</em> {{ vicine[scelta].frase }}</span>
            <span v-else class="invito">← Scegli una carta sul tavolo</span>
          </Transition>
        </p>

        <p class="chiusa-nota" v-reveal>{{ chiusaNota }}</p>
      </div>

      <div class="tavolo" v-reveal>
        <!-- il Matto, rovesciato sul tavolo -->
        <img class="matto-tavolo" :src="publicAssetUrl(carta.immagine)" alt="Il Matto, uscito rovesciato." />

        <!-- le tre carte coperte da scegliere -->
        <div class="coperte" role="group" aria-label="Scegli la carta vicina">
          <button
            v-for="(v, i) in vicine"
            :key="i"
            class="coperta"
            :class="{ scelta: scelta === i }"
            :aria-pressed="scelta === i"
            @click="scelta = i"
          >
            <span class="dorso"><SegnoZampa /></span>
            <span class="nome-vicina">{{ v.nome }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 3. IL DONO NELL'OMBRA -->
    <section class="riga capitolo" v-reveal>
      <h2>Il dono nell’ombra</h2>
      <div class="destra">
        <p v-for="(p, i) in dono" :key="i">{{ p }}</p>
      </div>
    </section>

    <blockquote class="citazione" v-reveal>{{ citazione }}</blockquote>

    <section class="riga">
      <div class="destra">
        <p v-for="(p, i) in dono2" :key="i" v-reveal>{{ p }}</p>
      </div>
    </section>

    <!-- IL FINALE: la carta si può rimettere dritta -->
    <section class="riga finale" :class="{ raddrizzata }" v-reveal>
      <img class="carta-finale" :src="publicAssetUrl(carta.immagine)" alt="" />
      <div class="destra">
        <p class="frase-finale">{{ finale }}</p>
        <button v-if="!raddrizzata" class="tasto" @click="raddrizzata = true">Rimetti dritta la carta</button>
        <RouterLink v-else to="/numero/00/lettura-carte" class="tasto">Pesca le tue carte →</RouterLink>
      </div>
    </section>
  </article>
</template>

<style scoped>
/* ── LA GRIGLIA DELL'ARTICOLO ──
   Due colonne su tutta la larghezza: a sinistra i titoli, a destra il testo.
   Il margine ai lati è piccolo (5vw), come nell'Aviation. */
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
  padding-bottom: 30px;
  align-items: start;
}
.capitolo h2 {
  margin: 0 0 20px;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(40px, 4.6vw, 66px);
  line-height: 1;
}
.istruzione {
  align-self: end;
  font-size: 15px;
  opacity: 0.75;
}

.etichetta-nota {
  margin: 0 0 12px !important;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--accento, #CDA36F);
}

/* ── ACCANTO AD ALTRE CARTE ── */
.accanto {
  padding-top: 40px;
  padding-bottom: 40px;
  align-items: center;
}
.colonna-accanto { grid-column: 1; }
.domanda-accanto {
  font-family: var(--titoli);
  font-size: 28px;
  line-height: 1.3;
}

.tavolo {
  grid-column: 2;
  display: flex;
  align-items: flex-end;
  gap: 44px;
}

.matto-tavolo {
  width: 170px;
  rotate: 182deg;
  filter: drop-shadow(0 16px 22px rgba(0, 0, 0, 0.45));
}

.coperte {
  display: flex;
  gap: 18px;
}

.coperta {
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
}

/* il dorso del mazzo: cornice nera, puntini, la zampa al centro */
.dorso {
  display: grid;
  place-items: center;
  width: 120px;
  aspect-ratio: 7 / 12;
  border-radius: 8px;
  border: 6px solid var(--cornice, #040707);
  background:
    radial-gradient(circle, color-mix(in srgb, #CDA36F 55%, transparent) 1.2px, transparent 1.6px) 0 0 / 12px 12px,
    var(--sfumatura, #57184B);
  color: #CDA36F;
  font-size: 30px;
  box-shadow: 0 14px 24px -8px rgba(0, 0, 0, 0.5);
  transition: translate 0.5s var(--ease, ease), rotate 0.5s var(--ease, ease), box-shadow 0.5s;
}
.coperta:nth-child(1) .dorso { rotate: -4deg; }
.coperta:nth-child(2) .dorso { rotate: 2deg; }
.coperta:nth-child(3) .dorso { rotate: 5deg; }
.coperta:hover .dorso { translate: 0 -8px; }
.coperta.scelta .dorso {
  translate: 0 -22px;
  rotate: 0deg;
  box-shadow: 0 0 0 2px #CDA36F, 0 24px 34px -10px rgba(0, 0, 0, 0.6);
}
.coperta:focus-visible { outline: 2px solid #CDA36F; outline-offset: 6px; border-radius: 8px; }

.nome-vicina {
  font-size: 12px;
  letter-spacing: 1px;
  max-width: 120px;
  line-height: 1.3;
  text-align: center;
  opacity: 0.8;
}
.coperta.scelta .nome-vicina { opacity: 1; color: var(--accento, #CDA36F); }

.lettura {
  min-height: 3.6em;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(26px, 2.6vw, 36px);
  line-height: 1.2;
}
.lettura em { color: var(--accento, #CDA36F); }
.invito {
  font-family: var(--testi);
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.6;
}

.appare-enter-active, .appare-leave-active { transition: opacity 0.4s, translate 0.4s; }
.appare-enter-from { opacity: 0; translate: 0 10px; }
.appare-leave-to { opacity: 0; }

/* ── LA CITAZIONE: larga, da margine a margine ── */
.citazione {
  margin: 60px 0 70px;
  padding: 0 5vw;
  max-width: 1300px;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(42px, 6.4vw, 96px);
  line-height: 1.02;
  color: var(--accento, #CDA36F);
}

/* ── IL FINALE ── */
.finale {
  align-items: center;
  padding-top: 70px;
  padding-bottom: 140px;
}
.carta-finale {
  grid-column: 1;
  justify-self: end;
  width: 190px;
  rotate: 180deg;
  filter: drop-shadow(0 18px 26px rgba(0, 0, 0, 0.45));
  transition: rotate 1.4s cubic-bezier(0.6, -0.2, 0.3, 1.25);
}
.raddrizzata .carta-finale { rotate: -3deg; }

.frase-finale {
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(32px, 3.6vw, 50px);
  line-height: 1.12;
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

/* ── TABLET: il tavolo va sotto il testo ── */
@media (max-width: 1100px) {
  /* ordine: domanda, tavolo, risposta, chiusa */
  .accanto { display: flex; flex-direction: column; align-items: stretch; }
  .colonna-accanto { display: contents; }
  .domanda-accanto { order: 1; }
  .tavolo { order: 2; margin: 10px 0 40px; justify-content: center; }
  .lettura { order: 3; }
  .chiusa-nota { order: 4; }
  .invito { display: none; }
}

/* ── TELEFONO: una colonna sola ── */
@media (max-width: 800px) {
  .riga {
    grid-template-columns: 1fr;
    padding: 0 22px;
    font-size: 17px;
  }
  .destra, .colonna-accanto, .tavolo, .carta-finale { grid-column: 1; }
  .introduzione { padding-top: 64px; }
  .capitolo { padding-top: 70px; }
  .istruzione { align-self: start; }
  .domanda-accanto { font-size: 23px; }
  .tavolo { flex-direction: column; align-items: center; gap: 36px; }
  .matto-tavolo { width: 110px; }
  .coperte { gap: 12px; }
  .dorso { width: 86px; border-width: 5px; font-size: 24px; }
  .nome-vicina { max-width: 86px; font-size: 11px; }
  .invito { display: none; }
  .citazione { padding: 0 22px; margin: 30px 0 50px; }
  .finale { text-align: center; row-gap: 36px; padding-bottom: 100px; }
  .carta-finale { justify-self: center; width: 130px; }
}

@media (prefers-reduced-motion: reduce) {
  .carta-finale, .dorso { transition: none; }
}
</style>
