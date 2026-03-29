document.addEventListener('DOMContentLoaded', () => {
    const tablesGrid = document.getElementById('tables-grid');
    const resDate = document.getElementById('res-date');
    const resTime = document.getElementById('res-time');
    const bookingForm = document.getElementById('reservation-form');
    const summaryTable = document.getElementById('summary-table');
    const summaryTime = document.getElementById('summary-time');
    const confirmBtn = document.getElementById('confirm-booking');
    const successModal = document.getElementById('success-modal');

    // State
    let selectedTable = null;
    let reservations = JSON.parse(localStorage.getItem('cafe_flynn_reservations')) || [];

    // Table Data
    const tables = [
        { id: 1, cap: 2, type: 'Window' },
        { id: 2, cap: 2, type: 'Window' },
        { id: 3, cap: 4, type: 'Center' },
        { id: 4, cap: 4, type: 'Center' },
        { id: 5, cap: 6, type: 'Booth' },
        { id: 6, cap: 6, type: 'Booth' },
        { id: 7, cap: 2, type: 'Corner' },
        { id: 8, cap: 4, type: 'Center' },
        { id: 9, cap: 2, type: 'Corner' }
    ];

    // Initialize Date Input
    const today = new Date().toISOString().split('T')[0];
    resDate.setAttribute('min', today);
    resDate.value = today;

    // Time Slots
    const timeSlots = [
        "08:00 AM", "09:30 AM", "11:00 AM", "12:30 PM", 
        "02:00 PM", "03:30 PM", "05:00 PM", "06:30 PM", 
        "08:00 PM", "09:30 PM"
    ];

    function populateTimeSlots() {
        resTime.innerHTML = '<option value="" disabled selected>Select Time</option>';
        timeSlots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot;
            option.textContent = slot;
            resTime.appendChild(option);
        });
        resTime.disabled = false;
    }

    populateTimeSlots();

    // Render Tables
    function renderTables() {
        tablesGrid.innerHTML = '';
        const dateValue = resDate.value;
        const timeValue = resTime.value;

        tables.forEach(table => {
            const isReserved = reservations.some(res => 
                res.date === dateValue && 
                res.time === timeValue && 
                res.tableId === table.id
            );

            const tableEl = document.createElement('div');
            tableEl.className = `table-node ${isReserved ? 'reserved' : ''}`;
            if (selectedTable && selectedTable.id === table.id) {
                tableEl.classList.add('selected');
            }

            // Generate seat dots
            let dotsHtml = '';
            for (let i = 0; i < table.cap; i++) {
                dotsHtml += `<span class="seat-dot"></span>`;
            }

            tableEl.innerHTML = `
                <div class="table-type-tag">${table.type}</div>
                <div class="table-design-wrapper">
                    <span class="table-id">${table.id}</span>
                    <div class="table-seats-minimal">
                        ${dotsHtml}
                    </div>
                </div>
                <span class="table-cap-label">${table.cap} SEATS</span>
            `;

            if (!isReserved) {
                tableEl.addEventListener('click', () => {
                    selectTable(table);
                });
            }

            tablesGrid.appendChild(tableEl);
        });
    }

    function selectTable(table) {
        selectedTable = table;
        summaryTable.textContent = `Table ${table.id} (${table.type})`;
        updateConfirmState();
        renderTables();
    }

    function updateConfirmState() {
        if (selectedTable && resDate.value && resTime.value) {
            confirmBtn.disabled = false;
            summaryTime.textContent = `${resDate.value} at ${resTime.value}`;
        } else {
            confirmBtn.disabled = true;
        }
    }

    // Event Listeners
    resDate.addEventListener('change', () => {
        selectedTable = null;
        summaryTable.textContent = 'None Selected';
        renderTables();
        updateConfirmState();
    });

    resTime.addEventListener('change', () => {
        selectedTable = null;
        summaryTable.textContent = 'None Selected';
        renderTables();
        updateConfirmState();
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newReservation = {
            id: Date.now(),
            tableId: selectedTable.id,
            date: resDate.value,
            time: resTime.value,
            guests: document.getElementById('res-guests').value,
            name: document.getElementById('res-name').value,
            phone: document.getElementById('res-phone').value,
            email: document.getElementById('res-email').value
        };

        // Server-side side simulation check
        const isDoubleBooked = reservations.some(res => 
            res.date === newReservation.date && 
            res.time === newReservation.time && 
            res.tableId === newReservation.tableId
        );

        if (isDoubleBooked) {
            alert("Sorry, this table was just reserved by someone else. Please choose another table or time.");
            renderTables();
            return;
        }

        // Save Reservation
        reservations.push(newReservation);
        localStorage.setItem('cafe_flynn_reservations', JSON.stringify(reservations));

        // Show Success
        document.getElementById('conf-table').textContent = selectedTable.id;
        document.getElementById('conf-date').textContent = resDate.value;
        document.getElementById('conf-time').textContent = resTime.value;
        
        successModal.classList.add('active');
    });

    // Initial Render
    renderTables();
});
