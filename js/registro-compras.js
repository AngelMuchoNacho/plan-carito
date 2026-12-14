/**
 * Plan de Carito — Módulo de Registro de Compras y Caducidad (registro-compras.js)
 * Complementa Mi Alacena y Lista del Súper: registra cantidades compradas,
 * costo real, fecha de compra y fecha de caducidad opcional con alertas.
 */

const RegistroCompras = {
    STORAGE_KEY: 'dieta_blanda_purchases_v1',

    // Categorías o productos que habitualmente requieren fecha de caducidad (para sugerencia visual)
    PERISHABLE_IDS: new Set([
        'pollo', 'carne_pavo', 'pescado', 'huevo', 'jamon_pavo',
        'flor_calabaza', 'camote', 'manzana', 'pera', 'platano',
        'papa', 'zanahoria', 'calabacita', 'chayote', 'perejil',
        'tortilla', 'pan_blanco', 'panela', 'requeson', 'yogur', 'mayonesa',
        'salmon', 'res_magra', 'aguacate', 'espinaca', 'jitomate',
        'champinones', 'ejotes', 'nopales', 'papaya', 'melon',
        'fresas', 'cilantro', 'pan_integral', 'tortilla_harina_integral',
        'queso_oaxaca', 'limon', 'moras_azules', 'bebida_avena'
    ]),

    // Estado interno
    entries: [],
    editingId: null,
    filterMode: 'all', // 'all' | 'expiring' | 'with_expiry' | 'month'
    sortBy: 'date_desc', // 'date_desc' | 'expiry_asc' | 'cost_desc'
    searchQuery: '',
    periodFilter: 'month', // 'month' | '14days' | 'all'

    init() {
        this.loadState();
        this.populateProductSelect();
        this.resetForm(false);
        this.updateMenuBadges();
    },

    loadState() {
        const saved = Storage.get(this.STORAGE_KEY, []);
        this.entries = Array.isArray(saved) ? saved : [];
    },

    saveState() {
        Storage.set(this.STORAGE_KEY, this.entries);
        this.updateMenuBadges();
    },

    // =========================================================================
    // UTILIDADES DE FECHA Y CADUCIDAD
    // =========================================================================

    parseLocalDate(dateStr) {
        if (!dateStr || typeof dateStr !== 'string') return null;
        const parts = dateStr.split('-').map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) return null;
        return new Date(parts[0], parts[1] - 1, parts[2]);
    },

    getTodayDateObj() {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    },

    addDaysToDateStr(baseDateStr, days) {
        const base = this.parseLocalDate(baseDateStr) || this.getTodayDateObj();
        const result = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
        const y = result.getFullYear();
        const m = String(result.getMonth() + 1).padStart(2, '0');
        const d = String(result.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    },

    formatShortDate(dateStr) {
        const d = this.parseLocalDate(dateStr);
        if (!d) return '—';
        return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
    },

    formatMiniDate(dateStr) {
        const d = this.parseLocalDate(dateStr);
        if (!d) return '';
        return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
    },

    escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    },

    /**
     * Evalúa el estado de caducidad de un registro
     * @returns {{ status: 'none'|'consumed'|'expired'|'soon'|'ok', daysLeft: number|null, label: string }}
     */
    getExpiryStatus(entry) {
        if (!entry || !entry.expiryDate) {
            return { status: 'none', daysLeft: null, label: '' };
        }
        if (entry.consumed) {
            return { status: 'consumed', daysLeft: null, label: 'Consumido' };
        }
        const expDate = this.parseLocalDate(entry.expiryDate);
        if (!expDate) return { status: 'none', daysLeft: null, label: '' };

        const today = this.getTodayDateObj();
        const diffMs = expDate.getTime() - today.getTime();
        const daysLeft = Math.round(diffMs / (1000 * 60 * 60 * 24));

        if (daysLeft < 0) {
            const absDays = Math.abs(daysLeft);
            return {
                status: 'expired',
                daysLeft,
                label: absDays === 1 ? 'Caducó ayer' : `Caducó hace ${absDays} días`
            };
        }
        if (daysLeft === 0) {
            return { status: 'soon', daysLeft: 0, label: 'Caduca hoy' };
        }
        if (daysLeft === 1) {
            return { status: 'soon', daysLeft: 1, label: 'Caduca mañana' };
        }
        if (daysLeft <= 3) {
            return { status: 'soon', daysLeft, label: `Caduca en ${daysLeft} días` };
        }
        return {
            status: 'ok',
            daysLeft,
            label: `Caduca en ${daysLeft} días (${this.formatMiniDate(entry.expiryDate)})`
        };
    },

    /**
     * Obtiene el registro activo más próximo a caducar (o más reciente) para un itemId de la Alacena
     */
    getActiveInfoForItem(itemId) {
        const matching = this.entries.filter(e => e.itemId === itemId && !e.consumed);
        if (matching.length === 0) return null;

        // Priorizar los que tienen fecha de caducidad más cercana
        const withExpiry = matching
            .filter(e => Boolean(e.expiryDate))
            .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate));

        if (withExpiry.length > 0) {
            const target = withExpiry[0];
            return {
                entry: target,
                expiry: this.getExpiryStatus(target)
            };
        }

        // Si ninguno tiene caducidad, devolver el más reciente comprado
        const latest = [...matching].sort((a, b) => (b.purchaseDate || '').localeCompare(a.purchaseDate || ''))[0];
        return {
            entry: latest,
            expiry: { status: 'none', daysLeft: null, label: '' }
        };
    },

    getAlertCounts() {
        let expired = 0;
        let soon = 0;
        this.entries.forEach(e => {
            const st = this.getExpiryStatus(e);
            if (st.status === 'expired') expired++;
            else if (st.status === 'soon') soon++;
        });
        return { expired, soon, total: expired + soon };
    },

    updateMenuBadges() {
        const badge = document.getElementById('plan-menu-registro-badge');
        if (!badge) return;

        const alerts = this.getAlertCounts();
        if (alerts.total > 0) {
            badge.textContent = alerts.expired > 0 ? `${alerts.total} alerta(s)` : `${alerts.soon} por caducar`;
            badge.className = alerts.expired > 0
                ? 'text-xs font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full'
                : 'text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full';
            badge.classList.remove('hidden');
        } else if (this.entries.length > 0) {
            badge.textContent = `${this.entries.length}`;
            badge.className = 'text-xs font-bold bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full';
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    },

    // =========================================================================
    // FORMULARIO DE REGISTRO
    // =========================================================================

    populateProductSelect() {
        const select = document.getElementById('purchase-item-select');
        if (!select || !window.PlanComidas) return;

        const groupsHtml = PlanComidas.SHOPPING_LIST.map(group => {
            const opts = group.items.map(item =>
                `<option value="${item.id}">${item.shortName} — ${item.qty1}</option>`
            ).join('');
            return `<optgroup label="${group.icon} ${group.category}">${opts}</optgroup>`;
        }).join('');

        select.innerHTML = `
            <option value="">Selecciona un alimento del plan...</option>
            <option value="__custom__">✏️ Otro producto personalizado...</option>
            ${groupsHtml}
        `;
    },

    onProductSelectChange(value) {
        const customWrapper = document.getElementById('purchase-custom-name-wrapper');
        const customInput = document.getElementById('purchase-custom-name');
        const qtyInput = document.getElementById('purchase-qty');
        const costInput = document.getElementById('purchase-cost');
        const expiryHint = document.getElementById('purchase-expiry-hint');
        const addPantryWrap = document.getElementById('purchase-add-pantry-wrap');

        const isCustom = value === '__custom__';
        if (customWrapper) customWrapper.classList.toggle('hidden', !isCustom);
        if (addPantryWrap) addPantryWrap.classList.toggle('hidden', isCustom || !value);

        if (isCustom) {
            if (customInput) customInput.focus();
            if (expiryHint) {
                expiryHint.textContent = 'Opcional: agrégala si es un alimento fresco o perecedero.';
            }
            return;
        }

        if (!value || !window.PlanComidas) {
            if (expiryHint) {
                expiryHint.textContent = 'Opcional: útil para carnes, lácteos, frutas, verduras o pan.';
            }
            return;
        }

        const meta = PlanComidas.getIngredientMeta(value);
        if (meta && !this.editingId) {
            const isTwoWeeks = PlanComidas.shoppingWeeks === 2;
            if (qtyInput && !qtyInput.value.trim()) {
                qtyInput.value = isTwoWeeks ? meta.qty2 : meta.qty1;
            } else if (qtyInput) {
                qtyInput.value = isTwoWeeks ? meta.qty2 : meta.qty1;
            }
            if (costInput) {
                costInput.value = isTwoWeeks ? meta.price2 : meta.price1;
            }
        }

        if (expiryHint) {
            if (this.PERISHABLE_IDS.has(value)) {
                expiryHint.textContent = '⏱️ Recomendado: este alimento es fresco/perecedero. Puedes usar los atajos abajo.';
            } else {
                expiryHint.textContent = 'Opcional: producto de larga duración (puedes dejarlo vacío si no requiere seguimiento).';
            }
        }
    },

    setExpiryOffset(days) {
        const purchaseInput = document.getElementById('purchase-date');
        const expiryInput = document.getElementById('purchase-expiry');
        if (!expiryInput) return;

        if (days === null) {
            expiryInput.value = '';
            return;
        }
        const baseDate = (purchaseInput && purchaseInput.value) || Storage.getTodayKey();
        expiryInput.value = this.addDaysToDateStr(baseDate, days);
    },

    resetForm(showToastMsg = false) {
        this.editingId = null;
        const form = document.getElementById('purchase-form');
        if (form) form.reset();

        const dateInput = document.getElementById('purchase-date');
        if (dateInput) dateInput.value = Storage.getTodayKey();

        const addPantryCheck = document.getElementById('purchase-add-pantry');
        if (addPantryCheck) addPantryCheck.checked = true;

        const customWrapper = document.getElementById('purchase-custom-name-wrapper');
        if (customWrapper) customWrapper.classList.add('hidden');

        const addPantryWrap = document.getElementById('purchase-add-pantry-wrap');
        if (addPantryWrap) addPantryWrap.classList.add('hidden');

        const submitBtn = document.getElementById('purchase-submit-btn');
        if (submitBtn) submitBtn.innerHTML = '<span>💾</span> Guardar compra';

        const cancelBtn = document.getElementById('purchase-cancel-edit-btn');
        if (cancelBtn) cancelBtn.classList.add('hidden');

        const formTitle = document.getElementById('purchase-form-title');
        if (formTitle) formTitle.textContent = 'Registrar nueva compra';

        const expiryHint = document.getElementById('purchase-expiry-hint');
        if (expiryHint) {
            expiryHint.textContent = 'Opcional: útil para carnes, lácteos, frutas, verduras o pan.';
        }

        if (showToastMsg) {
            App.showToast('Edición cancelada', '↩️');
        }
    },

    handleSubmit(event) {
        if (event) event.preventDefault();

        const selectEl = document.getElementById('purchase-item-select');
        const customNameEl = document.getElementById('purchase-custom-name');
        const qtyEl = document.getElementById('purchase-qty');
        const costEl = document.getElementById('purchase-cost');
        const purchaseDateEl = document.getElementById('purchase-date');
        const expiryDateEl = document.getElementById('purchase-expiry');
        const noteEl = document.getElementById('purchase-note');
        const addPantryEl = document.getElementById('purchase-add-pantry');

        const selectedVal = selectEl ? selectEl.value : '';
        if (!selectedVal) {
            App.showToast('Selecciona un producto o elige "Otro producto"', '⚠️');
            return;
        }

        let itemId = null;
        let name = '';
        let category = 'Otros';
        let icon = '🛍️';

        if (selectedVal === '__custom__') {
            name = (customNameEl ? customNameEl.value : '').trim();
            if (!name) {
                App.showToast('Escribe el nombre del producto', '⚠️');
                if (customNameEl) customNameEl.focus();
                return;
            }
        } else {
            itemId = selectedVal;
            const meta = window.PlanComidas ? PlanComidas.getIngredientMeta(itemId) : null;
            name = meta ? meta.shortName : itemId;
            category = meta ? meta.category : 'Despensa';
            icon = meta ? meta.categoryIcon : '🛒';
        }

        const quantity = (qtyEl ? qtyEl.value : '').trim();
        if (!quantity) {
            App.showToast('Indica cuánto se compró (ej. 1 kg, 2 paq.)', '⚠️');
            if (qtyEl) qtyEl.focus();
            return;
        }

        const rawCost = costEl ? parseFloat(costEl.value) : NaN;
        if (isNaN(rawCost) || rawCost < 0) {
            App.showToast('Ingresa un costo válido en pesos MXN', '⚠️');
            if (costEl) costEl.focus();
            return;
        }
        const cost = Math.round(rawCost * 100) / 100;

        const purchaseDate = (purchaseDateEl && purchaseDateEl.value) || Storage.getTodayKey();
        const expiryDate = (expiryDateEl && expiryDateEl.value) || '';
        const note = (noteEl ? noteEl.value : '').trim();

        if (expiryDate && expiryDate < purchaseDate) {
            App.showToast('La fecha de caducidad es anterior a la compra (verifica las fechas)', '⚠️');
        }

        if (this.editingId) {
            const idx = this.entries.findIndex(e => e.id === this.editingId);
            if (idx !== -1) {
                this.entries[idx] = {
                    ...this.entries[idx],
                    itemId,
                    name,
                    category,
                    icon,
                    quantity,
                    cost,
                    purchaseDate,
                    expiryDate,
                    note
                };
            }
            App.showToast(`Compra actualizada: ${name}`, '✅');
        } else {
            const newEntry = {
                id: `buy_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                itemId,
                name,
                category,
                icon,
                quantity,
                cost,
                purchaseDate,
                expiryDate,
                note,
                consumed: false,
                createdAt: new Date().toISOString()
            };
            this.entries.unshift(newEntry);

            // Sincronizar con Mi Alacena si corresponde
            if (itemId && addPantryEl && addPantryEl.checked && window.PlanComidas) {
                if (!PlanComidas.pantryItems[itemId]) {
                    PlanComidas.pantryItems[itemId] = true;
                    PlanComidas.saveState();
                    PlanComidas.updatePantryModeUI();
                    PlanComidas.renderDailyMeals();
                }
            }

            App.showToast(`Registrado: ${name} ($${cost.toLocaleString('es-MX')} MXN)`, '🧾');
        }

        this.saveState();
        this.resetForm(false);
        this.render();
    },

    editEntry(id) {
        const entry = this.entries.find(e => e.id === id);
        if (!entry) return;

        this.editingId = id;

        const selectEl = document.getElementById('purchase-item-select');
        const customWrapper = document.getElementById('purchase-custom-name-wrapper');
        const customNameEl = document.getElementById('purchase-custom-name');
        const qtyEl = document.getElementById('purchase-qty');
        const costEl = document.getElementById('purchase-cost');
        const purchaseDateEl = document.getElementById('purchase-date');
        const expiryDateEl = document.getElementById('purchase-expiry');
        const noteEl = document.getElementById('purchase-note');
        const addPantryWrap = document.getElementById('purchase-add-pantry-wrap');

        if (entry.itemId && selectEl) {
            selectEl.value = entry.itemId;
            if (customWrapper) customWrapper.classList.add('hidden');
            if (addPantryWrap) addPantryWrap.classList.add('hidden');
        } else if (selectEl) {
            selectEl.value = '__custom__';
            if (customWrapper) customWrapper.classList.remove('hidden');
            if (customNameEl) customNameEl.value = entry.name || '';
            if (addPantryWrap) addPantryWrap.classList.add('hidden');
        }

        if (qtyEl) qtyEl.value = entry.quantity || '';
        if (costEl) costEl.value = entry.cost !== undefined ? entry.cost : '';
        if (purchaseDateEl) purchaseDateEl.value = entry.purchaseDate || Storage.getTodayKey();
        if (expiryDateEl) expiryDateEl.value = entry.expiryDate || '';
        if (noteEl) noteEl.value = entry.note || '';

        const submitBtn = document.getElementById('purchase-submit-btn');
        if (submitBtn) submitBtn.innerHTML = '<span>💾</span> Actualizar registro';

        const cancelBtn = document.getElementById('purchase-cancel-edit-btn');
        if (cancelBtn) cancelBtn.classList.remove('hidden');

        const formTitle = document.getElementById('purchase-form-title');
        if (formTitle) formTitle.textContent = `Editando: ${entry.name}`;

        const formCard = document.getElementById('purchase-form-card');
        if (formCard) {
            formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    },

    toggleConsumed(id) {
        const entry = this.entries.find(e => e.id === id);
        if (!entry) return;
        entry.consumed = !entry.consumed;
        this.saveState();
        this.render();
        if (window.PlanComidas && PlanComidas.currentSubTab === 'alacena') {
            PlanComidas.renderPantry();
        }
        App.showToast(
            entry.consumed ? `${entry.name} marcado como consumido` : `${entry.name} restaurado como activo`,
            entry.consumed ? '✅' : '↩️'
        );
    },

    deleteEntry(id) {
        const entry = this.entries.find(e => e.id === id);
        if (!entry) return;
        if (this.editingId === id) {
            this.resetForm(false);
        }
        this.entries = this.entries.filter(e => e.id !== id);
        this.saveState();
        this.render();
        App.showToast(`Eliminado: ${entry.name}`, '🗑️');
    },

    /**
     * Importa en lote los artículos marcados en la Lista del Súper
     */
    importCheckedFromShoppingList() {
        if (!window.PlanComidas) return;

        const isTwoWeeks = PlanComidas.shoppingWeeks === 2;
        const checkedMap = PlanComidas.getActiveShoppingCheckedMap
            ? PlanComidas.getActiveShoppingCheckedMap()
            : PlanComidas.checkedShoppingItems;
        const stageIds = PlanComidas.getShoppingStageItemIds
            ? PlanComidas.getShoppingStageItemIds(PlanComidas.shoppingStage)
            : null;
        const stageLabel = PlanComidas.shoppingStage === 'blanda' ? 'Dieta Blanda' : 'Transición';
        const today = Storage.getTodayKey();
        let addedCount = 0;

        PlanComidas.SHOPPING_LIST.forEach((group, gIdx) => {
            group.items.forEach((item, iIdx) => {
                if (stageIds && !stageIds.has(item.id)) return;
                const key = `${gIdx}-${iIdx}`;
                if (!checkedMap[key]) return;

                // Evitar duplicar si ya se registró hoy el mismo producto
                const alreadyToday = this.entries.some(e => e.itemId === item.id && e.purchaseDate === today);
                if (alreadyToday) return;

                this.entries.unshift({
                    id: `buy_${Date.now()}_${gIdx}_${iIdx}`,
                    itemId: item.id,
                    name: item.shortName,
                    category: group.category,
                    icon: group.icon,
                    quantity: isTwoWeeks ? item.qty2 : item.qty1,
                    cost: isTwoWeeks ? item.price2 : item.price1,
                    purchaseDate: today,
                    expiryDate: '',
                    note: `Importado del Súper — ${stageLabel} (editar si varió el precio)`,
                    consumed: false,
                    createdAt: new Date().toISOString()
                });

                // Marcar en Alacena también
                PlanComidas.pantryItems[item.id] = true;
                addedCount++;
            });
        });

        if (addedCount === 0) {
            App.showToast('No hay artículos nuevos marcados en la Lista del Súper para importar hoy', 'ℹ️');
            return;
        }

        PlanComidas.saveState();
        PlanComidas.updatePantryModeUI();
        PlanComidas.renderDailyMeals();
        this.saveState();
        this.render();
        App.showToast(`Se registraron ${addedCount} compra(s) del Súper. Puedes editar precios o agregar caducidad.`, '📥');
    },

    /**
     * Abre el Registro de Compras preseleccionando un ingrediente específico
     */
    openWithIngredient(itemId) {
        if (window.PlanComidas) {
            PlanComidas.switchSubTab('registro');
        }
        const selectEl = document.getElementById('purchase-item-select');
        if (selectEl && itemId) {
            selectEl.value = itemId;
            this.onProductSelectChange(itemId);
            const formCard = document.getElementById('purchase-form-card');
            if (formCard) {
                formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    },

    // =========================================================================
    // FILTROS Y ORDENAMIENTO
    // =========================================================================

    setPeriodFilter(period) {
        this.periodFilter = period;
        this.render();
    },

    setFilterMode(mode) {
        this.filterMode = mode;
        this.render();
    },

    setSortBy(sortVal) {
        this.sortBy = sortVal;
        this.render();
    },

    setSearchQuery(q) {
        this.searchQuery = (q || '').trim().toLowerCase();
        this.render();
    },

    isInPeriod(dateStr, period) {
        if (period === 'all') return true;
        const d = this.parseLocalDate(dateStr);
        if (!d) return false;
        const today = this.getTodayDateObj();

        if (period === 'month') {
            return d.getFullYear() === today.getFullYear() && d.getMonth() === today.getMonth();
        }
        if (period === '14days') {
            const diffDays = (today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
            return diffDays >= 0 && diffDays <= 14;
        }
        return true;
    },

    // =========================================================================
    // RENDERIZADO PRINCIPAL
    // =========================================================================

    render() {
        this.updateMenuBadges();
        this.renderStats();
        this.renderExpiryAlertsBanner();
        this.renderFilterChips();
        this.renderEntriesList();
    },

    renderStats() {
        const periodEntries = this.entries.filter(e => this.isInPeriod(e.purchaseDate, this.periodFilter));
        const totalSpent = periodEntries.reduce((sum, e) => sum + (Number(e.cost) || 0), 0);
        const totalItems = periodEntries.length;
        const alerts = this.getAlertCounts();

        const spentEl = document.getElementById('purchase-stat-spent');
        const spentLabelEl = document.getElementById('purchase-stat-spent-label');
        const countEl = document.getElementById('purchase-stat-count');
        const expiryEl = document.getElementById('purchase-stat-expiry');

        const periodLabels = {
            month: 'Gastado este mes',
            '14days': 'Gastado (14 días)',
            all: 'Gasto total histórico'
        };

        if (spentLabelEl) spentLabelEl.textContent = periodLabels[this.periodFilter] || 'Gastado';
        if (spentEl) spentEl.textContent = `$${totalSpent.toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} MXN`;
        if (countEl) countEl.textContent = `${totalItems} ${totalItems === 1 ? 'registro' : 'registros'}`;

        if (expiryEl) {
            if (alerts.expired > 0) {
                expiryEl.textContent = `${alerts.expired} caducado(s) · ${alerts.soon} pronto`;
                expiryEl.className = 'text-base sm:text-lg font-bold text-rose-800';
            } else if (alerts.soon > 0) {
                expiryEl.textContent = `${alerts.soon} por caducar (≤3 d)`;
                expiryEl.className = 'text-base sm:text-lg font-bold text-amber-900';
            } else {
                expiryEl.textContent = 'Todo fresco ✅';
                expiryEl.className = 'text-base sm:text-lg font-bold text-emerald-900';
            }
        }

        // Actualizar botones de periodo
        ['month', '14days', 'all'].forEach(p => {
            const btn = document.getElementById(`purchase-period-btn-${p}`);
            if (!btn) return;
            if (p === this.periodFilter) {
                btn.className = 'flex-1 py-2 px-2.5 rounded-xl text-xs font-bold transition bg-sage-600 text-white shadow-sm';
            } else {
                btn.className = 'flex-1 py-2 px-2.5 rounded-xl text-xs font-semibold transition text-sage-800 hover:bg-sage-100';
            }
        });
    },

    renderExpiryAlertsBanner() {
        const banner = document.getElementById('purchase-expiry-alerts');
        if (!banner) return;

        const alertItems = this.entries
            .map(e => ({ entry: e, expiry: this.getExpiryStatus(e) }))
            .filter(item => item.expiry.status === 'expired' || item.expiry.status === 'soon')
            .sort((a, b) => (a.expiry.daysLeft ?? 0) - (b.expiry.daysLeft ?? 0));

        if (alertItems.length === 0) {
            banner.classList.add('hidden');
            banner.innerHTML = '';
            return;
        }

        const hasExpired = alertItems.some(i => i.expiry.status === 'expired');
        banner.className = `rounded-3xl p-4 border shadow-sm space-y-2.5 ${hasExpired
            ? 'bg-rose-50/90 border-rose-200 text-rose-950'
            : 'bg-amber-50/90 border-amber-200 text-amber-950'
        }`;

        const rowsHtml = alertItems.map(({ entry, expiry }) => {
            const isExp = expiry.status === 'expired';
            return `
                <div class="flex items-center justify-between gap-2 bg-white/80 rounded-2xl px-3 py-2 border ${isExp ? 'border-rose-200/80' : 'border-amber-200/80'}">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-base shrink-0">${entry.icon || '🍽️'}</span>
                        <div class="min-w-0">
                            <span class="text-xs sm:text-sm font-bold text-slate-900 block truncate">${this.escapeHtml(entry.name)} (${this.escapeHtml(entry.quantity)})</span>
                            <span class="text-xs font-semibold ${isExp ? 'text-rose-700' : 'text-amber-800'}">
                                ${isExp ? '🔴' : '🟠'} ${expiry.label} · Cad. ${this.formatMiniDate(entry.expiryDate)}
                            </span>
                        </div>
                    </div>
                    <button type="button" onclick="RegistroCompras.toggleConsumed('${entry.id}')"
                        class="shrink-0 px-3 py-2 min-h-[38px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
                        ✓ Consumido
                    </button>
                </div>
            `;
        }).join('');

        banner.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="text-lg">${hasExpired ? '🚨' : '⏳'}</span>
                <div>
                    <h3 class="text-xs sm:text-sm font-bold">
                        ${hasExpired ? 'Revisa estos alimentos (hay caducados o por vencer)' : 'Alimentos próximos a caducar (≤ 3 días)'}
                    </h3>
                    <p class="text-xs opacity-80">Úsalos primero en tus platillos o márcalos como consumidos.</p>
                </div>
            </div>
            <div class="space-y-1.5">
                ${rowsHtml}
            </div>
        `;
    },

    renderFilterChips() {
        const container = document.getElementById('purchase-filter-chips');
        if (!container) return;

        const alerts = this.getAlertCounts();
        const withExpiryCount = this.entries.filter(e => Boolean(e.expiryDate) && !e.consumed).length;

        const chips = [
            { key: 'all', label: `Todos (${this.entries.length})` },
            { key: 'expiring', label: `⚠️ Por caducar (${alerts.total})` },
            { key: 'with_expiry', label: `📅 Con caducidad (${withExpiryCount})` },
            { key: 'active', label: `🟢 Activos` }
        ];

        container.innerHTML = chips.map(c => {
            const active = this.filterMode === c.key;
            return `
                <button type="button" onclick="RegistroCompras.setFilterMode('${c.key}')"
                    class="px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold transition ${active
                    ? 'bg-sage-600 text-white shadow-sm'
                    : 'bg-sage-50 text-sage-800 hover:bg-sage-100 border border-sage-200/70'
                }">
                    ${c.label}
                </button>
            `;
        }).join('');
    },

    renderEntriesList() {
        const container = document.getElementById('purchase-entries-container');
        if (!container) return;

        let list = [...this.entries];

        // Filtro por periodo
        list = list.filter(e => this.isInPeriod(e.purchaseDate, this.periodFilter));

        // Filtro por chip
        if (this.filterMode === 'expiring') {
            list = list.filter(e => {
                const st = this.getExpiryStatus(e).status;
                return st === 'expired' || st === 'soon';
            });
        } else if (this.filterMode === 'with_expiry') {
            list = list.filter(e => Boolean(e.expiryDate) && !e.consumed);
        } else if (this.filterMode === 'active') {
            list = list.filter(e => !e.consumed);
        }

        // Búsqueda
        if (this.searchQuery) {
            list = list.filter(e =>
                (e.name || '').toLowerCase().includes(this.searchQuery) ||
                (e.category || '').toLowerCase().includes(this.searchQuery) ||
                (e.note || '').toLowerCase().includes(this.searchQuery) ||
                (e.quantity || '').toLowerCase().includes(this.searchQuery)
            );
        }

        // Ordenamiento
        if (this.sortBy === 'date_desc') {
            list.sort((a, b) => (b.purchaseDate || '').localeCompare(a.purchaseDate || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));
        } else if (this.sortBy === 'expiry_asc') {
            list.sort((a, b) => {
                if (a.consumed !== b.consumed) return a.consumed ? 1 : -1;
                if (!a.expiryDate && !b.expiryDate) return 0;
                if (!a.expiryDate) return 1;
                if (!b.expiryDate) return -1;
                return a.expiryDate.localeCompare(b.expiryDate);
            });
        } else if (this.sortBy === 'cost_desc') {
            list.sort((a, b) => (Number(b.cost) || 0) - (Number(a.cost) || 0));
        }

        if (list.length === 0) {
            container.innerHTML = `
                <div class="bg-white rounded-3xl p-8 text-center border border-sage-200/80 space-y-2.5">
                    <span class="text-3xl block">🧾</span>
                    <p class="text-sm font-bold text-slate-800">
                        ${this.entries.length === 0 ? 'Aún no has registrado compras' : 'No hay compras que coincidan con este filtro'}
                    </p>
                    <p class="text-xs text-slate-500 max-w-sm mx-auto">
                        ${this.entries.length === 0
                    ? 'Registra arriba cuánto compraste de cada alimento, su costo real y la fecha de caducidad si aplica, o importa los artículos marcados de tu Lista del Súper.'
                    : 'Prueba cambiando el periodo o quitando los filtros de búsqueda.'}
                    </p>
                </div>
            `;
            return;
        }

        container.innerHTML = list.map(entry => {
            const expiry = this.getExpiryStatus(entry);
            const meta = entry.itemId && window.PlanComidas ? PlanComidas.getIngredientMeta(entry.itemId) : null;

            let expiryBadgeHtml = '';
            if (entry.expiryDate) {
                if (entry.consumed) {
                    expiryBadgeHtml = `<span class="text-xs font-medium bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">✓ Consumido (cad. ${this.formatMiniDate(entry.expiryDate)})</span>`;
                } else if (expiry.status === 'expired') {
                    expiryBadgeHtml = `<span class="text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200 px-2.5 py-0.5 rounded-full">🔴 ${expiry.label}</span>`;
                } else if (expiry.status === 'soon') {
                    expiryBadgeHtml = `<span class="text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200 px-2.5 py-0.5 rounded-full">🟠 ${expiry.label}</span>`;
                } else {
                    expiryBadgeHtml = `<span class="text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">📅 ${expiry.label}</span>`;
                }
            }

            let priceDiffBadge = '';
            if (meta) {
                const estPrice = PlanComidas.shoppingWeeks === 2 ? meta.price2 : meta.price1;
                const diff = Math.round((Number(entry.cost) - estPrice) * 100) / 100;
                if (diff < 0) {
                    priceDiffBadge = `<span class="text-xs font-semibold bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-md">-$${Math.abs(diff)} vs est.</span>`;
                } else if (diff > 0) {
                    priceDiffBadge = `<span class="text-xs font-semibold bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded-md">+$${diff} vs est.</span>`;
                }
            }

            const borderCls = entry.consumed
                ? 'border-slate-200/80 opacity-70'
                : expiry.status === 'expired'
                    ? 'border-rose-300'
                    : expiry.status === 'soon'
                        ? 'border-amber-300'
                        : 'border-sage-200/80';

            return `
                <article class="bg-white rounded-3xl p-4 shadow-sm border ${borderCls} transition space-y-2.5">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex items-start gap-3 min-w-0">
                            <span class="w-10 h-10 rounded-2xl bg-sage-50 border border-sage-200/70 flex items-center justify-center text-xl shrink-0">
                                ${entry.icon || '🛍️'}
                            </span>
                            <div class="min-w-0 space-y-1">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <h4 class="text-sm sm:text-base font-bold ${entry.consumed ? 'line-through text-slate-500' : 'text-slate-900'} leading-snug">
                                        ${this.escapeHtml(entry.name)}
                                    </h4>
                                    <span class="text-xs font-semibold bg-sage-100/80 text-sage-800 px-2 py-0.5 rounded-lg">
                                        📦 ${this.escapeHtml(entry.quantity)}
                                    </span>
                                </div>
                                <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                                    <span>🗓️ Comprado: <strong class="text-slate-700">${this.formatShortDate(entry.purchaseDate)}</strong></span>
                                    ${entry.category ? `<span>· ${this.escapeHtml(entry.category)}</span>` : ''}
                                </div>
                                ${entry.note ? `<p class="text-xs text-slate-500 italic">📝 ${this.escapeHtml(entry.note)}</p>` : ''}
                            </div>
                        </div>

                        <div class="text-right shrink-0 space-y-1">
                            <span class="text-sm sm:text-base font-bold text-slate-900 block">
                                $${Number(entry.cost).toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                                <span class="text-xs font-semibold text-slate-500">MXN</span>
                            </span>
                            ${priceDiffBadge}
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <div class="flex flex-wrap items-center gap-1.5">
                            ${expiryBadgeHtml || '<span class="text-xs text-slate-500">Sin fecha de caducidad</span>'}
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="RegistroCompras.toggleConsumed('${entry.id}')"
                                class="px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold transition ${entry.consumed
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/80'
                }">
                                ${entry.consumed ? '↩️ Reactivar' : '✓ Consumido'}
                            </button>
                            <button type="button" onclick="RegistroCompras.editEntry('${entry.id}')"
                                aria-label="Editar registro de compra"
                                class="px-3 py-2 min-h-[38px] rounded-xl bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200/80 text-xs font-semibold transition"
                                title="Editar registro">
                                ✏️ Editar
                            </button>
                            <button type="button" onclick="RegistroCompras.deleteEntry('${entry.id}')"
                                aria-label="Eliminar registro de compra"
                                class="px-3 py-2 min-h-[38px] rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/70 text-xs font-semibold transition"
                                title="Eliminar registro">
                                🗑️
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    },

    // =========================================================================
    // EXPORTAR Y COPIAR RESUMEN
    // =========================================================================

    exportCsv() {
        if (this.entries.length === 0) {
            App.showToast('No hay compras registradas para exportar', 'ℹ️');
            return;
        }

        const headers = ['Fecha de compra', 'Producto', 'Categoría', 'Cantidad', 'Costo (MXN)', 'Fecha de caducidad', 'Estado', 'Notas'];
        const rows = this.entries.map(e => [
            e.purchaseDate || '',
            e.name || '',
            e.category || '',
            e.quantity || '',
            e.cost !== undefined ? e.cost : '',
            e.expiryDate || 'No aplica',
            e.consumed ? 'Consumido' : (e.expiryDate ? this.getExpiryStatus(e).label : 'Activo'),
            e.note || ''
        ]);

        const filename = `compras-carito-${Storage.getTodayKey()}.csv`;
        Storage.downloadCsv(filename, headers, rows);
        App.showToast('Historial de compras descargado en CSV', '📊');
    },

    copySummary() {
        const periodEntries = this.entries.filter(e => this.isInPeriod(e.purchaseDate, this.periodFilter));
        if (periodEntries.length === 0) {
            App.showToast('No hay compras en este periodo para copiar', 'ℹ️');
            return;
        }

        const totalSpent = periodEntries.reduce((sum, e) => sum + (Number(e.cost) || 0), 0);
        const lines = periodEntries.map(e => {
            const expPart = e.expiryDate ? ` · Cad: ${this.formatMiniDate(e.expiryDate)}` : '';
            const statusPart = e.consumed ? ' [Consumido]' : '';
            return `- ${e.name} (${e.quantity}) — $${e.cost} MXN · Compra: ${this.formatMiniDate(e.purchaseDate)}${expPart}${statusPart}`;
        });

        const text = `🧾 Registro de Compras (Plan de Carito)\nTotal gastado: $${totalSpent.toLocaleString('es-MX')} MXN (${periodEntries.length} artículos)\n\n${lines.join('\n')}`;

        Storage.copyToClipboard(text)
            .then(() => App.showToast('Resumen de compras copiado', '📋'))
            .catch(() => App.showToast('No se pudo copiar automáticamente', '⚠️'));
    }
};

window.RegistroCompras = RegistroCompras;
