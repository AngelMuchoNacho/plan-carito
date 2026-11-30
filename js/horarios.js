/**
 * Plan de Carito — Módulo de Horarios, Recordatorios y Calendario (horarios.js)
 * Permite personalizar los horarios de comidas y descargar un archivo .ics recurrente con alarmas.
 */

const Horarios = {
    STORAGE_KEY: 'dieta_blanda_horarios_v1',

    DEFAULT_SCHEDULE: [
        { id: 'h_desayuno', label: 'Desayuno', icon: '🌅', time: '09:30', durationMin: 30, note: 'Huevos revueltos, pan tostado y manzana cocida' },
        { id: 'h_colacion1', label: 'Colación Matutina', icon: '🍎', time: '12:30', durationMin: 20, note: 'Compota de manzana o gelatina + té tibio' },
        { id: 'h_comida', label: 'Comida', icon: '🍲', time: '15:00', durationMin: 45, note: 'Caldo con pollo deshebrado o pescado al vapor' },
        { id: 'h_colacion2', label: 'Colación Vespertina', icon: '🍵', time: '18:00', durationMin: 20, note: 'Galletas María/saladas con té de manzanilla' },
        { id: 'h_cena', label: 'Cena Ligera', icon: '🌙', time: '21:00', durationMin: 30, note: 'Sopa de arroz caldosa o puré con huevo cocido' }
    ],

    schedule: [],

    init() {
        this.loadSchedule();
        this.renderScheduleList();
    },

    loadSchedule() {
        this.schedule = Storage.get(this.STORAGE_KEY, JSON.parse(JSON.stringify(this.DEFAULT_SCHEDULE)));
    },

    saveSchedule() {
        Storage.set(this.STORAGE_KEY, this.schedule);
    },

    resetDefaults() {
        if (!confirm('¿Deseas restaurar los horarios sugeridos por defecto?')) return;
        this.schedule = JSON.parse(JSON.stringify(this.DEFAULT_SCHEDULE));
        this.saveSchedule();
        this.renderScheduleList();
        App.showToast('Horarios restaurados por defecto', '↺');
    },

    updateTime(id, newTime) {
        const item = this.schedule.find(s => s.id === id);
        if (item) {
            item.time = newTime;
            this.saveSchedule();
            App.showToast(`Horario de ${item.label} actualizado: ${newTime}`, '⏰');
        }
    },

    renderScheduleList() {
        const container = document.getElementById('schedule-list-container');
        if (!container) return;

        container.innerHTML = this.schedule.map(item => `
            <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-sage-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-3.5">
                    <div class="w-11 h-11 rounded-2xl bg-sage-50 border border-sage-200/70 flex items-center justify-center text-2xl shrink-0">
                        ${item.icon}
                    </div>
                    <div>
                        <h4 class="text-base font-bold text-slate-900">${item.label}</h4>
                        <p class="text-xs text-slate-500">${item.note}</p>
                    </div>
                </div>

                <div class="flex items-center gap-2 self-end sm:self-center">
                    <label class="text-xs font-semibold text-slate-500">Hora:</label>
                    <input type="time" value="${item.time}"
                        onchange="Horarios.updateTime('${item.id}', this.value)"
                        class="bg-sage-50 border border-sage-200 rounded-xl px-3 py-1.5 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-sage-500 cursor-pointer">
                </div>
            </div>
        `).join('');
    },

    /**
     * Genera dinámicamente un archivo .ics estándar RFC 5545 con repetición diaria y alarmas
     */
    downloadIcsCalendar() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');

        const year = now.getFullYear();
        const month = pad(now.getMonth() + 1);
        const day = pad(now.getDate());

        const dtStamp = `${year}${month}${day}T${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}Z`;

        let ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Plan de Carito//Dieta Blanda 5 Comidas//ES',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'X-WR-CALNAME:Plan de Comidas de Carito',
            'X-WR-TIMEZONE:America/Mexico_City'
        ];

        this.schedule.forEach((item, idx) => {
            const [hours, minutes] = item.time.split(':');
            const startHour = pad(parseInt(hours, 10));
            const startMin = pad(parseInt(minutes, 10));

            // Duración calculada
            const endD = new Date(year, now.getMonth(), now.getDate(), parseInt(hours, 10), parseInt(minutes, 10) + item.durationMin);
            const endHour = pad(endD.getHours());
            const endMin = pad(endD.getMinutes());

            const dtStart = `${year}${month}${day}T${startHour}${startMin}00`;
            const dtEnd = `${year}${month}${day}T${endHour}${endMin}00`;
            const uid = `carito_${item.id}_${Date.now()}@plancarito.app`;

            ics.push(
                'BEGIN:VEVENT',
                `UID:${uid}`,
                `DTSTAMP:${dtStamp}`,
                `DTSTART:${dtStart}`,
                `DTEND:${dtEnd}`,
                `RRULE:FREQ=DAILY`,
                `SUMMARY:${item.icon} ${item.label} (Dieta Blanda)`,
                `DESCRIPTION:Hora de tu ${item.label}. Recuerda comer tranquila, porciones pequeñas y masticar lento.\\nSugerencia: ${item.note}`,
                'STATUS:CONFIRMED',
                // Alarma 10 minutos antes
                'BEGIN:VALARM',
                'TRIGGER:-PT10M',
                'ACTION:DISPLAY',
                `DESCRIPTION:Recordatorio: En 10 minutos es tu ${item.label}`,
                'END:VALARM',
                'END:VEVENT'
            );
        });

        ics.push('END:VCALENDAR');

        const icsString = ics.join('\r\n');
        const blob = new Blob([icsString], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'horarios_comidas_carito.ics';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        App.showToast('Archivo .ics descargado para tu calendario', '📅');
    }
};

window.Horarios = Horarios;
