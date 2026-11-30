---
layout: cover
background: https://cover.sli.dev?4
transition: fade
routeAlias: variabili
---

<div class="kicker">Capitolo 04</div>

# Variabili e tipi

Dare un nome ai pezzi di memoria

---

# Cos'è una variabile

Ricordare che l'età sta «nella cella 1000» è scomodo. Una **variabile** è un **nome** dato a una zona di memoria.

Ogni variabile ha quattro caratteristiche:

| | | Esempio |
| --- | --- | --- |
| **Nome** | Come la chiami nel codice | `eta` |
| **Tipo** | Che genere di dato contiene | numero intero |
| **Valore** | Cosa contiene adesso | `20` |
| **Indirizzo** | Dove si trova nella RAM | `1000` |

<div class="note">

Tu usi il **nome**; il linguaggio si occupa di tradurlo nell'**indirizzo**.

</div>

---

# Dichiarare e inizializzare

<div class="cols">
<div>

<span class="tag c">C</span>

```c
int eta;        // dichiarazione
eta = 20;       // assegnamento

int anno = 2026; // tutto insieme

const float PI = 3.14; // costante
```

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
let eta: number; // dichiarazione
eta = 20;        // assegnamento

let anno: number = 2026;

const PI: number = 3.14; // costante
```

</div>
</div>

- **Dichiarare** = dire che la variabile esiste e di che tipo è.
- **Inizializzare** = darle il primo valore.
- Una **costante** non può più cambiare valore dopo l'inizializzazione.

<div class="warn">

In C una variabile dichiarata ma non inizializzata contiene **ciò che c'era prima in quelle celle**: un valore imprevedibile. Inizializza sempre.

</div>

---

# Allocazione della memoria

Quando dichiari una variabile, viene **riservato** (*allocato*) lo spazio che le serve.

```c
int eta = 20;      // 4 byte
char iniziale = 'A'; // 1 byte
```

| Indirizzo | `1000` | `1001` | `1002` | `1003` | `1004` | `1005` |
| --- | --- | --- | --- | --- | --- | --- |
| Contenuto | `00010100` | `00000000` | `00000000` | `00000000` | `01000001` | *libera* |
| Variabile | `eta` | `eta` | `eta` | `eta` | `iniziale` | |

- `eta` occupa **4 celle consecutive**, a partire dall'indirizzo 1000.
- Quando scrivi `eta`, la CPU salta **direttamente** all'indirizzo 1000: ecco l'accesso *random* al lavoro.
- Quando la variabile non serve più, lo spazio viene **liberato** e riutilizzato.

---

# Perché esistono i tipi

Nelle celle ci sono solo bit. Il **tipo** dice al computer tre cose:

1. **Quanto spazio** riservare (1 byte? 4? 8?).
2. **Come interpretare** i bit: `01000001` è il numero 65 o la lettera `A`?
3. **Quali operazioni** hanno senso: si possono dividere due numeri, non due lettere.

<div class="note">

Il tipo è un'**etichetta sulla scatola**: senza, sapresti che dentro c'è qualcosa, ma non cosa farne.

</div>

---

# I tipi semplici in C

In C i tipi sono legati direttamente ai **byte occupati**.

| Tipo | Contiene | Dimensione tipica | Valori |
| --- | --- | --- | --- |
| `char` | Un carattere (o un piccolo intero) | 1 byte | −128 … 127 |
| `int` | Un numero intero | 4 byte | ≈ ±2,1 miliardi |
| `float` | Un numero con la virgola | 4 byte | ≈ 7 cifre significative |
| `double` | Con la virgola, più preciso | 8 byte | ≈ 15 cifre significative |
| `bool` | Vero o falso | 1 byte | `true`, `false` |

<div class="note">

Le dimensioni possono variare da una piattaforma all'altra: `sizeof(int)` ti dice quella reale. Per `bool` serve `#include <stdbool.h>`.

</div>

---

# I tipi semplici in TypeScript

In TypeScript i tipi sono legati al **significato**, non ai byte.

| Tipo | Contiene | Esempi |
| --- | --- | --- |
| `number` | Qualsiasi numero, intero o con la virgola | `20`, `-3`, `3.14` |
| `string` | Testo di qualsiasi lunghezza | `"Ciao"`, `'A'`, `""` |
| `boolean` | Vero o falso | `true`, `false` |

- Esiste **un solo tipo numerico**: sotto il cofano è sempre un `double` a 64 bit.
- Non esiste un tipo «carattere»: un carattere è una stringa lunga 1.

<div class="note">

Meno controllo sulla memoria, più comodità: è esattamente la differenza tra basso e alto livello.

</div>

---

# Gli interi in binario

Un intero viene salvato scrivendo il suo valore in binario nei byte a disposizione.

Con **1 byte** (8 bit) ci sono 2⁸ = **256 combinazioni**:

| Bit | Valore |
| --- | --- |
| `00000000` | 0 |
| `00000001` | 1 |
| `00010100` | 20 |
| `11111111` | 255 |

Più byte = più combinazioni = numeri più grandi.

**Ma come si rappresentano i numeri negativi?**

---

# Signed e unsigned

