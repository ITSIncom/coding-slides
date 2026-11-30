---
layout: cover
background: https://cover.sli.dev?8
transition: fade
routeAlias: controllo
---

<div class="kicker">Capitolo 08</div>

# Controllo del flusso

Scegliere e ripetere

---

# Il flusso di un programma

Normalmente le istruzioni vengono eseguite **una dopo l'altra, dall'alto verso il basso**.

I **costrutti di controllo** cambiano questo percorso:

| Costrutto | Cosa fa |
| --- | --- |
| `if` / `else` | Esegue un blocco **solo se** una condizione è vera |
| `switch` | Sceglie tra **molti casi** in base a un valore |
| `while` / `do…while` | **Ripete** un blocco finché una condizione è vera |
| `for` | Ripete un blocco un numero **noto** di volte |

<div class="note">

La sintassi di questi costrutti è **identica** in C e in TypeScript. Gli esempi che seguono valgono per entrambi, salvo dove indicato.

</div>

---

# `if`

Esegue un blocco di codice **solo se** la condizione è vera.

<div class="cols">
<div>

```c
if (condizione) {
    // eseguito solo
    // se è vera
}
```

```c
if (eta >= 18) {
    printf("Maggiorenne\n");
}
```

</div>
<div>

```mermaid {scale: 0.7}
flowchart TD
  A{eta >= 18 ?} -- sì --> B[/Scrivi «Maggiorenne»/]
  A -- no --> C(( ))
  B --> C
```

</div>
</div>

La **condizione** è qualsiasi espressione che dia vero o falso: un confronto, una variabile booleana, una combinazione con `&&` e `||`.

---

# `if` / `else`

Due strade: una se la condizione è vera, l'altra se è falsa. Ne viene eseguita **sempre e solo una**.

<div class="cols">
<div>

```c
if (eta >= 18) {
    printf("Maggiorenne\n");
} else {
    printf("Minorenne\n");
}
```

</div>
<div>

```mermaid {scale: 0.7}
flowchart TD
  A{eta >= 18 ?} -- sì --> B[/«Maggiorenne»/]
  A -- no --> D[/«Minorenne»/]
  B --> C(( ))
  D --> C
```

</div>
</div>

---

# `else if`

Per scegliere tra **più di due** strade.

```c
if (voto >= 90) {
    printf("Ottimo\n");
} else if (voto >= 70) {
    printf("Buono\n");
} else if (voto >= 60) {
    printf("Sufficiente\n");
} else {
    printf("Insufficiente\n");
}
```

- Le condizioni vengono controllate **in ordine**, dall'alto.
- Viene eseguito il **primo** blocco la cui condizione è vera; gli altri vengono saltati.
- L'`else` finale è il «in tutti gli altri casi».

<div class="warn">

L'ordine conta: mettendo `voto >= 60` per primo, anche un 95 risulterebbe «Sufficiente».

</div>

---

# Blocchi e graffe

Le parentesi graffe `{ }` delimitano un **blocco**: un gruppo di istruzioni che stanno insieme.

```c
if (vite == 0) {
    printf("Game over\n");
    punteggio = 0;
}
```

- **Indenta** sempre il contenuto di un blocco: è ciò che rende il codice leggibile.
- Una variabile dichiarata dentro un blocco **esiste solo lì dentro** (si chiama *scope*).

<div class="warn">

Senza graffe, solo la **prima** istruzione dipende dall'`if`. Mettile sempre, anche per una riga sola.

```c
if (vite == 0)
    printf("Game over\n");
    punteggio = 0; // eseguita SEMPRE!
```

</div>

---

# Cosa conta come «vero»?

Una condizione non deve per forza essere un confronto.

<div class="cols">
<div>

<span class="tag c">C</span>

- `0` è **falso**
- qualsiasi altro numero è **vero**

```c
int vite = 3;

if (vite) {
    // eseguito: 3 non è zero
}
```

</div>
<div>

<span class="tag ts">TypeScript</span>

Sono **falsi**:
`false`, `0`, `""`, `null`, `undefined`, `NaN`

Tutto il resto è **vero**.

```ts
let nome = "";

if (nome) {
    // NON eseguito: stringa vuota
}
```

</div>
</div>

<div class="note">

Comodo, ma scrivere la condizione per esteso (`vite > 0`, `nome !== ""`) è quasi sempre più chiaro.

</div>

---

# `while`

Ripete un blocco **finché** la condizione resta vera.

<div class="cols">
<div>

```c
int n = 3;

while (n > 0) {
    printf("%d\n", n);
    n = n - 1;
}
```

Stampa `3`, `2`, `1`.

La condizione viene controllata **prima** di ogni giro: se è falsa da subito, il blocco non viene mai eseguito.

