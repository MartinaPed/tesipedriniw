<!--
  APPROFONDIMENTO: LA LETTURA DELLE CARTE
  Come funziona:
    0. si apre il sipario: la cartomante aspetta la tua domanda
       (la scena è in interazioni/Cartomante.vue). Finché non premi
       "Ho la mia domanda", il resto della lettura resta spento
    1. scegli la stesa: carta singola o tre carte
    2. sotto c'è tutto il mazzo, coperto: clicchi le carte che vuoi
       (una per la carta singola, tre per le tre carte)
    3. le carte scelte escono dal mazzo e vanno al loro posto;
       quando ci sono tutte, si girano una dopo l'altra
    4. "Nuova lettura" rimescola il mazzo: le carte cambiano posizione
  Il mazzo è aperto a ventaglio: ogni carta è ruotata di qualche grado in più
  della precedente (vedi --i nello stile). Quando il mazzo si rimescola,
  ogni carta ruota fino al suo nuovo posto nel ventaglio.
-->
<script setup>
import { ref, computed, nextTick } from 'vue'
import { tarocchi, stese, PROBABILITA_ROVESCIATA } from '../../../data/tarocchi.js'
import { publicAssetUrl } from '../../../utils/publicAssetUrl.js'
import Cartomante from '../../interazioni/Cartomante.vue'

// mescola un mazzo: algoritmo di Fisher-Yates (scambia ogni carta con una a caso)
function mescola(carte) {
  const mazzo = [...carte]                     // una copia, per non rovinare l'originale
  for (let i = mazzo.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[mazzo[i], mazzo[j]] = [mazzo[j], mazzo[i]]
  }
  return mazzo
}

// il mazzo sul tavolo: già mescolato appena si apre la pagina
const mazzo = ref(mescola(tarocchi))

// LA DOMANDA: chi legge la scrive (o la tiene a mente) e poi preme il bottone.
// Non viene salvata da nessuna parte: resta solo in questa pagina.
const domanda = ref('')
const domandaFatta = ref(false)
const mostraConsigli = ref(false)
function faiDomanda() {
  domanda.value = domanda.value.trim()
  domandaFatta.value = true
}
function cambiaDomanda() {
  domandaFatta.value = false
  stesaScelta.value = null
  pescate.value = []
}

// le carte che girano intorno alla cartomante: 14 a caso dal mazzo
const carteOrbita = mescola(tarocchi).slice(0, 14).map((c) => c.immagine)

// la stesa scelta (null = non ancora scelta)
const stesaScelta = ref(null)

// le carte pescate: { carta, posizione, rovesciata, scoperta }
const pescate = ref([])

// quante carte servono ancora
const mancano = computed(() =>
  stesaScelta.value ? stesaScelta.value.posizioni.length - pescate.value.length : 0
)

// la lettura è completa quando tutte le carte sono state pescate e girate
const completa = computed(() =>
  stesaScelta.value && mancano.value === 0 && pescate.value.every((p) => p.scoperta)
)

