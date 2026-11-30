/**
 * Plan de Carito — Coordinador Principal (app.js)
 * Maneja el enrutador de pestañas inferiores, detección de iframe y notificaciones flotantes.
 */

const App = {
    currentTab: 'plan',
    toastTimeout: null,

    init() {
        this.checkIframe();
        this.registerServiceWorker();

        // Inicializar submódulos
        if (window.PlanComidas) PlanComidas.init();
        if (window.Diario) Diario.init();
        if (window.Hidratacion) Hidratacion.init();
        if (window.Horarios) Horarios.init();

        this.switchTab('plan');
    },

    /**
     * Detecta si la aplicación se ejecuta dentro de un iframe (como en Google Sites)
     */
    checkIframe() {
        const isIframe = window.self !== window.top;
        const banner = document.getElementById('iframe-notice-banner');
        if (banner && isIframe) {
            banner.classList.remove('hidden');
        }
    },

    /**
     * Abre la URL directa de la página en una nueva pestaña (fuera del iframe de Google Sites)
     */
    openStandalone() {
        window.open(window.location.href, '_blank');
    },

    /**
     * Registra el Service Worker para capacidades PWA y caché offline
     */
    registerServiceWorker() {
        if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => {
                    console.log('[PWA] Service Worker registrado con éxito:', reg.scope);
                })
                .catch(err => {
                    console.log('[PWA] Service Worker no se pudo registrar:', err);
                });
        }
    },

    /**
     * Cambia entre las 4 pestañas de la barra inferior principal
     */
    switchTab(tabName) {
        this.currentTab = tabName;
        const tabs = ['plan', 'diario', 'agua', 'horarios'];

        tabs.forEach(t => {
            const view = document.getElementById(`view-${t}`);
            const btn = document.getElementById(`nav-btn-${t}`);
            const icon = document.getElementById(`nav-icon-${t}`);
            const label = document.getElementById(`nav-label-${t}`);

            if (t === tabName) {
                if (view) view.classList.remove('hidden');
                if (btn) btn.classList.add('text-sage-700', 'font-bold');
                if (btn) btn.classList.remove('text-slate-400');
                if (icon) icon.classList.add('scale-110');
                if (label) label.classList.add('font-bold', 'text-sage-800');
            } else {
                if (view) view.classList.add('hidden');
                if (btn) btn.classList.remove('text-sage-700', 'font-bold');
                if (btn) btn.classList.add('text-slate-400');
                if (icon) icon.classList.remove('scale-110');
                if (label) label.classList.remove('font-bold', 'text-sage-800');
            }
        });

        // Desplazar suavemente arriba al cambiar de pestaña
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Si cambia al diario, refrescar historial
        if (tabName === 'diario' && window.Diario) {
            Diario.renderHistory();
        }
        // Si cambia a agua, verificar fecha
        if (tabName === 'agua' && window.Hidratacion) {
            Hidratacion.checkAndLoadToday();
            Hidratacion.render();
        }
    },

    /**
     * Muestra una notificación flotante (Toast)
     */
    showToast(message, icon = '✅') {
        const toast = document.getElementById('toast');
        const msgEl = document.getElementById('toast-msg');
        const iconEl = document.getElementById('toast-icon');

        if (!toast || !msgEl || !iconEl) return;

        msgEl.textContent = message;
        iconEl.textContent = icon;

        toast.classList.remove('translate-y-20', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');

        if (this.toastTimeout) clearTimeout(this.toastTimeout);
        this.toastTimeout = setTimeout(() => {
            toast.classList.add('translate-y-20', 'opacity-0');
            toast.classList.remove('translate-y-0', 'opacity-100');
        }, 2600);
    }
};

window.App = App;

// Inicializar cuando el DOM esté listo
window.addEventListener('DOMContentLoaded', () => {
    App.init();
});
