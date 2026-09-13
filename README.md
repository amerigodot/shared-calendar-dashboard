# Calendiario Condiviso — Calm & Privacy-Native 🗓️🛡️

Benvenuti nella repository della **Calendiario Condiviso (Shared Calendar Dashboard)**!

Questo progetto consiste in un'interfaccia elegante, reattiva e moderna per la gestione asimmetrica di un calendario condiviso (**Amministratore** vs **Visitatore**), progettata attorno all'**ergonomia cognitiva**, alla **semiotica dello spazio vuoto** e alla tutela **privacy-native** dei fruitori.

---

## 🧭 I Pilastri di Senso del Progetto

### 1. Semiotica dell'Indefinito & De-costruzione dell'Ansia da Definire
Nei calendari standard, uno slot vuoto o non confermato genera un'ambiguità ansiogena (*"Ci sarà lezione? Devo controllare di continuo?"*). Calendiario introduce il principio del **Time-to-Certainty (TTL)**:
- **Confermato al 100%:** Orario, aula e docente certi.
- **In Definizione (TBD con Garanzia):** Lo slot indica chiaramente una scadenza temporale entro cui l'amministrazione si impegna a confermare (es. *"Certezza garantita entro Mercoledì ore 18:00"*). Fino a quella data, l'utente è sollevato dall'obbligo di controllo.
- **Riprogrammata:** La lezione indica la nuova collocazione lasciando una traccia semantica nel vecchio giorno.
- **Scheda Epistemica per il Visitatore:** Ispezione rassicurante e chiara dello statuto di ogni evento senza moduli disabilitati.

### 2. Ghosting & Riduzione del "Gulf of Evaluation"
Quando una lezione viene spostata:
- Nel giorno di partenza rimane un **Ghost Slot** tratteggiato (`👻 Spostata: [Titolo] -> [Nuova Data]`), eliminando il disorientamento da allucinazione mnemonica (*"Ma non era oggi la lezione?"*).
- Nel nuovo giorno viene evidenziato l'accento di riprogrammazione.
- Ogni mutazione viene trascritta in tempo reale nel **Registro Mutazioni (Changelog Audit Trail)**.

### 3. Sottoscrizione Calma & Privacy-Native (Zero Tracking)
Per rimanere informati sui cambi d'orario **senza cedere la propria identità**:
- **Feed iCal / Webcal Dinamico (`webcal://...`):** Sincronizzazione automatica con Apple Calendar, Google Calendar, Thunderbird o Proton. Zero credenziali o cookie.
- **Feed RSS/Atom dei soli Diff:** Ricevi avvisi tramite il tuo lettore RSS unicamente quando una lezione viene spostata o un TBD viene sciolto.
- **Notifiche Locali (Client-Side):** Utilizza l'API Web Notification in locale, senza intermediari cloud terzi o profilazione.
- **Nessuna Time-Anxiety:** Le modifiche con oltre 48h di preavviso non producono ping acuti, ma confluiscono nel digest silenzioso.

---

## 🚀 Tech Stack

Questo progetto è un esempio di **Artigianato Digitale** puro. Abbiamo scelto intenzionalmente di mantenere il core leggero, veloce e senza dipendenze pesanti:

- **HTML5 Semantico:** Struttura accessibile, dialog e drawer contestuali.
- **Vanilla CSS (CSS3):**
  - Architettura a variabili (Custom Properties CSS).
  - Design premium basato su **Glassmorphism** (sfondi traslucidi, ombre morbide, gradienti a basso affaticamento visivo).
  - Design system indipendente, senza framework pesanti esterni (no Tailwind, no Bootstrap).
- **Vanilla JavaScript (ES6+):**
  - Motore di rendering dinamico del calendario e calcolo dei fusi.
  - Gestione stati epistemici, ghost slots e registro mutazioni in memoria.
- **Librerie Esterne (Solo CDN Assets):**
  - Font Typography: **Google Fonts (Inter)**, scelto per massima leggibilità ed ergonomia.
  - Iconografia: **FontAwesome** (tramite CDN).

---

## 🌱 Fertile Team Practices

Crediamo che il modo in cui costruiamo il software sia importante tanto quanto l'output finale:

### 1. Minimalismo Tecnologico & Indipendenza
- Aggiungi dipendenze (`npm`, framework, librerie) **solo** quando il valore supera ampiamente il costo cognitivo e di manutenzione.
- Manteniamo il pieno controllo di ciò che scriviamo: meno "magie" nascoste, più comprensione strutturale del web (DOM, CSSOM).

### 2. Design Centrico ed Empatico
- Il design non è un abbellimento finale, ma il fulcro dell'esperienza.
- Garantiamo che l'interazione sia *ergonomica*, riducendo lo stress visivo (supporto dark mode integrato nei gradienti scuri, contrasti testati).

### 3. Codice come "Atto di Comunicazione"
- Scrivi codice per chi lo leggerà domani.
- Usa commenti per spiegare *il perché* (le intenzioni e le decisioni di design), non *il cosa*.

### 4. Rispetto dell'Attenzione e del Tempo
- Nessun *Illusion of Urgency*. Non forziamo update frettolosi che rompano la build o creino allarmismo negli utenti.
- Applicazione della *Let Them Theory* nello stile collaborativo: rispetto dell'autonomia altrui finché non si violano i principi base di architettura.

### 5. Crescita Incrementale "1%"
- Approccio per gli aggiornamenti secondo la filosofia di James Clear (*Atomic Habits*): piccoli incrementi verificabili, testati e committati con cura.

---

## 🛠️ Come avviare il progetto localmente

Non è necessario Node.js o pacchetti complessi:

1. Clona la repo
   ```bash
   git clone https://github.com/amerigodot/shared-calendar-dashboard.git
   cd shared-calendar-dashboard
   ```

2. Apri il file direttamente nel browser
   ```bash
   open index.html
   ```

3. (Opzionale) Con un server locale
   ```bash
   python3 -m http.server 8000
   ```
   E naviga su `http://localhost:8000`.
