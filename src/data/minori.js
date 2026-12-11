// ─────────────────────────────────────────────────────────────
// GLI ARCANI MINORI PER LA LETTURA DELLE CARTE
// 56 carte: 4 semi (denari, coppe, spade, bastoni) × 14 carte
// (asso, due… dieci, fante, cavaliere, regina, re).
// I significati sono una prima versione: rileggili e correggili.
//
// Ogni seme ha il suo campo:
//   denari  → la materia: denaro, lavoro, corpo, casa
//   coppe   → i sentimenti: amore, amicizia, emozioni
//   spade   → la mente: pensieri, conflitti, decisioni
//   bastoni → il fuoco: energia, desiderio, azione
//
// Le immagini stanno in public/carte/minori/ e si chiamano
// come la carta: asso-denari.png, regina-coppe.png...
//
// ATTENZIONE AGLI APOSTROFI: dentro i testi usa sempre l'apostrofo tipografico ’
// ─────────────────────────────────────────────────────────────

// il nome del file, il numero sul cartiglio e il nome per esteso di ogni carta
const gradi = [
  { file: 'asso', romano: 'A', nome: 'Asso' },
  { file: 'due', romano: 'II', nome: 'Due' },
  { file: 'tre', romano: 'III', nome: 'Tre' },
  { file: 'quattro', romano: 'IV', nome: 'Quattro' },
  { file: 'cinque', romano: 'V', nome: 'Cinque' },
  { file: 'sei', romano: 'VI', nome: 'Sei' },
  { file: 'sette', romano: 'VII', nome: 'Sette' },
  { file: 'otto', romano: 'VIII', nome: 'Otto' },
  { file: 'nove', romano: 'IX', nome: 'Nove' },
  { file: 'dieci', romano: 'X', nome: 'Dieci' },
  { file: 'fante', romano: 'F', nome: 'Fante' },
  { file: 'cavaliere', romano: 'C', nome: 'Cavaliere' },
  { file: 'regina', romano: 'R', nome: 'Regina' },
  { file: 're', romano: 'RE', nome: 'Re' }
]

