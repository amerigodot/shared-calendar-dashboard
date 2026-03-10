# Shared Calendar Dashboard 🗓️✨

Benvenuti nella repository della **Shared Calendar Dashboard**! 

Questo progetto consiste in un'interfaccia elegante, reattiva e moderna per la gestione di un calendario condiviso. Supporta la visualizzazione adattiva basata sui ruoli utente (Amministratore e Visitatore). 

## 🚀 Tech Stack

Questo progetto è un esempio di **Artigianato Digitale** puro. Abbiamo scelto intenzionalmente di mantenere il core leggero, veloce e senza dipendenze pesanti in questa prima fase.

- **HTML5:** Struttura semantica per un'accessibilità solida.
- **Vanilla CSS (CSS3):** 
  - Architettura a variabili (Custom Properties CSS).
  - Design premium basato su **Glassmorphism** (sfondi traslucidi, mix di ombre morbide e gradienti complessi).
  - Design system indipendente, senza framework pesanti esterni (no Bootstrap, no Tailwind).
- **Vanilla JavaScript (ES6+):** 
  - Logiche di rendering del calendario completamente custom.
  - Gestione dinamica degli stati, degli eventi e della UI basata sul ruolo attivo.
- **Librerie Esterne (Solo Assets):**
  - Font Typography: **Google Fonts (Inter)**, scelto per massima leggibilità.
  - Iconografia: **FontAwesome** (tramite CDN).

---

## 🌱 Fertile Team Practices

Crediamo che il modo in cui costruiamo il software sia importante tanto quanto l'output finale. Come team, abbracciamo queste pratiche (le *Fertile Practices*) per mantenere il nostro "terreno di sviluppo" sano, collaborativo ed eticamente consapevole.

### 1. Minimalismo Tecnologico & Indipendenza
- Aggiungi dipendenze (`npm`, framework, librerie) **solo** quando il valore supera ampiamente il costo cognitivo e di manutenzione. 
- Manteniamo il pieno controllo di ciò che scriviamo: meno "magie" nascoste, più comprensione strutturale del web (DOM, CSSOM).

### 2. Design Centrico ed Empatico
- Il design non è un abbellimento finale, ma il fulcro dell'esperienza. Curiamo ogni pixel.
- Garantiamo che l'interazione sia *ergonomica*, riducendo lo stress visivo (supporto dark mode integrato nei gradienti scuri, contrasti testati).

### 3. Codice come "Atto di Comunicazione"
- Scrivi codice per *chi lo leggerà domani* (spesso tu stesso).
- Usa commenti per spiegare *il perché* (le intenzioni de decisioni), non *il cosa* (il codice lo dice già).
- Nomina le classi CSS in modo descrittivo, raggruppale in macro-categorie (Layout, Utility, Componenti).

### 4. Rispetto dell'Attenzione e del Tempo
- Nessun *Illusion of Urgency* (cit. Time Anxiety). Non forziamo update frettolosi che rompano la build.
- Le revisioni (Code Review) sono scambi di vedute educativi e costruttivi, non tribunali. "Let Them Theory" applicata allo stile di codifica: lascia lo spazio per scelte personali finché non infrangono i principi base d'architettura.

### 5. Crescita Incrementale "1%"
- L'approccio per i futuri aggiornamenti (es: integrazione backend) seguirà la filosofia dei piccoli passi (James Clear): "Tiny Changes, Remarkable Results". Committiamo feature singole, complete e ben testate localmente prima di unire i rami.

---

## 🛠️ Come avviare il progetto localmente

Non è necessario Node.js o pacchetti complessi!

1. Clona la repo
   ```bash
   git clone https://github.com/amerigodot/shared-calendar-dashboard.git
   cd shared-calendar-dashboard
   ```

2. Apri il file direttamente nel browser
   Il modo più semplice per vedere le modifiche è aprire direttamente l'HTML nel browser:
   - Su Mac puoi fare doppio clic sul file `index.html` nel Finder, o da terminale:
   ```bash
   open index.html
   ```

3. (Opzionale ma raccomandato) Live Server
   Per un'esperienza di sviluppo ottimale (dove la pagina si aggiorna ad ogni tuo salvataggio), ti raccomandiamo l'uso di un server locale o estensioni come "Live Server" per VSCode, oppure da riga di comando:
   ```bash
   python3 -m http.server 8000
   ```
   E naviga su `http://localhost:8000`

Buon lavoro e felice codifica! 💻✨
