---
layout: cover
background: https://cover.sli.dev?2
transition: fade
routeAlias: linguaggi
---

<div class="kicker">Capitolo 02</div>

# I linguaggi di programmazione

Come si parla a una macchina che capisce solo numeri

---

# Perché servono i linguaggi

La CPU capisce un solo linguaggio: il **codice macchina**, cioè sequenze di numeri.

- Scriverlo a mano è lentissimo e ci si sbaglia di continuo.
- Ogni famiglia di CPU ha il suo: ciò che gira su Intel non gira su ARM.

Un **linguaggio di programmazione** è un compromesso:

- abbastanza **preciso** da poter essere tradotto in codice macchina senza ambiguità;
- abbastanza **leggibile** da poter essere scritto e capito da una persona.

---

# Lo stesso calcolo, tre livelli

«Metti 5 in una variabile e sommaci 3.»

<div class="cols">
<div>

### Codice macchina

```text
B8 05 00 00 00
83 C0 03
```

### Assembly

```asm
mov eax, 5
add eax, 3
```

</div>
<div>

### Linguaggio di alto livello

```c
int x = 5;
x = x + 3;
```

<div class="note">

Più si sale, più il codice parla la lingua del **problema** e meno quella della **macchina**.

</div>

</div>
</div>

---

# Basso livello e alto livello

«Livello» indica la **distanza dall'hardware**, non la qualità.

| | Basso livello | Alto livello |
| --- | --- | --- |
| Vicino a… | la macchina | la persona |
| Controllo su memoria e hardware | Totale | Limitato o assente |
| Velocità di esecuzione | Massima | Buona, a volte inferiore |
| Velocità di scrittura | Bassa | Alta |
| Facilità di sbagliare | Alta | Più bassa |
| Esempi | Codice macchina, Assembly | Python, JavaScript, TypeScript, C# |

<div class="note">

Il **C** sta nel mezzo: è di alto livello rispetto all'Assembly, ma lascia gestire la memoria a mano. Per questo è perfetto per capire cosa succede «sotto».

</div>

---

# Il problema della traduzione

Il codice che scriviamo (**codice sorgente**) va tradotto in codice macchina. Ci sono due strategie.

<div class="cols">
<div>

### Compilatore

Traduce **tutto il programma prima** di eseguirlo.

*Come tradurre un libro intero: lo fai una volta, poi chiunque lo legge senza di te.*

</div>
<div>

### Interprete

Traduce ed esegue **un'istruzione alla volta**, durante l'esecuzione.

*Come un interprete simultaneo: traduce mentre parli, ma deve essere sempre presente.*

</div>
</div>

---

# Come lavora un compilatore

```mermaid {scale: 0.85}
flowchart LR
  S[Codice sorgente<br/>main.c] --> C{{Compilatore}} --> E[Eseguibile<br/>main.exe] --> CPU([CPU])
  C -. errori .-> S
```

- La traduzione avviene **una volta sola**, prima dell'esecuzione.
- Il risultato è un **file eseguibile**: gira da solo, senza compilatore e senza sorgente.
- Se il codice contiene errori di sintassi o di tipo, il compilatore **si rifiuta** di produrre l'eseguibile.
- L'eseguibile vale per **una** piattaforma: per un altro sistema bisogna ricompilare.

Esempi: C, C++, Rust, Go.

---

# Come lavora un interprete

```mermaid {scale: 0.85}
flowchart LR
  S[Codice sorgente<br/>script.js] --> I{{Interprete}} --> CPU([CPU])
```

- Non esiste un eseguibile: si esegue direttamente il sorgente.
- Per far girare il programma serve **l'interprete installato** (Node.js, il browser, Python…).
- Lo stesso sorgente gira **ovunque** ci sia l'interprete.
- Molti errori emergono solo **quando l'esecuzione arriva a quella riga**.

Esempi: JavaScript, Python, PHP, Bash.

---

# Compilato vs. interpretato

| | Compilato | Interpretato |
| --- | --- | --- |
| Velocità di esecuzione | **Alta** | Più bassa |
| Tempo tra modifica e prova | Bisogna ricompilare | **Immediato** |
| Quando scopri gli errori | **Prima** di eseguire (molti) | Durante l'esecuzione |
| Portabilità | Un eseguibile per piattaforma | **Stesso sorgente ovunque** |
| Cosa distribuisci | L'eseguibile (sorgente nascosto) | Il sorgente (serve l'interprete) |
| Controllo sull'hardware | **Alto** | Basso |

<div class="note">

Non esiste un vincitore: sono **strumenti diversi per lavori diversi**.

</div>

---

# Quando si usa cosa

<div class="cols">
<div>

### Compilati

Quando contano **prestazioni** e **controllo**.

- Motori di gioco e grafica 3D
- Sistemi operativi e driver
- Dispositivi embedded, visori, console
- Software che deve spremere l'hardware

</div>
<div>

### Interpretati

Quando contano **rapidità di sviluppo** e **portabilità**.

- Siti e applicazioni web
- Script e automazioni
- Prototipi
- Logica di gioco e strumenti interni

</div>
</div>

<div class="note">

Spesso convivono: un motore di gioco è scritto in C++ (compilato), ma la logica del gioco si scrive in un linguaggio più comodo.

</div>

---

# La realtà è più sfumata

Compilato e interpretato sono i due estremi. In mezzo c'è molto.

- **Bytecode + macchina virtuale** (Java, C#): si compila in un linguaggio intermedio, che poi una macchina virtuale esegue. Un po' dell'uno, un po' dell'altro.
- **Compilazione JIT** (*Just In Time*): i motori JavaScript moderni compilano in codice macchina *mentre* il programma gira, concentrandosi sulle parti più usate.
- **Transpilazione**: TypeScript viene tradotto in JavaScript — da un linguaggio di alto livello a un altro — e poi è il JavaScript a essere eseguito.

<div class="note">

Compilato o interpretato non è una proprietà del linguaggio, ma di **come viene eseguito**. In pratica, però, ogni linguaggio ha la sua strada abituale.

</div>

---

# I nostri due linguaggi

| | <span class="tag c">C</span> | <span class="tag ts">TypeScript</span> |
| --- | --- | --- |
| Nato nel | 1972 | 2012 |
| Livello | Medio-basso | Alto |
| Come si esegue | Compilato in codice macchina | Tradotto in JavaScript, poi interpretato/JIT |
| Memoria | La gestisci tu | La gestisce il linguaggio |
| Tipi | Tanti, legati ai byte | Pochi, legati al significato |
| Dove si usa | Sistemi, embedded, motori di gioco | Web, server, app |

<div class="note">

La sintassi di base — `if`, `while`, `for`, parentesi graffe, operatori — è **quasi identica**: TypeScript discende, alla lontana, proprio dal C.

</div>

---

# «Hello, World!» in entrambi

<div class="cols">
<div>

<span class="tag c">C</span>

```c
#include <stdio.h>

int main() {
    printf("Hello, World!\n");
    return 0;
}
```

```bash
gcc main.c -o main   # compila
./main               # esegue
```

</div>
<div>

<span class="tag ts">TypeScript</span>

```ts
console.log("Hello, World!");
```

```bash
tsc main.ts     # traduce in JS
node main.js    # esegue
```

</div>
</div>

Il C chiede più «cerimonia» (`#include`, `main`, `return`): ogni pezzo ha un motivo, e li vedremo tutti.
