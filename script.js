document.addEventListener('DOMContentLoaded', () => {
    // State
    const date = new Date();
    let currentMonth = date.getMonth();
    let currentYear = date.getFullYear();
    let currentRole = 'admin'; // 'admin' or 'visitor'
    
    // Default Data
    let events = [
        { id: '1', title: 'Brainstorming Nuovi Prodotti', date: `${currentYear}-${(currentMonth+1).toString().padStart(2, '0')}-05`, time: '10:00', color: 'primary' },
        { id: '2', title: 'Pranzo Team', date: `${currentYear}-${(currentMonth+1).toString().padStart(2, '0')}-12`, time: '13:00', color: 'warning' },
        { id: '3', title: 'Presentazione Q3', date: `${currentYear}-${(currentMonth+1).toString().padStart(2, '0')}-20`, time: '15:30', color: 'danger' },
        { id: '4', title: 'Lancio Online', date: `${currentYear}-${(currentMonth+1).toString().padStart(2, '0')}-25`, time: '09:00', color: 'success' },
        { id: '5', title: 'Revisione Budget', date: `${currentYear}-${(currentMonth+1).toString().padStart(2, '0')}-28`, time: '11:00', color: 'purple' }
    ];

    // DOM Elements
    const calendarDays = document.getElementById('calendar-days');
    const monthYearText = document.getElementById('current-month-year');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    
    const roleRadios = document.getElementsByName('role');
    const roleDescription = document.getElementById('role-description');
    
    const btnAddEvent = document.getElementById('btn-add-event');
    const modal = document.getElementById('event-modal');
    const closeBtns = document.querySelectorAll('.close-modal');
    
    const eventForm = document.getElementById('event-form');
    const btnSaveEvent = document.getElementById('btn-save-event');
    const btnDeleteEvent = document.getElementById('btn-delete-event');
    const modalTitle = document.getElementById('modal-title');
    
    // Inputs
    const inputId = document.getElementById('event-id');
    const inputDate = document.getElementById('event-date');
    const inputTitle = document.getElementById('event-title');
    const inputTime = document.getElementById('event-time');

    // Months Array (Italian)
    const months = [
        "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
        "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
    ];

    // Core Calendar Logic
    function renderCalendar() {
        calendarDays.innerHTML = '';
        
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
        
        // Adjust for Monday start (0=Sunday becomes 7, so shift)
        let startingDay = firstDay === 0 ? 6 : firstDay - 1;

        monthYearText.innerHTML = `${months[currentMonth]} ${currentYear}`;

        // Previous month days
        for(let i = startingDay; i > 0; i--) {
            const dayNum = prevMonthLastDay - i + 1;
            const cellDate = createDateString(currentYear, currentMonth, dayNum); // month is previous
            calendarDays.appendChild(createDayCell(dayNum, cellDate, ['prev-month']));
        }

        // Current month days
        const today = new Date();
        for(let i = 1; i <= daysInMonth; i++) {
            const isToday = i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
            const cellDate = createDateString(currentYear, currentMonth + 1, i);
            const classes = isToday ? ['today'] : [];
            calendarDays.appendChild(createDayCell(i, cellDate, classes));
        }

        // Next month days to fill grid (assuming 5 rows max, 35 slots total, 42 max)
        const totalSlotsFilled = startingDay + daysInMonth;
        const totalGridSlots = totalSlotsFilled > 35 ? 42 : 35;
        const nextDays = totalGridSlots - totalSlotsFilled;

        for(let i = 1; i <= nextDays; i++) {
            const cellDate = createDateString(currentYear, currentMonth + 2, i);
            calendarDays.appendChild(createDayCell(i, cellDate, ['next-month']));
        }
    }

    function createDayCell(dayNumber, cellDate, extraClasses = []) {
        const cell = document.createElement('div');
        cell.classList.add('day-cell', ...extraClasses);
        cell.dataset.date = cellDate;

        const daySpan = document.createElement('span');
        daySpan.classList.add('day-number');
        daySpan.innerText = dayNumber;
        cell.appendChild(daySpan);

        // Find events for this date
        const dayEvents = events.filter(e => e.date === cellDate);
        
        dayEvents.sort((a,b) => a.time.localeCompare(b.time)).forEach(ev => {
            const pill = document.createElement('div');
            pill.classList.add('event-pill', `bg-${ev.color}`);
            pill.innerText = `${ev.time} ${ev.title}`;
            pill.dataset.id = ev.id;
            
            pill.addEventListener('click', (e) => {
                e.stopPropagation();
                if (currentRole === 'admin') {
                    openModal(ev);
                } else {
                    // Visitor view - maybe just a simple alert or toast in future
                    console.log('Visitor viewing event:', ev.title);
                }
            });
            
            cell.appendChild(pill);
        });

        // Clicking empty space on the cell opens Add Event modal
        cell.addEventListener('click', () => {
            if (currentRole === 'admin') {
                openModal({ date: cellDate });
            }
        });

        return cell;
    }

    function createDateString(year, month, day) {
        // Handle overflow/underflow internally if needed, but simple string formatting is enough here since we pass correct values mostly.
        // Quick normalize for previous/next months logic used above:
        let m = month;
        let y = year;
        if(m < 1) { m = 12; y--; }
        if(m > 12) { m = 1; y++; }
        
        return `${y}-${m.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    }

    // Modal & Event Logic
    function openModal(data = {}) {
        resetForm();
        if(data.id) {
            // Edit Mode
            modalTitle.innerText = "Modifica Evento";
            inputId.value = data.id;
            inputDate.value = data.date;
            inputTitle.value = data.title;
            inputTime.value = data.time;
            document.getElementById(`color-${data.color}`).checked = true;
            btnDeleteEvent.classList.remove('hidden');
        } else {
            // Add Mode
            modalTitle.innerText = "Aggiungi Evento";
            inputDate.value = data.date || createDateString(currentYear, currentMonth + 1, date.getDate());
            // Default time to next hour
            const d = new Date();
            d.setHours(d.getHours() + 1);
            d.setMinutes(0);
            inputTime.value = `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
        }
        
        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
    }

    function resetForm() {
        inputId.value = '';
        inputDate.value = '';
        inputTitle.value = '';
        inputTime.value = '';
        document.getElementById('color-primary').checked = true;
        btnDeleteEvent.classList.add('hidden');
    }

    function saveEvent(e) {
        e.preventDefault();
        if(currentRole !== 'admin') return;

        const id = inputId.value;
        const colorInput = document.querySelector('input[name="event-color"]:checked');
        
        const newEvent = {
            id: id || Date.now().toString(),
            title: inputTitle.value,
            date: inputDate.value,
            time: inputTime.value,
            color: colorInput ? colorInput.value : 'primary'
        };

        if(id) {
            const index = events.findIndex(ev => ev.id === id);
            events[index] = newEvent;
        } else {
            events.push(newEvent);
        }

        closeModal();
        renderCalendar();
    }

    function deleteEvent(e) {
        e.preventDefault();
        if(currentRole !== 'admin') return;
        
        const id = inputId.value;
        if(id) {
            events = events.filter(ev => ev.id !== id);
            closeModal();
            renderCalendar();
        }
    }

    // Event Listeners
    prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if(currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if(currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });

    btnAddEvent.addEventListener('click', () => openModal());
    closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if(e.target === modal) closeModal();
    });

    btnSaveEvent.addEventListener('click', saveEvent);
    btnDeleteEvent.addEventListener('click', deleteEvent);

    // Role Toggling Logic
    roleRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentRole = e.target.value;
            if(currentRole === 'visitor') {
                document.body.classList.add('visitor-mode');
                roleDescription.innerText = "Sola lettura: puoi visualizzare gli eventi, ma non modificarli.";
            } else {
                document.body.classList.remove('visitor-mode');
                roleDescription.innerText = "Accesso completo: puoi aggiungere, modificare ed eliminare eventi.";
            }
        });
    });

    // Initial render
    renderCalendar();
});
