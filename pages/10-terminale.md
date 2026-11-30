---
layout: cover
background: https://cover.sli.dev?10
transition: fade
routeAlias: terminale
---

<div class="kicker">Capitolo 10</div>

# Il terminale

Parlare al computer per iscritto

---

# Perché usare il terminale

Con l'interfaccia grafica **clicchi**. Con il terminale **scrivi comandi**.

- Molti strumenti da sviluppatore esistono **solo** a riga di comando.
- Un comando si può **ripetere, salvare, automatizzare**. Un clic no.
- È lo stesso su un server remoto, dove la grafica non c'è.
- È l'ambiente in cui lavorano gli **agenti AI**: capire cosa stanno eseguendo è indispensabile.

| Termine | Cos'è |
| --- | --- |
| **Terminale** | La finestra in cui scrivi |
| **Shell** | Il programma che interpreta i comandi |
| **Bash** | La shell più diffusa nel mondo Unix (Linux, macOS, WSL) |

---

# Anatomia di un comando

```bash
utente@pc:~/progetti$ ls -l documenti
```

| Parte | Nell'esempio | Significato |
| --- | --- | --- |
| **Prompt** | `utente@pc:~/progetti$` | Chi sei, dove sei. Il `$` dice: «sono pronto» |
| **Comando** | `ls` | *Cosa* fare |
| **Opzioni** | `-l` | *Come* farlo (iniziano con `-`) |
| **Argomenti** | `documenti` | *Su cosa* farlo |

<div class="note">

Sei sempre **dentro una cartella**: la *directory corrente*. Quasi tutti i comandi agiscono a partire da lì.

</div>

---

# Il file system è un albero

Cartelle dentro cartelle, a partire da una **radice** (*root*), indicata con `/`.

```text
/
├── home
│   └── anna                ← la «home» di anna, abbreviata con ~
│       ├── documenti
│       │   └── appunti.txt
│       └── progetti
│           ├── gioco
│           │   └── main.c
│           └── sito
│               └── index.html
└── usr
```

Un **percorso** (*path*) è l'indirizzo di un file o di una cartella dentro questo albero.

---

# Percorsi assoluti e relativi

<div class="cols">
<div>

### Assoluto

Parte dalla **radice** `/`. Funziona ovunque ti trovi.

```bash
/home/anna/progetti/gioco/main.c
```

*Come un indirizzo completo: via, città, nazione.*

</div>
<div>

### Relativo

Parte dalla **cartella corrente**. Dipende da dove sei.

```bash
gioco/main.c
```

*Come dire: «la seconda porta a destra».*

</div>
</div>

| Simbolo | Significato |
| --- | --- |
| `.` | La cartella corrente |
| `..` | La cartella superiore (il «genitore») |
| `~` | La tua cartella home |

Da `/home/anna/progetti/gioco`, il percorso `../sito/index.html` porta a `/home/anna/progetti/sito/index.html`.

---

# Orientarsi

| Comando | Sta per | Cosa fa |
| --- | --- | --- |
| `pwd` | *print working directory* | Mostra in che cartella sei |
| `ls` | *list* | Elenca il contenuto della cartella |
| `cd` | *change directory* | Cambia cartella |

```bash
pwd              # /home/anna
ls               # documenti  progetti
cd progetti      # entra in «progetti» (percorso relativo)
cd ..            # torna su di un livello
cd /home/anna/progetti/gioco   # percorso assoluto
cd ~             # torna alla home (basta anche solo: cd)
cd -             # torna alla cartella precedente
```

---

# Creare, spostare, rinominare

| Comando | Sta per | Cosa fa |
| --- | --- | --- |
| `mkdir` | *make directory* | Crea una cartella |
| `touch` | | Crea un file vuoto |
| `mv` | *move* | Sposta **o rinomina** |
| `cp` | *copy* | Copia |

```bash
mkdir esercizi                 # crea la cartella «esercizi»
touch esercizi/uno.c           # crea un file vuoto al suo interno

mv uno.c primo.c               # rinomina
mv primo.c esercizi/           # sposta dentro «esercizi»

cp primo.c copia.c             # copia un file
cp -r esercizi backup          # copia una cartella intera (-r = ricorsivo)
```

<div class="note">

Rinominare e spostare sono la **stessa operazione**: cambiare il percorso di un file.

</div>

---

# Eliminare

| Comando | Sta per | Cosa fa |
| --- | --- | --- |
| `rm` | *remove* | Elimina uno o più file |
| `rmdir` | *remove directory* | Elimina una cartella **vuota** |
| `rm -r` | *recursive* | Elimina una cartella **con tutto il contenuto** |

```bash
rm copia.c          # elimina un file
rmdir vuota         # elimina una cartella vuota
rm -r backup        # elimina la cartella e tutto ciò che contiene
```

<div class="warn">

Nel terminale **non esiste il cestino**: ciò che elimini con `rm` è perso. Prima di un `rm -r` controlla due volte **dove sei** (`pwd`) e **cosa stai eliminando** — a maggior ragione se il comando te l'ha suggerito qualcun altro, persona o AI.

</div>

---

# Trucchi per sopravvivere

| Tasto / comando | Cosa fa |
| --- | --- |
| `Tab` | **Completa** nomi di file e comandi. Usalo sempre |
| `↑` / `↓` | Scorre i comandi già usati |
| `Ctrl + C` | **Interrompe** il programma in esecuzione |
| `Ctrl + L` oppure `clear` | Pulisce lo schermo |
| `comando --help` | Mostra come si usa un comando |
| `man comando` | Apre il manuale completo (`q` per uscire) |

<div class="note">

I nomi con gli **spazi** vanno tra virgolette: `cd "I miei progetti"`. Meglio ancora: non mettere spazi nei nomi di file e cartelle.

</div>