// I SIGNIFICATI: per ogni seme, 14 coppie [dritto, rovesciato], nell'ordine di "gradi"
const significati = {
  denari: [
    ['Un seme che può diventare frutto. Un’occasione concreta, un lavoro, un guadagno: qualcosa di reale che chiede di essere piantato.',
      'Un’occasione lasciata cadere, o un progetto senza basi. Prima di investire, guarda bene dove metti i piedi.'],
    ['Equilibrio in movimento. Stai tenendo in aria più cose insieme, e per ora ci riesci: l’importante è non fermarsi.',
      'Troppe cose insieme. Qualcosa sta per cadere: scegli cosa lasciare, prima che sia la vita a scegliere per te.'],
    ['Il lavoro fatto bene, insieme agli altri. Le tue capacità vengono viste e riconosciute.',
      'Un lavoro che non si incastra: ruoli confusi, sforzi che non vengono riconosciuti. Manca un progetto comune.'],
    ['Tenere stretto. Sicurezza, risparmio, protezione di ciò che hai costruito.',
      'La presa è troppo stretta. La paura di perdere ti impedisce di ricevere: apri un poco le mani.'],
    ['Un periodo di mancanza, fuori o dentro. Ti senti esclusa, al freddo, ma una finestra illuminata c’è: basta alzare lo sguardo.',
      'Il peggio sta passando. Arriva un aiuto, o finalmente lo accetti.'],
    ['Dare e ricevere in giusta misura. Una generosità che torna indietro, un aiuto che arriva al momento giusto.',
      'Un dare che pesa, o un prezzo nascosto. Chiediti se lo scambio è davvero alla pari.'],
    ['La pazienza di chi coltiva. Hai seminato: ora non serve tirare le piante, serve aspettare che crescano.',
      'Impazienza, o fatica che non rende. Forse stai annaffiando un campo che non darà frutto: valuta se cambiare terreno.'],
    ['Il mestiere, l’esercizio, la mano che impara. Ripetere con cura è il modo per diventare bravi.',
      'Lavoro meccanico, perfezionismo, o fretta. Hai perso il gusto di ciò che fai.'],
    ['Il frutto del proprio lavoro. Indipendenza, agio, un giardino che è tuo e che hai fatto crescere da sola.',
      'Un benessere che dipende da altri, o che isola. Il giardino è bello, ma intorno c’è un muro.'],
    ['La casa, la famiglia, ciò che resta nel tempo. Una sicurezza che si costruisce per sé e per chi viene dopo.',
      'Questioni di famiglia, di eredità, di soldi tra persone vicine. Le fondamenta hanno bisogno di essere controllate.'],
    ['La curiosità di chi vuole imparare. Una notizia concreta, uno studio, un primo passo in un progetto pratico.',
      'Distrazione, rimandare. Una buona idea che resta sul tavolo perché non ti metti al lavoro.'],
    ['Lento ma costante. Il lavoro fatto con metodo, passo dopo passo, senza scorciatoie.',
      'Fermo, o bloccato nell’abitudine. La prudenza è diventata pigrizia.'],
    ['La cura pratica: per sé, per la casa, per gli altri. Una persona con i piedi per terra e il cuore caldo.',
      'Trascurare se stessi a forza di occuparsi degli altri, o misurare tutto in termini di possesso.'],
    ['Il successo solido, la ricchezza che si sa amministrare. Una persona affidabile, generosa, che ha costruito qualcosa.',
      'Attaccamento al denaro e al controllo. Il valore di una cosa ridotto al suo prezzo.']
  ],
  coppe: [
    ['Un cuore che si apre. Un nuovo amore, un’amicizia, un’emozione che trabocca: lasciala scorrere.',
      'Emozioni trattenute o un amore che non trova la strada. Il calice è pieno, ma lo tieni chiuso.'],
    ['L’incontro tra due. Un’attrazione, un’alleanza, una riconciliazione: due che si riconoscono.',
      'Un legame che si incrina, uno squilibrio tra chi dà e chi riceve. Serve parlarsi.'],
    ['La festa, le amiche, la gioia condivisa. Un momento da celebrare insieme.',
      'Troppa festa, o un terzo di troppo. Qualcuno nel gruppo non è sincero.'],
    ['La noia di chi ha tutto e non guarda. Qualcosa ti viene offerto, ma sei troppo chiusa in te per accorgertene.',
      'Ti risvegli dall’apatia. Torna la voglia di accettare quello che la vita porge.'],
    ['Il rimpianto, lo sguardo fisso su ciò che si è rovesciato. Ma non tutto è perduto: alle tue spalle ci sono ancora coppe piene.',
      'Il lutto si scioglie. Ti volti, e vedi quello che è rimasto.'],
    ['La nostalgia, i ricordi d’infanzia, la dolcezza di qualcosa di semplice. Un dono che viene dal passato.',
      'Vivere nel passato. Il ricordo è bello, ma non è una casa in cui abitare.'],
    ['Tante possibilità, tante fantasie. Ma non tutte sono reali: scegli con la testa, oltre che con il desiderio.',
      'La nebbia si dirada. Smetti di sognare tutto e scegli finalmente una cosa.'],
    ['Andarsene da qualcosa che non nutre più. È triste, ma è giusto: la luna illumina la strada di chi parte.',
      'Paura di partire, o partire senza motivo. Resti per abitudine, o fuggi senza guardare.'],
    ['Il desiderio esaudito. Soddisfazione, piacere, abbondanza emotiva: goditela.',
      'Soddisfazione solo apparente. Hai tutto quello che volevi, ma non ti basta: forse volevi altro.'],
    ['La felicità di famiglia, di casa, di chi ami. Armonia, gratitudine, un arcobaleno sopra la tua vita.',
      'Tensioni in famiglia, o un’idea di felicità perfetta che pesa più di quanto renda felici.'],
    ['Un messaggio del cuore. Una sorpresa, una sensibilità nuova, un’intuizione che arriva da sola.',
      'Immaturità emotiva, sbalzi d’umore. Un messaggio frainteso.'],
    ['Il romantico, chi segue il cuore. Una proposta, un invito, un’offerta d’amore.',
      'Promesse belle e vuote. Fascino senza sostanza: guarda i fatti più delle parole.'],
    ['L’empatia, l’ascolto, la cura profonda. Una persona che sente gli altri prima ancora che parlino.',
      'Assorbire le emozioni di tutti fino a perdersi. Metti un confine: anche il mare ha una riva.'],
    ['L’equilibrio del cuore. Saper sentire senza farsi travolgere, essere calmi nella tempesta.',
      'Emozioni represse che diventano freddezza, o manipolazione. La calma è solo una maschera.']
  ],
  spade: [
    ['La chiarezza che taglia. Un’idea nuova, una verità che si vede finalmente, una decisione netta.',
      'Confusione, pensieri che girano a vuoto. La spada ferisce chi la impugna senza sapere dove colpire.'],
    ['Una scelta che non vuoi fare. Tieni gli occhi bendati per non vedere: ma prima o poi dovrai decidere.',
      'La benda cade. La verità è davanti a te, e non puoi più fingere di non saperla.'],
    ['Il cuore ferito. Un dolore, una delusione, una verità che fa male. Lascia piovere: passerà.',
      'La ferita comincia a guarire. Lasci andare il dolore, o ti accorgi che lo stavi trattenendo.'],
    ['Il riposo necessario. Fermati, chiudi gli occhi, recupera le forze prima della prossima battaglia.',
      'Il riposo è finito, è ora di tornare in campo. Oppure: non riesci a fermarti nemmeno quando dovresti.'],
    ['Una vittoria che lascia l’amaro. Hai vinto, ma a che prezzo? Qualcuno si è allontanato.',
      'Il desiderio di fare pace dopo un conflitto. Riconoscere i propri torti.'],
    ['Il passaggio verso acque più calme. Te ne vai da una situazione difficile, portando con te quello che serve.',
      'Il viaggio è bloccato, o porti con te troppi pesi del passato.'],
    ['L’astuzia, la strategia, o un piccolo inganno. Qualcuno porta via qualcosa di nascosto: forse sei tu.',
      'Il segreto viene a galla. Oppure: smetti di fare tutto da sola e chiedi aiuto.'],
    ['La gabbia della mente. Ti senti prigioniera, ma le spade intorno a te non ti toccano: puoi uscire.',
      'Ti liberi dai pensieri che ti bloccavano. Ti accorgi che la porta era aperta.'],
    ['L’ansia della notte, i pensieri che non lasciano dormire. Le paure sembrano enormi al buio.',
      'L’ansia si scioglie con la luce. Ne parli con qualcuno, e il peso si alleggerisce.'],
    ['Una fine dolorosa, ma una fine. Peggio di così non può andare: all’orizzonte il sole sta già sorgendo.',
      'Ti rialzi. Il peggio è alle spalle, anche se le ferite sono ancora fresche.'],
    ['La curiosità vigile, la mente sveglia. Un’idea nuova, una notizia, la voglia di capire.',
      'Parole affilate, pettegolezzi, una curiosità che diventa sospetto.'],
    ['Andare dritti all’obiettivo, veloci come il vento. Decisione, coraggio, azione immediata.',
      'Correre senza guardare. La fretta e l’impulsività fanno danni.'],
    ['La lucidità di chi ha sofferto e ha capito. Una persona onesta, diretta, che non si lascia ingannare.',
      'Freddezza, amarezza, giudizio troppo duro, verso gli altri o verso di sé.'],
    ['L’autorità della mente. Giudizio chiaro, decisioni giuste, la verità detta con calma.',
      'Una mente usata come arma: manipolazione, rigidità, potere senza cuore.']
  ],
  bastoni: [
    ['La scintilla. Un’idea che accende, una passione nuova, la voglia di fare: è il momento di cominciare.',
      'L’entusiasmo si spegne subito, o la partenza viene rimandata. Ritrova il perché.'],
    ['Il mondo in mano. Hai fatto il primo passo, ora guardi lontano e progetti il prossimo.',
      'Paura di uscire dal noto. Il mondo è lì, ma tu resti alla finestra.'],
    ['Aspettare le navi all’orizzonte. I tuoi progetti si espandono, i frutti stanno per arrivare.',
      'Ritardi, attese deluse. Hai guardato così lontano da perdere di vista quello che hai vicino.'],
    ['La festa, la casa, un traguardo raggiunto. Celebrare con chi ami.',
      'Un momento di passaggio, o una festa a metà. La casa ha bisogno di un po’ di cura.'],
    ['La sfida, la competizione, il disordine. Tutti tirano dalla propria parte.',
      'Evitare il conflitto a ogni costo, o trovare finalmente un accordo.'],
    ['La vittoria, il riconoscimento. Gli altri ti vedono e ti seguono.',
      'Un successo che arriva tardi, o una vittoria che gonfia l’ego.'],
    ['Difendere la propria posizione. Sei in alto, e tutti vogliono quel posto: resisti.',
      'La fatica di difendersi sempre. Ti senti assediata: forse alcune battaglie si possono lasciare.'],
    ['La velocità. Notizie, viaggi, cose che si muovono tutte insieme.',
      'Ritardi, fretta, cose che si bloccano proprio quando dovevano partire.'],
    ['L’ultima resistenza. Sei stanca, ma hai quasi finito: non mollare proprio adesso.',
      'Sfinimento, diffidenza. Hai combattuto troppo a lungo: chiedi aiuto.'],
    ['Il peso delle responsabilità. Porti tutto sulle spalle, ma la meta è vicina.',
      'Mettere giù i pesi. Delegare, dire no, alleggerire il carico.'],
    ['L’entusiasmo di chi esplora. Un nuovo progetto, un messaggio che accende, voglia d’avventura.',
      'Un entusiasmo senza direzione, idee che restano a metà.'],
    ['L’avventura, il salto, il partire di slancio. Passione e coraggio.',
      'Impulsività, partenze affrettate, rabbia che corre più veloce della testa.'],
    ['La sicurezza di sé, il calore, il carisma. Una persona che illumina la stanza quando entra.',
      'Gelosia, insicurezza mascherata da forza, voglia di stare sempre al centro.'],
    ['Il visionario, il leader che ispira. Vede lontano e trascina gli altri con sé.',
      'Prepotenza, aspettative troppo alte, la visione che diventa pretesa.']
  ]
}

// il nome del seme nel titolo della carta: "Asso di Denari", "Re di Bastoni"
const nomiSemi = { denari: 'Denari', coppe: 'Coppe', spade: 'Spade', bastoni: 'Bastoni' }

// costruiamo le 56 carte nello stesso formato degli arcani maggiori
export const minori = Object.entries(significati).flatMap(([seme, lista]) =>
  lista.map(([dritto, rovesciato], i) => ({
    id: `${gradi[i].file}-${seme}`,
    romano: gradi[i].romano,
    nome: `${gradi[i].nome} di ${nomiSemi[seme]}`,
    seme,
    immagine: `/carte/minori/${gradi[i].file}-${seme}.png`,
    dritto,
    rovesciato
  }))
)
