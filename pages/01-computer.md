---
layout: cover
background: https://cover.sli.dev?1
transition: fade
routeAlias: computer
---

<div class="kicker">Capitolo 01</div>

# Il computer

Com'è fatto e come «ragiona»

---

# Una macchina che esegue istruzioni

Un computer **non pensa**: esegue istruzioni semplicissime, una dopo l'altra, a velocità enorme.

```mermaid {scale: 0.9}
flowchart LR
  I([Input]) --> E[Elaborazione] --> O([Output])
  E <--> M[(Memoria)]
```

- **Input**: tastiera, mouse, sensori, rete, file…
- **Elaborazione**: calcoli e decisioni.
- **Output**: schermo, audio, rete, file…
- **Memoria**: dove stanno dati e istruzioni mentre si lavora.

---

# I tre protagonisti

Pensa a una cucina di ristorante.

| Componente | Cosa fa | In cucina |
| --- | --- | --- |
| **CPU** | Esegue le istruzioni dei programmi | Lo chef: sa fare tutto, una cosa alla volta |
| **RAM** | Tiene i dati su cui si sta lavorando | Il piano di lavoro: veloce da raggiungere, ma si sgombera a fine turno |
| **GPU** | Esegue moltissimi calcoli semplici in parallelo | Una brigata di cento aiutanti che tagliano verdure tutti insieme |

<div class="note">

Mancano all'appello dispensa e magazzino: sono i **dischi**, li vediamo nel capitolo sulla memoria.

</div>

---

# CPU · Central Processing Unit

Il «cervello» esecutivo: ripete all'infinito lo stesso ciclo.

```mermaid {scale: 0.9}
flowchart LR
  F[Fetch<br/>preleva l'istruzione] --> D[Decode<br/>capisce cosa fare] --> X[Execute<br/>la esegue] --> F
```

- Le istruzioni sono elementari: somma due numeri, confronta, copia un dato, salta a un'altra istruzione.
- Il **clock** scandisce il ritmo: 3 GHz = circa 3 miliardi di cicli al secondo.
- Più **core** = più istruzioni eseguite davvero in contemporanea.

---

# GPU · Graphics Processing Unit

Nata per disegnare pixel, oggi fa molto di più.

<div class="cols">
<div>

### CPU

- Pochi core (4–24), molto potenti
- Brava nei compiti complessi e **sequenziali**
- «Pochi geni»

</div>
<div>

### GPU

- Migliaia di core, semplici
- Brava nei compiti ripetitivi e **paralleli**
- «Un esercito di operai»

</div>
</div>

Dove serve fare **lo stesso calcolo su tantissimi dati** vince la GPU:

- grafica 3D e videogiochi (un calcolo per ogni pixel, 60+ volte al secondo);
- intelligenza artificiale (miliardi di moltiplicazioni tra numeri).

---

# RAM · Random Access Memory

La memoria **di lavoro** del computer.

- Contiene i programmi aperti e i dati che stanno usando *in questo momento*.
- È **velocissima**: la CPU la legge e la scrive di continuo.
- È **volatile**: quando togli la corrente, si svuota.

<div class="note">

Perché usare una memoria che si cancella? E perché si chiama «Random»? Due ottime domande: le risposte sono nel capitolo <Link to="memoria">La memoria</Link>.

</div>

---

# La logica a 1 e 0

Dentro un computer ci sono miliardi di **transistor**: minuscoli interruttori.

<div class="cols">
<div>

Un interruttore ha due soli stati:

- spento → **0**
- acceso → **1**

Questa unità minima di informazione è il **bit** (*binary digit*).

</div>
<div>

**Perché proprio due stati?**

- Distinguere «c'è corrente / non c'è» è facile e affidabile.
- Distinguere dieci livelli diversi di tensione sarebbe fragile: basta un disturbo per sbagliare.

</div>
</div>

<div class="note">

Tutto ciò che un computer fa — testi, immagini, video, giochi, AI — è costruito sopra sequenze di 0 e 1.

</div>

---

# Bit e byte

Un bit da solo dice poco. Mettendone tanti insieme, le combinazioni crescono in fretta: con **n bit** si ottengono **2ⁿ** combinazioni.

| Bit | Combinazioni | |
| --- | --- | --- |
| 1 | 2 | `0`, `1` |
| 2 | 4 | `00`, `01`, `10`, `11` |
| 8 | 256 | **1 byte** |
| 16 | 65 536 | |
| 32 | ≈ 4,3 miliardi | |
| 64 | ≈ 18 miliardi di miliardi | |

**8 bit = 1 byte**, l'unità di misura della memoria.
1 kB ≈ mille byte · 1 MB ≈ un milione · 1 GB ≈ un miliardo.

---

# Contare in binario

Funziona come il sistema decimale, ma ogni posizione vale una **potenza di 2** invece che di 10.

| Posizione | 2³ | 2² | 2¹ | 2⁰ |
| --- | --- | --- | --- | --- |
| Valore | 8 | 4 | 2 | 1 |
| Bit | **1** | **1** | **0** | **1** |

<div class="big">1101 = 8 + 4 + 0 + 1 = 13</div>

- In decimale: 13 = 1 × 10 + 3 × 1.
- In binario: 13 = 1 × 8 + 1 × 4 + 0 × 2 + 1 × 1.

Stesso numero, due modi diversi di scriverlo.

---

# Tutto è un numero

Se il computer conosce solo numeri, ogni altra cosa va **tradotta in numeri**.

| Informazione | Come diventa numeri |
| --- | --- |
| Testo | Ogni carattere ha un codice (`A` → 65) |
| Immagine | Ogni pixel ha tre numeri: rosso, verde, blu |
| Suono | L'onda viene misurata migliaia di volte al secondo |
| Programma | Ogni istruzione della CPU ha un codice |

<div class="note">

Gli stessi bit possono significare cose diverse: `01000001` è il numero 65 **oppure** la lettera `A`. Dipende da come scegliamo di interpretarli. È il motivo per cui esistono i **tipi**.

</div>

---

# E gli algoritmi?

L'hardware da solo non fa nulla: ha bisogno che qualcuno gli dica **cosa fare, passo per passo**.

> Un **algoritmo** è una sequenza finita di passi precisi che risolve un problema.

- Una ricetta è un algoritmo. Le indicazioni stradali anche.
- Un **programma** è un algoritmo scritto in un linguaggio che il computer può eseguire.

<div class="note">

Programmare non è «scrivere codice»: è **progettare l'algoritmo**. Il codice è solo il modo di comunicarlo alla macchina. Ne riparliamo in <Link to="algoritmi">Algoritmi e flow-chart</Link>.

</div>
