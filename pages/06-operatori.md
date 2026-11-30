---
layout: cover
background: https://cover.sli.dev?6
transition: fade
routeAlias: operatori
---

<div class="kicker">Capitolo 06</div>

# Operatori

Assegnare, calcolare, confrontare, decidere

---

# Operatori e operandi

Un **operatore** è un simbolo che esegue un'operazione su uno o più valori, detti **operandi**, e produce un risultato.

| Tipo | Operandi | Esempi |
| --- | --- | --- |
| **Unario** | 1 | `-x` · `!pronto` · `i++` |
| **Binario** | 2 | `a + b` · `x > 5` · `a && b` |

<div class="note">

«Binario» qui non c'entra con gli 0 e 1: significa semplicemente «con due operandi».

</div>

Le famiglie che vedremo:

- **assegnamento** — salvare un valore;
- **aritmetici** — fare calcoli;
- **di confronto** — fare domande;
- **logici** — combinare risposte.

---

# L'operatore di assegnamento

Il simbolo `=` **non** è l'uguale della matematica. Significa:

> «Calcola ciò che sta a destra e salvalo nella variabile a sinistra.»

```c
x = 5;      // metti 5 in x
y = x + 2;  // calcola x + 2 (cioè 7) e mettilo in y
x = x + 1;  // prendi x (5), aggiungi 1, rimetti il risultato in x
```

L'ultima riga in matematica sarebbe assurda. In programmazione è normalissima: **prima** si calcola la destra, **poi** si salva a sinistra.

<div class="note">

Leggilo come una freccia: `x ← x + 1`.

</div>

---

# Assegnamenti abbreviati

Modificare una variabile a partire dal suo stesso valore è così frequente che esistono delle scorciatoie.

| Forma breve | Equivale a |
| --- | --- |
| `x += 3` | `x = x + 3` |
| `x -= 3` | `x = x - 3` |
| `x *= 3` | `x = x * 3` |
| `x /= 3` | `x = x / 3` |
| `x++` | `x = x + 1` |
| `x--` | `x = x - 1` |

Valgono identiche in C e in TypeScript.

---

# Operatori aritmetici

| Operatore | Operazione | Esempio | Risultato |
| --- | --- | --- | --- |
| `+` | Somma | `7 + 2` | `9` |
| `-` | Sottrazione | `7 - 2` | `5` |
| `*` | Moltiplicazione | `7 * 2` | `14` |
| `/` | Divisione | `7 / 2` | dipende! |
| `%` | Modulo (resto) | `7 % 2` | `1` |

Come in matematica, `*`, `/` e `%` vengono calcolati **prima** di `+` e `-`.
Nel dubbio, usa le parentesi: `(a + b) * c`.

---

# La divisione non è uguale per tutti

<div class="cols">
<div>

<span class="tag c">C</span>

```c
7 / 2;     // 3
7.0 / 2;   // 3.5
```

Tra due interi il risultato è **intero**: i decimali vengono scartati.

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
7 / 2;             // 3.5
Math.trunc(7 / 2); // 3
```

Esiste un solo tipo `number`: il risultato ha **sempre** i decimali.

</div>
</div>

<div class="warn">

In C la divisione intera per zero **fa crashare** il programma. In TypeScript `7 / 0` dà `Infinity`. In entrambi i casi: controlla il divisore prima di dividere.

</div>

---

# Il modulo `%`

Restituisce il **resto** della divisione intera.

```c
7 % 2;   // 1   (7 = 3 × 2 + 1)
10 % 5;  // 0   (10 = 2 × 5 + 0)
17 % 5;  // 2   (17 = 3 × 5 + 2)
```

Sembra un operatore di nicchia, invece si usa di continuo:

| Uso | Come |
| --- | --- |
| Pari o dispari? | `n % 2` vale `0` se pari |
| È multiplo di 3? | `n % 3` vale `0` |
| Ultima cifra di un numero | `n % 10` |
| Ricominciare da capo (ore, turni, animazioni) | `(ora + 1) % 24` |

---

# L'elevamento a potenza

<div class="warn">

In C e in TypeScript il simbolo `^` **non** è la potenza: è un'operazione sui bit (XOR).

</div>

<div class="cols">
<div>

<span class="tag c">C</span>

```c
#include <math.h>

pow(2, 3); // 8.0
2 ^ 3;     // 1  ← non è 8!
```

Nessun operatore: si usa la funzione `pow`.

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
2 ** 3; // 8
2 ^ 3;  // 1  ← non è 8!
```

L'operatore di potenza è `**`.

</div>
</div>

Perché `2 ^ 3` fa 1? In binario `10` XOR `11` = `01`: il risultato ha un 1 solo dove i due bit sono **diversi**.

