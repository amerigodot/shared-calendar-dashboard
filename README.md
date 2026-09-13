# Calendiario Condiviso — Calm & Privacy-Native 🗓️🛡️

Dashboard per un calendario condiviso con gestione asimmetrica dei ruoli (**Amministratore** vs **Visitatore**), progettata attorno all'**ergonomia cognitiva**, alla **semiotica dello spazio vuoto** e alla tutela **privacy-native** dei fruitori.

---

## 🧭 I Pilastri di Senso del Progetto

### 1. Semiotica dell'Indefinito & De-costruzione dell'Ansia da Definire
Nei calendari standard, uno slot vuoto o non confermato genera un'ambiguità ansiogena (*"Ci sarà lezione? Devo controllare di continuo?"*). Calendiario introduce il principio del **Time-to-Certainty (TTL)**:
- **Confermato al 100%:** Orario e aula certi.
- **In Definizione (TBD con Garanzia):** Lo slot indica chiaramente una scadenza temporale entro cui l'amministrazione si impegna a confermare (es. *"Certezza garantita entro Mercoledì ore 18:00"*). Fino a quella data, l'utente è sollevato dall'obbligo di controllo.
- **Riprogrammata:** La lezione indica la nuova collocazione lasciando una traccia semantica nel vecchio giorno.

### 2. Ghosting & Riduzione del "Gulf of Evaluation"
Quando una lezione viene spostata:
- Nel giorno di partenza rimane un **Ghost Slot** (`👻 Spostata: [Titolo] -> [Nuova Data]`), evitando il classico disorientamento da allucinazione mnemonica (*"Ma non era oggi la lezione?"*).
- Nel nuovo giorno viene evidenziato l'accento di riprogrammazione.
- Ogni mutazione viene trascritta in tempo reale nel **Registro Mutazioni (Changelog Audit Trail)**.

### 3. Sottoscrizione Calma & Privacy-Native (Zero Tracking)
Per rimanere informati sui cambi d'orario **senza cedere la propria identità**:
- **Feed iCal / Webcal Dinamico:** Sincronizzazione automatica con Apple Calendar, Google Calendar, Thunderbird o Proton. Zero credenziali o cookie.
- **Feed RSS/Atom dei soli Diff:** Ricevi avvisi tramite il tuo lettore RSS unicamente quando una lezione viene spostata o un TBD viene sciolto.
- **Notifiche Locali (Client-Side):** Utilizza l'API Web Notification in locale, senza intermediari cloud terzi o profilazione.
- **Nessuna Time-Anxiety:** Le modifiche con oltre 48h di preavviso non producono ping acuti, ma confluiscono nel digest silenzioso.

---

## 🛠️ Architettura & Tech Stack

- **Vanilla HTML5:** Semantica chiara, modali accessibili e drawer contestuale.
- **Vanilla CSS3 (Glassmorphism):** Design raffinato, gradienti a basso affaticamento visivo, palette scura rilassante, animazioni micro-ergonomiche.
- **Vanilla JavaScript (ES6+):** Motore di calcolo del calendario, gestione transizioni di stato epistemico, audit trail in memoria e filtraggio dinamico.
- **Zero Dipendenze Esterne Run-Time:** Solo Google Fonts (Inter) e FontAwesome per l'iconografia.

---

## 🚀 Avvio Rapido

Apri semplicemente `index.html` nel tuo browser:
```bash
open index.html
```

Oppure con un web server locale:
```bash
python3 -m http.server 8000
```
e naviga su `http://localhost:8000`.