// ── LA SINTESI ──
// Non può leggere la domanda: guarda le carte uscite, tutte insieme,
// come farebbe una cartomante: quanti arcani maggiori, quale seme prevale,
// quante carte sono uscite rovesciate.
const semi = {
  denari: 'dei Denari: la domanda tocca la materia, il lavoro, il corpo, la casa. Le risposte qui si costruiscono con le mani, un passo concreto alla volta.',
  coppe: 'delle Coppe: la domanda è più di cuore di quanto sembri. Prima di decidere cosa fare, chiediti cosa senti.',
  spade: 'delle Spade: la domanda vive nella testa. Pensieri, parole, decisioni: serve chiarezza, anche quando taglia.',
  bastoni: 'dei Bastoni: c’è energia in movimento, desiderio, voglia di fare. La risposta passa dall’azione più che dall’attesa.'
}
const sintesi = computed(() => {
  const carte = pescate.value
  const n = carte.length
  const maggiori = carte.filter((p) => !p.carta.seme).length
  const rovesciate = carte.filter((p) => p.rovesciata).length
  const frasi = []

  // LA FRASE D'APERTURA: quanti arcani maggiori
  if (n === 1) {
    frasi.push(maggiori
      ? 'È uscito un arcano maggiore: la risposta va oltre la domanda. Non riguarda un dettaglio, ma un passaggio della tua vita.'
      : 'È uscito un arcano minore: la risposta sta nelle cose di tutti i giorni, in qualcosa che puoi fare o cambiare adesso.')
  } else if (maggiori === n) {
    frasi.push('Tre arcani maggiori: non capita spesso. Stai attraversando un passaggio importante, più grande della domanda che hai fatto.')
  } else if (maggiori === 2) {
    frasi.push('Due arcani maggiori su tre: dietro la domanda c’è qualcosa di grande che si sta muovendo, anche se non lo vedi ancora tutto.')
  } else if (maggiori === 1) {
    frasi.push('Un solo arcano maggiore tra le carte: è lui il centro della lettura. Le altre due raccontano come quel passaggio entra nella tua vita di tutti i giorni.')
  } else {
    frasi.push('Nessun arcano maggiore: la situazione è nelle tue mani. Non è il destino a decidere, sono le scelte di ogni giorno.')
  }

  // IL SEME CHE PREVALE (con una sola carta, il suo seme)
  const conta = {}
  carte.forEach((p) => { if (p.carta.seme) conta[p.carta.seme] = (conta[p.carta.seme] || 0) + 1 })
  const prevale = Object.entries(conta).find(([, quante]) => (n === 1 ? quante === 1 : quante >= 2))
  if (prevale) {
    frasi.push((n === 1 ? 'Il seme è quello ' : 'Prevale il seme ') + semi[prevale[0]])
  } else if (n > 1 && Object.keys(conta).length === n - maggiori && n - maggiori >= 2) {
    frasi.push('I semi sono tutti diversi: la domanda tocca più parti della tua vita insieme. Non c’è una sola strada da guardare.')
  }

  // IL MATTO: la carta di questo numero
  if (carte.some((p) => p.carta.id === 'matto')) {
    frasi.push('Tra le carte c’è il Matto, la carta di questo numero: qualunque cosa tu abbia chiesto, c’è un salto da fare, o da riconoscere.')
  }

  // LE CARTE ROVESCIATE
  if (rovesciate === 0) {
    frasi.push(n === 1 ? 'La carta è uscita dritta: il messaggio è chiaro, senza ombre.' : 'Nessuna carta rovesciata: la strada è aperta, i messaggi sono chiari.')
  } else if (rovesciate === n) {
    frasi.push(n === 1
      ? 'La carta è uscita rovesciata: guarda il suo lato in ombra, cosa stai evitando o rimandando.'
      : 'Tutte le carte sono uscite rovesciate: qualcosa ti sta frenando dall’interno. Prima di andare avanti, guarda cosa stai evitando.')
  } else {
    frasi.push(rovesciate === 1
      ? 'Una carta è uscita rovesciata: è lì che si nasconde il nodo della domanda.'
      : 'Due carte su tre sono rovesciate: la risposta c’è, ma passa da ciò che ancora non vuoi vedere.')
  }
  return frasi
})

// una carta del mazzo è già stata pescata?
function giaPescata(carta) {
  return pescate.value.some((p) => p.carta.id === carta.id)
}

// il testo che guida chi gioca
const guida = computed(() => {
  if (!stesaScelta.value) return 'Prima scegli la stesa.'
  if (mancano.value === 0) return completa.value ? '' : 'Le carte si stanno girando…'
  if (mancano.value === 1 && pescate.value.length === 0) return 'Scegli una carta dal mazzo.'
  return mancano.value === 1 ? 'Scegli l’ultima carta.' : `Scegli ${mancano.value} carte dal mazzo.`
})

// scegliere (o cambiare) stesa fa ricominciare la lettura
function scegliStesa(stesa) {
  stesaScelta.value = stesa
  nuovaLettura()
}

