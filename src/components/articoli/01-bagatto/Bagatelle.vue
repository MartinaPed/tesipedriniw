<!--
  N°01 IL BAGATTO · LATO A · rubrica "La carta"
  ARTICOLO: BAGATELLE

  Tutto quello che riguarda questo articolo sta in questo file:
  i testi dei dettagli, dove stanno le stelline ✦ e l'impaginazione.
  L'interazione (zoom, frecce, versione per telefono) invece è in comune
  con gli altri numeri: sta in src/components/interazioni/CartaDaVicino.vue
-->
<script setup>
import CartaDaVicino from '../../interazioni/CartaDaVicino.vue'

// LA CARTA E I SUOI DETTAGLI
// x, y = dove sta la ✦ sulla carta, in percentuale
// (x = 0 bordo sinistro, x = 100 bordo destro; y = 0 in alto, y = 100 in basso)
// TESTI PROVVISORI: sono una prima versione, rileggili e sostituiscili con i tuoi
const carta = {
  immagine: '/carte/bagatto.png',
  alt: 'La carta del Bagatto: un gatto nero dietro un tavolo rosso alza una bacchetta; sopra la sua testa il segno dell’infinito, sul tavolo una coppa, una moneta con l’impronta di una zampa e una spada.',
  zoom: 2.5,
  dettagli: [
    {
      titolo: 'Il numero uno',
      x: 50,
      y: 7,
      testo: 'Porta il numero uno: il primo passo dopo lo zero del Matto. Dove il Matto saltava nel vuoto, il Bagatto si ferma e comincia a costruire.'
    },
    {
      titolo: 'L’infinito',
      x: 50,
      y: 27,
      testo: 'In molti mazzi il suo cappello ha la forma di un otto coricato. Qui l’otto si stacca e resta sospeso sopra la testa: è il segno dell’infinito, il cerchio che non finisce mai.'
    },
    {
      titolo: 'La bacchetta',
      x: 28,
      y: 22,
      testo: 'Con una zampa alza la bacchetta verso il cielo, con l’altra indica il tavolo: quello che sta in alto passa attraverso di lui e arriva giù, sulla terra. È il gesto del mago, e anche quello del prestigiatore.'
    },
    {
      titolo: 'Lo sguardo',
      x: 50,
      y: 39,
      testo: 'Ti guarda dritto negli occhi, come chi sta per farti un gioco di prestigio. Il Bagatto è l’abilità, ma anche l’inganno: tra le due il confine è sottile.'
    },
    {
      titolo: 'La coppa',
      x: 29,
      y: 60,
      testo: 'Sul tavolo ci sono i semi dei tarocchi. La coppa è l’acqua: le emozioni, ciò che si riceve. E questa coppa ha gli occhi: sul tavolo del Bagatto anche gli oggetti guardano.'
    },
    {
      titolo: 'La moneta',
      x: 44,
      y: 66,
      testo: 'Il denaro è la terra: le cose concrete, il corpo, il lavoro delle mani. Sulla moneta c’è l’impronta di una zampa, come una firma.'
    },
    {
      titolo: 'La spada',
      x: 67,
      y: 67,
      testo: 'La spada è l’aria: il pensiero che taglia e decide. Il quarto seme, il bastone, il Bagatto lo tiene in mano: è la bacchetta, il fuoco che dà inizio a tutto.'
    }
  ]
}
</script>

<template>
  <!-- qui puoi aggiungere il testo dell'articolo, prima o dopo la carta -->
  <CartaDaVicino :carta="carta" />
</template>
