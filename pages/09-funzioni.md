---
layout: cover
background: https://cover.sli.dev?9
transition: fade
routeAlias: funzioni
---

<div class="kicker">Capitolo 09</div>

# Funzioni e programmi

Dare un nome al codice, e capire come un programma inizia e finisce

---

# Perché le funzioni

Una **funzione** è un blocco di codice con un **nome**, che puoi eseguire ogni volta che ti serve.

- **Riuso** — scrivi una volta, usi cento volte.
- **Leggibilità** — `calcolaMedia(voti)` si capisce al volo; venti righe di calcoli no.
- **Manutenzione** — se c'è un errore, lo correggi in un punto solo.
- **Scomposizione** — un problema grande diventa tanti problemi piccoli.

<div class="note">

Le hai già usate: `printf`, `console.log`, `pow` sono funzioni scritte da qualcun altro.

</div>

---

# Anatomia di una funzione

<div class="cols">
<div>

<span class="tag c">C</span>

```c
int somma(int a, int b) {
    return a + b;
}
```

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
function somma(a: number, b: number): number {
    return a + b;
}
```

</div>
</div>

| Parte | Nell'esempio | A cosa serve |
| --- | --- | --- |
| **Nome** | `somma` | Come la richiami |
| **Parametri** | `a`, `b` | I dati che riceve in ingresso |
| **Tipo di ritorno** | `int` / `number` | Che tipo di risultato produce |
| **Corpo** | `{ … }` | Le istruzioni da eseguire |
| **`return`** | `return a + b;` | Restituisce il risultato e **termina** la funzione |

---

# Definire e chiamare

**Definire** una funzione non la esegue: la si esegue **chiamandola**.

```c
int somma(int a, int b) {   // definizione
    return a + b;
}

int totale = somma(5, 3);   // chiamata → totale vale 8
```

Cosa succede alla chiamata:

1. Il programma **salta** dentro la funzione.
2. I parametri ricevono i valori passati: `a = 5`, `b = 3`.
3. Il corpo viene eseguito.
4. `return` riporta il risultato **nel punto della chiamata**, e si prosegue da lì.

<div class="note">

**Parametri** sono i nomi nella definizione (`a`, `b`); **argomenti** sono i valori nella chiamata (`5`, `3`).

</div>

---

# Funzioni che non restituiscono nulla

Alcune funzioni **fanno** qualcosa invece di **calcolare** qualcosa. Il loro tipo di ritorno è `void` («vuoto»).

<div class="cols">
<div>

<span class="tag c">C</span>

```c
void saluta(int volte) {
    for (int i = 0; i < volte; i++) {
        printf("Ciao!\n");
    }
}

saluta(3);
```

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
function saluta(volte: number): void {
    for (let i = 0; i < volte; i++) {
        console.log("Ciao!");
    }
}

saluta(3);
```

</div>
</div>

Le variabili dichiarate dentro una funzione (parametri compresi) sono **locali**: nascono alla chiamata e spariscono al `return`.

---

# Il `main`: dove tutto comincia

Un programma deve sapere **da dove partire**.

<div class="cols">
<div>

<span class="tag c">C</span>

```c
#include <stdio.h>

int main() {
    printf("Ciao\n");
    return 0;
}
```

L'esecuzione parte **sempre** dalla funzione `main`. È obbligatoria e ce n'è una sola.

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
console.log("Ciao");
```

Non c'è un `main`: l'esecuzione parte dalla **prima riga** del file e scende.

</div>
</div>

Nota: `main` è dichiarata come `int`. Quindi **restituisce un numero**. A chi?

---

# `return 0;` — il codice di uscita

Quando un programma termina, consegna al sistema operativo un numero: il **codice di uscita** (*exit code*).

| Valore | Significato |
| --- | --- |
| `0` | Tutto bene: il programma ha fatto ciò che doveva |
| Diverso da `0` | Qualcosa è andato storto (il numero può indicare *cosa*) |

```bash
./programma
echo $?        # mostra il codice di uscita dell'ultimo comando
```

<div class="note">

Per noi è un dettaglio; per gli **altri programmi** è fondamentale. Script, strumenti di build e agenti AI decidono cosa fare in base a questo numero: `compila && esegui` lancia il secondo comando solo se il primo è uscito con `0`.

</div>

---

# Uscire con grazia, uscire con errore

<div class="cols">
<div>

<span class="tag c">C</span>

```c
int main() {
    int divisore;
    scanf("%d", &divisore);

    if (divisore == 0) {
        printf("Errore: divisore nullo\n");
        return 1; // uscita con errore
    }

    printf("%d\n", 100 / divisore);
    return 0;     // uscita con successo
}
```

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
const divisore = Number(process.argv[2]);

if (divisore === 0) {
    console.error("Errore: divisore nullo");
    process.exit(1); // uscita con errore
}

console.log(100 / divisore);
// fine del file: uscita con 0
```

</div>
</div>

- Un `return` dentro `main` **termina il programma** in quel punto.
- **Uscire con grazia** = accorgersi del problema, spiegarlo e chiudere in modo ordinato — invece di crashare o proseguire con dati sbagliati.

---

# Le console application

Un programma **senza interfaccia grafica**: comunica solo tramite testo, in un terminale.

```mermaid {scale: 0.85}
flowchart LR
  T([Tastiera]) -- stdin --> P[Programma]
  P -- stdout --> S([Schermo])
  P -- stderr --> X([Messaggi di errore])
```

| Canale | A cosa serve | <span class="tag c">C</span> | <span class="tag ts">TS</span> |
| --- | --- | --- | --- |
| **stdin** | Ricevere input | `scanf` | `process.stdin` |
| **stdout** | Scrivere i risultati | `printf` | `console.log` |
| **stderr** | Scrivere gli errori | `fprintf(stderr, …)` | `console.error` |

---

# Perché partire dalla console

- **Niente distrazioni**: nessun pulsante, nessuna grafica. Solo la logica.
- **Input → elaborazione → output** nella forma più pura.
- È il formato degli **strumenti da sviluppatore**: `git`, `gcc`, `node`, `npm` sono tutte console application.
- I programmi a riga di comando si possono **concatenare e automatizzare** — ed è così che lavorano anche gli agenti AI.

<div class="note">

Dietro ogni interfaccia grafica, ogni sito e ogni videogioco c'è la stessa identica logica. La console te la fa vedere senza vestiti.

</div>
