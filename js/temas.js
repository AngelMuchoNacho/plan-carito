/**
 * Plan de Carito — Módulo de Temas Visuales (temas.js)
 * Permite alternar en vivo entre el diseño actual y las 3 propuestas visuales,
 * persistir la elección en localStorage vía Storage y renderizar el saludo hero.
 */

const Temas = {
    STORAGE_KEY: 'tema_visual',
    currentTheme: 'actual',
    _lastFocusedEl: null,
    _escHandler: null,

    LISTA: [
        {
            id: 'actual',
            nombre: 'Actual',
            desc: 'Diseño de hoy',
            themeColor: '#4f8e78',
            emojiHero: '🥣',
            muestra: ['#f4f8f6', '#4f8e78', '#ffffff']
        },
        {
            id: 'jardin',
            nombre: 'A · Jardín Sereno',
            desc: 'Suave, orgánico y profundo',
            themeColor: '#3f7a66',
            emojiHero: '🌿',
            muestra: ['#faf7f2', '#cde8dc', '#fbd9c4']
        },
        {
            id: 'aurora',
            nombre: 'B · Aurora de Vidrio',
            desc: 'Vidrio luminoso y color',
            themeColor: '#1b7d65',
            emojiHero: '✨',
            muestra: ['#a8e6cf', '#a9d8f5', '#d7c6f2']
        },
        {
            id: 'cuaderno',
            nombre: 'C · Cuaderno Cálido',
            desc: 'Papel, tinta y calidez',
            themeColor: '#c2633a',
            emojiHero: '🥣',
            muestra: ['#f7f1e6', '#d9774b', '#2b2620']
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
                temaInicial = validIds.includes(attr) ? attr : 'actual';
            }
        }

        // Aplicar sin toast al iniciar; persistir si llegó por URL
        this.aplicar(temaInicial, { silencioso: true, persistir: vinoDeUrl || Boolean(Storage.get(this.STORAGE_KEY, null)) });

        // TEMPORAL: retirar al consolidar (ver PLAN_REDISENO_VISUAL.md §7)
        this._mountFab();
        this._mountSheet();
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

        this.renderSheetOptions();
        this.renderSettingsGrid();
        this.renderHero();

        if (!silencioso && window.App && typeof App.showToast === 'function') {
            App.showToast(`Estilo ${info.nombre} aplicado`, '🎨');
        }
    },

    // TEMPORAL: retirar al consolidar (ver PLAN_REDISENO_VISUAL.md §7)
    _mountFab() {
        if (document.getElementById('theme-fab')) return;
        const btn = document.createElement('button');
        btn.id = 'theme-fab';
        btn.type = 'button';
        btn.className = 'theme-fab no-print';
        btn.setAttribute('aria-label', 'Probar estilos visuales');
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.innerHTML = '<span aria-hidden="true">🎨</span><span>Estilos</span>';
        btn.addEventListener('click', () => this.abrirSelector());
        document.body.appendChild(btn);
    },

    _mountSheet() {
        if (document.getElementById('theme-sheet')) return;
        const backdrop = document.createElement('div');
        backdrop.id = 'theme-sheet';
        backdrop.className = 'theme-sheet-backdrop hidden no-print';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.setAttribute('aria-labelledby', 'theme-sheet-title');

        backdrop.innerHTML = `
            <div class="theme-sheet-panel">
                <div class="flex items-center justify-between gap-3 mb-3">
                    <div>
                        <h2 id="theme-sheet-title" class="text-base font-bold text-slate-900">Probar estilos visuales</h2>
                        <p class="text-xs text-slate-500 mt-0.5">Cambia en vivo sin perder ninguno de tus datos.</p>
                    </div>
                    <button type="button" id="theme-sheet-close"
                        aria-label="Cerrar selector de estilos"
                        class="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-base font-bold shrink-0">
                        ✕
                    </button>
                </div>
                <div id="theme-sheet-options" class="space-y-2"></div>
            </div>
        `;

        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) this.cerrarSelector();
        });

        document.body.appendChild(backdrop);

        const closeBtn = document.getElementById('theme-sheet-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.cerrarSelector());
        }

        this.renderSheetOptions();
    },

    renderSheetOptions() {
        const container = document.getElementById('theme-sheet-options');
        if (!container) return;

        container.innerHTML = this.LISTA.map(t => {
            const activo = t.id === this.currentTheme;
            const swatches = t.muestra
                .map(c => `<span class="theme-swatch" style="background:${c}"></span>`)
                .join('');
            return `
                <button type="button" class="theme-option-btn"
                    data-theme-choice="${t.id}"
                    aria-pressed="${activo ? 'true' : 'false'}"
                    onclick="Temas.aplicar('${t.id}')">
                    <div class="flex items-center gap-3 min-w-0">
                        <span class="theme-swatches" aria-hidden="true">${swatches}</span>
                        <div class="min-w-0">
                            <span class="text-sm font-bold block leading-tight truncate">${t.nombre}</span>
                            <span class="text-xs text-slate-500 block truncate mt-0.5">${t.desc}</span>
                        </div>
                    </div>
                    <span class="text-sm font-bold text-emerald-700 shrink-0" aria-hidden="true">${activo ? '✓' : ''}</span>
                </button>
            `;
        }).join('');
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

    abrirSelector() {
        const sheet = document.getElementById('theme-sheet');
        if (!sheet) return;

        this._lastFocusedEl = document.activeElement;
        this.renderSheetOptions();
        sheet.classList.remove('hidden');

        // Llevar foco al primer botón de opción
        const firstOpt = sheet.querySelector('.theme-option-btn');
        if (firstOpt) firstOpt.focus();

        this._escHandler = (e) => {
            if (e.key === 'Escape') this.cerrarSelector();
        };
        document.addEventListener('keydown', this._escHandler);
    },

    cerrarSelector() {
        const sheet = document.getElementById('theme-sheet');
        if (!sheet) return;
        sheet.classList.add('hidden');

        if (this._escHandler) {
            document.removeEventListener('keydown', this._escHandler);
            this._escHandler = null;
        }

        const fab = document.getElementById('theme-fab');
        if (fab) {
            fab.focus();
        } else if (this._lastFocusedEl && typeof this._lastFocusedEl.focus === 'function') {
            this._lastFocusedEl.focus();
        }
    },

    renderHero() {
        const hero = document.getElementById('app-hero');
        if (!hero) return;

        const now = new Date();
        const hora = now.getHours();
        const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';

        // Nombre desde el perfil si existe
        const perfil = window.Perfil && typeof Perfil.get === 'function' ? Perfil.get() : null;
        const nombre = (perfil && perfil.nombre && perfil.nombre.trim()) ? perfil.nombre.trim() : 'Carito';

        // Fecha larga en español de México
        const fecha = now.toLocaleDateString('es-MX', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });

        // Vasos de hidratación desde el módulo existente
        const vasos = window.Hidratacion && typeof Hidratacion.getTotalGlasses === 'function'
            ? Hidratacion.getTotalGlasses()
            : 0;
        const meta = window.Hidratacion && Hidratacion.goal ? Hidratacion.goal : 8;

        // Estado del modo diarrea
        const modoDiarrea = Boolean(window.PlanComidas && PlanComidas.diarrheaMode);

        const info = this.LISTA.find(t => t.id === this.currentTheme) || this.LISTA[0];

        hero.innerHTML = `
            <span class="app-hero-decor-emoji" aria-hidden="true">${info.emojiHero}</span>
            <div class="app-hero-content">
                <h2 class="app-hero-greeting">${saludo}, ${nombre}</h2>
                <p class="app-hero-date">${fecha}</p>
                <div class="app-hero-chips">
                    <span class="app-hero-chip app-hero-chip-agua">💧 ${vasos}/${meta} vasos</span>
                    <span class="app-hero-chip app-hero-chip-comidas">🍽️ 5 comidas suaves</span>
                    ${modoDiarrea ? '<span class="app-hero-chip app-hero-chip-alerta">🩹 Día sensible</span>' : ''}
                </div>
            </div>
        `;
    }
};

window.Temas = Temas;
