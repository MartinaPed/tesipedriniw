// ─────────────────────────────────────────────────────────────
// v-reveal: fa ENTRARE un elemento quando arriva sullo schermo.
//
// È una "direttiva": un attributo speciale di Vue che si scrive nel template.
//   v-reveal                                → sale dal basso (tipo 'up')
//   v-reveal="'fade'"                       → appare in dissolvenza
//   v-reveal="{ tipo: 'carta', ritardo: 120 }" → tipo + ritardo in millisecondi
//
// I tipi e i movimenti sono scritti in style.css (cerca "REVEAL").
// Qui c'è solo il "guardiano" che si accorge quando l'elemento si vede.
// ─────────────────────────────────────────────────────────────

// UN SOLO osservatore per tutto il sito (più leggero di uno per elemento).
// IntersectionObserver = "avvisami quando questo elemento entra nello schermo"
let osservatore = null

function prendiOsservatore() {
  if (!osservatore) {
    osservatore = new IntersectionObserver(
      (voci) => {
        for (const voce of voci) {
          if (voce.isIntersecting) {
            voce.target.classList.add('is-visible')   // la classe che fa partire l'animazione
            osservatore.unobserve(voce.target)        // entra una volta sola, poi lo lasciamo stare
          }
        }
      },
      {
        threshold: 0.15,                   // parte quando se ne vede almeno il 15%
        rootMargin: '0px 0px -10% 0px'     // ...e non proprio sul bordo basso dello schermo
      }
    )
  }
  return osservatore
}

export const reveal = {
  // "mounted" = quando l'elemento compare nella pagina
  mounted(el, binding) {
    const opzioni = typeof binding.value === 'object' ? binding.value : { tipo: binding.value }
    el.dataset.reveal = opzioni.tipo || 'up'
    if (opzioni.ritardo) el.style.setProperty('--ritardo', opzioni.ritardo + 'ms')

    // browser molto vecchio: niente animazione, l'elemento si vede e basta
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }
    prendiOsservatore().observe(el)
  },
  // "unmounted" = quando l'elemento sparisce (cambi pagina): smettiamo di guardarlo
  unmounted(el) {
    if (osservatore) osservatore.unobserve(el)
  }
}