Le combinazioni sono sempre le stesse: si sceglie **come distribuirle**.

<div class="cols">
<div>

### `unsigned` — senza segno

Tutte le combinazioni ai numeri **positivi**.

```c
unsigned char livello = 200;
```

</div>
<div>

### `signed` — con segno (default)

Metà ai **negativi**, metà ai positivi.

```c
char temperatura = -15;
```

</div>
</div>

| Dimensione | `unsigned` | `signed` |
| --- | --- | --- |
| 1 byte | 0 … 255 | −128 … 127 |
| 2 byte | 0 … 65 535 | −32 768 … 32 767 |
| 4 byte | 0 … ≈ 4,3 miliardi | ≈ −2,1 … +2,1 miliardi |

Usa `unsigned` quando un valore **non può** essere negativo: una quantità, un punteggio, un colore.

---

# Come si scrive un numero negativo

Nei tipi con segno, il **primo bit** indica il segno: `0` positivo, `1` negativo.
La tecnica usata si chiama **complemento a due**.

Per ottenere −5 a partire da 5:

| Passo | Bit |
| --- | --- |
| Parti da 5 | `00000101` |
| Inverti tutti i bit | `11111010` |
| Aggiungi 1 | `11111011` → **−5** |

<div class="note">

Gli stessi bit `11111111` valgono **255** se letti come `unsigned` e **−1** se letti come `signed`. I bit non cambiano: cambia l'interpretazione.

</div>

---

# Overflow: quando lo spazio finisce

Cosa succede se superi il valore massimo? Il contatore **riparte dall'inizio**, come un contachilometri.

```c
unsigned char x = 255; // 11111111
x = x + 1;             // 00000000 → x vale 0!
```

- Con i tipi `unsigned` il valore ricomincia da 0.
- Con i tipi `signed` il comportamento in C **non è definito**: spesso si passa dal massimo positivo al minimo negativo, ma non ci si può contare.

<div class="warn">

L'overflow **non dà errori**: il programma prosegue con un numero sbagliato. Scegli tipi abbastanza grandi per i valori che ti aspetti.

</div>

---

# I numeri con la virgola

`float` e `double` usano una specie di **notazione scientifica in binario** (*virgola mobile*): possono rappresentare numeri enormi o piccolissimi, ma solo in modo **approssimato**.

```ts
console.log(0.1 + 0.2); // 0.30000000000000004
```

- Come 1/3 non si può scrivere con un numero finito di cifre decimali, 0,1 non si può scrivere con un numero finito di cifre binarie.
- Ogni calcolo accumula un piccolo errore di arrotondamento.

<div class="warn">

Mai confrontare due numeri con la virgola usando l'uguaglianza esatta. E per i soldi si lavora in **centesimi interi**.

</div>

---

# Il cast: convertire un tipo

Un **cast** trasforma un valore da un tipo a un altro.

<div class="cols">
<div>

### Implicito

Lo fa il compilatore, quando non si perde nulla.

```c
int a = 5;
double b = a; // 5.0
```

</div>
<div>

### Esplicito

Lo chiedi tu, con il tipo tra parentesi.

```c
double prezzo = 3.99;
int euro = (int)prezzo; // 3
```

</div>
</div>

<div class="warn">

Il cast da decimale a intero **tronca**, non arrotonda: `(int)3.99` vale `3`.

</div>

---

# Cast: la trappola della divisione

In C, la divisione tra due interi dà un **intero**.

```c
int somma = 7;
int quanti = 2;

float media = somma / quanti;        // 3.0  ← sbagliato!
float giusta = (float)somma / quanti; // 3.5
```

- Nel primo caso la divisione `7 / 2` viene fatta **tra interi** → `3`. Solo dopo il risultato diventa `3.0`.
- Nel secondo, il cast trasforma `somma` in `7.0` **prima** di dividere.

<div class="note">

Basta che **uno** dei due operandi sia con la virgola perché tutta l'operazione lo diventi.

</div>

---

# Cast: quando si perde informazione

Mettere un valore in un tipo **più piccolo** significa buttare via dei bit.

```c
int grande = 300;                    // 00000001 00101100
unsigned char piccolo = (unsigned char)grande; // 00101100 → 44
```

Restano solo gli 8 bit più a destra: il resto è perso.

| Conversione | Rischio |
| --- | --- |
| Piccolo → grande (`char` → `int`) | Nessuno |
| Intero → virgola (`int` → `double`) | Nessuno |
| Virgola → intero (`double` → `int`) | Perdi i decimali |
| Grande → piccolo (`int` → `char`) | Perdi i bit che non ci stanno |

---

# Le conversioni in TypeScript

In TypeScript non si ragiona sui byte: le conversioni avvengono tra **significati** diversi.

```ts
Number("42");     // 42      (da stringa a numero)
String(42);       // "42"    (da numero a stringa)
parseInt("3.99"); // 3       (solo la parte intera)
Number("ciao");   // NaN     («Not a Number»)
```

<div class="warn">

Attenzione alle conversioni **automatiche** di JavaScript: l'operatore `+` con una stringa *concatena* invece di sommare.

```ts
"5" + 3; // "53"
"5" * 3; // 15
```

</div>
