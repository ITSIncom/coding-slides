# Coding e Prompt Engineering

Le slide di teoria del modulo **«Coding e Prompt Engineering»** dei corsi
_AR/VR e Game Developer_ e _Web Developer_ di ITS Incom.

Raccolgono i concetti visti in classe, dal transistor al primo programma, con gli
esempi affiancati in **C** e **TypeScript**: lo stesso concetto in due linguaggi,
per distinguere ciò che è il concetto da ciò che è solo sintassi.

**👉 Online: <https://itsincom.github.io/coding-slides/>**

## Contenuti

| # | Capitolo | Argomenti |
| --- | --- | --- |
| 01 | Il computer | CPU, GPU, RAM, logica binaria, bit e byte |
| 02 | I linguaggi di programmazione | Alto e basso livello, compilatore e interprete |
| 03 | La memoria | RAM, ROM e memoria di massa; perché «Random» |
| 04 | Variabili e tipi | Allocazione, tipi, signed e unsigned, overflow, cast |
| 05 | Caratteri e codifiche | ASCII, Unicode, UTF-8, stringhe |
| 06 | Operatori | Assegnamento, aritmetici, confronto, algebra booleana |
| 07 | Algoritmi e flow-chart | Algoritmi, diagrammi di flusso, pseudocodice |
| 08 | Controllo del flusso | `if`, `else`, `while`, `for`, `switch` |
| 09 | Funzioni e programmi | Funzioni, `main`, codici di uscita, console application |
| 10 | Il terminale | Bash, comandi di base, percorsi assoluti e relativi |
| 11 | Git | Commit, push e pull, Git e GitHub |

## Avvio in locale

Serve [Node.js](https://nodejs.org/) 22 o superiore.

```sh
npm install
npm run dev
```

La presentazione si apre nel browser su <http://localhost:3030> e si aggiorna
a ogni modifica dei file.

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | Avvia la presentazione in locale |
| `npm run build` | Genera il sito statico nella cartella `dist` |
| `npm run export` | Esporta le slide in PDF |

## Struttura

```text
slides.md          Copertina, indice e ordine dei capitoli
pages/             Un file Markdown per capitolo
style.css          Stile grafico
slide-bottom.vue   Piè di pagina (capitolo, numero di slide, avanzamento)
setup/mermaid.ts   Tema dei diagrammi
```

Per modificare un capitolo basta il suo file in `pages/`: le slide sono separate
da una riga `---`. Per aggiungerne uno, crea il file e richiamalo in `slides.md`.

## Pubblicazione

A ogni push sul ramo `master`, una GitHub Action compila le slide e le pubblica su
GitHub Pages.

---

Realizzate con [Slidev](https://sli.dev/).