</div>
<div>

```mermaid {scale: 0.7}
flowchart TD
  A[n = 3] --> B{n > 0 ?}
  B -- sì --> C[/Scrivi n/]
  C --> D[n = n - 1]
  D --> B
  B -- no --> E(( ))
```

</div>
</div>

---

# Anatomia di un ciclo

Ogni ciclo ben fatto ha tre ingredienti.

```c
int n = 3;          // 1 · inizializzazione

while (n > 0) {     // 2 · condizione
    printf("%d\n", n);
    n = n - 1;      // 3 · aggiornamento
}
```

1. **Inizializzazione** — da dove si parte.
2. **Condizione** — fino a quando si continua.
3. **Aggiornamento** — cosa cambia a ogni giro.

<div class="warn">

Se dimentichi l'aggiornamento, la condizione non diventa mai falsa: è un **ciclo infinito**, e il programma si blocca. Da terminale si interrompe con `Ctrl + C`.

</div>

---

# `do…while`

Come il `while`, ma la condizione viene controllata **dopo** ogni giro: il blocco viene eseguito **almeno una volta**.

```c
int scelta;

do {
    printf("Scegli (1-3): ");
    scanf("%d", &scelta);
} while (scelta < 1 || scelta > 3);
```

Tipico quando devi **prima fare** qualcosa e **poi decidere** se rifarlo: chiedere un input finché non è valido, mostrare un menu.

| | Controlla la condizione | Giri minimi |
| --- | --- | --- |
| `while` | Prima | 0 |
| `do…while` | Dopo | 1 |

---

# `for`

Un `while` in versione compatta: i tre ingredienti del ciclo stanno tutti sulla **stessa riga**.

```c
for (inizializzazione; condizione; aggiornamento) {
    // corpo
}
```

<div class="cols">
<div>

### Con `while`

```c
int i = 0;

while (i < 5) {
    printf("%d\n", i);
    i++;
}
```

</div>
<div>

### Con `for`

```c
for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

</div>
</div>

Entrambi stampano i numeri da 0 a 4. In TypeScript cambia solo `int i` → `let i`.

---

# `while` o `for`?

Fanno la stessa cosa: si sceglie quello che **comunica meglio l'intenzione**.

| Usa… | Quando… | Esempio |
| --- | --- | --- |
| `for` | Sai **quante volte** ripetere | «Per 10 volte», «per ogni elemento» |
| `while` | Ripeti **finché succede qualcosa** | «Finché il giocatore è vivo» |
| `do…while` | Come sopra, ma **almeno una volta** | «Chiedi finché l'input non è valido» |

<div class="note">

Perché si conta da 0? Perché `i < 5` partendo da 0 fa esattamente 5 giri, e perché — lo vedremo con gli array — le posizioni in memoria si contano da zero.

</div>

---

# `break` e `continue`

Due modi per alterare un ciclo dall'interno.

<div class="cols">
<div>

### `break` — esci dal ciclo

```c
for (int i = 0; i < 10; i++) {
    if (i == 3) {
        break;
    }
    printf("%d\n", i);
}
// stampa 0 1 2
```

</div>
<div>

### `continue` — salta al giro dopo

```c
for (int i = 0; i < 5; i++) {
    if (i == 3) {
        continue;
    }
    printf("%d\n", i);
}
// stampa 0 1 2 4
```

</div>
</div>

<div class="note">

Usali con parsimonia: un ciclo con molte uscite diventa difficile da seguire.

</div>

---

# `switch`

Sceglie tra molti casi in base al **valore** di una variabile. Un'alternativa più ordinata a una lunga catena di `else if`.

```c
switch (giorno) {
    case 1:
        printf("Lunedì\n");
        break;
    case 2:
        printf("Martedì\n");
        break;
    default:
        printf("Altro giorno\n");
        break;
}
```

- `case` — «se il valore è esattamente questo…»
- `break` — fine del caso: esci dallo `switch`.
- `default` — «in tutti gli altri casi» (come l'`else` finale).

---

# `switch`: attenzione al `break`

Se dimentichi il `break`, l'esecuzione **prosegue nel caso successivo** (*fall-through*).

<div class="cols">
<div>

### L'errore

```c
switch (n) {
    case 1:
        printf("Uno\n");
    case 2:
        printf("Due\n");
        break;
}
// con n = 1 stampa
// «Uno» e «Due»!
```

</div>
<div>

### L'uso voluto

```c
switch (giorno) {
    case 6:
    case 7:
        printf("Weekend\n");
        break;
    default:
        printf("Feriale\n");
        break;
}
```

</div>
</div>

<div class="note">

`switch` confronta solo per **uguaglianza** con valori precisi. Per intervalli (`voto >= 90`) serve `else if`.

</div>