// clic su una carta del mazzo
function pesca(carta) {
  if (!stesaScelta.value || mancano.value === 0 || giaPescata(carta)) return

  const posizione = stesaScelta.value.posizioni[pescate.value.length]
  pescate.value.push({
    carta,
    posizione: posizione.nome,
    rovesciata: Math.random() < PROBABILITA_ROVESCIATA,
    scoperta: false
  })

  // se era l'ultima carta che serviva, si girano tutte, una ogni 0,6 secondi
  if (mancano.value === 0) {
    pescate.value.forEach((p, i) => {
      setTimeout(() => { p.scoperta = true }, 700 + i * 600)
    })
    nextTick(() => {
      tavolo.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
}

// nuova lettura: via le carte pescate e il mazzo si rimescola
function nuovaLettura() {
  pescate.value = []
  mazzo.value = mescola(tarocchi)
}

const tavolo = ref(null)
</script>

<template>
  <div class="lettura">

    <!-- 0. LA CARTOMANTE E LA DOMANDA -->
    <Cartomante :carte="carteOrbita" :ferma="domandaFatta">
      <!-- prima: il campo per la domanda -->
      <form v-if="!domandaFatta" class="domanda" @submit.prevent="faiDomanda">
        <label for="domanda" class="invito-domanda">Prima di pescare, pensa a una domanda.</label>
        <input
          id="domanda"
          v-model="domanda"
          type="text"
          maxlength="140"
          autocomplete="off"
          placeholder="Scrivila qui, oppure tienila per te"
        />
        <button type="submit" class="tasto-domanda">Ho la mia domanda</button>

        <button type="button" class="consigli-apri" :aria-expanded="mostraConsigli" @click="mostraConsigli = !mostraConsigli">
          Come si fa una buona domanda?
        </button>
        <ul v-if="mostraConsigli" class="consigli">
          <li>Meglio una domanda aperta: <em>«Cosa devo capire di…»</em> funziona più di <em>«Succederà…?»</em></li>
          <li>Parla di te, non di cosa pensano o fanno gli altri.</li>
          <li>Una domanda per volta.</li>
          <li>Per una risposta secca scegli la carta singola, per vedere come va una situazione le tre carte.</li>
        </ul>
      </form>

      <!-- dopo: la domanda resta sul tavolo -->
      <div v-else class="domanda fatta">
        <p class="invito-domanda">La cartomante ti ascolta.</p>
        <p v-if="domanda" class="domanda-scritta">«{{ domanda }}»</p>
        <p class="ora">Ora scegli la stesa ↓</p>
        <button type="button" class="consigli-apri" @click="cambiaDomanda">Cambia domanda</button>
      </div>
    </Cartomante>

    <!-- 1. LA SCELTA DELLA STESA (spenta finché non c'è la domanda) -->
    <section class="sezione" :class="{ spenta: !domandaFatta }" :inert="!domandaFatta">
      <div class="testa-sezione">
        <h2 class="titolo"><span class="indice">01</span> Scegli la stesa</h2>
        <p class="guida">{{ domandaFatta ? 'Una carta o tre, a seconda della domanda.' : 'Prima fai la tua domanda alla cartomante.' }}</p>
      </div>

      <!-- le stese: ogni stesa è mostrata con le sue carte coperte, appoggiate sul tavolo -->
      <div class="stese" :class="{ decisa: stesaScelta }" role="group" aria-label="Scegli la stesa">
        <button
          v-for="stesa in stese"
          :key="stesa.id"
          class="stesa"
          :class="{ attiva: stesaScelta?.id === stesa.id }"
          :aria-pressed="stesaScelta?.id === stesa.id"
          @click="scegliStesa(stesa)"
        >
          <span class="stesura" aria-hidden="true">
            <span v-for="(p, i) in stesa.posizioni" :key="i" class="coperta">
              <span class="dorso"></span>
              <span class="posizione">{{ p.nome }}</span>
            </span>
          </span>
          <span class="stesa-nome">{{ stesa.nome }}</span>
          <span class="stesa-sotto">{{ stesa.sottotitolo }}</span>
          <span class="stesa-descrizione">{{ stesa.descrizione }}</span>
        </button>
      </div>
    </section>

    <!-- 2. IL MAZZO A VENTAGLIO, tutto coperto -->
    <section class="sezione" :class="{ spenta: !stesaScelta }" :inert="!stesaScelta">
      <div class="testa-sezione">
        <h2 class="titolo"><span class="indice">02</span> Pesca dal mazzo</h2>
        <p class="guida" aria-live="polite">{{ guida || 'Ecco la tua lettura.' }}</p>
      </div>

      <!-- --i = la posizione della carta nel ventaglio (0, 1, 2...):
           lo stile la usa per calcolare quanto ruotarla -->
      <div class="mazzo" :class="{ attivo: stesaScelta && mancano > 0 }" :style="{ '--n': mazzo.length }">
        <button
          v-for="(carta, i) in mazzo"
          :key="carta.id"
          class="dorso carta-mazzo"
          :class="{ pescata: giaPescata(carta) }"
          :style="{ '--i': i }"
          :disabled="!stesaScelta || mancano === 0 || giaPescata(carta)"
          :aria-label="'Carta coperta numero ' + (i + 1)"
          @click="pesca(carta)"
        ></button>
      </div>
    </section>

    <!-- 3. IL TAVOLO: le carte pescate, al loro posto (compare dopo aver scelto la stesa) -->
    <section v-if="stesaScelta" ref="tavolo" class="sezione">
      <div class="testa-sezione">
        <h2 class="titolo"><span class="indice">03</span> La lettura</h2>
        <!-- la domanda torna sopra le carte, così le risposte si leggono accanto a lei -->
        <p v-if="domanda" class="domanda-lettura">«{{ domanda }}»</p>
      </div>

      <!-- con la carta singola la carta è più grande (classe "singola") -->
      <div class="tavolo" :class="{ singola: stesaScelta.id === 'singola' }">
        <div v-for="(posizione, i) in stesaScelta.posizioni" :key="posizione.nome" class="posto">
          <p class="nome-posizione">{{ posizione.nome }}</p>

          <!-- posto ancora vuoto -->
          <div v-if="!pescate[i]" class="vuoto"></div>

          <!-- la carta pescata: davanti il dorso, dietro la figura -->
          <div v-else class="carta" :class="{ scoperta: pescate[i].scoperta }">
            <span class="faccia dorso"></span>
            <span class="faccia fronte">
              <!-- se esce rovesciata, la figura è capovolta, come sul tavolo -->
              <span class="figura" :class="{ capovolta: pescate[i].rovesciata }">
                <img v-if="pescate[i].carta.immagine" :src="publicAssetUrl(pescate[i].carta.immagine)" :alt="pescate[i].carta.nome" />
                <template v-else>
                  <span class="romano">{{ pescate[i].carta.romano }}</span>
                  <span class="nome-carta">{{ pescate[i].carta.nome }}</span>
                </template>
              </span>
            </span>
          </div>

          <!-- il significato compare quando la carta si è girata -->
          <Transition name="appare">
            <div v-if="pescate[i]?.scoperta" class="significato">
              <p class="titolo-carta">{{ pescate[i].carta.nome }}</p>
              <span v-if="pescate[i].rovesciata" class="rovesciata">rovesciata</span>
              <p>{{ pescate[i].rovesciata ? pescate[i].carta.rovesciato : pescate[i].carta.dritto }}</p>
              <!-- se esce rovesciata, il collegamento all'articolo sul Matto rovesciato -->
              <RouterLink v-if="pescate[i].rovesciata" to="/numero/00/matto-rovesciato" class="cosa-vuol-dire">
                Cosa vuol dire quando esce rovesciata? →
              </RouterLink>
            </div>
          </Transition>
        </div>
      </div>

      <!-- LA SINTESI: cosa dicono le carte, tutte insieme -->
      <Transition name="appare">
        <div v-if="completa" class="sintesi">
          <p class="sintesi-titolo">Le carte, insieme</p>
          <p v-for="(frase, i) in sintesi" :key="i" :class="{ prima: i === 0 }">{{ frase }}</p>
        </div>
      </Transition>

      <button v-if="completa" class="tasto" @click="nuovaLettura">
        <span class="giro">↻</span> Nuova lettura
      </button>
    </section>
  </div>
</template>

<style scoped>
/* ── SEZIONI ── */
.sezione {
  padding: 110px 5vw;
  transition: opacity 0.6s;
}

/* una tappa non ancora raggiungibile: spenta */
.sezione.spenta {
  opacity: 0.28;
}

/* il titolo a sinistra, la guida (o la domanda) a destra */
.testa-sezione {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  column-gap: 6vw;
  align-items: end;
}
.testa-sezione .guida { margin: 0 0 6px; }

/* ── LA DOMANDA, sul tavolo della cartomante ── */
.domanda {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.invito-domanda {
  margin: 0;
  font-family: var(--titoli);
  font-style: italic;
  font-size: clamp(22px, 2.2vw, 30px);
  line-height: 1.2;
}
.domanda input {
  width: 100%;
  padding: 10px 4px;
  border: 0;
  border-bottom: 1px solid color-mix(in srgb, #FBF1DE 60%, transparent);
  background: transparent;
  color: inherit;
  font-family: var(--titoli);
  font-size: 22px;
  text-align: center;
}
.domanda input::placeholder { color: color-mix(in srgb, #FBF1DE 50%, transparent); font-style: italic; }
.domanda input:focus { outline: none; border-bottom-color: #CDA36F; }

.tasto-domanda {
  margin-top: 6px;
  padding: 12px 28px;
  border: 1px solid #CDA36F;
  border-radius: 40px;
  background: #CDA36F;
  color: #3a0f1c;
  font: inherit;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
}
.tasto-domanda:hover { background: transparent; color: #CDA36F; }

.consigli-apri {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 3px;
  opacity: 0.75;
  cursor: pointer;
}
.domanda { position: relative; }
/* i consigli: sul computer si aprono di lato, sul tavolo, senza spostare il resto */
.consigli {
  position: absolute;
  left: calc(100% + 32px);
  bottom: 0;
  width: 270px;
  margin: 0;
  padding: 16px 20px;
  list-style: none;
  text-align: left;
  font-size: 14px;
  line-height: 1.5;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 6px;
}
.consigli li + li { margin-top: 6px; }

.domanda-scritta {
  margin: 0;
  font-family: var(--titoli);
  font-size: clamp(24px, 2.4vw, 32px);
  color: #CDA36F;
}
.ora {
  margin: 0;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

/* la domanda sopra la lettura */
.domanda-lettura {
  margin: 0 0 6px;
  font-family: var(--titoli);
  font-style: italic;
  font-size: clamp(24px, 2.4vw, 34px);
  color: var(--accento, #CDA36F);
}

.sezione + .sezione {
  border-top: 1px solid currentColor;
}

/* il titolo di ogni passaggio: "01 Scegli la stesa" */
.titolo {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(40px, 4.5vw, 56px);
  line-height: 1;
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 28px;
}

.indice {
  font-family: var(--testi);
  font-weight: 200;
  font-size: 1.15em;
}

.guida {
  min-height: 1.5em;           /* lo spazio resta anche quando il testo cambia: niente salti */
  margin: 40px 0 0;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 3px;
}

/* ── 1. LE DUE STESE: carte coperte sul tavolo, senza riquadri ── */
.stese {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6vw;
  margin-top: 64px;
}

.stesa {
  font: inherit;
  color: inherit;
  text-align: left;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  transition: opacity 0.5s;
}
.stesa:focus-visible { outline: 2px solid #CDA36F; outline-offset: 12px; }

/* quando ne hai scelta una, l'altra si spegne */
.stese.decisa .stesa:not(.attiva) { opacity: 0.4; }
.stese.decisa .stesa:not(.attiva):hover { opacity: 0.75; }

/* le carte coperte */
.stesura {
  display: flex;
  gap: 22px;
  margin-bottom: 18px;
}
.coperta {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transition: translate 0.5s var(--ease, ease);
}
.coperta .dorso {
  width: 104px;
  aspect-ratio: 7 / 12;
  transition: rotate 0.5s var(--ease, ease), box-shadow 0.5s;
}
.coperta .dorso::after { font-size: 18px; }
.coperta:nth-child(1) .dorso { rotate: -3deg; }
.coperta:nth-child(2) .dorso { rotate: 1.5deg; }
.coperta:nth-child(3) .dorso { rotate: 4deg; }

.posizione {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.7;
}

/* passando sopra, le carte si sollevano una dopo l'altra */
.stesa:hover .coperta { translate: 0 -10px; }
.stesa:hover .coperta:nth-child(2) { transition-delay: 0.06s; }
.stesa:hover .coperta:nth-child(3) { transition-delay: 0.12s; }

/* la stesa scelta: le carte si raddrizzano e si accendono d'oro */
.stesa.attiva .coperta { translate: 0 -10px; }
.stesa.attiva .dorso {
  rotate: 0deg;
  box-shadow:
    inset 0 0 0 5px var(--sfumatura, #222),
    inset 0 0 0 6px #CDA36F,
    0 0 0 1px #CDA36F,
    0 0 30px rgba(205, 163, 111, 0.45),
    0 14px 30px -8px rgba(0, 0, 0, 0.45);
}
.stesa.attiva .posizione { color: #CDA36F; opacity: 1; }

.stesa-nome {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: clamp(34px, 3.2vw, 46px);
  line-height: 1;
}
.stesa.attiva .stesa-nome { color: #CDA36F; }

.stesa-sotto {
  font-family: var(--titoli);
  font-style: italic;
  font-size: 21px;
  margin-top: -6px;
}

.stesa-descrizione {
  font-size: 16px;
  line-height: 1.65;
  max-width: 460px;
  opacity: 0.85;
}

/* ── LA SINTESI ── */
.sintesi {
  max-width: 760px;
  margin: 90px auto 0;
  padding-top: 40px;
  border-top: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  font-size: 18px;
  line-height: 1.7;
}
.sintesi p { margin: 0 0 1em; }
.sintesi-titolo {
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #CDA36F;
}
.sintesi .prima {
  font-family: var(--titoli);
  font-style: italic;
  font-size: clamp(24px, 2.4vw, 32px);
  line-height: 1.3;
}

/* ── 2. IL MAZZO A VENTAGLIO ──
   Tutte le carte partono dallo stesso punto, al centro.
   Ognuna ruota attorno a un punto lontano, sotto il mazzo (transform-origin):
   così, ruotandole di gradi diversi, si dispongono su un arco. */
.mazzo {
  --apertura: 60deg;            /* quanto è aperto il ventaglio, dalla prima all'ultima carta */
  --raggio: 900px;              /* quanto è lontano il centro dell'arco: più è grande, più l'arco è piatto */
  position: relative;
  height: 380px;
  margin-top: 40px;
  overflow-x: clip;             /* se una carta esce dai lati, non allarga la pagina */
}

.carta-mazzo {
  position: absolute;
  top: 40px;
  left: calc(50% - 42px);       /* il centro della carta sta al centro del mazzo */
  width: 84px;
  aspect-ratio: 7 / 12;
  padding: 0;
  font: inherit;
  color: inherit;
  cursor: default;
  transform-origin: 50% var(--raggio);
  /* la prima carta ruota di -30°, l'ultima di +30°, le altre in mezzo */
  rotate: calc(var(--apertura) * (var(--i) / (var(--n) - 1) - 0.5));
  transition: rotate 0.7s ease, translate 0.25s ease, opacity 0.3s;
}

/* quando si può pescare, le carte si alzano al passaggio del mouse */
.mazzo.attivo .carta-mazzo:not(:disabled) {
  cursor: pointer;
}
.mazzo.attivo .carta-mazzo:not(:disabled):hover,
.mazzo.attivo .carta-mazzo:not(:disabled):focus-visible {
  translate: 0 -24px;
}

/* la carta pescata "esce" dal mazzo: resta il suo posto vuoto */
.carta-mazzo.pescata {
  opacity: 0;
  translate: 0 -60px;
}

/* il mazzo spento finché non scegli la stesa */
.mazzo:not(.attivo) .carta-mazzo:not(.pescata) {
  opacity: 0.6;
}

/* ── IL DORSO DELLE CARTE: colore scuro della pagina, cornice sottile, stellina ── */
.dorso {
  border: 1px solid color-mix(in srgb, currentColor 80%, transparent);
  border-radius: 6px;
  background: var(--sfumatura, #222);
  /* la cornice interna, come sul dorso delle carte vere */
  box-shadow:
    inset 0 0 0 5px var(--sfumatura, #222),
    inset 0 0 0 6px color-mix(in srgb, currentColor 45%, transparent),
    0 14px 30px -8px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* la stellina al centro del dorso */
.dorso::after {
  content: '✦';
  font-size: 20px;
}

/* ── 3. IL TAVOLO ── */
.tavolo {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;     /* le carte al centro dello schermo */
  text-align: center;
  gap: 64px;
  margin-top: 64px;
}

.posto {
  width: 260px;
}

/* CARTA SINGOLA: la carta è un po' più grande */
.tavolo.singola .posto {
  width: 320px;
}

.nome-posizione {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin: 0 0 16px;
}

.vuoto {
  aspect-ratio: 7 / 12;
  border: 1px dashed currentColor;
  border-radius: 12px;
  opacity: 0.6;
}

/* la carta che si gira: due facce, una dietro l'altra */
.carta {
  position: relative;
  aspect-ratio: 7 / 12;
  transform-style: preserve-3d;          /* le facce restano in 3D */
  transition: transform 0.7s ease;
  /* arriva sul tavolo dall'alto. "backwards" (e non "both"): finita l'animazione,
     la carta torna libera di girarsi con la classe .scoperta */
  animation: arriva 0.45s ease-out backwards;
}

.carta.scoperta {
  transform: rotateY(180deg);            /* si gira e mostra la figura */
}

@keyframes arriva {
  from { opacity: 0; transform: translateY(-60px); }
  to   { opacity: 1; transform: translateY(0); }
}

.faccia {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;           /* la faccia girata di spalle non si vede */
  border-radius: 12px;
}

.dorso.faccia::after {
  font-size: 40px;
}

.fronte {
  transform: rotateY(180deg);            /* la figura parte già girata, dietro il dorso */
  border: 1px solid currentColor;
  display: flex;
  overflow: hidden;
  box-shadow: 0 18px 40px -8px rgba(0, 0, 0, 0.45);
}

.figura {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
  text-align: center;
}

/* quando c'è la tua carta disegnata, niente bordo: la carta ha già il suo */
.fronte:has(img) {
  border: 0;
}

.figura img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.capovolta {
  transform: rotate(180deg);             /* carta uscita rovesciata */
}

.romano {
  font-family: var(--titoli);
  font-weight: 300;
  font-size: 56px;
  line-height: 1;
}

.nome-carta {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.significato {
  margin-top: 20px;
  font-size: 16px;
  line-height: 1.6;
}

.titolo-carta {
  font-family: var(--titoli);
  font-weight: 300;
  font-style: italic;
  font-size: 40px;
  line-height: 1;
  margin: 0 0 4px;
}

.cosa-vuol-dire {
  display: inline-block;
  margin-top: 4px;
  font-size: 13px;
  color: inherit;
  opacity: 0.85;
  text-underline-offset: 3px;
}
.cosa-vuol-dire:hover { opacity: 1; }

.rovesciata {
  display: inline-block;
  margin-top: 8px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 2px;
  border: 1px solid currentColor;
  border-radius: 20px;
  padding: 2px 10px;
}

/* il significato compare dolcemente */
.appare-enter-active {
  transition: opacity 0.6s;
}
.appare-enter-from {
  opacity: 0;
}

/* ── TASTO NUOVA LETTURA ── */
.tasto {
  display: block;              /* il tasto sta al centro, sotto le carte */
  margin: 80px auto 0;
  font-family: var(--titoli);
  font-weight: 300;
  font-style: italic;
  font-size: clamp(48px, 6vw, 88px);
  line-height: 1;
  padding: 0;
  background: transparent;
  color: inherit;
  border: none;
  cursor: pointer;
}

.tasto:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 10px;
}

/* il simbolo ↻: Cormorant non ce l'ha, quindi usiamo DM Sans sottile */
.giro {
  font-family: var(--testi);
  font-weight: 200;
}

/* chi ha chiesto al computer di ridurre le animazioni non vede le carte muoversi */
@media (prefers-reduced-motion: reduce) {
  .carta,
  .carta-mazzo {
    transition: none;
    animation: none;
  }
}

/* sugli schermi più stretti i consigli si aprono sotto, al loro posto */
@media (max-width: 1299px) {
  .consigli {
    position: static;
    width: auto;
  }
}

/* ── SCHERMI PICCOLI ── */
@media (max-width: 900px) {
  .sezione {
    padding: 80px 22px;
  }
  .testa-sezione {
    grid-template-columns: 1fr;
    row-gap: 20px;
  }

  .stese {
    grid-template-columns: 1fr;
    gap: 64px;
    margin-top: 40px;
  }
  .coperta .dorso { width: 76px; }
  .stesura { gap: 14px; }
  /* sul telefono il ventaglio è più piccolo e più aperto */
  .mazzo {
    --apertura: 70deg;
    --raggio: 280px;
    height: 210px;
  }
  .carta-mazzo {
    width: 48px;
    left: calc(50% - 24px);
    top: 24px;
  }
  .dorso::after {
    font-size: 12px;
  }
  .tavolo {
    gap: 24px;
  }
  .posto {
    width: calc(50% - 12px);
  }
  .tavolo.singola .posto {
    width: 70%;
  }
}
</style>
