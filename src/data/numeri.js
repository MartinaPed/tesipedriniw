// ─────────────────────────────────────────────────────────────
// I DATI DI ARCANAMENTE
// Qui ci sono tutti i numeri della rivista.
// Per cambiare un testo o aggiungere un numero modifichi SOLO questo file.
// I testi "Lorem ipsum..." sono segnaposto: sostituiscili con i tuoi.
// ─────────────────────────────────────────────────────────────

// IL RETRO DELLE TUE CARTE
// Finché è vuoto (''), le carte coperte del sito hanno un dorso disegnato in codice
// (ottanio a puntini con la zampa). Quando avrai disegnato il retro del tuo mazzo,
// mettilo in public/carte/ e scrivi qui il percorso, es. '/carte/retro.png':
// tutte le carte coperte useranno la tua immagine.
// Esportalo con le stesse proporzioni delle altre carte (es. 894 × 1484 px, come matto.png).
export const retroCarte = ''

export const numeri = [
  {
    id: '00',
    nome: 'Il Matto',
    romano: '0',      // il numero romano gigante nell'apertura
    disponibile: true,
    carta: '/carte/matto.png',        // la tua carta disegnata, es. '/carte/matto.png' (vuoto = nessuna immagine)
    lati: {
      A: {
        nome: 'Il Matto',      // il nome di questo lato
        colore: '#1E4E5A',   // Ottanio: il colore della pagina di questo lato
        sfumatura: '#14353D', // ottanio più scuro: la pagina sfuma verso questo colore in basso
        testo: '#FFFFFF',    // colore del testo sopra quello sfondo

        // I COLORI DELLE PAGINE DEGLI ARTICOLI di questo lato:
        // la pagina del numero resta ottanio, gli articoli diventano "pagine stampate" color crema
        articoli: {
          sfondo: '#FBF1DE',   // crema
          testo: '#1E4E5A',    // ottanio
          accento: '#4D1726',  // bordeaux, lo stesso delle tue carte (numeri, citazioni, dettagli)
          inchiostro: '#040707' // il nero delle cornici delle tue carte
        },

        // le frasi che scorrono sotto l'apertura, una dopo l'altra (puoi aggiungerne quante vuoi)
        fascia: [
          'Lo zero è una soglia, non un inizio',
          'Il passo che già sporge oltre il margine',
          'Non sappiamo se cadrà o se camminerà sull’aria',
          'Il piede è già sollevato ma non ancora posato',
          'Non posate ancora il piede'
        ],

        // 2. EDITORIALE
        // citazione = la frase d'apertura, scritta in grande
        // editoriale = i paragrafi su due colonne (ogni testo tra virgolette è un paragrafo)
        citazione: 'Lo zero è una soglia, non un inizio. Il Matto è l’unica carta senza un posto fisso nel mazzo.',
        editoriale: [
          "Lo sguardo alto, il passo che già sporge oltre il margine, il vuoto sotto di lui. Non sappiamo se cadrà o se camminerà sull’aria. Non lo sa nemmeno lui.",
          "Questo lato della rivista guarda verso l’interno. Racconta da dove viene il Matto e come è cambiato il suo volto nei secoli, legge uno per uno i simboli della carta, segue le sue tracce nella Londra esoterica e tra le teorie di Mesmer, de Gébelin e Freud, fino al cinema e alle parole di chi le carte le legge ogni giorno.",
          "È lo spazio della soglienza: l’istante in cui il piede è già sollevato ma non ancora posato. Queste pagine non vi chiedono di credere in niente. Vi chiedono solo di non posare ancora il piede."
        ],

        // 5. APPROFONDIMENTI
        approfondimenti: [
          {
            // rubrica "La storia": la linea del tempo, nel file StoriaDelMatto.vue
            id: 'storia-del-matto',
            rubrica: 'La storia',
            titolo: 'Il Matto nei secoli',
            sottotitolo: 'Dal 1450 a oggi',
            anteprima: 'Dalla corte dei Visconti-Sforza al gatto nero di Arcanamente: otto carte lungo la stessa linea, per vedere come è cambiato il volto del Matto.',
            fascia: ['1450 Visconti-Sforza', '1491 Sola Busca', '1701 Jean Dodal', '1760 Nicolas Conver', '1781 Court de Gébelin', '1889 Oswald Wirth', '1909 Rider-Waite-Smith', '2026 Arcanamente'],
            // nel sommario: il Matto più antico, una carta coperta e il tuo Matto
            ventaglio: ['/colleoni/matto.jpg', null, '/carte/matto.png'],
            // l'apertura: un dettaglio della tua carta, il cane sul bordo del dirupo
            apertura: { immagine: '/carte/matto.png', x: 24, y: 58, zoom: 2.6, rotazione: -2, alt: 'Il cane bianco sul bordo del dirupo.' }
          },
          {
            // rubrica "La carta": il testo e i numeri sulla carta sono nel file dell'articolo in src/components/articoli/
            id: 'volto-del-matto',
            rubrica: 'La carta',   // la rubrica, scritta in piccolo accanto al numero romano nel sommario
            titolo: 'Il volto del Matto',
            sottotitolo: 'La carta',
            // TESTO PROVVISORIO: sostituiscilo con il tuo
            anteprima: 'Lo zero, lo sguardo, il fagotto, il cane, il dirupo, il sole. Guarda la carta da vicino, un dettaglio alla volta.',
            fascia: ['Lo zero', 'Lo sguardo', 'Il fagotto', 'Il cane', 'Il dirupo', 'Il sole'],
            // il ventaglio nel sommario: la tua carta del Matto in mezzo a due carte coperte
            // (null = carta coperta; vedi LatoRivista.vue per tutte le possibilità)
            ventaglio: [null, '/carte/matto.png', null],
            // L'APERTURA: ogni articolo si apre con un DETTAGLIO della tua carta, ingrandito e tagliato.
            // x, y = il punto della carta su cui ingrandire (in percentuale, come le stelline)
            // zoom = quanto ingrandire; rotazione = quanto è storta la "finestra" (in gradi)
            apertura: { immagine: '/carte/matto.png', x: 68, y: 34, zoom: 2.9, rotazione: 3, alt: 'Il muso del gatto nero, con lo sguardo rivolto in alto.' }
          },
          {
            // rubrica "L'approfondimento": i testi e le carte sono nel file dell'articolo in src/components/articoli/
            id: 'invisibile-umano',
            rubrica: 'L’approfondimento',   // la rubrica, scritta in piccolo accanto al numero romano nel sommario
            titolo: 'L’invisibile umano',
            sottotitolo: 'de Gébelin · Mesmer · Freud',
            anteprima: 'Tre uomini che spostarono lo sguardo dell’Occidente: dalla cosa che si vede a quella che si muove sotto.',
            fascia: ['de Gébelin', 'L’Egitto che non c’era', 'Mesmer', 'Il fluido che guarisce', 'Freud', 'La domanda che resta'],
            // il ventaglio nel sommario: le tre carte dell'articolo, nella cornice delle tue carte
            ventaglio: [
              { disegno: '/invisibile-umano/carta-gebelin.png', nome: 'de Gébelin', anno: '1781' },
              { disegno: '/invisibile-umano/carta-mesmer.png', nome: 'Mesmer', anno: '1784' },
              { disegno: '/invisibile-umano/carta-freud.png', nome: 'Freud', anno: '1885' }
            ],
            apertura: { immagine: '/carte/matto.png', x: 42, y: 37, zoom: 2.9, rotazione: -3, alt: 'Il fagotto del Matto, appeso al bastone.' }
          },
          {
            id: 'mazzo-colleoni',
            rubrica: 'Speciale',   // la rubrica, scritta in piccolo accanto al numero romano nel sommario
            titolo: 'Il mazzo Colleoni',
            sottotitolo: 'Gli arcani dipinti a mano nel Quattrocento',
            anteprima: 'Uno dei mazzi di tarocchi più antichi giunti fino a noi, oggi diviso tra Bergamo e New York. Sfoglialo carta per carta: scopri dove è conservata ognuna e cosa rappresenta.',
            // le 3 carte del ventaglio accanto al titolo (senza "ventaglio" = 3 carte coperte)
            ventaglio: ['/colleoni/bagatto.jpg', '/colleoni/mondo.jpg', '/colleoni/matto.jpg'],
            // le frasi che scorrono nella pagina dell'approfondimento
            fascia: ['Bonifacio Bembo', '1450–1480 circa', 'Dipinto per gli Sforza', 'The Morgan Library, New York', 'Accademia Carrara, Bergamo'],
            // l'apertura: un dettaglio del Matto del mazzo Colleoni (didascalia = la scritta sotto, facoltativa)
            apertura: { immagine: '/colleoni/matto.jpg', x: 55, y: 14, zoom: 1.8, rotazione: 2, alt: 'Il volto del Matto del mazzo Colleoni, con le piume tra i capelli.', didascalia: 'Il Matto del mazzo Colleoni, dettaglio' }
          },
          {
            // rubrica "Un arcano al bar": il drink a strati, nel file Aviation.vue
            id: 'aviation',
            rubrica: 'Un arcano al bar',
            titolo: 'Aviation',
            sottotitolo: 'Il cocktail che ha il colore del cielo prima del salto',
            anteprima: 'Un solo passo avanti e sotto i piedi non c’è più niente, il vuoto.',
            fascia: ['Gin', 'Maraschino', 'Limone', 'Crème de violette', 'Shaker', 'Ciliegia', 'New York, 1916'],
            // nel sommario: la coppa vuota, la coppa finita e la foto in controluce
            ventaglio: ['/aviation/coppa-1-vuota.jpg', '/aviation/contro-luce.jpg', '/aviation/coppa-6-finale.jpg'],
            // l'apertura: un dettaglio della coppa in controluce
            apertura: { immagine: '/aviation/contro-luce.jpg', x: 50, y: 40, zoom: 1.7, rotazione: -2, alt: 'La coppa di Aviation in controluce.', didascalia: 'Aviation, in controluce' }
          }
        ]
      },
      B: {
        nome: 'Il Viandante',  // il nome di questo lato
        colore: '#80246F',   // Viola: il colore della pagina di questo lato
        sfumatura: '#57184B', // viola più scuro
        testo: '#FFFFFF',    // colore del testo sopra quello sfondo

        fascia: [
          'Attraversate, oppure restate fermi',
          'Non cammina verso qualcosa: cammina, e basta',
          'La soglia è ormai alle spalle',
          'Il passaggio come atto rituale',
          'Una volta dentro il varco, non c’è più un lato da cui tornare'
        ],

        // 2. EDITORIALE
        citazione: 'Avete capovolto la rivista e siete passati dall’altra parte. Qui il Matto diventa il Viandante.',
        editoriale: [
          "La soglia è ormai alle spalle e nessuna terra è ancora sotto i piedi. Non cammina verso qualcosa: cammina, e basta.",
          "Questo è il lato della materia, del gesto e della pratica. Ci sono i riti di magia bianca del primo passo, le stese dalla carta singola alla Croce Celtica, il viaggio del Matto attraverso le ventuno porte degli Arcani e la sua faccia in ombra, quando esce rovesciato. E ci sono gli oggetti che trattengono qualcosa di invisibile.",
          "È lo spazio della varcanza: il passaggio come atto rituale. Attraversate, oppure restate fermi. Ma sappiate che, una volta dentro il varco, non c’è più un lato da cui tornare."
        ],

        // 5. APPROFONDIMENTI
        approfondimenti: [
          {
            id: 'lettura-carte',
            titolo: 'La lettura delle carte',
            sottotitolo: 'Il primo passo del Viandante',
            anteprima: 'Pesca le tue carte e lasciati leggere dal Matto.',
            fascia: ['Pensa alla tua domanda', 'Scegli la stesa', 'Pesca dal mazzo', 'Lascia che le carte si girino', 'Leggi']
          },
          {
            // rubrica "Il rovescio": la carta si capovolge, nel file MattoRovesciato.vue
            id: 'matto-rovesciato',
            rubrica: 'Il rovescio',
            titolo: 'Il Matto rovesciato',
            sottotitolo: 'Ciò che il viandante non guarda',
            anteprima: 'Una carta rovesciata non è un’altra carta.',
            fascia: ['Parte perché scappa', 'Non sa costruirne una', 'L’istinto si fa cecità', 'Il cane morde davvero', 'Guarda cosa stai fuggendo'],
            // nel sommario: la tua carta del Matto a testa in giù, tra due carte coperte
            ventaglio: [null, { immagine: '/carte/matto.png', capovolta: true }, null]
          }
        ]
      }
    }
  },
  {
    id: '01',
    nome: 'Il Bagatto',
    romano: 'I',      // il numero romano gigante nell'apertura
    disponibile: true,
    carta: '/carte/bagatto.png',        // la tua carta disegnata, es. '/carte/matto.png' (vuoto = nessuna immagine)
    lati: {
      A: {
        nome: 'Lato A',
        colore: '#64313E',   // Burgundy 19-1617 TCX: il colore della pagina di questo lato
        sfumatura: '#44212A', // burgundy più scuro
        testo: '#FFFFFF',    // colore del testo sopra quello sfondo

        // 2. EDITORIALE: ogni testo tra virgolette è un paragrafo
        editoriale: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.'
        ],

        // 5. APPROFONDIMENTI
        approfondimenti: [
          {
            // rubrica "La carta": il testo e le ✦ sono nel file dell'articolo in src/components/articoli/
            id: 'bagatelle',
            titolo: 'Bagatelle',
            sottotitolo: 'La carta',
            // TESTO PROVVISORIO: sostituiscilo con il tuo
            anteprima: 'Il numero, l’infinito, la bacchetta, lo sguardo e gli oggetti sul tavolo. Guarda la carta da vicino, un dettaglio alla volta.',
            fascia: ['Il numero uno', 'L’infinito', 'La bacchetta', 'Lo sguardo', 'La coppa', 'La moneta', 'La spada']
          },
          {
            id: 'bagatto-a2',
            titolo: 'Titolo approfondimento 2',
            sottotitolo: 'Sottotitolo',
            anteprima: "Le prime righe dell'approfondimento, per incuriosire chi legge e invogliarlo a cliccare."
          }
        ]
      },
      B: {
        nome: 'Lato B',
        colore: '#8D8B55',   // Green Olive 17-0535 TCX: il colore della pagina di questo lato
        sfumatura: '#83814F', // oliva solo un po' più scuro: con il testo scuro, di più non si leggerebbe
        testo: '#140B0D',    // bordeaux quasi nero: sul verde oliva si legge meglio del bianco

        // 2. EDITORIALE: ogni testo tra virgolette è un paragrafo
        editoriale: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.'
        ],

        // 5. APPROFONDIMENTI
        approfondimenti: [
          {
            id: 'bagatto-b1',
            titolo: 'Titolo approfondimento 3',
            sottotitolo: 'Sottotitolo',
            anteprima: "Le prime righe dell'approfondimento, per incuriosire chi legge e invogliarlo a cliccare."
          },
          {
            id: 'bagatto-b2',
            titolo: 'Titolo approfondimento 4',
            sottotitolo: 'Sottotitolo',
            anteprima: "Le prime righe dell'approfondimento, per incuriosire chi legge e invogliarlo a cliccare."
          }
        ]
      }
    }
  },

  // I PROSSIMI NUMERI: "disponibile: false" = in homepage appaiono bloccati
  { id: '02', nome: 'La Papessa', disponibile: false, carta: '/carte/papessa.png' },
  { id: '03', nome: "L'Imperatrice", disponibile: false, carta: '/carte/imperatrice.png' },
  { id: '04', nome: "L'Imperatore", disponibile: false, carta: '/carte/imperatore.png' },
  { id: '05', nome: 'Il Papa', disponibile: false, carta: '/carte/papa.png' },
  { id: '06', nome: 'Gli Amanti', disponibile: false, carta: '/carte/amanti.png' },
  { id: '07', nome: 'Il Carro', disponibile: false, carta: '/carte/carro.png' },
  { id: '08', nome: 'La Giustizia', disponibile: false, carta: '/carte/giustizia.png' },
  { id: '09', nome: "L'Eremita", disponibile: false, carta: '/carte/eremita.png' },
  { id: '10', nome: 'La Ruota della Fortuna', disponibile: false, carta: '/carte/ruota.png' },
  { id: '11', nome: 'La Forza', disponibile: false, carta: '/carte/forza.png' },
  { id: '12', nome: "L'Appeso", disponibile: false, carta: '/carte/appeso.png' },
  { id: '13', nome: 'La Morte', disponibile: false, carta: '/carte/morte.png' },
  { id: '14', nome: 'La Temperanza', disponibile: false, carta: '/carte/temperanza.png' },
  { id: '15', nome: 'Il Diavolo', disponibile: false, carta: '/carte/diavolo.png' },
  { id: '16', nome: 'La Torre', disponibile: false, carta: '/carte/torre.png' },
  { id: '17', nome: 'La Stella', disponibile: false, carta: '/carte/stella.png' },
  { id: '18', nome: 'La Luna', disponibile: false, carta: '/carte/luna.png' },
  { id: '19', nome: 'Il Sole', disponibile: false, carta: '/carte/sole.png' },
  { id: '20', nome: 'Il Giudizio', disponibile: false, carta: '/carte/giudizio.png' },
  { id: '21', nome: 'Il Mondo', disponibile: false, carta: '/carte/mondo.png' }
]
