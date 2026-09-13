document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // Initial State & Epistemic Seed Data
    // -------------------------------------------------------------
    const date = new Date();
    let currentMonth = date.getMonth(); // 0-indexed
    let currentYear = date.getFullYear();
    let currentRole = 'admin'; // 'admin' | 'visitor'
    let currentFilter = 'all'; // 'all' | 'confirmed' | 'tbd' | 'rescheduled'
    let searchQuery = '';

    // Helper to format ISO date YYYY-MM-DD
    function toISODate(y, m, d) {
        return `${y}-${m.toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`;
    }

    const curMonthStr = (currentMonth + 1).toString().padStart(2, '0');

    // Epistemic Events
    let events = [
        {
            id: 'ev-1',
            title: 'Semiotica dei Media & Agency',
            date: toISODate(currentYear, currentMonth + 1, 5),
            time: '09:30',
            duration: '2h',
            status: 'confirmed',
            tbdDeadline: '',
            rescheduledFrom: null,
            color: 'primary'
        },
        {
            id: 'ev-2',
            title: 'Ergonomia Cognitiva & HCD',
            date: toISODate(currentYear, currentMonth + 1, 11),
            time: '11:00',
            duration: '2h',
            status: 'tbd',
            tbdDeadline: 'Conferma aula garantita entro Mercoledì 9 ore 18:00',
            rescheduledFrom: null,
            color: 'warning'
        },
        {
            id: 'ev-3',
            title: 'Hacking del Sé & Sovranità Digitale',
            date: toISODate(currentYear, currentMonth + 1, 18),
            time: '14:30',
            duration: '3h',
            status: 'rescheduled',
            tbdDeadline: '',
            rescheduledFrom: {
                date: toISODate(currentYear, currentMonth + 1, 15),
                time: '10:00',
                reason: 'Spostata per concomitanza sessione di laurea'
            },
            color: 'purple'
        },
        {
            id: 'ev-4',
            title: 'Crittografia & Protocolli P2P',
            date: toISODate(currentYear, currentMonth + 1, 24),
            time: '10:00',
            duration: '2h',
            status: 'confirmed',
            tbdDeadline: '',
            rescheduledFrom: null,
            color: 'success'
        },
        {
            id: 'ev-5',
            title: 'Workshop: De-costruzione dell\'Urgenza',
            date: toISODate(currentYear, currentMonth + 1, 28),
            time: '16:00',
            duration: '2h',
            status: 'tbd',
            tbdDeadline: 'In attesa di disponibilità relatore esterno (entro il 25)',
            rescheduledFrom: null,
            color: 'warning'
        }
    ];

    // Registro Mutazioni (Audit Trail)
    let changelog = [
        {
            id: 'ch-1',
            title: 'Riprogrammazione Lezione',
            type: 'reschedule',
            timestamp: 'Ieri, 16:45',
            description: 'Hacking del Sé spostata dal 15 al 18 del mese (nuovo orario: 14:30).'
        },
        {
            id: 'ch-2',
            title: 'Nuovo Slot TBD con Scadenza Certa',
            type: 'tbd',
            timestamp: '2 giorni fa, 11:20',
            description: 'Ergonomia Cognitiva inserita come TBD. TTL di certezza: 9 del mese ore 18:00.'
        },
        {
            id: 'ch-3',
            title: 'Conferma Definitiva Orario',
            type: 'confirmed',
            timestamp: '3 giorni fa, 09:15',
            description: 'Semiotica dei Media confermata per il 5 del mese in Aula Magna.'
        }
    ];

    // -------------------------------------------------------------
    // DOM Elements
    // -------------------------------------------------------------
    const calendarDays = document.getElementById('calendar-days');
    const monthYearText = document.getElementById('current-month-year');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const todayBtn = document.getElementById('btn-today');
    
    // Roles & Indicators
    const roleRadios = document.getElementsByName('role');
    const roleDescription = document.getElementById('role-description');
    const rolePill = document.getElementById('current-role-badge');
    const avatarIcon = document.getElementById('avatar-icon');
    
    // Modals
    const eventModal = document.getElementById('event-modal');
    const detailModal = document.getElementById('detail-modal');
    const subscribeModal = document.getElementById('subscribe-modal');
    const changelogDrawerOverlay = document.getElementById('changelog-drawer-overlay');
    const closeBtns = document.querySelectorAll('.close-modal');
    const closeDrawerBtn = document.getElementById('close-drawer');
    const toast = document.getElementById('toast');

    // Admin Event Form Elements
    const eventForm = document.getElementById('event-form');
    const btnAddEvent = document.getElementById('btn-add-event');
    const btnSaveEvent = document.getElementById('btn-save-event');
    const btnDeleteEvent = document.getElementById('btn-delete-event');
    const modalTitle = document.getElementById('modal-title');
    const inputId = document.getElementById('event-id');
    const inputDate = document.getElementById('event-date');
    const inputTitle = document.getElementById('event-title');
    const inputTime = document.getElementById('event-time');
    const inputDuration = document.getElementById('event-duration');
    const groupTbdDetails = document.getElementById('group-tbd-details');
    const inputTbdDeadline = document.getElementById('event-tbd-deadline');
    const groupRescheduleDetails = document.getElementById('group-reschedule-details');
    const inputPreviousDate = document.getElementById('event-previous-date');
    const inputPreviousTime = document.getElementById('event-previous-time');

    // Visitor Detail Elements
    const detailTitle = document.getElementById('detail-title');
    const detailBadgeStatus = document.getElementById('detail-badge-status');
    const detailDateTime = document.getElementById('detail-date-time');
    const detailBoxTitle = document.getElementById('detail-box-title');
    const detailBoxDesc = document.getElementById('detail-box-desc');
    const detailTtlBox = document.getElementById('detail-ttl-box');
    const detailTtlText = document.getElementById('detail-ttl-text');
    const detailGhostBox = document.getElementById('detail-ghost-box');
    const detailPreviousSlotText = document.getElementById('detail-previous-slot-text');

    // Navigation & Subscription Buttons
    const navChangelog = document.getElementById('nav-changelog');
    const btnQuickChangelog = document.getElementById('btn-quick-changelog');
    const navSubscribe = document.getElementById('nav-subscribe');
    const btnOpenSubscribe = document.getElementById('btn-open-subscribe');
    const changelogCountBadge = document.getElementById('changelog-count');
    const badgeMutations = document.getElementById('badge-mutations');
    const changelogList = document.getElementById('changelog-list');

    // Search & Filter
    const searchInput = document.getElementById('search-input');
    const filterChips = document.querySelectorAll('.filter-chips .chip');

    // Copy and Notification actions
    const btnCopyWebcal = document.getElementById('btn-copy-webcal');
    const btnCopyRss = document.getElementById('btn-copy-rss');
    const btnEnableLocalNotif = document.getElementById('btn-enable-local-notif');
    const localNotifStatus = document.getElementById('local-notif-status');

    // Italian Month Names
    const months = [
        "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
        "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
    ];

    // -------------------------------------------------------------
    // Toast Helper
    // -------------------------------------------------------------
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2600);
    }

    // -------------------------------------------------------------
    // Core Calendar Rendering
    // -------------------------------------------------------------
    function renderCalendar() {
        calendarDays.innerHTML = '';
        
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
        
        // Monday as first day of week (0=Sunday becomes 6, 1=Monday becomes 0)
        let startingDay = firstDay === 0 ? 6 : firstDay - 1;

        monthYearText.textContent = `${months[currentMonth]} ${currentYear}`;

        // Render previous month overflow
        for (let i = startingDay; i > 0; i--) {
            const dayNum = prevMonthLastDay - i + 1;
            const cellDate = createDateString(currentYear, currentMonth, dayNum);
            calendarDays.appendChild(createDayCell(dayNum, cellDate, ['prev-month']));
        }

        // Render current month days
        const now = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const isToday = i === now.getDate() && currentMonth === now.getMonth() && currentYear === now.getFullYear();
            const cellDate = createDateString(currentYear, currentMonth + 1, i);
            const classes = isToday ? ['today'] : [];
            calendarDays.appendChild(createDayCell(i, cellDate, classes));
        }

        // Render next month overflow (35 or 42 grid total)
        const totalSlotsFilled = startingDay + daysInMonth;
        const totalGridSlots = totalSlotsFilled > 35 ? 42 : 35;
        const nextDays = totalGridSlots - totalSlotsFilled;

        for (let i = 1; i <= nextDays; i++) {
            const cellDate = createDateString(currentYear, currentMonth + 2, i);
            calendarDays.appendChild(createDayCell(i, cellDate, ['next-month']));
        }
    }

    function createDateString(year, month, day) {
        let m = month;
        let y = year;
        if (m < 1) { m = 12; y--; }
        if (m > 12) { m = 1; y++; }
        return `${y}-${m.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    }

    function createDayCell(dayNumber, cellDate, extraClasses = []) {
        const cell = document.createElement('div');
        cell.classList.add('day-cell', ...extraClasses);
        cell.dataset.date = cellDate;

        // Day Header
        const header = document.createElement('div');
        header.classList.add('day-header');

        const daySpan = document.createElement('span');
        daySpan.classList.add('day-number');
        daySpan.textContent = dayNumber;
        header.appendChild(daySpan);

        cell.appendChild(header);

        // 1. Ghost Slots (Traccia fossile delle lezioni spostate via da questo giorno)
        const ghostEvents = events.filter(e => e.rescheduledFrom && e.rescheduledFrom.date === cellDate);
        ghostEvents.forEach(ghost => {
            const ghostPill = document.createElement('div');
            ghostPill.classList.add('ghost-pill');
            ghostPill.innerHTML = `<i class="fa-solid fa-ghost"></i> <span>Spostata: ${ghost.title} &rarr; ${ghost.date}</span>`;
            ghostPill.title = `Questa lezione era prevista qui, ma è stata spostata al ${ghost.date} alle ${ghost.time}`;
            
            ghostPill.addEventListener('click', (e) => {
                e.stopPropagation();
                openDetailModal(ghost);
            });
            cell.appendChild(ghostPill);
        });

        // 2. Active Events for this day
        let dayEvents = events.filter(e => e.date === cellDate);

        // Apply Search Filter
        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            dayEvents = dayEvents.filter(e => e.title.toLowerCase().includes(q));
        }

        // Apply Epistemic Status Filter
        if (currentFilter !== 'all') {
            dayEvents = dayEvents.filter(e => e.status === currentFilter);
        }

        // Sort by time
        dayEvents.sort((a, b) => a.time.localeCompare(b.time)).forEach(ev => {
            const pill = document.createElement('div');
            pill.classList.add('event-pill', `bg-${ev.color}`, `status-${ev.status}`);
            pill.dataset.id = ev.id;

            // Epistemic Icon
            let statusIcon = '';
            if (ev.status === 'confirmed') {
                statusIcon = '<i class="fa-solid fa-circle-check"></i>';
            } else if (ev.status === 'tbd') {
                statusIcon = '<i class="fa-solid fa-hourglass-half"></i>';
            } else if (ev.status === 'rescheduled') {
                statusIcon = '<i class="fa-solid fa-arrows-split-up-and-left"></i>';
            }

            pill.innerHTML = `
                ${statusIcon}
                <span class="event-pill-time">${ev.time}</span>
                <span class="event-pill-title">${ev.title}</span>
            `;

            pill.addEventListener('click', (e) => {
                e.stopPropagation();
                if (currentRole === 'admin') {
                    openEventModal(ev);
                } else {
                    openDetailModal(ev);
                }
            });

            cell.appendChild(pill);
        });

        // Cell Click (Admin: Aggiungi Lezione / Visitatore: Nessuna azione ansiogena)
        cell.addEventListener('click', () => {
            if (currentRole === 'admin') {
                openEventModal({ date: cellDate });
            }
        });

        return cell;
    }

    // -------------------------------------------------------------
    // Epistemic Details Modal (Visitor Read-Only & Reassurance)
    // -------------------------------------------------------------
    function openDetailModal(ev) {
        detailTitle.textContent = ev.title;
        detailDateTime.textContent = `${ev.date} — Ore ${ev.time} (${ev.duration || '2h'})`;

        // Format Badge & Reassuring Text based on Epistemic Status
        if (ev.status === 'confirmed') {
            detailBadgeStatus.textContent = 'Confermato al 100%';
            detailBadgeStatus.style.background = 'rgba(16, 185, 129, 0.2)';
            detailBadgeStatus.style.color = '#34d399';
            detailBadgeStatus.style.border = '1px solid #10b981';

            detailBoxTitle.textContent = 'Orario e Sede Certificati';
            detailBoxDesc.textContent = 'Questa lezione è confermata in presenza/online senza variazioni pendenti. Puoi considerarla parte stabile del tuo flusso temporale.';
            detailTtlBox.classList.add('hidden');
        } else if (ev.status === 'tbd') {
            detailBadgeStatus.textContent = 'In Definizione (TBD con Garanzia)';
            detailBadgeStatus.style.background = 'rgba(245, 158, 11, 0.2)';
            detailBadgeStatus.style.color = '#fbbf24';
            detailBadgeStatus.style.border = '1px dashed #f59e0b';

            detailBoxTitle.textContent = 'Patto di Certezza Temporale';
            detailBoxDesc.textContent = 'La lezione è prevista ma stiamo definendo l\'aula o il coordinamento con il docente. Non occorre ricaricare la pagina o controllare continuamente.';
            
            detailTtlBox.classList.remove('hidden');
            detailTtlText.textContent = ev.tbdDeadline || 'Certezza garantita entro 48h dall\'inizio';
        } else if (ev.status === 'rescheduled') {
            detailBadgeStatus.textContent = 'Lezione Riprogrammata';
            detailBadgeStatus.style.background = 'rgba(139, 92, 246, 0.2)';
            detailBadgeStatus.style.color = '#c084fc';
            detailBadgeStatus.style.border = '1px solid #8b5cf6';

            detailBoxTitle.textContent = 'Mutazione d\'Orario Tracciata';
            detailBoxDesc.textContent = 'Questa lezione ha subito uno spostamento. La cronologia della variazione è pubblica e consultabile nel Registro Mutazioni.';
            detailTtlBox.classList.add('hidden');
        }

        // Ghost slot reference
        if (ev.rescheduledFrom) {
            detailGhostBox.classList.remove('hidden');
            detailPreviousSlotText.textContent = `${ev.rescheduledFrom.date} alle ore ${ev.rescheduledFrom.time || ''} (${ev.rescheduledFrom.reason || 'Variazione programma'})`;
        } else {
            detailGhostBox.classList.add('hidden');
        }

        detailModal.classList.add('active');
    }

    // -------------------------------------------------------------
    // Admin Event Modal Logic
    // -------------------------------------------------------------
    function openEventModal(data = {}) {
        resetEventForm();
        if (data.id) {
            // Edit Mode
            modalTitle.textContent = "Modifica Lezione";
            inputId.value = data.id;
            inputDate.value = data.date;
            inputTitle.value = data.title;
            inputTime.value = data.time;
            inputDuration.value = data.duration || '2h';
            
            // Set radio status
            const statusRadio = document.querySelector(`input[name="event-status"][value="${data.status}"]`);
            if (statusRadio) {
                statusRadio.checked = true;
                handleStatusChange(data.status);
            }

            if (data.status === 'tbd') {
                inputTbdDeadline.value = data.tbdDeadline || '';
            } else if (data.status === 'rescheduled' && data.rescheduledFrom) {
                inputPreviousDate.value = data.rescheduledFrom.date || '';
                inputPreviousTime.value = data.rescheduledFrom.time || '';
            }

            const colorRadio = document.getElementById(`color-${data.color}`);
            if (colorRadio) colorRadio.checked = true;

            btnDeleteEvent.classList.remove('hidden');
        } else {
            // Add Mode
            modalTitle.textContent = "Nuova Lezione / Evento";
            inputDate.value = data.date || toISODate(currentYear, currentMonth + 1, date.getDate());
            
            // Default time to 10:00
            inputTime.value = '10:00';
            document.querySelector('input[name="event-status"][value="confirmed"]').checked = true;
            handleStatusChange('confirmed');
            document.getElementById('color-primary').checked = true;
        }

        eventModal.classList.add('active');
    }

    function resetEventForm() {
        inputId.value = '';
        inputDate.value = '';
        inputTitle.value = '';
        inputTime.value = '';
        inputDuration.value = '2h';
        inputTbdDeadline.value = '';
        inputPreviousDate.value = '';
        inputPreviousTime.value = '';
        groupTbdDetails.classList.add('hidden');
        groupRescheduleDetails.classList.add('hidden');
        btnDeleteEvent.classList.add('hidden');
    }

    function handleStatusChange(status) {
        if (status === 'tbd') {
            groupTbdDetails.classList.remove('hidden');
            groupRescheduleDetails.classList.add('hidden');
        } else if (status === 'rescheduled') {
            groupRescheduleDetails.classList.remove('hidden');
            groupTbdDetails.classList.add('hidden');
        } else {
            groupTbdDetails.classList.add('hidden');
            groupRescheduleDetails.classList.add('hidden');
        }
    }

    // Status Radio change listener
    document.querySelectorAll('input[name="event-status"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            handleStatusChange(e.target.value);
        });
    });

    // Save Event & Log Diff
    function saveEvent(e) {
        e.preventDefault();
        if (currentRole !== 'admin') return;

        const id = inputId.value;
        const status = document.querySelector('input[name="event-status"]:checked').value;
        const color = document.querySelector('input[name="event-color"]:checked').value;

        let rescheduledFrom = null;
        if (status === 'rescheduled' && inputPreviousDate.value) {
            rescheduledFrom = {
                date: inputPreviousDate.value,
                time: inputPreviousTime.value || '10:00',
                reason: 'Variazione oraria decisa dal docente'
            };
        }

        const eventData = {
            id: id || `ev-${Date.now()}`,
            title: inputTitle.value,
            date: inputDate.value,
            time: inputTime.value,
            duration: inputDuration.value,
            status: status,
            tbdDeadline: status === 'tbd' ? inputTbdDeadline.value : '',
            rescheduledFrom: rescheduledFrom,
            color: color
        };

        if (id) {
            // Updating existing event
            const idx = events.findIndex(ev => ev.id === id);
            const oldEv = events[idx];
            events[idx] = eventData;

            // If time or status changed, log to changelog
            let diffDesc = `Modifica a "${eventData.title}"`;
            if (oldEv.date !== eventData.date || oldEv.time !== eventData.time) {
                diffDesc = `Spostata da ${oldEv.date} (${oldEv.time}) a ${eventData.date} (${eventData.time}).`;
            } else if (oldEv.status !== eventData.status) {
                diffDesc = `Statuto modificato da ${oldEv.status} a ${eventData.status}.`;
            }

            addChangelogEntry({
                title: 'Aggiornamento Lezione',
                type: status === 'rescheduled' ? 'reschedule' : (status === 'tbd' ? 'tbd' : 'confirmed'),
                description: diffDesc
            });
        } else {
            // New event
            events.push(eventData);
            addChangelogEntry({
                title: 'Nuova Lezione Inserita',
                type: status,
                description: `Aggiunta "${eventData.title}" per il ${eventData.date} alle ${eventData.time} [${status.toUpperCase()}].`
            });
        }

        closeAllModals();
        renderCalendar();
        showToast('Lezione salvata e diff registrato nel Changelog!');
    }

    // Delete Event
    function deleteEvent(e) {
        e.preventDefault();
        if (currentRole !== 'admin') return;

        const id = inputId.value;
        if (id) {
            const ev = events.find(item => item.id === id);
            events = events.filter(item => item.id !== id);
            if (ev) {
                addChangelogEntry({
                    title: 'Lezione Annullata',
                    type: 'reschedule',
                    description: `Cancellata la lezione "${ev.title}" prevista per il ${ev.date}.`
                });
            }
            closeAllModals();
            renderCalendar();
            showToast('Lezione rimossa con traccia nel registro.');
        }
    }

    // -------------------------------------------------------------
    // Changelog Audit Trail Logic
    // -------------------------------------------------------------
    function addChangelogEntry(entry) {
        const newEntry = {
            id: `ch-${Date.now()}`,
            title: entry.title,
            type: entry.type,
            timestamp: 'Pochi istanti fa',
            description: entry.description
        };
        changelog.unshift(newEntry);
        updateChangelogUI();
    }

    function updateChangelogUI() {
        changelogCountBadge.textContent = changelog.length;
        badgeMutations.textContent = changelog.length;
        changelogList.innerHTML = '';

        changelog.forEach(item => {
            const div = document.createElement('div');
            div.classList.add('changelog-item', `type-${item.type}`);
            div.innerHTML = `
                <div class="changelog-time">
                    <span>${item.timestamp}</span>
                    <span>#${item.type}</span>
                </div>
                <div class="changelog-title">${item.title}</div>
                <div class="changelog-desc">${item.description}</div>
            `;
            changelogList.appendChild(div);
        });
    }

    // -------------------------------------------------------------
    // Sottoscrizione Calma & Privacy Native Actions
    // -------------------------------------------------------------
    btnCopyWebcal.addEventListener('click', () => {
        const url = 'webcal://calendiario.local/feed.ics';
        navigator.clipboard.writeText(url).then(() => {
            showToast('Link Webcal copiato! Incollalo nel tuo client calendario.');
        });
    });

    btnCopyRss.addEventListener('click', () => {
        const url = 'https://calendiario.local/diff.xml';
        navigator.clipboard.writeText(url).then(() => {
            showToast('Link Feed RSS variazioni copiato negli appunti.');
        });
    });

    btnEnableLocalNotif.addEventListener('click', () => {
        if (!("Notification" in window)) {
            showToast('Il tuo browser non supporta le notifiche locali.');
            return;
        }

        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                localNotifStatus.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#10b981"></i> Notifiche Locali Attive (Zero Server)';
                btnEnableLocalNotif.textContent = 'Notifiche Già Abilitate';
                btnEnableLocalNotif.disabled = true;
                btnEnableLocalNotif.style.opacity = '0.6';
                
                // Show calm test notification locally
                new Notification("Calendiario Condiviso", {
                    body: "Notifiche locali attive. Riceverai avvisi discreti solo in caso di cambio orario effettivo.",
                    icon: "https://ui-avatars.com/api/?name=Calm+Calendar&background=10b981&color=fff"
                });
                showToast('Notifiche locali di sistema abilitate con successo.');
            } else {
                showToast('Permesso notifiche negato o ignorato.');
            }
        });
    });

    // -------------------------------------------------------------
    // UI Interactions & Event Listeners
    // -------------------------------------------------------------
    function closeAllModals() {
        eventModal.classList.remove('active');
        detailModal.classList.remove('active');
        subscribeModal.classList.remove('active');
        changelogDrawerOverlay.classList.remove('active');
    }

    closeBtns.forEach(btn => btn.addEventListener('click', closeAllModals));
    closeDrawerBtn.addEventListener('click', closeAllModals);

    // Close on overlay click
    [eventModal, detailModal, subscribeModal, changelogDrawerOverlay].forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeAllModals();
        });
    });

    // Prev / Next Month Nav
    prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });

    todayBtn.addEventListener('click', () => {
        const now = new Date();
        currentMonth = now.getMonth();
        currentYear = now.getFullYear();
        renderCalendar();
    });

    btnAddEvent.addEventListener('click', () => openEventModal());
    btnSaveEvent.addEventListener('click', saveEvent);
    btnDeleteEvent.addEventListener('click', deleteEvent);

    // Open Subscription Modal
    navSubscribe.addEventListener('click', (e) => {
        e.preventDefault();
        subscribeModal.classList.add('active');
    });

    btnOpenSubscribe.addEventListener('click', () => {
        subscribeModal.classList.add('active');
    });

    // Open Changelog Drawer
    navChangelog.addEventListener('click', (e) => {
        e.preventDefault();
        changelogDrawerOverlay.classList.add('active');
    });

    btnQuickChangelog.addEventListener('click', () => {
        changelogDrawerOverlay.classList.add('active');
    });

    // Role Toggling Logic
    roleRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentRole = e.target.value;
            if (currentRole === 'visitor') {
                document.body.classList.add('visitor-mode');
                rolePill.textContent = 'Visita';
                rolePill.style.background = 'rgba(139, 92, 246, 0.3)';
                rolePill.style.color = '#c084fc';
                avatarIcon.innerHTML = '<i class="fa-solid fa-eye"></i>';
                avatarIcon.style.background = 'linear-gradient(135deg, #8b5cf6, #ec4899)';
                roleDescription.innerHTML = '<strong>Sola consultazione protetta:</strong> esplora gli orari certi, ispeziona i TBD garantiti e ricevi notifiche calme.';
                showToast('Passato a modalità Visitatore (Sola Lettura)');
            } else {
                document.body.classList.remove('visitor-mode');
                rolePill.textContent = 'Admin';
                rolePill.style.background = 'rgba(99, 102, 241, 0.3)';
                rolePill.style.color = '#a5b4fc';
                avatarIcon.innerHTML = '<i class="fa-solid fa-user-gear"></i>';
                avatarIcon.style.background = 'linear-gradient(135deg, #6366f1, #8b5cf6)';
                roleDescription.innerHTML = '<strong>Pieno controllo:</strong> pianifica lezioni, dichiara slot TBD con scadenze certe e gestisci le riprogrammazioni.';
                showToast('Passato a modalità Amministratore (Pieno Controllo)');
            }
            renderCalendar();
        });
    });

    // Search input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCalendar();
    });

    // Filter Chips
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.dataset.filter;
            renderCalendar();
        });
    });

    // Initial boot
    updateChangelogUI();
    renderCalendar();
});
