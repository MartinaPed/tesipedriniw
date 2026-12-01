<!--
  N°00 IL MATTO · LATO A · rubrica "La storia"
  ARTICOLO: IL MATTO NEI SECOLI

  La storia della carta come linea del tempo: dal Matto dipinto per i Visconti-Sforza
  fino al Matto di Arcanamente. I testi sono quelli della rivista.
  L'interazione (la linea, le carte che arrivano, il testo accanto) è in comune
  con gli altri numeri: sta in src/components/interazioni/LineaDelTempo.vue
-->
<script setup>
import LineaDelTempo from '../../interazioni/LineaDelTempo.vue'

// LA LINEA DEL TEMPO: le tappe in ordine (i testi sono quelli della rivista).
// immagine = la carta, dentro la cartella public.
// Le immagini in /linea-del-tempo/ vanno ancora aggiunte: finché non ci sono,
// al loro posto compare una carta coperta con l'anno.
// scuro: true = da qui lo sfondo diventa ottanio (come nella rivista, da de Gébelin in poi)
const tappe = [
  {
    anno: '1450', nome: 'Visconti-Sforza',
    testo: 'Il Matto nasce di lusso: oro e tempera, dipinto a mano per la corte. Un povero scalzo con le piume tra i capelli. La miseria vera, dentro un oggetto che valeva un podere.',
    immagine: '/colleoni/matto.jpg', alt: 'Il Matto del mazzo Visconti-Sforza'
  },
  {
    anno: '1491', nome: 'Sola Busca',
    testo: 'Il primo mazzo interamente inciso e numerato. Le figure si fanno narrative, quasi teatrali. Il folle entra nella stampa: non più pezzo unico, ma immagine che può moltiplicarsi.',
    immagine: '/linea-del-tempo/1491-sola-busca.jpg', alt: 'Il Matto del mazzo Sola Busca'
  },
  {
    // Jean Dodal, Lione, 1701–1715: un Tarocco di Marsiglia tra i più antichi arrivati fino a noi
    anno: '1701', nome: 'Jean Dodal',
    testo: 'Uno dei primi Tarocchi di Marsiglia, stampato a Lione. Compaiono gli elementi che diventeranno canonici: fagotto, bastone, il cane che lo assale. Da qui il Matto non cambierà quasi più.',
    immagine: '/linea-del-tempo/1650-dodal.jpg', alt: 'Il Matto del Tarocco di Marsiglia di Jean Dodal'
  },
  {
    anno: '1760', nome: 'Nicolas Conver',
    testo: 'Il modello che fissa la carta per sempre. Xilografia, colori piatti, veste a toppe. Senza numero, cammina con lo sguardo già altrove. L’Europa lo copierà per due secoli.',
    immagine: '/linea-del-tempo/1760-conver.jpg', alt: 'Il Matto del Tarocco di Marsiglia di Nicolas Conver',
    // l'immagine è Creative Commons BY-SA 4.0: i crediti vanno scritti vicino all'immagine
    crediti: 'Immagine: Tarot World Project, ristampa Reality Publishing (2020), Wikimedia Commons, CC BY-SA 4.0'
  },
  {
    anno: '1781', nome: 'Court de Gébelin', scuro: true,
    testo: 'Non cambia il disegno, cambia il senso. Il buffone diventa archetipo egizio, il gioco diventa libro sacro. Da qui il Matto smette di essere figura e comincia a essere simbolo.',
    immagine: '/linea-del-tempo/1781-gebelin.jpg', alt: 'Il Matto nell’incisione di Court de Gébelin'
  },
  {
    anno: '1889', nome: 'Oswald Wirth',
    testo: 'Il primo Matto disegnato per l’esoterismo. Lettere ebraiche, corrispondenze cabalistiche: la carta viene riscritta per confermare la teoria che l’aveva reinventata.',
    immagine: '/linea-del-tempo/1889-wirth.jpg', alt: 'Il Matto di Oswald Wirth'
  },
  {
    anno: '1909', nome: 'Rider-Waite-Smith',
    testo: 'Il vagabondo diventa un giovane elegante con la rosa bianca, sospeso sul precipizio. È la versione più riprodotta al mondo, e quella a cui pensa chi oggi dice “Il Matto”.',
    immagine: '/linea-del-tempo/1909-rider-waite.jpg', alt: 'Il Matto del mazzo Rider-Waite-Smith'
  },
  {
    // TESTO PROVVISORIO: riscrivilo come vuoi
    anno: '2026', nome: 'Arcanamente',
    testo: 'Il Matto diventa un gatto nero. Stesso fagotto, stesso dirupo: il passo, questa volta, lo disegna chi legge.',
    immagine: '/carte/matto.png', alt: 'Il Matto di Arcanamente: un gatto nero con il fagotto sul bordo del dirupo'
  }
]
</script>

<template>
  <LineaDelTempo :tappe="tappe" />
</template>
