---
layout: cover
background: https://cover.sli.dev?3
transition: fade
routeAlias: memoria
---

<div class="kicker">Capitolo 03</div>

# La memoria

RAM, ROM e dischi: perché ne servono tre

---

# Tre memorie, tre mestieri

| | RAM | ROM | Memoria di massa |
| --- | --- | --- | --- |
| Sta per | Random Access Memory | Read-Only Memory | SSD, hard disk, chiavette |
| Si cancella senza corrente? | **Sì** (volatile) | No | No |
| Si può scrivere? | Sì, di continuo | No (o raramente) | Sì |
| Velocità | **Altissima** | Alta | Bassa |
| Capacità tipica | 8–64 GB | Pochi MB | 256 GB – vari TB |
| Costo per GB | Alto | — | **Basso** |
| Contiene | Programmi aperti e i loro dati | Le istruzioni di avvio | File, programmi installati, sistema operativo |

---
layout: cover
background: https://cover.sli.dev?domanda
class: text-center
transition: fade
---

# La domanda

> «Perché dovrei salvare i dati che mi interessano in una memoria che si cancella?»

---

# La risposta: la velocità

La CPU lavora a miliardi di operazioni al secondo. Se dovesse aspettare il disco a ogni operazione, resterebbe quasi sempre ferma.

Proviamo a rallentare il tempo: se leggere dalla **RAM** richiedesse **1 secondo**…

| Memoria | Tempo reale (ordine di grandezza) | In «scala umana» |
| --- | --- | --- |
| RAM | ≈ 100 nanosecondi | **1 secondo** |
| SSD | ≈ 100 microsecondi | **≈ 15 minuti** |
| Hard disk | ≈ 10 millisecondi | **≈ 1 giorno** |

<div class="note">

La RAM non serve a *conservare*: serve a **lavorare**. Volatile non è un difetto da sopportare, è il prezzo della velocità.

</div>

---

# La scrivania e l'archivio

<div class="cols">
<div>

### RAM = la scrivania

- Ci tieni ciò su cui stai lavorando **adesso**.
- Tutto è a portata di mano.
- È piccola.
- A fine giornata viene sgomberata.

</div>
<div>

### Disco = l'archivio

- Ci tieni ciò che vuoi **conservare**.
- Per prendere qualcosa devi alzarti e cercare.
- È enorme.
- Resta lì anche a luci spente.

</div>
</div>

<div class="note">

Nessuno lavora direttamente dentro l'archivio, e nessuno lascia i documenti importanti sulla scrivania per sempre. Servono **entrambi**.

</div>

---

# Cosa succede quando apri un programma

```mermaid {scale: 0.9}
flowchart LR
  D[(Disco)] -- 1 · apri --> R[RAM] <-- 2 · lavora --> C([CPU])
  R -- 3 · salva --> D
```

1. **Apri**: il programma e i suoi dati vengono copiati dal disco alla RAM.
2. **Lavori**: la CPU legge e modifica i dati **nella RAM**.
3. **Salvi**: i dati modificati vengono riscritti dalla RAM al disco.

<div class="warn">

Ecco perché, se salta la corrente prima di salvare, **perdi le modifiche**: esistevano solo nella RAM.

</div>

---

# E la ROM?

All'accensione la RAM è vuota e la CPU non sa cosa fare. Serve qualcuno che le dia **le prime istruzioni**.

- La **ROM** contiene il *firmware* (BIOS / UEFI): un piccolo programma che non si cancella mai.
- Controlla l'hardware, trova il disco e **carica il sistema operativo nella RAM**.
- Da lì in poi il controllo passa al sistema operativo.

<div class="note">

«Read-Only» oggi è un po' una bugia: il firmware si può aggiornare. Ma lo si fa di rado e non durante il normale funzionamento.

</div>

---

# La gerarchia delle memorie

Più una memoria è veloce, più è piccola e costosa.

```mermaid {scale: 0.8}
flowchart LR
  A[Registri CPU] --> B[Cache CPU] --> C[RAM] --> D[SSD] --> E[Hard disk]
```

<div class="cols">
<div>

**← verso sinistra**

- più veloce
- più costosa
- meno capiente

</div>
<div>

**verso destra →**

- più lenta
- più economica
- più capiente

</div>
</div>

Il computer tiene i dati **più usati** nelle memorie **più veloci**, e sposta il resto più lontano.

---

# Com'è fatta la RAM

Immaginala come una lunghissima fila di **celle numerate**.

| Indirizzo | `1000` | `1001` | `1002` | `1003` | `1004` | `1005` | … |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Contenuto | `00010100` | `00000000` | `00000000` | `00000000` | `01000001` | `00000001` | … |

- Ogni cella contiene **1 byte** (8 bit).
- Ogni cella ha un **indirizzo**: un numero che la identifica in modo univoco.
- 8 GB di RAM = circa 8 miliardi di celle.

La CPU chiede: «dammi il contenuto della cella 1004» — e lo ottiene subito.

---

# Perché «Random»?

*Random* qui non significa «casuale», ma **«a piacere», «in un ordine qualsiasi»**.

<div class="cols">
<div>

### Accesso sequenziale

Per arrivare a un dato devi scorrere tutto ciò che c'è prima.

*Una musicassetta: per sentire l'ultima canzone devi mandare avanti il nastro.*

</div>
<div>

### Accesso casuale (diretto)

Vai dritto a qualunque cella, conoscendone l'indirizzo.

*Un libro con le pagine numerate: apri direttamente a pagina 250.*

</div>
</div>

<div class="note">

Raggiungere la cella 5 o la cella 5 miliardi richiede **lo stesso tempo**. È questo che rende la RAM adatta a un lavoro dove si salta di continuo da un dato all'altro.

</div>
