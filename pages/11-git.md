---
layout: cover
background: https://cover.sli.dev?11
transition: fade
routeAlias: git
---

<div class="kicker">Capitolo 11</div>

# Git

La macchina del tempo del tuo codice

---

# Il problema

Ti suona familiare?

```text
progetto.zip
progetto_v2.zip
progetto_v2_corretto.zip
progetto_finale.zip
progetto_finale_DAVVERO.zip
progetto_finale_DAVVERO_ok.zip
```

- Qual è la versione buona?
- Cosa è cambiato tra una e l'altra?
- Ieri funzionava: cosa ho toccato?
- Come lavoriamo in due sullo stesso file senza sovrascriverci?

---

# Cos'è Git

Un **sistema di controllo di versione**: registra la storia delle modifiche di un progetto.

- **Storia** — ogni modifica è salvata: puoi vedere cosa è cambiato, quando e perché.
- **Macchina del tempo** — puoi tornare a qualsiasi versione precedente.
- **Collaborazione** — più persone lavorano sullo stesso progetto, e Git unisce il lavoro.
- **Rete di sicurezza** — puoi sperimentare senza paura di rompere tutto.

Creato da Linus Torvalds nel 2005 per gestire lo sviluppo di Linux. Oggi è lo standard, ovunque.

<div class="note">

Una cartella gestita da Git si chiama **repository** (o *repo*). Si crea con `git init`.

</div>

---

# Il commit

Un **commit** è una **fotografia** del progetto in un preciso momento.

Ogni commit contiene:

| | |
| --- | --- |
| **Lo stato dei file** | Com'era il progetto in quell'istante |
| **Un messaggio** | Cosa hai fatto e perché |
| **Autore e data** | Chi e quando |
| **Un codice univoco** | Un *hash*, tipo `a3f9c21`, che lo identifica |

```mermaid {scale: 0.6}
flowchart LR
  A((a3f9c21<br/>Primo commit)) --> B((7be21d0<br/>Aggiunge menu)) --> C((e40c9aa<br/>Corregge punteggio))
```

La storia di un progetto è una **catena di commit**.

---

# Le tre aree

Prima di finire in un commit, una modifica attraversa tre zone.

```mermaid {scale: 0.85}
flowchart LR
  W[Working directory<br/>i file su cui lavori] -- git add --> S[Staging area<br/>ciò che entrerà nel commit] -- git commit --> R[(Repository<br/>la storia)]
```

1. **Working directory** — modifichi i file normalmente.
2. **Staging area** — scegli **quali** modifiche includere (`git add`).
3. **Repository** — le fissi nella storia (`git commit`).

<div class="note">

Perché il passaggio intermedio? Per decidere tu cosa va in ogni fotografia: hai toccato cinque file, ma magari solo tre riguardano la stessa cosa.

</div>

---

# Il ciclo di base

```bash
git status                   # cosa è cambiato?

git add main.c               # prepara un file
git add .                    # …oppure tutte le modifiche

git commit -m "Aggiunge il calcolo del punteggio"

git log --oneline            # mostra la storia
```

| Comando | Cosa fa |
| --- | --- |
| `git status` | Mostra lo stato dei file. **Usalo spesso**: non fa danni |
| `git add` | Sposta le modifiche nella staging area |
| `git commit` | Crea la fotografia |
| `git log` | Mostra l'elenco dei commit |
| `git diff` | Mostra cosa è cambiato, riga per riga |

---

# Locale e remoto

Finora è tutto **sul tuo computer**. Un repository **remoto** è una copia su un server.

```mermaid {scale: 0.85}
flowchart LR
  L[(Repository locale<br/>sul tuo PC)] -- git push --> R[(Repository remoto<br/>su un server)]
  R -- git pull --> L
```

| Comando | Cosa fa |
| --- | --- |
| `git push` | **Invia** i tuoi commit al remoto |
| `git pull` | **Scarica** i commit che non hai e li unisce ai tuoi |
| `git clone <url>` | Crea una copia locale di un repository remoto esistente |

<div class="note">

Il commit salva **in locale**. Finché non fai `push`, il tuo lavoro esiste solo sul tuo computer.

</div>

---

# Git vs. GitHub

Non sono la stessa cosa.

| | Git | GitHub |
| --- | --- | --- |
| Cos'è | Un **programma** | Un **servizio online** |
| Dove sta | Sul tuo computer | Sul Web |
| Cosa fa | Gestisce la storia del progetto | Ospita repository remoti |
| Serve Internet? | No | Sì |
| Alternative | — | GitLab, Bitbucket |

<div class="note">

**Git** è lo strumento. **GitHub** è uno dei posti dove tenere una copia remota dei tuoi repository — con in più strumenti per collaborare, e una vetrina per i tuoi progetti.

</div>

---

# La giornata tipo

```mermaid {scale: 0.8}
flowchart LR
  A[git pull] --> B[Lavori] --> C[git add] --> D[git commit] --> E[git push]
  D -. altre modifiche .-> B
```

1. **`git pull`** — parti dalla versione più aggiornata.
2. **Lavori** — modifichi, provi, correggi.
3. **`git add` + `git commit`** — ogni volta che completi un pezzo che funziona.
4. **`git push`** — condividi (e metti al sicuro) il lavoro.

<div class="note">

Commit **piccoli e frequenti**: è più facile capire cosa è cambiato, e tornare indietro se serve.

</div>

---

# Buone abitudini

**Scrivi messaggi che spiegano cosa hai fatto.**

| Da evitare | Meglio |
| --- | --- |
| `fix` | `Corregge il calcolo della media con zero voti` |
| `modifiche` | `Aggiunge il menu di pausa` |
| `asdasd` | `Rinomina le variabili del punteggio` |

**Non tutto va nel repository.** Il file `.gitignore` elenca ciò che Git deve ignorare:

- file generati (eseguibili, cartelle `node_modules`, `dist`…);
- file personali o dell'editor;
- **password e chiavi segrete** — mai, per nessun motivo.

<div class="warn">

Ciò che finisce in un commit resta nella storia. Una password pubblicata per errore va considerata **compromessa**, anche se la cancelli subito dopo.

</div>
