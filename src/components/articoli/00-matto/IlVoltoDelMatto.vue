<!--
  N°00 IL MATTO · LATO A · rubrica "La carta"
  ARTICOLO: IL VOLTO DEL MATTO

  Tutto quello che riguarda questo articolo sta in questo file:
  i testi dei dettagli, dove stanno i numeri sulla carta e l'impaginazione.
  L'interazione (zoom, frecce, versione per telefono) invece è in comune
  con gli altri numeri: sta in src/components/interazioni/CartaDaVicino.vue
  (la storia della carta nei secoli è un articolo a parte: StoriaDelMatto.vue)
-->
<script setup>
import CartaDaVicino from '../../interazioni/CartaDaVicino.vue'
// LA CARTA E I SUOI DETTAGLI
// x, y = dove sta la ✦ sulla carta, in percentuale
// (x = 0 bordo sinistro, x = 100 bordo destro; y = 0 in alto, y = 100 in basso)
// se una stellina è un po' fuori posto, cambia questi due numeri
//
// ATTENZIONE AGLI APOSTROFI: ogni testo è chiuso tra due apostrofi dritti ' ... '
// Se dentro il testo scrivi un apostrofo dritto (l'essenziale), il computer pensa
// che il testo sia finito lì, e la pagina si rompe.
// Dentro i testi usa sempre l'apostrofo tipografico ’ (l’essenziale, c’è):
// su Windows lo scrivi tenendo premuto Alt e digitando 0146 sul tastierino numerico,
// oppure copialo da qui → ’
const carta = {
  immagine: '/carte/matto.png',
  alt: 'La carta del Matto: un gatto nero con un fagotto sulla spalla cammina verso il bordo di un dirupo, seguito da un cane bianco, sotto un sole scuro.',
  zoom: 2.5,
  dettagli: [
    {
      titolo: 'Lo zero',
      x: 50,
      y: 7,
      testo: '«Porta un numero solo, e quel numero è zero.» È la zerranza: la condizione di ciò che esiste contando come nulla.',
      parola: 'zerranza'   // diventa un link alla parola nel glossario
    },
    {
      titolo: 'Lo sguardo',
      x: 65,
      y: 33,
      testo: 'Ha lo sguardo rivolto altrove: al cielo, a un pensiero, a qualcosa che noi non vediamo.'
    },
    {
      titolo: 'Il fagotto',
      x: 40,
      y: 38,
      testo: 'Il Matto viaggia leggero. Nel suo piccolo fagotto c’è solo l’essenziale: chi comincia non si porta dietro né oggetti né rimpianti.'
    },
    {
      titolo: 'Il cane',
      x: 23,
      y: 56,
      testo: 'Il cane è istinto, legame con la terra, fedeltà. Segue il Matto verso l’ignoto e resta ambiguo: può essere una guida che lo mette in guardia o un compagno travolto dallo stesso slancio.'
    },
    {
      titolo: 'Il dirupo',
      x: 72,
      y: 63,
      testo: 'Davanti a lui un dirupo. È l’unico arcano che cammina davvero: lui solo ha un piede già oltre il bordo.'
    },
    {
      titolo: 'Il sole',
      x: 78,
      y: 16,
      // SEGNAPOSTO: sostituisci con il tuo testo
      testo: 'Testo da scrivere.'
    }
  ]
}
</script>

<template>
  <CartaDaVicino :carta="carta" />
</template>
