<!--
  N°00 IL MATTO · LATO A · rubrica "L'approfondimento"
  ARTICOLO: L'INVISIBILE UMANO (de Gébelin · Mesmer · Freud)

  Tre uomini hanno sbagliato i fatti ma trovato qualcosa di vero.
  Ogni carta ha davanti l'ERRORE e dietro la SCOPERTA:
  il gesto di girare la carta coincide con la svolta del racconto.

  Tutti i testi di questo articolo stanno in questo file.
  L'interazione (fagotto, carte, rotazione) invece è in comune
  con gli altri numeri: sta in src/components/interazioni/CarteDaGirare.vue

  ATTENZIONE AGLI APOSTROFI: ogni testo è chiuso tra due apostrofi dritti ' ... '
  Dentro i testi usa sempre l'apostrofo tipografico ’ (l’Egitto, c’era),
  altrimenti il computer pensa che il testo sia finito lì e la pagina si rompe.
-->
<script setup>
import CarteDaGirare from '../../interazioni/CarteDaGirare.vue'

// L'INTRODUZIONE: ogni testo tra apostrofi è un paragrafo.
// (la prima frase, "Tre uomini che spostarono lo sguardo…",
//  è già in alto nella pagina: è l'anteprima scritta in numeri.js)
const introduzione = [
  'Un teologo del gioco, un medico del fluido, un esploratore della mente. Due di loro si conobbero fin troppo bene, il terzo arrivò un secolo dopo. Eppure lavorarono tutti allo stesso scavo: portare alla luce ciò che la ragione aveva lasciato al buio.',
  'Nessuno dei tre aveva ragione. E tuttavia, uno dopo l’altro, cambiarono ciò che eravamo disposti a vedere.'
]

// LA CITAZIONE GRANDE: la frase da cui nasce tutto l'articolo, scritta enorme, fuori dalla colonna
const citazione = 'Il Matto porta un fagotto e non sappiamo cosa contenga.'

// IL FAGOTTO: il paragrafo che lo presenta, e il fagotto chiuso da aprire
const fagottoTesto = [
  'È la carta di ciò che si intuisce prima di poterlo nominare: l’invisibile che cammina.',
  'Nel tardo Settecento l’Europa illuminista credeva di aver acceso ogni angolo con la ragione. Tre figure andarono a cercare proprio ciò che la luce non toccava: un sapere sepolto, una forza che non si vede, una parte di noi che agisce senza permesso.'
]

const fagotto = {
  immagine: '/invisibile-umano/fagotto.png',
  alt: 'Il fagotto del Matto, chiuso e appeso al suo bastone.',
  bottone: 'Apri il fagotto',
  invito: 'Apri il fagotto per leggere'
}

// LE TRE CARTE, nell'ordine in cui escono dal fagotto
// prima   = i paragrafi PRIMA di girare la carta (cosa credeva)
// seconda = i paragrafi DOPO aver girato la carta (cosa ha trovato davvero)
const carte = [
  {
    nome: 'de Gébelin',
    titolo: 'L’Egitto che non c’era',
    anno: '1781',
    immagine: '/invisibile-umano/carta-gebelin.png',
    alt: 'Un antico libro aperto coperto di geroglifici.',
    fronte: 'I tarocchi sono un libro sacro egizio.',
    retro: 'Aveva torto sui fatti e ragione su tutto il resto.',
    prima: [
      'Nel 1781 Antoine Court de Gébelin scrisse che i tarocchi non erano un gioco, ma il residuo di un libro sacro egizio scampato ai secoli.',
      'Non aveva una sola prova. I geroglifici non erano ancora stati letti, e l’Egitto era soprattutto uno schermo su cui l’Europa proiettava i propri sogni.',
      'Guardò il Matto, la Papessa, la Ruota, e vi lesse allegorie di una sapienza sacerdotale perduta.'
    ],
    seconda: [
      'Aveva torto sui fatti e ragione su tutto il resto.',
      'Da quel momento le carte smisero di appartenere solo al tavolo da gioco: un errore erudito le aveva rese degne di essere lette come un linguaggio.',
      'Il gioco era diventato un testo, e un testo si interroga.'
    ]
  },
  {
    nome: 'Mesmer',
    titolo: 'Il fluido che guarisce',
    anno: '1784',
    immagine: '/invisibile-umano/carta-mesmer.png',
    alt: 'Il baquet, una vasca di legno da cui spuntano aste di ferro.',
    fronte: 'Un fluido invisibile guarisce i corpi.',
    retro: 'Sbagliò la causa e trovò il fenomeno.',
    prima: [
      'Negli stessi anni, a Parigi, Franz Anton Mesmer parlava di un fluido invisibile che attraversa ogni corpo vivente, e di una malattia che nasce quando quel flusso si inceppa.',
      'Attorno al baquet, una grande vasca di legno da cui spuntavano aste di ferro, i pazienti si tenevano per mano mentre lui dirigeva l’energia della stanza. Molti cadevano in trance, piangevano, entravano in crisi.',
      'Tra loro c’era anche de Gébelin: nel 1783 si dichiarò guarito dal magnetismo, e l’anno dopo morì proprio nell’appartamento di Mesmer.',
      'Nel 1784 una commissione voluta dal re di Francia, di cui faceva parte Benjamin Franklin, arrivò alla conclusione che il fluido non esisteva.'
    ],
    seconda: [
      'Ma qualcosa, in quelle stanze, accadeva davvero, e non era il corpo a produrlo.',
      'Mesmer aveva messo in scena, senza saperlo nominare, l’idea che dentro di noi lavorino forze estranee alla coscienza.',
      'Sbagliò la causa e trovò il fenomeno.'
    ]
  },
  {
    nome: 'Freud',
    titolo: 'La domanda che resta',
    anno: '1885',
    immagine: '/invisibile-umano/carta-freud.png',
    alt: 'Un divano da psicanalisi coperto da un tappeto orientale.',
    fronte: 'Non è un fluido: è l’inconscio.',
    retro: 'Il vocabolario era cambiato, la domanda no.',
    prima: [
      'Un secolo dopo, la trance mesmerica era diventata ipnosi. A Parigi un giovane medico viennese la osservava al lavoro sui pazienti di Charcot.',
      'Sigmund Freud avrebbe respinto ogni fluido, ogni cosmo magnetico. Sostituì il magnetismo con il desiderio rimosso, la trance con l’inconscio.'
    ],
    seconda: [
      'Ma la struttura restò la stessa: qualcosa dentro di noi agisce senza che ne siamo consapevoli, e la relazione con chi ascolta è parte della cura.',
      'Ciò che Mesmer aveva chiamato energia, Freud lo chiamò transfert.',
      'Il vocabolario era cambiato, la domanda no.'
    ]
  }
]

