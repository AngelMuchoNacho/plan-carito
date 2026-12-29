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
        if (window.Perfil) Perfil.init();
        if (window.PlanComidas) PlanComidas.init();
        if (window.RegistroCompras) RegistroCompras.init();
        if (window.PlaneadorSemanal) PlaneadorSemanal.init();
        if (window.Diario) Diario.init();
        if (window.Hidratacion) Hidratacion.init();
        if (window.Horarios) Horarios.init();
        if (window.Medicamentos) Medicamentos.init();
        if (window.Recomendaciones) Recomendaciones.init();
        if (window.Temas) Temas.init();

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

                    // Escuchar si hay una nueva versión instalándose
                    reg.onupdatefound = () => {
                        const installingWorker = reg.installing;
                        if (!installingWorker) return;
                        installingWorker.onstatechange = () => {
                            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                // Nueva versión lista en segundo plano
                                const banner = document.getElementById('update-available-banner');
                                if (banner) banner.classList.remove('hidden');
                            }
                        };
                    };
                })
                .catch(err => {
                    console.log('[PWA] Service Worker no se pudo registrar:', err);
                });
        }
    },

    /**
     * Resincroniza la aplicación con GitHub Pages:
     * Limpia la caché local del Service Worker y recarga la versión más reciente
     * conservando intactos los datos de salud del usuario en localStorage.
     */
    async resyncApp() {
        const icon = document.getElementById('resync-icon');
        const icon2 = document.getElementById('resync-icon-settings');
        if (icon) icon.classList.add('animate-spin');
        if (icon2) icon2.classList.add('animate-spin');

        this.showToast('Resincronizando con la última versión...', '🔄');

        try {
            // 1. Vaciar cachés del navegador (HTML, JS, CSS)
            if ('caches' in window) {
                const keys = await caches.keys();
                await Promise.all(keys.map(k => caches.delete(k)));
            }

            // 2. Desregistrar el Service Worker actual para que instale el nuevo inmediatamente
            if ('serviceWorker' in navigator) {
                const regs = await navigator.serviceWorker.getRegistrations();
                for (const reg of regs) {
                    await reg.unregister();
                }
            }

            // 3. Forzar recarga con parámetro único para evitar caché HTTP del servidor/proxy
            setTimeout(() => {
                const url = new URL(window.location.href);
                url.searchParams.set('_v', Date.now());
                window.location.href = url.toString();
            }, 600);
        } catch (err) {
            console.warn('[Resync] Error durante la limpieza de caché:', err);
            window.location.reload();
        }
    },

    /**
     * Cambia entre las 4 pestañas de la barra inferior principal
     */
    switchTab(tabName) {
        this.currentTab = tabName;
        document.body.dataset.tab = tabName;
        const tabs = ['plan', 'diario', 'agua', 'horarios'];

        tabs.forEach(t => {
            const view = document.getElementById(`view-${t}`);
            const btn = document.getElementById(`nav-btn-${t}`);
            const icon = document.getElementById(`nav-icon-${t}`);
            const label = document.getElementById(`nav-label-${t}`);

            if (t === tabName) {
                if (view) view.classList.remove('hidden');
                if (btn) {
                    btn.classList.add('bg-sage-100/80', 'text-sage-800', 'font-bold');
                    btn.classList.remove('text-slate-500', 'hover:text-slate-700', 'hover:bg-slate-50');
                    btn.setAttribute('aria-current', 'page');
                }
                if (icon) icon.classList.add('scale-110');
                if (label) {
                    label.classList.add('font-bold', 'text-sage-800');
                    label.classList.remove('font-medium');
                }
            } else {
                if (view) view.classList.add('hidden');
                if (btn) {
                    btn.classList.remove('bg-sage-100/80', 'text-sage-800', 'font-bold');
                    btn.classList.add('text-slate-500', 'hover:text-slate-700', 'hover:bg-slate-50');
                    btn.removeAttribute('aria-current');
                }
                if (icon) icon.classList.remove('scale-110');
                if (label) {
                    label.classList.remove('font-bold', 'text-sage-800');
                    label.classList.add('font-medium');
                }
            }
        });

        // Desplazar suavemente arriba al cambiar de pestaña (respetando prefers-reduced-motion)
        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });

        // Si cambia al plan, refrescar recomendaciones y resumen nutricional
        if (tabName === 'plan') {
            if (window.Recomendaciones) Recomendaciones.render();
            if (window.PlanComidas) PlanComidas.renderDailyMeals();
        }
        // Si cambia al diario, refrescar historial
        if (tabName === 'diario' && window.Diario) {
            Diario.renderHistory();
        }
        // Si cambia a agua, verificar fecha
        if (tabName === 'agua' && window.Hidratacion) {
            Hidratacion.checkAndLoadToday();
            Hidratacion.render();
        }
        // Si cambia a horarios/ajustes, refrescar formulario de perfil y tratamiento
        if (tabName === 'horarios') {
            if (window.Medicamentos) Medicamentos.renderForm();
            if (window.Perfil) {
                Perfil.loadDraft();
                Perfil.renderForm();
            }
        }

        // Refrescar el saludo hero con datos actualizados
        if (window.Temas) Temas.renderHero();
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
