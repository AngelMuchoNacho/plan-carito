/**
 * Plan de Carito — Módulo de Apariencia y Saludo Hero (temas.js)
 * Aplica Jardín Sereno como tema principal (con opción de volver al estilo
 * clásico desde Ajustes) y renderiza el saludo contextual del día.
 */

const Temas = {
    STORAGE_KEY: 'tema_visual',
    currentTheme: 'jardin',

    LISTA: [
        {
            id: 'jardin',
            nombre: 'Jardín Sereno',
            desc: 'Suave, orgánico y profundo',
            themeColor: '#3f7a66',
            emojiHero: '🌿',
            muestra: ['#faf7f2', '#cde8dc', '#fbd9c4']
        },
        {
            id: 'actual',
            nombre: 'Clásico',
            desc: 'Diseño minimalista original',
            themeColor: '#4f8e78',
            emojiHero: '🥣',
            muestra: ['#f4f8f6', '#4f8e78', '#ffffff']
        }
    ],

    init() {
        const validIds = this.LISTA.map(t => t.id);
        let temaInicial = null;
        let vinoDeUrl = false;

        try {
            const urlTema = new URLSearchParams(window.location.search).get('tema');
            if (urlTema && validIds.includes(urlTema)) {
                temaInicial = urlTema;
                vinoDeUrl = true;
            }
        } catch (e) { /* ignorar */ }

        if (!temaInicial) {
            const guardado = window.Storage ? Storage.get(this.STORAGE_KEY, null) : null;
            if (guardado && validIds.includes(guardado)) {
                temaInicial = guardado;
            } else {
                const attr = document.documentElement.getAttribute('data-theme');
                temaInicial = validIds.includes(attr) ? attr : 'jardin';
            }
        }

        // Si en localStorage había un tema descartado, actualizar al valor por defecto
        const guardadoPrevio = window.Storage ? Storage.get(this.STORAGE_KEY, null) : null;
        const debePersistir = vinoDeUrl || Boolean(guardadoPrevio && !validIds.includes(guardadoPrevio));

        this.aplicar(temaInicial, { silencioso: true, persistir: debePersistir });
        this.renderSettingsGrid();
        this.renderHero();
    },

    aplicar(id, opciones = {}) {
        const { silencioso = false, persistir = true } = opciones;
        const info = this.LISTA.find(t => t.id === id) || this.LISTA[0];
        this.currentTheme = info.id;

        document.documentElement.setAttribute('data-theme', info.id);

        if (persistir && window.Storage) {
            Storage.set(this.STORAGE_KEY, info.id);
        }

        // Actualizar meta theme-color del navegador móvil
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', info.themeColor);
        }

        this.renderSettingsGrid();
        this.renderHero();

        if (!silencioso && window.App && typeof App.showToast === 'function') {
            App.showToast(`Estilo ${info.nombre} aplicado`, '🌿');
        }
    },

    renderSettingsGrid() {
        const container = document.getElementById('theme-settings-grid');
        if (!container) return;

        container.innerHTML = this.LISTA.map(t => {
            const activo = t.id === this.currentTheme;
            const swatches = t.muestra
                .map(c => `<span class="theme-swatch" style="background:${c}"></span>`)
                .join('');
            return `
                <button type="button" class="theme-settings-card"
                    data-theme-choice="${t.id}"
                    aria-pressed="${activo ? 'true' : 'false'}"
                    onclick="Temas.aplicar('${t.id}')">
                    <div class="w-full flex items-center justify-between gap-2">
                        <span class="theme-swatches" aria-hidden="true">${swatches}</span>
                        <span class="text-xs font-bold text-sage-700" aria-hidden="true">${activo ? '✓ Activo' : ''}</span>
                    </div>
                    <div class="min-w-0 w-full">
                        <span class="text-xs sm:text-sm font-bold block leading-snug">${t.nombre}</span>
                        <span class="text-[11px] text-slate-500 block leading-tight mt-0.5">${t.desc}</span>
                    </div>
                </button>
            `;
        }).join('');
    },

    renderHero() {
        const hero = document.getElementById('app-hero');
        if (!hero) return;

        const now = new Date();
        const hora = now.getHours();
        const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';

        const perfil = window.Perfil && typeof Perfil.get === 'function' ? Perfil.get() : null;
        const nombre = (perfil && perfil.nombre && perfil.nombre.trim()) ? perfil.nombre.trim() : 'Carito';

        const fecha = now.toLocaleDateString('es-MX', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });

        const vasos = window.Hidratacion && typeof Hidratacion.getTotalGlasses === 'function'
            ? Hidratacion.getTotalGlasses()
            : 0;
        const meta = window.Hidratacion && Hidratacion.goal ? Hidratacion.goal : 8;
        const modoDiarrea = Boolean(window.PlanComidas && PlanComidas.diarrheaMode);
        const stage = window.PlanComidas ? PlanComidas.planStage : 'blanda';
        const dietaEstricta = Boolean(perfil && perfil.dietaEstricta && perfil.dietaEstricta.activa);
        const tomasHoy = (window.Medicamentos && typeof Medicamentos.tomasEsperadasHoy === 'function')
            ? Medicamentos.tomasEsperadasHoy()
            : [];
        const stageChipLabel = stage === 'nutriologa'
            ? '🩺 Plan actual'
            : (stage === 'transicion' && !modoDiarrea ? '🌱 Transición a regular' : '🥣 5 comidas suaves');
        const info = this.LISTA.find(t => t.id === this.currentTheme) || this.LISTA[0];

        hero.innerHTML = `
            <span class="app-hero-decor-emoji" aria-hidden="true">${info.emojiHero}</span>
            <div class="app-hero-content">
                <h2 class="app-hero-greeting">${saludo}, ${nombre}</h2>
                <p class="app-hero-date">${fecha}</p>
                <div class="app-hero-chips">
                    <span class="app-hero-chip app-hero-chip-agua">💧 ${vasos}/${meta} vasos</span>
                    <span class="app-hero-chip app-hero-chip-comidas">${stageChipLabel}</span>
                    ${tomasHoy.length > 0 ? `<span class="app-hero-chip">💊 ${tomasHoy.filter(t => t.tomada).length}/${tomasHoy.length} tomas</span>` : ''}
                    ${dietaEstricta ? '<span class="app-hero-chip app-hero-chip-alerta">🩺 Dieta estricta</span>' : ''}
                    ${modoDiarrea ? '<span class="app-hero-chip app-hero-chip-alerta">🩹 Día sensible</span>' : ''}
                </div>
            </div>
        `;
    }
};

window.Temas = Temas;
