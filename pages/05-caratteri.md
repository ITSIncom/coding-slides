---
layout: cover
background: https://cover.sli.dev?5
transition: fade
routeAlias: caratteri
---

<div class="kicker">Capitolo 05</div>

# Caratteri e codifiche

Dall'ASCII all'UTF-8

---

# Il computer non conosce le lettere

In memoria ci sono solo numeri. Per salvare del testo serve un **accordo**:

> «Il numero 65 rappresenta la lettera A.»

Questo accordo si chiama **codifica** (*encoding*): una tabella che associa a ogni carattere un numero.

<div class="note">

Chi scrive e chi legge devono usare **la stessa tabella**, altrimenti gli stessi numeri diventano caratteri diversi.

</div>

---

# ASCII

*American Standard Code for Information Interchange* — anni '60.

- Usa **7 bit**: 128 caratteri in tutto.
- Contiene lettere inglesi, cifre, punteggiatura e alcuni caratteri di controllo.

| Carattere | Decimale | Binario |
| --- | --- | --- |
| `A` | 65 | `01000001` |
| `B` | 66 | `01000010` |
| `a` | 97 | `01100001` |
| `0` | 48 | `00110000` |
| spazio | 32 | `00100000` |
| a capo (`\n`) | 10 | `00001010` |

---

# Un `char` è un numero

In C un `char` è un piccolo intero che, per convenzione, viene **mostrato** come carattere.

```c
char c = 'A';

printf("%c", c);     // A   ← mostralo come carattere
printf("%d", c);     // 65  ← mostralo come numero
printf("%c", c + 1); // B   ← si può fare aritmetica!
```

Due conseguenze utili:

- Maiuscole e minuscole distano sempre **32**: `'a' - 'A'` vale `32`.
- Il carattere `'0'` vale **48**, non zero: `'7' - '0'` dà il numero `7`.

<div class="warn">

`'A'` (apici singoli) è un carattere. `"A"` (apici doppi) è una stringa. In C sono cose diverse.

</div>

---

# Il limite dell'ASCII

128 caratteri bastano per l'inglese. E per il resto del mondo?

<div class="big">è · ñ · ß · Ж · 漢 · ع · <span class="emoji">😀</span></div>

- Si sfruttò l'ottavo bit per avere altri 128 caratteri…
- …ma ogni paese creò **la sua tabella** (Latin-1, Windows-1252, e decine di altre).
- Lo stesso numero indicava caratteri diversi a seconda del computer.

Il risultato lo hai sicuramente visto:

```text
perchÃ© invece di perché
```

Testo scritto con una codifica e letto con un'altra.

---

# Unicode

L'idea: **un'unica tabella** per tutti i caratteri di tutte le lingue.

- Ogni carattere ha un numero univoco, detto **code point**, scritto come `U+XXXX`.
- Oggi contiene più di 150 000 caratteri: alfabeti, ideogrammi, simboli, emoji.

| Carattere | Code point |
| --- | --- |
| `A` | U+0041 |
| `è` | U+00E8 |
| `€` | U+20AC |
| `😀` | U+1F600 |

<div class="note">

Unicode dice **quale numero** corrisponde a ogni carattere. Non dice **come scrivere quel numero in byte**: per quello serve una codifica, come UTF-8.

</div>

---

# UTF-8

La codifica più diffusa: usa un numero **variabile** di byte, da 1 a 4.

| Carattere | Byte usati | In esadecimale |
| --- | --- | --- |
| `A` | 1 | `41` |
| `è` | 2 | `C3 A8` |
| `€` | 3 | `E2 82 AC` |
| `😀` | 4 | `F0 9F 98 80` |

- I caratteri più comuni occupano **meno spazio**.
- I primi 128 caratteri sono **identici all'ASCII**: un vecchio file ASCII è già un file UTF-8 valido.
- È lo standard del Web: oltre il 98% dei siti lo usa.

<div class="note">

Regola pratica: salva **sempre** i tuoi file in UTF-8.

</div>

---

# Le stringhe

Una **stringa** è una sequenza di caratteri.

<div class="cols">
<div>

<span class="tag c">C</span>

```c
char nome[] = "Ciao";
```

Non esiste un tipo stringa: è una **fila di `char`** che termina con il carattere speciale `'\0'`.

| `C` | `i` | `a` | `o` | `\0` |
| --- | --- | --- | --- | --- |

4 lettere, **5 byte**.

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
let nome: string = "Ciao";
nome.length; // 4
```

La stringa è un tipo vero e proprio: sa quanto è lunga e si può concatenare con `+`.

```ts
"Ciao" + " " + "mondo";
```

</div>
</div>

---

# Caratteri ≠ byte

Con l'UTF-8, «quanti caratteri» e «quanti byte» non coincidono più.

<div class="cols">
<div>

<span class="tag c">C</span>

```c
strlen("perche"); // 6
strlen("perché"); // 7
```

`strlen` conta i **byte**: la `é` ne occupa due.

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
"perché".length; // 6
"😀".length;     // 2
```

JavaScript usa internamente UTF-16: alcune emoji contano doppio.

</div>
</div>

<div class="note">

Non serve ricordare i dettagli. Serve ricordare che **un carattere non è sempre un byte**: quando un testo si comporta in modo strano, il colpevole è quasi sempre la codifica.

</div>