---

# Operatori di confronto

Fanno una **domanda** e restituiscono un valore **booleano**: vero o falso.

| Operatore | Domanda | Esempio | Risultato |
| --- | --- | --- | --- |
| `==` | È uguale a? | `5 == 5` | vero |
| `!=` | È diverso da? | `5 != 5` | falso |
| `>` | È maggiore di? | `7 > 3` | vero |
| `<` | È minore di? | `7 < 3` | falso |
| `>=` | È maggiore o uguale a? | `5 >= 5` | vero |
| `<=` | È minore o uguale a? | `4 <= 3` | falso |

<div class="note">

In C «vero» e «falso» sono in realtà gli interi `1` e `0`. In TypeScript sono i valori `true` e `false`.

</div>

---

# `=` non è `==`

L'errore più classico della programmazione.

| Simbolo | Significato |
| --- | --- |
| `=` | **Assegna**: metti questo valore nella variabile |
| `==` | **Confronta**: questi due valori sono uguali? |

```c
if (x = 5) { ... }  // assegna 5 a x, poi lo considera «vero»: sempre!
if (x == 5) { ... } // confronta x con 5
```

<div class="note">

**In TypeScript usa sempre `===` e `!==`.** La versione a due simboli converte i tipi di nascosto prima di confrontare, con risultati sorprendenti:

```ts
"5" == 5;  // true
"5" === 5; // false
```

</div>

---

# L'algebra booleana

Ideata da George Boole a metà Ottocento: un'algebra che lavora con **due soli valori**, vero e falso.

Esattamente ciò che serve a una macchina fatta di interruttori.

Ha tre operazioni fondamentali:

| Operazione | In italiano | Tipo | Simbolo nel codice |
| --- | --- | --- | --- |
| **AND** | «e» | binario | `&&` |
| **OR** | «oppure» | binario | <code>&#124;&#124;</code> |
| **NOT** | «non» | unario | `!` |

Con queste tre si può costruire **qualsiasi** ragionamento logico — e qualsiasi circuito di un computer.

---

# Le tavole di verità

Elencano il risultato per **ogni combinazione** possibile.

<div class="cols">
<div>

| A | B | A AND B | A OR B |
| --- | --- | --- | --- |
| falso | falso | falso | falso |
| falso | vero | falso | vero |
| vero | falso | falso | vero |
| vero | vero | **vero** | vero |

</div>
<div>

| A | NOT A |
| --- | --- |
| falso | vero |
| vero | falso |

</div>
</div>

- **AND** è vero solo se **entrambi** sono veri.
- **OR** è vero se **almeno uno** è vero (anche tutti e due).
- **NOT** **inverte** il valore.

---

# Gli operatori logici nel codice

Servono a **combinare** più confronti in un'unica condizione.

```ts
let eta = 20;
let haBiglietto = true;

eta >= 18 && haBiglietto; // true:  entrambe vere
eta < 12 || eta > 65;     // false: nessuna delle due è vera
!haBiglietto;             // false: inverte true
```

Si leggono quasi come una frase:

- «ha almeno 18 anni **e** ha il biglietto»;
- «ha meno di 12 anni **oppure** più di 65»;
- «**non** ha il biglietto».

---

# Precedenze e parentesi

Anche gli operatori logici hanno un ordine: **prima `!`, poi `&&`, poi `||`**.

```ts
a || b && c;   // viene letto come: a || (b && c)
(a || b) && c; // diverso!
```

<div class="note">

Non affidarti alla memoria: quando mescoli `&&` e `||`, **metti le parentesi**. Costa niente e chi legge ti ringrazia.

</div>

**Valutazione «pigra»** — il computer si ferma appena conosce il risultato:

- in `A && B`, se `A` è falso, `B` non viene nemmeno guardato;
- in `A || B`, se `A` è vero, `B` non viene nemmeno guardato.

```c
if (divisore != 0 && totale / divisore > 10) { ... } // nessuna divisione per zero
```

---

# L'ordine completo

Dalla precedenza più alta alla più bassa:

| | Operatori | Famiglia |
| --- | --- | --- |
| 1 | `!` · `-x` · `++` · `--` | Unari |
| 2 | `*` · `/` · `%` | Aritmetici |
| 3 | `+` · `-` | Aritmetici |
| 4 | `<` · `<=` · `>` · `>=` | Confronto |
| 5 | `==` · `!=` | Uguaglianza |
| 6 | `&&` | Logico |
| 7 | <code>&#124;&#124;</code> | Logico |
| 8 | `=` · `+=` · `-=` … | Assegnamento |

Prima i calcoli, poi i confronti, poi la logica, e **per ultimo** l'assegnamento.
