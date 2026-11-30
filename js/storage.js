/**
 * Plan de Carito — Módulo de Almacenamiento Seguro (storage.js)
 * Maneja persistencia local en localStorage con try/catch resiliente a restricciones de iframe.
 */

const Storage = {
    // Almacén en memoria por si localStorage está completamente bloqueado en el iframe
    _memoryStore: {},

    /**
     * Obtiene un valor parseado de localStorage
     */
    get(key, defaultValue = null) {
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                const item = window.localStorage.getItem(key);
                if (item !== null) {
                    return JSON.parse(item);
                }
            }
        } catch (err) {
            console.warn(`[Storage] No se pudo leer '${key}' de localStorage. Usando memoria:`, err);
        }
        return this._memoryStore.hasOwnProperty(key) ? this._memoryStore[key] : defaultValue;
    },

    /**
     * Guarda un valor en localStorage
     */
    set(key, value) {
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.setItem(key, JSON.stringify(value));
            }
        } catch (err) {
            console.warn(`[Storage] No se pudo escribir '${key}' en localStorage:`, err);
        }
        this._memoryStore[key] = value;
    },

    /**
     * Elimina una clave de localStorage
     */
    remove(key) {
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.removeItem(key);
            }
        } catch (err) {
            console.warn(`[Storage] No se pudo eliminar '${key}':`, err);
        }
        delete this._memoryStore[key];
    },

    /**
     * Obtiene la fecha actual en formato local YYYY-MM-DD
     */
    getTodayKey() {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },

    /**
     * Formatea fecha y hora para presentación humana amigable
     */
    formatDateTime(dateIsoString) {
        const d = new Date(dateIsoString);
        return d.toLocaleDateString('es-MX', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    /**
     * Copia texto al portapapeles con compatibilidad garantizada en iframes
     */
    copyToClipboard(text) {
        return new Promise((resolve, reject) => {
            // Intento 1: API moderna si los permisos lo permiten
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text)
                    .then(() => resolve(true))
                    .catch(() => {
                        // Fallback a execCommand
                        this._fallbackCopy(text, resolve, reject);
                    });
            } else {
                this._fallbackCopy(text, resolve, reject);
            }
        });
    },

    _fallbackCopy(text, resolve, reject) {
        try {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.left = '-9999px';
            textarea.style.top = '0';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            const successful = document.execCommand('copy');
            document.body.removeChild(textarea);
            if (successful) {
                resolve(true);
            } else {
                reject(new Error('execCommand falló'));
            }
        } catch (err) {
            reject(err);
        }
    },

    /**
     * Descarga datos como archivo CSV
     */
    downloadCsv(filename, headers, rows) {
        // Escapar valores con comillas
        const escapeCell = (val) => {
            if (val === null || val === undefined) return '""';
            const str = String(val).replace(/"/g, '""');
            return `"${str}"`;
        };

        const headerLine = headers.map(escapeCell).join(',');
        const dataLines = rows.map(row => row.map(escapeCell).join(','));
        const csvContent = '\uFEFF' + [headerLine, ...dataLines].join('\r\n'); // BOM para acentos en Excel

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};

window.Storage = Storage;
