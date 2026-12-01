<!--
  IL SEGNO DI ARCANAMENTE: l'impronta della zampa del gatto,
  la stessa "firma" che c'è sulla moneta del Bagatto.
  Lo usiamo al posto della stellina ✦ (nella fascia che scorre, sul retro delle carte…).

  Prende il colore del testo intorno (currentColor) e la sua grandezza (1em):
  per farlo più grande o più piccolo basta cambiare font-size dove lo usi.

  SEGNAPOSTO: è un disegno semplice fatto in codice.
  Quando disegni la tua zampa, esportala in SVG e sostituisci il contenuto di <svg> qui sotto.
-->
<template>
  <svg class="segno" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <!-- le quattro dita -->
    <ellipse cx="5.2" cy="9.6" rx="2.1" ry="2.7" transform="rotate(-18 5.2 9.6)" />
    <ellipse cx="9.4" cy="5.4" rx="2.2" ry="2.9" transform="rotate(-6 9.4 5.4)" />
    <ellipse cx="14.6" cy="5.4" rx="2.2" ry="2.9" transform="rotate(6 14.6 5.4)" />
    <ellipse cx="18.8" cy="9.6" rx="2.1" ry="2.7" transform="rotate(18 18.8 9.6)" />
    <!-- il cuscinetto grande -->
    <path d="M12 11.2c-3.4 0-6.6 3.6-6.6 6.6 0 2 1.5 3.2 3.3 3.2 1.4 0 2.2-.7 3.3-.7s1.9.7 3.3.7c1.8 0 3.3-1.2 3.3-3.2 0-3-3.2-6.6-6.6-6.6z" />
  </svg>
</template>

<style scoped>
.segno {
  display: inline-block;
  width: 1em;
  height: 1em;
  fill: currentColor;
  vertical-align: -0.1em;   /* lo allinea con il testo accanto */
}
</style>
