---
layout: cover
background: https://cover.sli.dev?7
transition: fade
routeAlias: algoritmi
---

<div class="kicker">Capitolo 07</div>

# Algoritmi e flow-chart

Prima si pensa, poi si scrive

---

# Cos'è un algoritmo

> Una sequenza **finita** di passi **non ambigui** che, partendo da dei dati, porta alla soluzione di un problema.

Un buon algoritmo è:

- **finito** — prima o poi termina;
- **non ambiguo** — ogni passo ha una sola interpretazione possibile;
- **eseguibile** — ogni passo è alla portata di chi lo esegue;
- **generale** — risolve tutti i casi del problema, non uno solo.

<div class="note">

«Aggiungi sale quanto basta» va bene per una persona. Per un computer no: **quanto** è «quanto basta»?

</div>

---

# Il computer è un esecutore letterale

Fa **esattamente** ciò che gli dici. Non ciò che intendevi.

- Non colma i vuoti.
- Non usa il buon senso.
- Non si accorge se un passo non ha senso.

Per questo programmare significa soprattutto **scomporre** un problema in passi così piccoli e precisi da non lasciare spazio a interpretazioni.

<div class="note">

Vale anche quando il codice lo scrive un'AI: se non sai descrivere con precisione **cosa** deve succedere, non otterrai ciò che vuoi.

</div>

---

# Il flow-chart

Un **diagramma di flusso** rappresenta un algoritmo con dei blocchi collegati da frecce.

| Forma | Significato | Esempio |
| --- | --- | --- |
| Ovale | Inizio / Fine | «Inizio» |
| Parallelogramma | Input / Output | «Leggi n», «Scrivi risultato» |
| Rettangolo | Elaborazione | «somma = a + b» |
| Rombo | Decisione (sì / no) | «n > 0 ?» |
| Freccia | Direzione del flusso | |

Serve a **ragionare sulla logica** senza pensare alla sintassi di un linguaggio.

---

# Esempio: pari o dispari?

```mermaid {scale: 0.58}
flowchart TD
  A([Inizio]) --> B[/Leggi n/]
  B --> C{n % 2 == 0 ?}
  C -- sì --> D[/Scrivi «pari»/]
  C -- no --> E[/Scrivi «dispari»/]
  D --> F([Fine])
  E --> F
```

---

# Le tre strutture fondamentali

**Qualsiasi** algoritmo si può costruire combinando solo tre strutture (teorema di Böhm-Jacopini, 1966).

| Struttura | Cosa fa | Nel codice |
| --- | --- | --- |
| **Sequenza** | Un passo dopo l'altro | Istruzioni in fila |
| **Selezione** | Sceglie una strada in base a una condizione | `if`, `else`, `switch` |
| **Iterazione** | Ripete dei passi finché serve | `while`, `for` |

<div class="note">

Non c'è altro. Ogni programma mai scritto — un videogioco, un browser, un'AI — è una combinazione di queste tre.

</div>

---

# Esempio: conto alla rovescia

Un flow-chart con un'**iterazione**: la freccia torna indietro.

```mermaid {scale: 0.56}
flowchart TD
  A([Inizio]) --> B[n = 3]
  B --> C{n > 0 ?}
  C -- sì --> D[/Scrivi n/]
  D --> E[n = n - 1]
  E --> C
  C -- no --> F[/Scrivi «Via!»/]
  F --> G([Fine])
```

---

# Dal flow-chart al codice

Lo stesso algoritmo, tradotto. Nota quanto si somigliano.

<div class="cols">
<div>

<span class="tag c">C</span>

```c
int n = 3;

while (n > 0) {
    printf("%d\n", n);
    n = n - 1;
}

printf("Via!\n");
```

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
let n = 3;

while (n > 0) {
    console.log(n);
    n = n - 1;
}

console.log("Via!");
```

</div>
</div>

<div class="note">

L'algoritmo è **uno solo**. Il linguaggio è un dettaglio di traduzione.

</div>

---

# Lo pseudocodice

Una via di mezzo tra il linguaggio naturale e il codice: nessuna regola rigida, solo chiarezza.

```text
leggi n
finché n è maggiore di 0:
    scrivi n
    togli 1 a n
scrivi "Via!"
```

- Più veloce da scrivere di un flow-chart.
- Indipendente dal linguaggio.
- Ottimo per chiarirsi le idee **prima** di scrivere codice — e per spiegare a qualcuno (o a un'AI) cosa vuoi ottenere.

---

# La programmazione procedurale

Il modo più diretto di programmare, e quello da cui partiamo.

- Un programma è una **sequenza di istruzioni** eseguite in ordine, dall'alto verso il basso.
- I dati stanno nelle **variabili**; le istruzioni li leggono e li modificano.
- Le istruzioni che si ripetono vengono raggruppate in **procedure** (o *funzioni*), da richiamare quando servono.

<div class="note">

Esistono altri modi di organizzare il codice — a oggetti, funzionale — ma tutti poggiano su queste stesse basi.

</div>