// IL FINALE: compare quando hai girato tutte e tre le carte
const domanda = 'Resta, sotto i tre nomi, una sola domanda: quanto della nostra vita mentale sfugge alla ragione che crediamo di avere?'
const chiusa = 'È la stessa che attraversa i sogni, l’ipnosi, i simboli delle carte. E qualcuno, ancora oggi, prova a rispondere ascoltando.'
</script>

<template>
  <div class="articolo">
    <!-- L'INTRODUZIONE: il primo paragrafo è l'attacco, più grande e con il capolettera -->
    <section class="testo introduzione">
      <p v-for="(paragrafo, i) in introduzione" :key="'i' + i" v-reveal>{{ paragrafo }}</p>
    </section>

    <!-- LA CITAZIONE GRANDE, fuori dalla colonna -->
    <blockquote class="citazione" v-reveal>{{ citazione }}</blockquote>

    <!-- IL FAGOTTO: il paragrafo, poi l'interazione -->
    <section class="testo">
      <p v-for="(paragrafo, i) in fagottoTesto" :key="'f' + i" v-reveal>{{ paragrafo }}</p>
    </section>

    <CarteDaGirare :contenitore="fagotto" :carte="carte">
      <template #finale>
        <p class="domanda">{{ domanda }}</p>
        <p class="chiusa">{{ chiusa }}</p>
      </template>
    </CarteDaGirare>
  </div>
</template>

<style scoped>
/* il testo da leggere: una colonna stretta al centro, comoda per gli occhi */
.testo {
  max-width: 680px;
  margin: 0 auto;
  padding: 100px 24px 40px;
  font-size: 19px;
  line-height: 1.7;
}

.testo + .testo {
  padding-top: 0;
}

.testo p {
  margin: 0 0 1.1em;
}

/* L'ATTACCO: il primo paragrafo dell'articolo, in Cormorant e più grande */
.introduzione p:first-child {
  font-family: var(--titoli);
  font-size: 27px;
  line-height: 1.4;
}

/* il capolettera: la prima lettera grande, bordeaux, su tre righe */
.introduzione p:first-child::first-letter {
  float: left;
  font-size: 3.6em;
  line-height: 0.82;
  padding: 0.05em 0.1em 0 0;
  color: var(--accento, currentColor);
}

/* LA CITAZIONE: enorme, in corsivo, spostata a sinistra rispetto alla colonna del testo */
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

/* il finale: la domanda in grande, in corsivo, come una citazione.
   Sul crema l'oro (#CDA36F) non si legge abbastanza: usiamo il bordeaux delle carte */
.domanda {
  font-family: var(--titoli);
  font-style: italic;
  font-weight: 300;
  color: var(--accento, #CDA36F);
  font-size: clamp(34px, 4.4vw, 56px);
  line-height: 1.15;
  margin: 0 0 32px;
}

.chiusa {
  font-size: 19px;
  line-height: 1.7;
  max-width: 560px;
  margin: 0 auto;
}

@media (max-width: 900px) {
  .testo {
    padding-top: 64px;
    font-size: 17px;
  }
  .introduzione p:first-child {
    font-size: 22px;
  }
  .citazione {
    padding-left: 24px;
    margin: 40px auto 50px;
  }
}
</style>
