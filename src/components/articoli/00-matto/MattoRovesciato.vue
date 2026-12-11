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

// 1. L'OMBRA DEL VIANDANTE: la carta e le quattro coppie
const carta = { immagine: '/carte/matto.png', alt: 'La carta del Matto di Arcanamente.' }

const coppie = [
  {
    tema: 'La strada',
    dritto: 'Dritto, il Matto parte perché si fida.',
    rovescio: 'Rovesciato, parte perché scappa.',
    seguito: [
      'È la stessa strada, ma percorsa per la ragione opposta: non verso qualcosa, ma via da qualcosa che non vuole affrontare. La libertà si fa fuga, il cammino diventa un modo per non restare mai abbastanza a lungo da dover rispondere di sé.'
    ]
  },
  {
    tema: 'La dimora',
    dritto: 'Dritto, non ha dimora perché tutto il mondo è casa sua.',
    rovescio: 'Rovesciato, non ha dimora perché non sa costruirne una.',
    seguito: [
      'Ogni volta che qualcosa comincia a mettere radici, riparte. Ciò che sembrava leggerezza si scopre incapacità di fermarsi, e il viandante eterno diventa il fuggitivo che nessun luogo trattiene, perché nessun luogo gli basta.'
    ]
  },
  {
    tema: 'L’istinto',
    dritto: 'Dritto, il suo istinto è saggezza che non ha bisogno di ragioni.',
    rovescio: 'Rovesciato, lo stesso istinto è incoscienza.',
    seguito: [
      'Il passo sull’orlo del vuoto non è più fiducia, è cecità. Non guarda dove mette i piedi non perché sa camminare sull’aria, ma perché si rifiuta di vedere il precipizio.'
    ]
  },
  {
    tema: 'Il cane',
    dritto: 'Dritto, il cane che gli salta alle gambe sembra un compagno di viaggio.',
    rovescio: 'Rovesciato, morde davvero.',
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
    <!-- L'INTRODUZIONE -->
    <section class="testo introduzione">
      <p v-for="(paragrafo, i) in introduzione" :key="i" v-reveal>{{ paragrafo }}</p>
    </section>

    <!-- 1. L'OMBRA DEL VIANDANTE -->
    <header class="capitolo" v-reveal>
      <h2>L’ombra del viandante</h2>
      <p class="istruzione">Le frasi sono le stesse. Cambia solo il verso della carta.</p>
    </header>
    <CartaCapovolta :carta="carta" :coppie="coppie" />

    <!-- 2. QUANDO ESCE ROVESCIATO -->
    <section class="nota" v-reveal>
      <p class="etichetta-nota">Nota pratica</p>
      <h2>Quando esce rovesciato</h2>
      <p>{{ notaPratica }}</p>
    </section>

    <section class="accanto">
      <p class="domanda-accanto" v-reveal>Accanto ad altre carte, colora più che decidere.<br />Quale gli esce vicino?</p>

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

      <p class="lettura" aria-live="polite">
        <Transition name="appare" mode="out-in">
          <span v-if="scelta !== null" :key="scelta"><em>Il Matto rovesciato,</em> {{ vicine[scelta].frase }}</span>
          <span v-else class="invito">Scegli una carta</span>
        </Transition>
      </p>

      <p class="chiusa-nota" v-reveal>{{ chiusaNota }}</p>
    </section>

    <!-- 3. IL DONO NELL'OMBRA -->
    <header class="capitolo" v-reveal>
      <h2>Il dono nell’ombra</h2>
    </header>
    <section class="testo">
      <p v-for="(p, i) in dono" :key="i" v-reveal>{{ p }}</p>
    </section>

    <blockquote class="citazione" v-reveal>{{ citazione }}</blockquote>

    <section class="testo">
      <p v-for="(p, i) in dono2" :key="i" v-reveal>{{ p }}</p>
    </section>

    <!-- IL FINALE: la carta si può rimettere dritta -->
    <section class="finale" :class="{ raddrizzata }" v-reveal>
      <img class="carta-finale" :src="publicAssetUrl(carta.immagine)" alt="" />
      <div>
        <p class="frase-finale">{{ finale }}</p>
        <button v-if="!raddrizzata" class="tasto" @click="raddrizzata = true">Rimetti dritta la carta</button>
        <RouterLink v-else to="/numero/00/lettura-carte" class="tasto">Pesca le tue carte →</RouterLink>
      </div>
    </section>
  </article>
</template>

<style scoped>
/* ── IL TESTO ── */
.testo {
  max-width: 680px;
  margin: 0 auto;
  padding: 100px 24px 40px;
  font-size: 19px;
  line-height: 1.7;
}
.testo + .testo,
.capitolo + .testo { padding-top: 0; }
.testo p { margin: 0 0 1.1em; }

.introduzione p:first-child {
  font-family: var(--titoli);
  font-size: 27px;
  line-height: 1.4;
}
.introduzione p:first-child::first-letter {
  float: left;
  font-size: 3.6em;
  line-height: 0.82;
  padding: 0.05em 0.1em 0 0;
  color: var(--accento, #CDA36F);
}

/* i titoli dei capitoli */
.capitolo {
  max-width: 680px;
  margin: 0 auto;
  padding: 90px 24px 30px;
}
.capitolo h2,
.nota h2 {
  margin: 0;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(38px, 4.6vw, 60px);
  line-height: 1.05;
}
.istruzione {
  margin: 14px 0 0;
  font-size: 15px;
  opacity: 0.75;
}

/* ── LA NOTA PRATICA: un riquadro con il bordo, come una nota a margine ── */
.nota {
  max-width: 720px;
  margin: 60px auto 0;
  padding: 44px 48px;
  border: 1px solid color-mix(in srgb, currentColor 35%, transparent);
  font-size: 18px;
  line-height: 1.7;
}
.nota h2 { font-size: clamp(32px, 3.6vw, 46px); margin-bottom: 20px; }
.nota p:last-child { margin: 0; }
.etichetta-nota {
  margin: 0 0 10px;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--accento, #CDA36F);
}

/* ── ACCANTO AD ALTRE CARTE ── */
.accanto {
  max-width: 900px;
  margin: 0 auto;
  padding: 80px 24px 40px;
  text-align: center;
}
.domanda-accanto {
  margin: 0 0 40px;
  font-family: var(--titoli);
  font-size: 26px;
  line-height: 1.35;
}

.tavolo {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 48px;
}

.matto-tavolo {
  width: 150px;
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
  width: 110px;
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
  max-width: 110px;
  line-height: 1.3;
  opacity: 0.8;
}
.coperta.scelta .nome-vicina { opacity: 1; color: var(--accento, #CDA36F); }

.lettura {
  min-height: 3.2em;
  max-width: 640px;
  margin: 46px auto 0;
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(26px, 2.8vw, 36px);
  line-height: 1.2;
}
.lettura em { color: var(--accento, #CDA36F); }
.invito {
  font-family: var(--testi);
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.6;
}

.chiusa-nota {
  max-width: 560px;
  margin: 30px auto 0;
  font-size: 18px;
  line-height: 1.7;
}

.appare-enter-active, .appare-leave-active { transition: opacity 0.4s, translate 0.4s; }
.appare-enter-from { opacity: 0; translate: 0 10px; }
.appare-leave-to { opacity: 0; }

/* ── LA CITAZIONE ── */
.citazione {
  max-width: 1000px;
  margin: 40px auto 70px;
  padding: 0 24px 0 8vw;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(40px, 6vw, 84px);
  line-height: 1.05;
  color: var(--accento, #CDA36F);
}

/* ── IL FINALE ── */
.finale {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 56px;
  max-width: 900px;
  margin: 0 auto;
  padding: 60px 24px 140px;
}
.carta-finale {
  width: 170px;
  flex-shrink: 0;
  rotate: 180deg;
  filter: drop-shadow(0 18px 26px rgba(0, 0, 0, 0.45));
  transition: rotate 1.4s cubic-bezier(0.6, -0.2, 0.3, 1.25);
}
.raddrizzata .carta-finale { rotate: -3deg; }

.frase-finale {
  margin: 0 0 28px;
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(30px, 3.4vw, 46px);
  line-height: 1.15;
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

/* ── TELEFONO ── */
@media (max-width: 800px) {
  .testo { padding-top: 64px; font-size: 17px; }
  .introduzione p:first-child { font-size: 22px; }
  .capitolo { padding-top: 64px; }
  .nota { margin: 40px 20px 0; padding: 30px 24px; font-size: 17px; }
  .domanda-accanto { font-size: 22px; }
  .tavolo { flex-direction: column; align-items: center; gap: 36px; }
  .matto-tavolo { width: 110px; }
  .coperte { gap: 12px; }
  .dorso { width: 86px; border-width: 5px; font-size: 24px; }
  .nome-vicina { max-width: 86px; font-size: 11px; }
  .citazione { padding-left: 24px; margin: 30px auto 50px; }
  .finale { flex-direction: column; text-align: center; gap: 36px; padding-bottom: 100px; }
  .carta-finale { width: 130px; }
}

@media (prefers-reduced-motion: reduce) {
  .carta-finale, .dorso { transition: none; }
}
</style>
