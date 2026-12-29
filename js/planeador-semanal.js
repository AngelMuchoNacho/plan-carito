/**
 * Plan de Carito — Planeador Semanal Anti-Desperdicio (planeador-semanal.js)
 * Permite planear el menú de 7 días (especialmente los domingos) eligiendo proteínas,
 * verduras, frutas y estilos deseados para concentrar y reutilizar ingredientes frescos,
 * generando automáticamente una Lista del Súper exacta por Tandas de Frescura.
 */

const PlaneadorSemanal = {
    STORAGE_KEY: 'dieta_blanda_weekly_planner_v1',

    DAY_SHORT: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    DAY_NAMES: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    SLOT_ORDER: ['desayuno', 'colacion1', 'comida', 'colacion2', 'cena'],
    SLOT_LABELS: {
        desayuno: { label: 'Desayuno', icon: '🌅' },
        colacion1: { label: 'Colación 1', icon: '🍎' },
        comida: { label: 'Comida', icon: '🍲' },
        colacion2: { label: 'Colación 2', icon: '🍵' },
        cena: { label: 'Cena', icon: '🌙' }
    },

    // Metadatos de vida útil para los 67 IDs de PlanComidas.SHOPPING_LIST
    VIDA_UTIL: {
        // Proteínas
        pollo: { tier: 'fresco', diasFrescos: 4, congelable: true, grupo: 'proteina', tipFresco: 'En refri 2 días; congela la mitad para Jue–Dom' },
        carne_pavo: { tier: 'fresco', diasFrescos: 3, congelable: true, grupo: 'proteina', tipFresco: 'Congela porciones si no se usa en 48 h' },
        pescado: { tier: 'ultra_fresco', diasFrescos: 2, congelable: true, grupo: 'proteina', tipFresco: 'Muy delicado: úsalo en 2 días o mantén congelado' },
        salmon: { tier: 'fresco', diasFrescos: 3, congelable: true, grupo: 'proteina', tipFresco: 'Mejor congelar la porción de la segunda mitad' },
        res_magra: { tier: 'fresco', diasFrescos: 4, congelable: true, grupo: 'proteina', tipFresco: 'Divide y congela lo que no uses en 2–3 días' },
        jamon_pavo: { tier: 'fresco', diasFrescos: 5, congelable: false, grupo: 'proteina', tipFresco: 'Abierto dura 4–5 días en refri' },
        huevo: { tier: 'refrigerado', diasFrescos: 14, congelable: false, grupo: 'proteina', tipFresco: 'Dura 2–3 semanas en refrigeración' },
        atun: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'proteina', tipFresco: 'Larga duración en alacena' },
        lentejas: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'proteina', tipFresco: 'Larga duración en frasco seco' },

        // Verduras
        flor_calabaza: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'verdura', tipFresco: 'Se marchita rápido: envuelve en servilleta húmeda' },
        espinaca: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'verdura', tipFresco: 'Pon una servilleta seca en la bolsa' },
        cilantro: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'verdura', tipFresco: 'Úsalo fresco en 3 días o guarda tallos en agua' },
        perejil: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'verdura', tipFresco: 'Tallos en un vasito con agua dentro del refri' },
        champinones: { tier: 'fresco', diasFrescos: 4, congelable: false, grupo: 'verdura', tipFresco: 'Guarda en bolsa de papel (no plástico cerrado)' },
        setas: { tier: 'fresco', diasFrescos: 4, congelable: false, grupo: 'verdura', tipFresco: 'Guarda secas en bolsa de papel por 3–4 días' },
        calabacita: { tier: 'fresco', diasFrescos: 5, congelable: false, grupo: 'verdura', tipFresco: 'Mantén seca en el cajón de verduras' },
        ejotes: { tier: 'fresco', diasFrescos: 5, congelable: false, grupo: 'verdura', tipFresco: 'En bolsa perforada con servilleta seca' },
        nopales: { tier: 'fresco', diasFrescos: 5, congelable: false, grupo: 'verdura', tipFresco: 'Guarda en recipiente hermético sin humedad' },
        aguacate: { tier: 'fresco', diasFrescos: 5, congelable: false, grupo: 'verdura', tipFresco: 'Elige unos maduros y otros firmes para Jue–Dom' },
        jitomate: { tier: 'fresco', diasFrescos: 6, congelable: false, grupo: 'verdura', tipFresco: 'Separa los más maduros para los primeros días' },
        chayote: { tier: 'refrigerado', diasFrescos: 10, congelable: false, grupo: 'verdura', tipFresco: 'Dura más de 1 semana en refri' },
        zanahoria: { tier: 'refrigerado', diasFrescos: 14, congelable: false, grupo: 'verdura', tipFresco: 'Excelente duración en el cajón de verduras' },
        betabel: { tier: 'refrigerado', diasFrescos: 14, congelable: false, grupo: 'verdura', tipFresco: 'Entero y sin hojas dura 2+ semanas' },
        papa: { tier: 'despensa', diasFrescos: 21, congelable: false, grupo: 'verdura', tipFresco: 'Lugar fresco, seco y oscuro' },
        camote: { tier: 'despensa', diasFrescos: 21, congelable: false, grupo: 'verdura', tipFresco: 'Lugar fresco, seco y oscuro' },

        // Frutas
        fresas: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'fruta', tipFresco: 'Lava solo las del día; el resto secas en refri' },
        papaya: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'fruta', tipFresco: 'Abierta dura 3 días; pide ½ pieza o trozo' },
        melon: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'fruta', tipFresco: 'Abierto dura 3 días; compra ½ melón' },
        moras_azules: { tier: 'fresco', diasFrescos: 4, congelable: false, grupo: 'fruta', tipFresco: 'Lava justo antes de comer; si sobran congela para smoothies' },
        platano: { tier: 'fresco', diasFrescos: 5, congelable: false, grupo: 'fruta', tipFresco: 'Elige un manojo pintón para cubrir toda la semana' },
        pera: { tier: 'fresco', diasFrescos: 6, congelable: false, grupo: 'fruta', tipFresco: 'Compra unas firmes para madurar a mitad de semana' },
        uvas: { tier: 'fresco', diasFrescos: 6, congelable: false, grupo: 'fruta', tipFresco: 'Guarda secas en refri y lava solo tu porción' },
        manzana: { tier: 'refrigerado', diasFrescos: 14, congelable: false, grupo: 'fruta', tipFresco: 'Dura 2+ semanas en refrigeración' },
        limon: { tier: 'refrigerado', diasFrescos: 14, congelable: false, grupo: 'fruta', tipFresco: 'Dura ~2 semanas en refri' },

        // Lácteos y bebidas
        requeson: { tier: 'ultra_fresco', diasFrescos: 3, congelable: false, grupo: 'lacteo', tipFresco: 'Abierto dura 3–4 días bien tapado' },
        panela: { tier: 'fresco', diasFrescos: 6, congelable: false, grupo: 'lacteo', tipFresco: 'Guarda en recipiente hermético con papel absorbente' },
        queso_cottage: { tier: 'fresco', diasFrescos: 5, congelable: false, grupo: 'lacteo', tipFresco: 'Usa cuchara limpia; dura 4–5 días abierto' },
        queso_oaxaca: { tier: 'fresco', diasFrescos: 6, congelable: false, grupo: 'lacteo', tipFresco: 'Bien cerrado en la parte más fría del refri' },
        yogur: { tier: 'refrigerado', diasFrescos: 10, congelable: false, grupo: 'lacteo', tipFresco: 'Mantén tapado; revisa caducidad del bote' },
        bebida_avena: { tier: 'refrigerado', diasFrescos: 10, congelable: false, grupo: 'lacteo', tipFresco: 'Cerrada es despensa; abierta dura 5–7 días' },

        // Cereales y pan
        tortilla: { tier: 'fresco', diasFrescos: 6, congelable: false, grupo: 'cereal', tipFresco: 'En refri 5–6 días; puedes congelar por paquetes' },
        pan_blanco: { tier: 'refrigerado', diasFrescos: 10, congelable: false, grupo: 'cereal', tipFresco: 'Bien cerrado en lugar fresco (o refri en clima cálido)' },
        pan_integral: { tier: 'refrigerado', diasFrescos: 10, congelable: false, grupo: 'cereal', tipFresco: 'Dura más si se guarda bien sellado' },
        tortilla_harina_integral: { tier: 'refrigerado', diasFrescos: 10, congelable: false, grupo: 'cereal', tipFresco: 'Refrigerar después de abrir' },
        galletas_avena: { tier: 'despensa', diasFrescos: 60, congelable: false, grupo: 'cereal', tipFresco: 'Guardar en recipiente hermético' },
        avena: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'cereal', tipFresco: 'Larga duración en alacena' },
        arroz: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'cereal', tipFresco: 'Larga duración en alacena' },
        pasta: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'cereal', tipFresco: 'Larga duración en alacena' },
        maicena: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'cereal', tipFresco: 'Larga duración en alacena' },
        galletas_saladas: { tier: 'despensa', diasFrescos: 60, congelable: false, grupo: 'cereal', tipFresco: 'Mantener bien selladas' },
        galletas_maria: { tier: 'despensa', diasFrescos: 60, congelable: false, grupo: 'cereal', tipFresco: 'Mantener bien selladas' },
        tostadas_horneadas: { tier: 'despensa', diasFrescos: 60, congelable: false, grupo: 'cereal', tipFresco: 'Mantener bien selladas' },

        // Líquidos, aderezos y extras
        mayonesa: { tier: 'despensa', diasFrescos: 45, congelable: false, grupo: 'despensa', tipFresco: 'Refrigerar una vez abierta' },
        te_manzanilla: { tier: 'despensa', diasFrescos: 365, congelable: false, grupo: 'despensa', tipFresco: 'Lugar seco' },
        te_hierbabuena: { tier: 'despensa', diasFrescos: 365, congelable: false, grupo: 'despensa', tipFresco: 'Lugar seco' },
        te_tila: { tier: 'despensa', diasFrescos: 365, congelable: false, grupo: 'despensa', tipFresco: 'Lugar seco' },
        canela: { tier: 'despensa', diasFrescos: 365, congelable: false, grupo: 'despensa', tipFresco: 'Lugar seco' },
        suero: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'despensa', tipFresco: 'Una vez abierto consumir en 24 h' },
        gelatina: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'despensa', tipFresco: 'Preparada dura 4–5 días en refri' },
        gelatina_sin_azucar: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'despensa', tipFresco: 'Preparada dura 4–5 días en refri' },
        aceite_oliva: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'despensa', tipFresco: 'Guardar lejos de la luz y el calor' },
        crema_cacahuate: { tier: 'despensa', diasFrescos: 90, congelable: false, grupo: 'despensa', tipFresco: 'Mantener bien tapada' },
        miel: { tier: 'despensa', diasFrescos: 365, congelable: false, grupo: 'despensa', tipFresco: 'Temperatura ambiente' },
        miel_maple: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'despensa', tipFresco: 'Refrigerar después de abrir' },
        polvo_hornear: { tier: 'despensa', diasFrescos: 180, congelable: false, grupo: 'despensa', tipFresco: 'Mantener bien cerrado y seco' },
        nuez: { tier: 'despensa', diasFrescos: 90, congelable: false, grupo: 'despensa', tipFresco: 'Frasco hermético en lugar fresco' },
        almendra: { tier: 'despensa', diasFrescos: 90, congelable: false, grupo: 'despensa', tipFresco: 'Frasco hermético en lugar fresco' }
    },

    WAVE_META: {
        tanda1: {
            key: 'tanda1',
            icon: '⚡',
            title: 'Tanda 1 · Frescos Lun–Mié',
            subtitle: 'Comprar el domingo o lunes para usarlos primero',
            badgeCls: 'bg-amber-100 text-amber-900 border-amber-200/80',
            headerCls: 'text-amber-900'
        },
        tanda2: {
            key: 'tanda2',
            icon: '🌿',
            title: 'Tanda 2 · Frescos Jue–Dom',
            subtitle: 'Comprar a mitad de semana (miércoles o jueves)',
            badgeCls: 'bg-emerald-100 text-emerald-900 border-emerald-200/80',
            headerCls: 'text-emerald-900'
        },
        congelable: {
            key: 'congelable',
            icon: '❄️',
            title: 'Proteínas Congelables',
            subtitle: 'Puedes comprar una vez y congelar porciones para Jue–Dom',
            badgeCls: 'bg-sky-100 text-sky-900 border-sky-200/80',
            headerCls: 'text-sky-900'
        },
        despensa: {
            key: 'despensa',
            icon: '🫙',
            title: 'Despensa y Larga Duración',
            subtitle: 'Duran 1–2+ semanas; revisa Mi Alacena antes de comprar',
            badgeCls: 'bg-sage-100 text-sage-800 border-sage-200/80',
            headerCls: 'text-sage-900'
        }
    },

    STYLES: [
        { key: 'caldos', icon: '🍲', label: 'Caldos y sopas', desc: 'Reconfortantes y fáciles de digerir' },
        { key: 'tacos', icon: '🌮', label: 'Tacos y quesadillas', desc: 'Al comal, prácticos y caseros' },
        { key: 'hotcakes', icon: '🥞', label: 'Hot cakes y crepas', desc: 'De harina de avena suaves' },
        { key: 'pures', icon: '🥔', label: 'Purés y al vapor', desc: 'Texturas muy amables' },
        { key: 'thermomix', icon: '🤖', label: 'Rápidas en TM6', desc: 'Recetas con guía Thermomix TM6' },
        { key: 'bowls', icon: '🥣', label: 'Bowls y frescos', desc: 'Yogur, avena cremosa y frutas' }
    ],

    // Referencia de usos semanales esperados para escalar el precio desde price1
    TYPICAL_WEEK_USES: {
        pollo: 5, carne_pavo: 2, pescado: 2, huevo: 6, jamon_pavo: 3, atun: 2, salmon: 2, res_magra: 2, lentejas: 2,
        flor_calabaza: 2, camote: 2, manzana: 4, pera: 2, platano: 4, papa: 3, zanahoria: 5, calabacita: 4, chayote: 3,
        perejil: 3, aguacate: 3, espinaca: 3, jitomate: 3, champinones: 2, ejotes: 2, nopales: 2, papaya: 2, melon: 2,
        fresas: 2, cilantro: 2, moras_azules: 2, betabel: 2, setas: 2, uvas: 2,
        tortilla: 6, pan_blanco: 6, galletas_avena: 2, avena: 4, arroz: 4, pasta: 2, maicena: 1,
        galletas_saladas: 2, galletas_maria: 3, pan_integral: 3, tostadas_horneadas: 2, tortilla_harina_integral: 2,
        panela: 4, requeson: 2, yogur: 4, queso_oaxaca: 2, bebida_avena: 3, queso_cottage: 3,
        mayonesa: 2, te_manzanilla: 5, te_hierbabuena: 4, te_tila: 2, canela: 4, suero: 1,
        gelatina: 2, gelatina_sin_azucar: 2, aceite_oliva: 5, crema_cacahuate: 2, miel: 3,
        limon: 2, polvo_hornear: 2, miel_maple: 2, nuez: 3, almendra: 3
    },

    // Estado persistido
    state: {
        lastPlannedWeekKey: null,
        dismissedSundayDate: null,
        preferences: {
            selectedProteins: ['pollo', 'huevo', 'pescado'],
            selectedVeggies: ['calabacita', 'zanahoria', 'chayote'],
            selectedFruits: ['manzana', 'platano'],
            selectedStyles: ['caldos', 'tacos'],
            controlMode: 'minimal' // 'minimal' | 'balanced'
        }
    },

    // Estado temporal del asistente modal
    wizard: {
        open: false,
        step: 1,
        selectedProteins: [],
        selectedVeggies: [],
        selectedFruits: [],
        selectedStyles: [],
        controlMode: 'minimal',
        previewDays: null,
        previewSummary: null,
        previewBlocks: null,
        seedOffset: 0
    },

    init() {
        this.loadState();
        this.renderSundayBanner();
    },

    loadState() {
        const saved = (typeof Storage !== 'undefined' && Storage.get)
            ? Storage.get(this.STORAGE_KEY, null)
            : null;
        if (saved && typeof saved === 'object') {
            this.state = {
                lastPlannedWeekKey: saved.lastPlannedWeekKey || null,
                dismissedSundayDate: saved.dismissedSundayDate || null,
                preferences: {
                    selectedProteins: Array.isArray(saved.preferences?.selectedProteins) ? saved.preferences.selectedProteins : ['pollo', 'huevo', 'pescado'],
                    selectedVeggies: Array.isArray(saved.preferences?.selectedVeggies) ? saved.preferences.selectedVeggies : ['calabacita', 'zanahoria', 'chayote'],
                    selectedFruits: Array.isArray(saved.preferences?.selectedFruits) ? saved.preferences.selectedFruits : ['manzana', 'platano'],
                    selectedStyles: Array.isArray(saved.preferences?.selectedStyles) ? saved.preferences.selectedStyles : ['caldos', 'tacos'],
                    controlMode: saved.preferences?.controlMode === 'balanced' ? 'balanced' : 'minimal'
                }
            };
        }
    },

    saveState() {
        if (typeof Storage !== 'undefined' && Storage.set) {
            Storage.set(this.STORAGE_KEY, this.state);
        }
    },

    // =========================================================================
    // HELPERS PUROS DE FECHA Y DOMINGO
    // =========================================================================

    formatDateKey(date = new Date()) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    },

    isSunday(now = new Date()) {
        return now instanceof Date && now.getDay() === 0;
    },

    getTargetWeekMondayKey(now = new Date()) {
        const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const day = base.getDay();
        // Si es domingo (0), planea la semana que empieza mañana lunes (+1).
        // Si es lun–sáb (1–6), devuelve el lunes de la semana en curso.
        const diff = day === 0 ? 1 : 1 - day;
        base.setDate(base.getDate() + diff);
        return this.formatDateKey(base);
    },

    shouldShowSundayPrompt(now = new Date(), stateObj = this.state) {
        if (!this.isSunday(now)) return false;
        const targetMonday = this.getTargetWeekMondayKey(now);
        const todayKey = this.formatDateKey(now);
        if (stateObj && stateObj.lastPlannedWeekKey === targetMonday) return false;
        if (stateObj && stateObj.dismissedSundayDate === todayKey) return false;
        return true;
    },

    dismissSundayPrompt() {
        this.state.dismissedSundayDate = this.formatDateKey(new Date());
        this.saveState();
        this.renderSundayBanner();
    },

    // =========================================================================
    // METADATOS DE FRESCURA Y ESTILOS
    // =========================================================================

    getFreshnessMeta(itemId) {
        return this.VIDA_UTIL[itemId] || {
            tier: 'despensa',
            diasFrescos: 30,
            congelable: false,
            grupo: 'despensa',
            tipFresco: 'Guardar en lugar fresco y seco'
        };
    },

    isDelicatePerishable(itemId) {
        const meta = this.getFreshnessMeta(itemId);
        return (meta.tier === 'ultra_fresco' || meta.tier === 'fresco') && !meta.congelable;
    },

    isFreshItem(itemId) {
        const meta = this.getFreshnessMeta(itemId);
        return meta.tier === 'ultra_fresco' || meta.tier === 'fresco';
    },

    getTierBadge(itemId) {
        const meta = this.getFreshnessMeta(itemId);
        if (meta.congelable && (meta.tier === 'ultra_fresco' || meta.tier === 'fresco')) {
            return { label: '❄️ Congelable', cls: 'bg-sky-50 text-sky-800 border-sky-200/80' };
        }
        if (meta.tier === 'ultra_fresco') {
            return { label: `⚡ ${meta.diasFrescos}d`, cls: 'bg-amber-100 text-amber-900 border-amber-200/80' };
        }
        if (meta.tier === 'fresco') {
            return { label: `🌿 ${meta.diasFrescos}d`, cls: 'bg-emerald-50 text-emerald-800 border-emerald-200/80' };
        }
        if (meta.tier === 'refrigerado') {
            return { label: '🍏 7–14d', cls: 'bg-teal-50 text-teal-800 border-teal-200/70' };
        }
        return { label: '🫙 Despensa', cls: 'bg-slate-100 text-slate-600 border-slate-200/70' };
    },

    recipeMatchesStyle(opt, detail, styleKey) {
        if (!opt) return false;
        const text = `${opt.title || ''} ${opt.desc || ''}`.toLowerCase();
        const utensils = (opt.utensils || []).join(' ').toLowerCase();
        switch (styleKey) {
            case 'caldos':
                return /caldo|sopa|fideo|lentejas|albóndigas|albondigas|caldillo/.test(text);
            case 'tacos':
                return /taco|taquito|quesadilla|tostada|wrap|sándwich|sandwich|entomatada/.test(text);
            case 'hotcakes':
                return Boolean(opt.isHotcake) || /hot cake|crepa|pan francés|pan frances/.test(text);
            case 'pures':
                return /puré|pure|papilla|compota|vapor|empapelado|machacad/.test(text);
            case 'thermomix':
                return Boolean(detail && detail.thermomix) || /thermomix|tm6/.test(utensils);
            case 'bowls':
                return /bowl|yogur|smoothie|papaya|melón|melon|fresas|mora|mousse|ensalada|avena cremosa/.test(text);
            default:
                return false;
        }
    },

    // =========================================================================
    // RESOLUCIÓN DE RECETAS Y CONTEXTO (PURO)
    // =========================================================================

    isMealAllowed(opt, stage, diarrheaMode, condCtx) {
        if (!opt) return false;
        const condMod = (typeof Condiciones !== 'undefined' ? Condiciones : (typeof window !== 'undefined' ? window.Condiciones : null));
        if (diarrheaMode) {
            if (opt.hasDairy || opt.stage === 'transicion' || opt.stage === 'nutriologa') return false;
            if (condMod && typeof condMod.esPermitidaEnModo === 'function' && !condMod.esPermitidaEnModo(opt.id, condCtx)) return false;
            return true;
        }
        if (stage === 'blanda') {
            return opt.stage !== 'transicion' && opt.stage !== 'nutriologa';
        }
        if (stage === 'nutriologa') {
            if (condMod && typeof condMod.esPermitidaEnModo === 'function') {
                return condMod.esPermitidaEnModo(opt.id, condCtx);
            }
            return true;
        }
        // transicion
        if (condCtx && condCtx.estricta && condMod && typeof condMod.esPermitidaEnModo === 'function') {
            return condMod.esPermitidaEnModo(opt.id, condCtx);
        }
        return true;
    },

    resolveEffectiveMeal(dayPlan, slotKey, options = {}) {
        const mealOptions = options.mealOptions || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.MEAL_OPTIONS : {});
        const stage = options.stage || 'transicion';
        const diarrheaMode = Boolean(options.diarrheaMode);
        const condCtx = options.condCtx || { lista: ['colitis'], colitis: true, gastritis: false, sop: false, estricta: false, diarrea: diarrheaMode, brote: diarrheaMode };
        const condMod = options.condicionesModule || (typeof Condiciones !== 'undefined' ? Condiciones : (typeof window !== 'undefined' ? window.Condiciones : null));

        const list = mealOptions[slotKey] || [];
        if (list.length === 0) return null;
        const mealId = dayPlan ? dayPlan[slotKey] : null;
        let meal = list.find(m => m.id === mealId) || list[0];

        if (diarrheaMode && (meal.hasDairy || meal.stage === 'transicion' || meal.stage === 'nutriologa') && meal.fallbackId) {
            const fb = list.find(m => m.id === meal.fallbackId);
            if (fb) meal = fb;
        } else if (condCtx.estricta && condMod && typeof condMod.esPermitidaEnModo === 'function' && !condMod.esPermitidaEnModo(meal.id, condCtx)) {
            const strictFb = meal.strictFallbackId ? list.find(m => m.id === meal.strictFallbackId) : null;
            if (strictFb && condMod.esPermitidaEnModo(strictFb.id, condCtx)) {
                meal = strictFb;
            } else {
                const allowed = list.find(m => this.isMealAllowed(m, stage, diarrheaMode, condCtx));
                if (allowed) meal = allowed;
            }
        }
        return meal;
    },

    // =========================================================================
    // FORMATEO DE CANTIDADES Y CONSTRUCCIÓN DE ÍNDICE DE TIENDA
    // =========================================================================

    buildShopListIndex(shoppingList) {
        const map = {};
        if (!Array.isArray(shoppingList)) return map;
        shoppingList.forEach((group, gIdx) => {
            (group.items || []).forEach((item, iIdx) => {
                map[item.id] = {
                    ...item,
                    category: group.category,
                    categoryIcon: group.icon,
                    shoppingKey: `${gIdx}-${iIdx}`,
                    gIdx,
                    iIdx
                };
            });
        });
        return map;
    },

    roundNice(val) {
        if (!val || val <= 0) return 0;
        if (val < 1) return Math.max(0.5, Math.round(val * 2) / 2);
        if (val < 10) return Math.round(val * 2) / 2;
        if (val < 50) return Math.round(val);
        return Math.round(val / 25) * 25;
    },

    formatFraction(val) {
        const rounded = Math.round(val * 2) / 2;
        if (rounded === 0.5) return '½';
        const str = String(rounded);
        return str.endsWith('.5') ? str.replace('.5', '½') : str;
    },

    formatAggregatedQty(foodId, agg, meta, alimentosCatalog) {
        const fallbackQty = (meta && meta.qty1) ? meta.qty1 : 'Según uso';
        const food = alimentosCatalog ? alimentosCatalog[foodId] : null;
        if (!agg || (!agg.baseTotal && !agg.fallbackCount)) return fallbackQty;
        if (!food || !agg.baseTotal) {
            return `${fallbackQty} (${agg.uses} ${agg.uses === 1 ? 'uso' : 'usos'})`;
        }

        const total = agg.baseTotal;
        const unitMap = food.unidades || {};

        // Si el alimento se mide en base 100 g / 100 ml
        if (food.porCantidad === 100) {
            const isLiquid = unitMap.ml === 1 && unitMap.g !== 1;
            if (isLiquid) {
                if (total >= 1000) {
                    return `~${(Math.round((total / 1000) * 10) / 10)} L`;
                }
                const ml = Math.max(50, Math.round(total / 25) * 25);
                return `~${ml} ml`;
            }
            if (total >= 1000) {
                return `~${(Math.round((total / 1000) * 10) / 10)} kg`;
            }
            const grams = Math.max(25, Math.round(total / 25) * 25);
            return `~${grams} g`;
        }

        // Unidades discretas (pza, sobre, rebanada, cda, cdita, taza, lata, filete)
        const baseUnit = agg.primaryUnit || 'pza';
        if (baseUnit === 'sobre') {
            const n = Math.max(1, Math.ceil(total));
            return `${n} ${n === 1 ? 'sobre' : 'sobres'}`;
        }
        if (baseUnit === 'lata') {
            const n = Math.max(1, Math.ceil(total));
            return `${n} ${n === 1 ? 'lata' : 'latas'}`;
        }
        if (baseUnit === 'taza') {
            const q = this.formatFraction(Math.max(0.5, total));
            return `~${q} ${total <= 1 ? 'taza' : 'tazas'}`;
        }
        if (baseUnit === 'rebanada' || baseUnit === 'lamina') {
            const n = Math.max(1, Math.ceil(total));
            return `${n} ${n === 1 ? 'rebanada' : 'rebanadas'}`;
        }
        if (baseUnit === 'cdita') {
            const q = this.formatFraction(Math.max(1, total));
            return `~${q} ${total <= 1 ? 'cdita' : 'cditas'}`;
        }
        if (baseUnit === 'cda') {
            const q = this.formatFraction(Math.max(1, total));
            return `~${q} ${total <= 1 ? 'cda' : 'cdas'}`;
        }
        if (baseUnit === 'gota' || baseUnit === 'pizca' || baseUnit === 'rama') {
            return fallbackQty;
        }
        if (baseUnit === 'pza' || baseUnit === 'filete') {
            const n = Math.max(1, Math.ceil(total));
            const label = baseUnit === 'filete'
                ? (n === 1 ? 'filete' : 'filetes')
                : (n === 1 ? 'pza' : 'pzas');
            return `${n} ${label}`;
        }

        return `${fallbackQty} (${agg.uses} ${agg.uses === 1 ? 'uso' : 'usos'})`;
    },

    estimateScaledPrice(foodId, uses, meta) {
        const basePrice = (meta && Number(meta.price1)) ? Number(meta.price1) : 30;
        const freshMeta = this.getFreshnessMeta(foodId);
        // Productos de despensa se compran en empaque completo
        if (freshMeta.tier === 'despensa' || freshMeta.tier === 'refrigerado') {
            return basePrice;
        }
        const typical = this.TYPICAL_WEEK_USES[foodId] || 3;
        const ratio = Math.max(0.4, Math.min(1.8, uses / typical));
        const raw = basePrice * ratio;
        return Math.max(10, Math.round(raw / 2) * 2);
    },

    // =========================================================================
    // MOTOR PURO: LISTA DEL SÚPER INTELIGENTE POR SEMANA Y TANDAS
    // =========================================================================

    buildSmartWeeklyShoppingList(weekDays, options = {}) {
        const shoppingList = options.shoppingList || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.SHOPPING_LIST : []);
        const shopIndex = options.shopListIndex || this.buildShopListIndex(shoppingList);
        const recetasDetalle = options.recetasDetalle || (typeof RECETAS_DETALLE !== 'undefined' ? RECETAS_DETALLE : (typeof window !== 'undefined' ? window.RECETAS_DETALLE : {}));
        const mealIngredients = options.mealIngredients || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.MEAL_INGREDIENTS : {});
        const alimentosCatalog = options.alimentosCatalog || (typeof Alimentos !== 'undefined' ? Alimentos.CATALOGO : (typeof window !== 'undefined' && window.Alimentos ? window.Alimentos.CATALOGO : {}));
        const condMod = options.condicionesModule || (typeof Condiciones !== 'undefined' ? Condiciones : (typeof window !== 'undefined' ? window.Condiciones : null));
        const condCtx = options.condCtx || { lista: ['colitis'], colitis: true, gastritis: false, sop: false, estricta: false, diarrea: Boolean(options.diarrheaMode), brote: Boolean(options.diarrheaMode) };
        const pantryItems = options.pantryItems || {};
        const stage = options.stage || 'transicion';
        const diarrheaMode = Boolean(options.diarrheaMode);
        const mealOptions = options.mealOptions || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.MEAL_OPTIONS : {});

        const aggMap = {};
        const ensureAgg = (foodId) => {
            if (!aggMap[foodId]) {
                aggMap[foodId] = {
                    foodId,
                    uses: 0,
                    daysUsedSet: new Set(),
                    tanda1Uses: 0,
                    tanda2Uses: 0,
                    baseTotal: 0,
                    primaryUnit: null,
                    fallbackCount: 0,
                    meals: []
                };
            }
            return aggMap[foodId];
        };

        const daysArr = Array.isArray(weekDays) ? weekDays.slice(0, 7) : [];
        daysArr.forEach((dayPlan, dayIdx) => {
            if (!dayPlan) return;
            this.SLOT_ORDER.forEach(slotKey => {
                const meal = this.resolveEffectiveMeal(dayPlan, slotKey, {
                    mealOptions,
                    stage,
                    diarrheaMode,
                    condCtx,
                    condicionesModule: condMod
                });
                if (!meal) return;

                const detail = recetasDetalle ? recetasDetalle[meal.id] : null;
                let addedAny = false;

                if (detail && Array.isArray(detail.items) && detail.items.length > 0) {
                    const transformed = (condMod && typeof condMod.transformarItems === 'function')
                        ? condMod.transformarItems(detail.items, condCtx)
                        : detail.items;

                    const seenInMeal = new Set();
                    transformed.forEach(item => {
                        if (!item || item.omitido || !(Number(item.qty) > 0)) return;
                        const fid = item.foodId;
                        if (!fid || !shopIndex[fid]) return;

                        const entry = ensureAgg(fid);
                        if (!seenInMeal.has(fid)) {
                            entry.uses++;
                            entry.daysUsedSet.add(dayIdx);
                            if (dayIdx <= 2) entry.tanda1Uses++;
                            else entry.tanda2Uses++;
                            entry.meals.push(meal.title || meal.id);
                            seenInMeal.add(fid);
                        }

                        const food = alimentosCatalog ? alimentosCatalog[fid] : null;
                        if (food && food.unidades && item.unit && food.unidades[item.unit] !== undefined) {
                            const factor = food.unidades[item.unit];
                            entry.baseTotal += Number(item.qty) * factor;
                            if (!entry.primaryUnit) {
                                entry.primaryUnit = (food.porCantidad === 100)
                                    ? (food.unidades.ml === 1 && food.unidades.g !== 1 ? 'ml' : 'g')
                                    : (item.unit === 'g' || item.unit === 'ml' ? (food.unidades.pza ? 'pza' : item.unit) : item.unit);
                            }
                        } else {
                            entry.fallbackCount++;
                            if (!entry.primaryUnit && item.unit) entry.primaryUnit = item.unit;
                        }
                    });
                    addedAny = true;
                }

                if (!addedAny) {
                    const ids = mealIngredients[meal.id] || [];
                    ids.forEach(fid => {
                        if (!shopIndex[fid]) return;
                        const entry = ensureAgg(fid);
                        entry.uses++;
                        entry.daysUsedSet.add(dayIdx);
                        if (dayIdx <= 2) entry.tanda1Uses++;
                        else entry.tanda2Uses++;
                        entry.fallbackCount++;
                        entry.meals.push(meal.title || meal.id);
                    });
                }
            });
        });

        const waves = { tanda1: [], tanda2: [], congelable: [], despensa: [] };
        const items = [];
        let freshCount = 0;
        let singleUseWarnings = 0;
        let totalCost = 0;

        Object.values(aggMap).forEach(agg => {
            const meta = shopIndex[agg.foodId];
            if (!meta) return;
            const freshMeta = this.getFreshnessMeta(agg.foodId);
            const daysUsed = Array.from(agg.daysUsedSet).sort((a, b) => a - b);
            const daysLabel = daysUsed.map(d => this.DAY_SHORT[d]).join(', ');
            const qtyLabel = this.formatAggregatedQty(agg.foodId, agg, meta, alimentosCatalog);
            const estimatedPrice = this.estimateScaledPrice(agg.foodId, agg.uses, meta);
            const isFresh = freshMeta.tier === 'ultra_fresco' || freshMeta.tier === 'fresco';
            const wasteRisk = isFresh && !freshMeta.congelable && agg.uses === 1;
            const inPantry = Boolean(pantryItems[agg.foodId]);

            let wave = 'despensa';
            let splitHalf = false;
            if (freshMeta.congelable && isFresh && freshMeta.grupo === 'proteina') {
                wave = 'congelable';
            } else if (isFresh && !freshMeta.congelable) {
                if (agg.tanda1Uses > 0 && agg.tanda2Uses === 0) {
                    wave = 'tanda1';
                } else if (agg.tanda1Uses === 0 && agg.tanda2Uses > 0) {
                    wave = 'tanda2';
                } else {
                    wave = 'tanda1';
                    splitHalf = true;
                }
            }

            if (isFresh) freshCount++;
            if (wasteRisk) singleUseWarnings++;
            totalCost += estimatedPrice;

            const record = {
                id: agg.foodId,
                shoppingKey: meta.shoppingKey,
                name: meta.name,
                shortName: meta.shortName,
                category: meta.category,
                categoryIcon: meta.categoryIcon,
                tier: freshMeta.tier,
                diasFrescos: freshMeta.diasFrescos,
                congelable: freshMeta.congelable,
                tipFresco: freshMeta.tipFresco,
                grupo: freshMeta.grupo,
                uses: agg.uses,
                daysUsed,
                daysLabel,
                tanda1Uses: agg.tanda1Uses,
                tanda2Uses: agg.tanda2Uses,
                qtyLabel,
                estimatedPrice,
                basePrice1: meta.price1,
                wave,
                splitHalf,
                wasteRisk,
                inPantry,
                isRefill: false
            };

            items.push(record);
            waves[wave].push(record);

            // Si un ultra_fresco no congelable se usa en ambas mitades de la semana, agregar recordatorio de reposición en Tanda 2
            if (splitHalf && freshMeta.tier === 'ultra_fresco') {
                const days2 = daysUsed.filter(d => d >= 3);
                waves.tanda2.push({
                    ...record,
                    isRefill: true,
                    daysUsed: days2,
                    daysLabel: days2.map(d => this.DAY_SHORT[d]).join(', '),
                    uses: agg.tanda2Uses,
                    qtyLabel: `Reponer fresco (${agg.tanda2Uses} ${agg.tanda2Uses === 1 ? 'uso' : 'usos'})`,
                    estimatedPrice: 0 // ya contabilizado en el total de la semana
                });
            }
        });

        // Ordenar cada tanda: riesgo de desperdicio primero, luego más urgente/fresco
        const tierRank = { ultra_fresco: 0, fresco: 1, refrigerado: 2, despensa: 3 };
        const sortWave = (arr) => arr.sort((a, b) =>
            (Number(b.wasteRisk) - Number(a.wasteRisk)) ||
            ((tierRank[a.tier] ?? 9) - (tierRank[b.tier] ?? 9)) ||
            (a.daysUsed[0] ?? 0) - (b.daysUsed[0] ?? 0) ||
            a.shortName.localeCompare(b.shortName)
        );
        Object.keys(waves).forEach(k => sortWave(waves[k]));
        sortWave(items);

        return {
            items,
            waves,
            stats: {
                totalItems: items.length,
                freshCount,
                singleUseWarnings,
                totalCost,
                tanda1Count: waves.tanda1.length,
                tanda2Count: waves.tanda2.length,
                congelableCount: waves.congelable.length,
                despensaCount: waves.despensa.length
            }
        };
    },

    // =========================================================================
    // MOTOR PURO: GENERADOR DE MENÚ SEMANAL ANTI-DESPERDICIO
    // =========================================================================

    seededRandom(seed) {
        let s = seed % 2147483647;
        if (s <= 0) s += 2147483646;
        return () => {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    },

    generateWeeklyMenu(options = {}) {
        const stage = options.stage || 'transicion';
        const diarrheaMode = Boolean(options.diarrheaMode);
        const condCtx = options.condCtx || { lista: ['colitis'], colitis: true, gastritis: false, sop: false, estricta: false, diarrea: diarrheaMode, brote: diarrheaMode };
        const condMod = options.condicionesModule || (typeof Condiciones !== 'undefined' ? Condiciones : (typeof window !== 'undefined' ? window.Condiciones : null));
        const mealOptions = options.mealOptions || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.MEAL_OPTIONS : {});
        const mealIngredients = options.mealIngredients || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.MEAL_INGREDIENTS : {});
        const recetasDetalle = options.recetasDetalle || (typeof RECETAS_DETALLE !== 'undefined' ? RECETAS_DETALLE : (typeof window !== 'undefined' ? window.RECETAS_DETALLE : {}));
        const shoppingList = options.shoppingList || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.SHOPPING_LIST : []);
        const shopIndex = options.shopListIndex || this.buildShopListIndex(shoppingList);
        const alimentosCatalog = options.alimentosCatalog || (typeof Alimentos !== 'undefined' ? Alimentos.CATALOGO : (typeof window !== 'undefined' && window.Alimentos ? window.Alimentos.CATALOGO : {}));
        const pantryItems = options.pantryItems || {};
        const expiringSet = new Set(options.expiringItemIds || []);
        const selectedProteins = new Set(options.selectedProteins || []);
        const selectedVeggies = new Set(options.selectedVeggies || []);
        const selectedFruits = new Set(options.selectedFruits || []);
        const selectedStyles = Array.isArray(options.selectedStyles) ? options.selectedStyles : [];
        const controlMode = options.controlMode === 'balanced' ? 'balanced' : 'minimal';
        const rand = this.seededRandom(101 + (Number(options.seedOffset) || 0) * 97);

        // Todos los frescos seleccionados
        const allSelectedFresh = new Set([...selectedProteins, ...selectedVeggies, ...selectedFruits]);

        // Dividir perecederos delicados (ultra_fresco y veggies/frutas frescas no congelables) en Bloque 1 (Lun-Mié) y Bloque 2 (Jue-Dom)
        const delicateSelected = [...selectedVeggies, ...selectedFruits].filter(id => this.isDelicatePerishable(id));
        // Priorizar los que están por caducar o en alacena en Bloque 1
        delicateSelected.sort((a, b) => {
            const ea = expiringSet.has(a) ? 0 : (pantryItems[a] ? 1 : 2);
            const eb = expiringSet.has(b) ? 0 : (pantryItems[b] ? 1 : 2);
            if (ea !== eb) return ea - eb;
            const ta = this.getFreshnessMeta(a).tier === 'ultra_fresco' ? 0 : 1;
            const tb = this.getFreshnessMeta(b).tier === 'ultra_fresco' ? 0 : 1;
            return ta - tb;
        });

        const block1 = new Set();
        const block2 = new Set();
        delicateSelected.forEach((id, idx) => {
            if (idx % 2 === 0 || expiringSet.has(id)) block1.add(id);
            else block2.add(id);
        });
        // Asegurar balance razonable si todo cayó en block1 y hay >= 2
        if (block2.size === 0 && delicateSelected.length >= 2) {
            const moveCandidate = [...block1].reverse().find(id => !expiringSet.has(id));
            if (moveCandidate) {
                block1.delete(moveCandidate);
                block2.add(moveCandidate);
            }
        }

        // Si un ingrediente no delicado (ej. zanahoria, manzana) fue seleccionado, está permitido en ambos bloques
        const allowedBySlot = {};
        this.SLOT_ORDER.forEach(slotKey => {
            const list = mealOptions[slotKey] || [];
            let allowed = list.filter(opt => this.isMealAllowed(opt, stage, diarrheaMode, condCtx));
            if (allowed.length === 0) allowed = list.slice(0, 1);
            allowedBySlot[slotKey] = allowed;
        });

        const getEffectiveIngs = (mealId) => {
            const detail = recetasDetalle ? recetasDetalle[mealId] : null;
            if (detail && Array.isArray(detail.items) && detail.items.length > 0) {
                const transformed = (condMod && typeof condMod.transformarItems === 'function')
                    ? condMod.transformarItems(detail.items, condCtx)
                    : detail.items;
                return transformed
                    .filter(it => it && !it.omitido && Number(it.qty) > 0 && it.foodId && shopIndex[it.foodId])
                    .map(it => it.foodId);
            }
            return (mealIngredients[mealId] || []).filter(fid => shopIndex[fid]);
        };

        const mealIngsCache = {};
        this.SLOT_ORDER.forEach(slotKey => {
            allowedBySlot[slotKey].forEach(opt => {
                mealIngsCache[opt.id] = [...new Set(getEffectiveIngs(opt.id))];
            });
        });

        // Llevar conteo global y por bloque para favorecer reutilización
        const globalUses = {};
        const blockUses = { 0: {}, 1: {} };
        const mealCount = {};
        const days = [];

        const scoreCandidate = (opt, dayIdx, slotKey, prevDayIds, activeBlock, otherBlock, strictMode) => {
            const ings = mealIngsCache[opt.id] || [];
            const detail = recetasDetalle ? recetasDetalle[opt.id] : null;
            const blockIdx = dayIdx <= 2 ? 0 : 1;
            let score = 0;

            // Ruido pequeño para variedad en regeneraciones
            score += rand() * 3;

            let unselectedFreshCount = 0;
            let otherBlockDelicateCount = 0;
            let activeBlockHits = 0;

            ings.forEach(id => {
                const fMeta = this.getFreshnessMeta(id);
                const isFresh = fMeta.tier === 'ultra_fresco' || fMeta.tier === 'fresco';
                const isDelicate = this.isDelicatePerishable(id);

                if (expiringSet.has(id)) {
                    score += blockIdx === 0 ? 18 : 6;
                }
                if (pantryItems[id]) {
                    score += 8;
                }

                if (fMeta.grupo === 'proteina' && isFresh) {
                    if (selectedProteins.size === 0 || selectedProteins.has(id)) {
                        score += 14;
                    } else {
                        unselectedFreshCount++;
                    }
                } else if (fMeta.grupo === 'verdura' || fMeta.grupo === 'fruta') {
                    if (isFresh) {
                        if (allSelectedFresh.has(id)) {
                            score += 12;
                            if (isDelicate) {
                                if (activeBlock.has(id)) {
                                    activeBlockHits++;
                                    score += 18;
                                } else if (otherBlock.has(id)) {
                                    otherBlockDelicateCount++;
                                }
                            }
                        } else if (allSelectedFresh.size > 0) {
                            unselectedFreshCount++;
                        }
                    } else if (allSelectedFresh.has(id)) {
                        score += 8;
                    }
                }

                // Bono por reutilizar lo ya abierto en este mismo bloque
                if (isDelicate && (blockUses[blockIdx][id] || 0) > 0) {
                    score += 14;
                } else if (isFresh && (globalUses[id] || 0) > 0) {
                    score += 6;
                }
            });

            // Penalizaciones por ingredientes fuera de selección / bloque
            const penaltyPerUnselected = strictMode ? 24 : 11;
            const penaltyPerOtherBlock = strictMode ? 22 : 10;
            score -= unselectedFreshCount * penaltyPerUnselected;
            score -= otherBlockDelicateCount * penaltyPerOtherBlock;

            // Si no hay ingredientes delicados de otro bloque y sí coincidencias limpias del bloque activo
            if (unselectedFreshCount === 0 && otherBlockDelicateCount === 0 && ings.length > 0) {
                score += 10;
            }
            if (activeBlockHits > 0) score += 6;

            // Bono por estilos deseados
            if (selectedStyles.length > 0) {
                const styleHit = selectedStyles.some(st => this.recipeMatchesStyle(opt, detail, st));
                if (styleHit) score += 10;
            }

            // Evitar repetir exactamente el mismo platillo en días consecutivos o excesivamente en la semana
            if (prevDayIds && prevDayIds.has(opt.id)) {
                score -= 28;
            }
            const usedTimes = mealCount[opt.id] || 0;
            if (usedTimes === 1) score -= 5;
            else if (usedTimes === 2) score -= 14;
            else if (usedTimes >= 3) score -= 28;

            return score;
        };

        for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
            const activeBlock = dayIdx <= 2 ? block1 : block2;
            const otherBlock = dayIdx <= 2 ? block2 : block1;
            const blockIdx = dayIdx <= 2 ? 0 : 1;
            const prevDay = dayIdx > 0 ? days[dayIdx - 1] : null;
            const prevDayIds = prevDay ? new Set(Object.values(prevDay)) : new Set();
            const dayObj = {};

            this.SLOT_ORDER.forEach(slotKey => {
                const candidates = allowedBySlot[slotKey];
                let best = candidates[0];
                let bestScore = -Infinity;

                candidates.forEach(opt => {
                    const s = scoreCandidate(opt, dayIdx, slotKey, prevDayIds, activeBlock, otherBlock, controlMode === 'minimal');
                    if (s > bestScore) {
                        bestScore = s;
                        best = opt;
                    }
                });

                dayObj[slotKey] = best.id;
                mealCount[best.id] = (mealCount[best.id] || 0) + 1;
                (mealIngsCache[best.id] || []).forEach(id => {
                    globalUses[id] = (globalUses[id] || 0) + 1;
                    blockUses[blockIdx][id] = (blockUses[blockIdx][id] || 0) + 1;
                });
            });
            days.push(dayObj);
        }

        // Post-paso de consolidación: reducir perecederos delicados de 1 solo uso
        for (let pass = 0; pass < 2; pass++) {
            const summaryPass = this.buildSmartWeeklyShoppingList(days, {
                shoppingList, shopIndex, recetasDetalle, mealIngredients,
                alimentosCatalog, condicionesModule: condMod, condCtx,
                pantryItems, stage, diarrheaMode, mealOptions
            });
            const singleUseIds = new Set(
                summaryPass.items.filter(it => it.wasteRisk).map(it => it.id)
            );
            if (singleUseIds.size === 0) break;

            let changed = false;
            singleUseIds.forEach(singleId => {
                // Localizar el único día/slot que usa singleId
                let targetDay = -1;
                let targetSlot = null;
                let targetMealId = null;
                for (let d = 0; d < 7 && targetDay === -1; d++) {
                    for (const sk of this.SLOT_ORDER) {
                        const mid = days[d][sk];
                        if ((mealIngsCache[mid] || []).includes(singleId)) {
                            targetDay = d;
                            targetSlot = sk;
                            targetMealId = mid;
                            break;
                        }
                    }
                }
                if (targetDay === -1 || !targetSlot) return;

                const blockIdx = targetDay <= 2 ? 0 : 1;
                const prevDayIds = targetDay > 0 ? new Set(Object.values(days[targetDay - 1])) : new Set();

                // Opción A: reemplazar ese platillo por uno que NO introduzca perecederos de 1 solo uso
                const currentItemCounts = {};
                summaryPass.items.forEach(it => { currentItemCounts[it.id] = it.uses; });

                const replacement = allowedBySlot[targetSlot]
                    .filter(opt => opt.id !== targetMealId)
                    .filter(opt => {
                        const ings = mealIngsCache[opt.id] || [];
                        return ings.every(fid => {
                            if (!this.isDelicatePerishable(fid)) return true;
                            // Permitir solo si ya existe en la semana con >= 1 uso
                            return (currentItemCounts[fid] || 0) >= 1 && fid !== singleId;
                        });
                    })
                    .sort((a, b) => {
                        const aRepeat = prevDayIds.has(a.id) ? 1 : 0;
                        const bRepeat = prevDayIds.has(b.id) ? 1 : 0;
                        if (aRepeat !== bRepeat) return aRepeat - bRepeat;
                        const aPref = (mealIngsCache[a.id] || []).filter(fid => allSelectedFresh.has(fid)).length;
                        const bPref = (mealIngsCache[b.id] || []).filter(fid => allSelectedFresh.has(fid)).length;
                        return bPref - aPref;
                    })[0];

                if (replacement) {
                    days[targetDay][targetSlot] = replacement.id;
                    changed = true;
                } else {
                    // Opción B: intentar agregar un segundo uso en un día vecino del mismo bloque
                    const neighborDays = blockIdx === 0 ? [0, 1, 2] : [3, 4, 5, 6];
                    for (const nd of neighborDays) {
                        if (nd === targetDay) continue;
                        let placed = false;
                        for (const sk of this.SLOT_ORDER) {
                            const currMid = days[nd][sk];
                            const pairOpt = allowedBySlot[sk].find(opt =>
                                opt.id !== currMid &&
                                (mealIngsCache[opt.id] || []).includes(singleId) &&
                                (mealIngsCache[opt.id] || []).every(fid => !this.isDelicatePerishable(fid) || fid === singleId || (currentItemCounts[fid] || 0) >= 2)
                            );
                            if (pairOpt) {
                                days[nd][sk] = pairOpt.id;
                                changed = true;
                                placed = true;
                                break;
                            }
                        }
                        if (placed) break;
                    }
                }
            });

            if (!changed) break;
        }

        const summary = this.buildSmartWeeklyShoppingList(days, {
            shoppingList, shopIndex, recetasDetalle, mealIngredients,
            alimentosCatalog, condicionesModule: condMod, condCtx,
            pantryItems, stage, diarrheaMode, mealOptions
        });

        return {
            days,
            summary,
            blocks: {
                block1: Array.from(block1),
                block2: Array.from(block2)
            }
        };
    },

    // =========================================================================
    // INTERFAZ: BANNER DE DOMINGO Y CTA EN LISTA DEL SÚPER
    // =========================================================================

    getExpiringItemIds() {
        if (typeof window === 'undefined' || !window.RegistroCompras || !Array.isArray(window.RegistroCompras.entries)) {
            return [];
        }
        const ids = [];
        window.RegistroCompras.entries.forEach(e => {
            if (!e.itemId || e.consumed) return;
            const st = window.RegistroCompras.getExpiryStatus(e);
            if (st && (st.status === 'soon' || st.status === 'expired')) {
                ids.push(e.itemId);
            }
        });
        return [...new Set(ids)];
    },

    getCurrentWeekSummary() {
        if (typeof window === 'undefined' || !window.PlanComidas) return null;
        const plan = PlanComidas.getActivePlan();
        const start = PlanComidas.selectedWeek * 7;
        const weekDays = Array.isArray(plan) ? plan.slice(start, start + 7) : [];
        return this.buildSmartWeeklyShoppingList(weekDays, {
            stage: PlanComidas.planStage,
            diarrheaMode: PlanComidas.diarrheaMode,
            condCtx: PlanComidas.getConditionsContext(),
            pantryItems: PlanComidas.pantryItems,
            mealOptions: PlanComidas.MEAL_OPTIONS,
            mealIngredients: PlanComidas.MEAL_INGREDIENTS,
            shoppingList: PlanComidas.SHOPPING_LIST
        });
    },

    renderSundayBanner() {
        if (typeof document === 'undefined') return;
        const banner = document.getElementById('sunday-planner-banner');
        const shoppingCta = document.getElementById('shopping-planner-cta');
        const showSunday = this.shouldShowSundayPrompt(new Date(), this.state);
        const summary = this.getCurrentWeekSummary();
        const freshCount = summary ? summary.stats.freshCount : 0;
        const warnCount = summary ? summary.stats.singleUseWarnings : 0;

        if (banner) {
            if (showSunday) {
                banner.classList.remove('hidden');
                banner.innerHTML = `
                    <div class="bg-gradient-to-br from-amber-50 via-orange-50/70 to-emerald-50 border border-amber-300/80 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
                        <div class="flex items-start gap-3">
                            <span class="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-2xl shrink-0 shadow-sm">☀️</span>
                            <div class="min-w-0">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">Planeación de domingo</span>
                                <h3 class="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                                    ¡Feliz domingo! ¿Qué te gustaría comer esta semana?
                                </h3>
                                <p class="text-xs text-slate-700 leading-relaxed mt-1">
                                    Elige tus proteínas, verduras, frutas y antojos para armar tu menú de 7 días y comprar en tandas frescas sin desperdicio.
                                </p>
                            </div>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" onclick="PlaneadorSemanal.openWizard()"
                                class="flex-1 sm:flex-none px-4 py-2.5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold shadow-sm transition flex items-center justify-center gap-1.5">
                                <span>✨</span> Planear mi semana
                            </button>
                            <button type="button" onclick="PlaneadorSemanal.dismissSundayPrompt()"
                                class="px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-amber-100/70 text-slate-700 border border-amber-200/80 text-xs font-semibold transition">
                                Más tarde
                            </button>
                        </div>
                    </div>
                `;
            } else {
                banner.innerHTML = '';
                banner.classList.add('hidden');
            }
        }

        if (shoppingCta) {
            const t1 = summary ? summary.stats.tanda1Count : 0;
            const t2 = summary ? summary.stats.tanda2Count : 0;
            shoppingCta.innerHTML = `
                <div class="bg-gradient-to-r from-amber-50/90 via-white to-emerald-50/90 border border-sage-200/90 rounded-2xl px-3.5 py-3 flex flex-wrap items-center justify-between gap-2.5">
                    <div class="min-w-0 text-xs">
                        <span class="font-bold text-slate-900 block">🛒 Compra inteligente en 2 tandas frescas</span>
                        <span class="text-slate-600">
                            ${summary ? `Esta semana usa <strong>${freshCount}</strong> fresco(s): <strong>${t1}</strong> en Lun–Mié · <strong>${t2}</strong> en Jue–Dom.` : 'Elige tus comidas de la semana para comprar solo lo necesario.'}
                            ${warnCount > 0 ? ` <span class="text-amber-800 font-semibold">(⚠️ ${warnCount} con riesgo de sobrante)</span>` : ''}
                        </span>
                    </div>
                    <button type="button" onclick="PlaneadorSemanal.openWizard()"
                        class="px-3.5 py-2 min-h-[40px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition shrink-0">
                        🗓️ Planear semana
                    </button>
                </div>
            `;
        }
    },

    // =========================================================================
    // ASISTENTE MODAL INTERACTIVO DE 4 PASOS
    // =========================================================================

    getAvailableGroupIngredients(grupo) {
        if (typeof window === 'undefined' || !window.PlanComidas) return [];
        const stageIds = PlanComidas.getShoppingStageItemIds(PlanComidas.planStage);
        const condCtx = PlanComidas.getConditionsContext();
        const condMod = window.Condiciones;
        const expiringSet = new Set(this.getExpiringItemIds());
        const result = [];

        PlanComidas.SHOPPING_LIST.forEach(group => {
            group.items.forEach(item => {
                if (!stageIds.has(item.id)) return;
                const fMeta = this.getFreshnessMeta(item.id);
                if (fMeta.grupo !== grupo) return;
                // No ofrecer ingredientes prohibidos en modo diarrea o estricta
                if (PlanComidas.diarrheaMode && (item.stage === 'transicion' || item.stage === 'nutriologa')) return;
                if (condCtx.estricta && condMod && condMod.BANDERAS_INGREDIENTES && condMod.BANDERAS_INGREDIENTES[item.id]?.estricta) return;
                if (grupo === 'proteina' && fMeta.tier === 'despensa' && item.id !== 'atun' && item.id !== 'lentejas') return;
                result.push({
                    ...item,
                    ...fMeta,
                    inPantry: Boolean(PlanComidas.pantryItems[item.id]),
                    isExpiring: expiringSet.has(item.id)
                });
            });
        });
        return result;
    },

    openWizard() {
        if (typeof document === 'undefined' || typeof window === 'undefined' || !window.PlanComidas) return;
        const availProt = new Set(this.getAvailableGroupIngredients('proteina').map(i => i.id));
        const availVeg = new Set(this.getAvailableGroupIngredients('verdura').map(i => i.id));
        const availFruit = new Set(this.getAvailableGroupIngredients('fruta').map(i => i.id));

        const prefs = this.state.preferences;
        this.wizard.selectedProteins = prefs.selectedProteins.filter(id => availProt.has(id));
        this.wizard.selectedVeggies = prefs.selectedVeggies.filter(id => availVeg.has(id));
        this.wizard.selectedFruits = prefs.selectedFruits.filter(id => availFruit.has(id));
        this.wizard.selectedStyles = [...prefs.selectedStyles];
        this.wizard.controlMode = prefs.controlMode || 'minimal';
        this.wizard.step = 1;
        this.wizard.seedOffset = 0;

        if (this.wizard.selectedProteins.length === 0) {
            this.wizard.selectedProteins = [...availProt].slice(0, 3);
        }
        if (this.wizard.selectedVeggies.length === 0) {
            this.wizard.selectedVeggies = [...availVeg].slice(0, 3);
        }
        if (this.wizard.selectedFruits.length === 0) {
            this.wizard.selectedFruits = [...availFruit].slice(0, 2);
        }

        this.wizard.open = true;
        const modal = document.getElementById('weekly-planner-modal');
        if (modal) modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        this.renderWizard();
    },

    closeWizard() {
        this.wizard.open = false;
        const modal = document.getElementById('weekly-planner-modal');
        if (modal) modal.classList.add('hidden');
        document.body.style.overflow = '';
    },

    toggleWizardSelection(listKey, itemId) {
        const arr = this.wizard[listKey];
        if (!Array.isArray(arr)) return;
        const idx = arr.indexOf(itemId);
        if (idx >= 0) {
            arr.splice(idx, 1);
        } else {
            arr.push(itemId);
        }
        this.renderWizard();
    },

    setWizardControlMode(mode) {
        this.wizard.controlMode = mode === 'balanced' ? 'balanced' : 'minimal';
        this.renderWizard();
    },

    suggestAntiWasteCombo() {
        const vegs = this.getAvailableGroupIngredients('verdura');
        const fruits = this.getAvailableGroupIngredients('fruta');

        const scoreItem = (it) => {
            let s = 0;
            if (it.isExpiring) s += 100;
            if (it.inPantry) s += 50;
            if (it.tier === 'refrigerado' || it.tier === 'despensa') s += 20;
            else if (it.tier === 'fresco') s += 10;
            return s;
        };

        this.wizard.selectedVeggies = [...vegs].sort((a, b) => scoreItem(b) - scoreItem(a)).slice(0, 3).map(i => i.id);
        this.wizard.selectedFruits = [...fruits].sort((a, b) => scoreItem(b) - scoreItem(a)).slice(0, 2).map(i => i.id);
        if (window.App) App.showToast('Combinación fresca y de larga duración sugerida', '✨');
        this.renderWizard();
    },

    generatePreview() {
        if (!window.PlanComidas) return;
        const result = this.generateWeeklyMenu({
            stage: PlanComidas.planStage,
            diarrheaMode: PlanComidas.diarrheaMode,
            condCtx: PlanComidas.getConditionsContext(),
            selectedProteins: this.wizard.selectedProteins,
            selectedVeggies: this.wizard.selectedVeggies,
            selectedFruits: this.wizard.selectedFruits,
            selectedStyles: this.wizard.selectedStyles,
            controlMode: this.wizard.controlMode,
            pantryItems: PlanComidas.pantryItems,
            expiringItemIds: this.getExpiringItemIds(),
            mealOptions: PlanComidas.MEAL_OPTIONS,
            mealIngredients: PlanComidas.MEAL_INGREDIENTS,
            recetasDetalle: window.RECETAS_DETALLE,
            shoppingList: PlanComidas.SHOPPING_LIST,
            alimentosCatalog: window.Alimentos ? Alimentos.CATALOGO : {},
            seedOffset: this.wizard.seedOffset
        });
        this.wizard.previewDays = result.days;
        this.wizard.previewSummary = result.summary;
        this.wizard.previewBlocks = result.blocks;
    },

    regeneratePreview() {
        this.wizard.seedOffset++;
        this.generatePreview();
        this.renderWizard();
    },

    swapPreviewMeal(dayIdx, slotKey) {
        if (!this.wizard.previewDays || !this.wizard.previewDays[dayIdx] || !window.PlanComidas) return;
        const currentId = this.wizard.previewDays[dayIdx][slotKey];
        const allowed = (PlanComidas.MEAL_OPTIONS[slotKey] || []).filter(opt =>
            this.isMealAllowed(opt, PlanComidas.planStage, PlanComidas.diarrheaMode, PlanComidas.getConditionsContext())
        );
        const others = allowed.filter(opt => opt.id !== currentId);
        if (others.length === 0) return;

        // Priorizar opciones cuyos frescos ya están en el menú actual
        const activeIds = new Set((this.wizard.previewSummary?.items || []).map(i => i.id));
        const selectedAll = new Set([...this.wizard.selectedProteins, ...this.wizard.selectedVeggies, ...this.wizard.selectedFruits]);
        const ranked = others.sort((a, b) => {
            const aIngs = PlanComidas.MEAL_INGREDIENTS[a.id] || [];
            const bIngs = PlanComidas.MEAL_INGREDIENTS[b.id] || [];
            const aMatch = aIngs.filter(id => activeIds.has(id) || selectedAll.has(id)).length;
            const bMatch = bIngs.filter(id => activeIds.has(id) || selectedAll.has(id)).length;
            return bMatch - aMatch;
        });

        // Rotar entre los mejores candidatos
        const pickPool = ranked.slice(0, Math.min(4, ranked.length));
        const nextMeal = pickPool[Math.floor(Math.random() * pickPool.length)];
        this.wizard.previewDays[dayIdx][slotKey] = nextMeal.id;

        this.wizard.previewSummary = this.buildSmartWeeklyShoppingList(this.wizard.previewDays, {
            stage: PlanComidas.planStage,
            diarrheaMode: PlanComidas.diarrheaMode,
            condCtx: PlanComidas.getConditionsContext(),
            pantryItems: PlanComidas.pantryItems,
            mealOptions: PlanComidas.MEAL_OPTIONS,
            mealIngredients: PlanComidas.MEAL_INGREDIENTS,
            shoppingList: PlanComidas.SHOPPING_LIST
        });
        this.renderWizard();
    },

    wizardNext() {
        if (this.wizard.step < 4) {
            this.wizard.step++;
            if (this.wizard.step === 4) {
                this.generatePreview();
            }
            this.renderWizard();
        }
    },

    wizardBack() {
        if (this.wizard.step > 1) {
            this.wizard.step--;
            this.renderWizard();
        }
    },

    applyWizardPlan() {
        if (!window.PlanComidas || !Array.isArray(this.wizard.previewDays) || this.wizard.previewDays.length !== 7) return;

        // Guardar preferencias para futuros domingos
        this.state.preferences = {
            selectedProteins: [...this.wizard.selectedProteins],
            selectedVeggies: [...this.wizard.selectedVeggies],
            selectedFruits: [...this.wizard.selectedFruits],
            selectedStyles: [...this.wizard.selectedStyles],
            controlMode: this.wizard.controlMode
        };
        this.state.lastPlannedWeekKey = this.getTargetWeekMondayKey(new Date());
        this.saveState();

        // Aplicar los 7 días a la semana activa del plan activo
        const activePlan = PlanComidas.getActivePlan();
        const startIdx = PlanComidas.selectedWeek * 7;
        for (let i = 0; i < 7; i++) {
            activePlan[startIdx + i] = { ...this.wizard.previewDays[i] };
        }

        // Configurar Lista del Súper para mostrar la semana exacta por tandas
        PlanComidas.shoppingStage = PlanComidas.planStage;
        PlanComidas.shoppingScope = 'week';
        PlanComidas.shoppingGroupBy = 'freshness';
        PlanComidas.saveState();
        PlanComidas.renderDailyMeals();

        this.closeWizard();
        this.renderSundayBanner();
        PlanComidas.switchSubTab('compras');
        if (window.App) {
            App.showToast('Menú aplicado y Lista del Súper organizada por frescura', '🛒');
        }
    },

    renderIngredientChipGrid(items, selectedArr, listKey) {
        if (!items || items.length === 0) {
            return `<p class="text-xs text-slate-500">No hay opciones disponibles en esta etapa/modo.</p>`;
        }
        return `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${items.map(it => {
                    const selected = selectedArr.includes(it.id);
                    const badge = this.getTierBadge(it.id);
                    return `
                        <button type="button" onclick="PlaneadorSemanal.toggleWizardSelection('${listKey}', '${it.id}')"
                            class="flex items-center justify-between gap-2 p-3 rounded-2xl border text-left transition ${selected
                                ? 'bg-teal-50 border-teal-500 ring-1 ring-teal-500/40 shadow-sm'
                                : 'bg-white border-sage-200/80 hover:bg-sage-50/70'}">
                            <div class="min-w-0">
                                <span class="text-xs sm:text-sm font-bold text-slate-900 block truncate">${selected ? '✓ ' : ''}${it.shortName}</span>
                                <div class="flex flex-wrap gap-1 mt-1">
                                    <span class="text-[11px] font-semibold px-1.5 py-0.5 rounded-md border ${badge.cls}">${badge.label}</span>
                                    ${it.isExpiring ? '<span class="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-200">⏳ Por caducar</span>' : ''}
                                    ${it.inPantry ? '<span class="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">🗄️ En casa</span>' : ''}
                                </div>
                            </div>
                            <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${selected ? 'bg-teal-600 text-white' : 'bg-sage-100 text-slate-500'}">
                                ${selected ? '✓' : '+'}
                            </span>
                        </button>
                    `;
                }).join('')}
            </div>
        `;
    },

    renderWizard() {
        const body = document.getElementById('weekly-planner-modal-body');
        const footer = document.getElementById('weekly-planner-modal-footer');
        const stepLabel = document.getElementById('weekly-planner-step-label');
        if (!body || !footer) return;

        const step = this.wizard.step;
        if (stepLabel) stepLabel.textContent = `Paso ${step} de 4 · Planeador Anti-Desperdicio`;

        const progressDots = [1, 2, 3, 4].map(n => `
            <div class="flex-1 h-1.5 rounded-full ${n <= step ? 'bg-teal-600' : 'bg-sage-200'}"></div>
        `).join('');

        let contentHtml = '';

        if (step === 1) {
            const prots = this.getAvailableGroupIngredients('proteina');
            contentHtml = `
                <div class="space-y-3">
                    <div>
                        <h3 class="text-base font-bold text-slate-900">1. ¿Qué proteínas prefieres esta semana?</h3>
                        <p class="text-xs text-slate-600 mt-0.5">
                            Recomendamos elegir <strong>2 a 3 proteínas</strong> para rotarlas bien sin que se queden olvidadas en el refrigerador.
                        </p>
                    </div>
                    ${this.renderIngredientChipGrid(prots, this.wizard.selectedProteins, 'selectedProteins')}
                </div>
            `;
        } else if (step === 2) {
            const vegs = this.getAvailableGroupIngredients('verdura');
            const fruits = this.getAvailableGroupIngredients('fruta');
            contentHtml = `
                <div class="space-y-4">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                        <div>
                            <h3 class="text-base font-bold text-slate-900">2. Elige tus verduras y frutas</h3>
                            <p class="text-xs text-slate-600 mt-0.5">
                                Agruparemos las más delicadas (⚡ 3d) en <strong>Lun–Mié</strong> o <strong>Jue–Dom</strong> para aprovecharlas completas.
                            </p>
                        </div>
                        <button type="button" onclick="PlaneadorSemanal.suggestAntiWasteCombo()"
                            class="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition shrink-0">
                            ✨ Sugerir combo
                        </button>
                    </div>
                    <div class="space-y-2">
                        <h4 class="text-xs font-bold uppercase tracking-wider text-sage-700">🥕 Verduras (${this.wizard.selectedVeggies.length} elegidas)</h4>
                        ${this.renderIngredientChipGrid(vegs, this.wizard.selectedVeggies, 'selectedVeggies')}
                    </div>
                    <div class="space-y-2">
                        <h4 class="text-xs font-bold uppercase tracking-wider text-sage-700">🍎 Frutas (${this.wizard.selectedFruits.length} elegidas)</h4>
                        ${this.renderIngredientChipGrid(fruits, this.wizard.selectedFruits, 'selectedFruits')}
                    </div>
                </div>
            `;
        } else if (step === 3) {
            contentHtml = `
                <div class="space-y-4">
                    <div>
                        <h3 class="text-base font-bold text-slate-900">3. ¿Qué antojos o estilos te gustaría comer?</h3>
                        <p class="text-xs text-slate-600 mt-0.5">
                            Daremos prioridad a estas preparaciones mientras reutilizan tus ingredientes frescos.
                        </p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${this.STYLES.map(st => {
                            const active = this.wizard.selectedStyles.includes(st.key);
                            return `
                                <button type="button" onclick="PlaneadorSemanal.toggleWizardSelection('selectedStyles', '${st.key}')"
                                    class="flex items-start gap-2.5 p-3 rounded-2xl border text-left transition ${active
                                        ? 'bg-teal-50 border-teal-500 ring-1 ring-teal-500/40'
                                        : 'bg-white border-sage-200/80 hover:bg-sage-50/70'}">
                                    <span class="text-xl shrink-0">${st.icon}</span>
                                    <div class="min-w-0">
                                        <span class="text-xs sm:text-sm font-bold text-slate-900 block">${active ? '✓ ' : ''}${st.label}</span>
                                        <span class="text-xs text-slate-500 block">${st.desc}</span>
                                    </div>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    <div class="space-y-2 pt-2 border-t border-sage-100">
                        <h4 class="text-xs font-bold uppercase tracking-wider text-sage-700">Nivel de control anti-desperdicio</h4>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <button type="button" onclick="PlaneadorSemanal.setWizardControlMode('minimal')"
                                class="p-3 rounded-2xl border text-left transition ${this.wizard.controlMode === 'minimal'
                                    ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500/40'
                                    : 'bg-white border-sage-200 hover:bg-sage-50'}">
                                <span class="text-xs sm:text-sm font-bold text-slate-900 block">♻️ Máximo control</span>
                                <span class="text-xs text-slate-600 block mt-0.5">Menor variedad de frescos, reutiliza todo varias veces.</span>
                            </button>
                            <button type="button" onclick="PlaneadorSemanal.setWizardControlMode('balanced')"
                                class="p-3 rounded-2xl border text-left transition ${this.wizard.controlMode === 'balanced'
                                    ? 'bg-sky-50 border-sky-500 ring-1 ring-sky-500/40'
                                    : 'bg-white border-sage-200 hover:bg-sage-50'}">
                                <span class="text-xs sm:text-sm font-bold text-slate-900 block">🌿 Equilibrado</span>
                                <span class="text-xs text-slate-600 block mt-0.5">Más variedad de recetas manteniendo la compra en tandas.</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        } else {
            const sum = this.wizard.previewSummary;
            const days = this.wizard.previewDays || [];
            const stats = sum ? sum.stats : { freshCount: 0, singleUseWarnings: 0, tanda1Count: 0, tanda2Count: 0, totalCost: 0 };

            const daysHtml = days.map((d, idx) => {
                const blockTag = idx <= 2
                    ? '<span class="text-[11px] font-semibold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">⚡ Tanda 1</span>'
                    : '<span class="text-[11px] font-semibold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full">🌿 Tanda 2</span>';

                const slotsHtml = this.SLOT_ORDER.map(sk => {
                    const opt = (PlanComidas.MEAL_OPTIONS[sk] || []).find(o => o.id === d[sk]);
                    const sMeta = this.SLOT_LABELS[sk];
                    return `
                        <div class="flex items-center justify-between gap-2 py-1.5 border-t border-sage-100/80 first:border-t-0">
                            <div class="min-w-0">
                                <span class="text-[11px] font-semibold text-slate-500 block">${sMeta.icon} ${sMeta.label}</span>
                                <span class="text-xs font-medium text-slate-800 block truncate">${opt ? opt.title : d[sk]}</span>
                            </div>
                            <button type="button" onclick="PlaneadorSemanal.swapPreviewMeal(${idx}, '${sk}')"
                                title="Cambiar por otra opción con los mismos ingredientes"
                                class="shrink-0 w-8 h-8 rounded-xl bg-sage-50 hover:bg-sage-100 border border-sage-200 text-sage-800 text-xs flex items-center justify-center transition">
                                🔄
                            </button>
                        </div>
                    `;
                }).join('');

                return `
                    <div class="bg-sage-50/60 border border-sage-200/80 rounded-2xl p-3">
                        <div class="flex items-center justify-between gap-2 mb-1.5">
                            <h4 class="text-xs sm:text-sm font-bold text-slate-900">${this.DAY_NAMES[idx]}</h4>
                            ${blockTag}
                        </div>
                        ${slotsHtml}
                    </div>
                `;
            }).join('');

            contentHtml = `
                <div class="space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h3 class="text-base font-bold text-slate-900">4. Vista previa de tu semana</h3>
                            <p class="text-xs text-slate-600 mt-0.5">Pulsa 🔄 en cualquier comida si prefieres otra opción similar.</p>
                        </div>
                        <button type="button" onclick="PlaneadorSemanal.regeneratePreview()"
                            class="px-3 py-2 rounded-xl bg-sage-100 hover:bg-sage-200 text-sage-900 text-xs font-bold transition">
                            🎲 Regenerar
                        </button>
                    </div>

                    <div class="grid grid-cols-3 gap-2">
                        <div class="bg-emerald-50 border border-emerald-200/70 rounded-2xl p-2.5 text-center">
                            <span class="text-[11px] text-emerald-800 font-semibold block">Frescos</span>
                            <span class="text-base font-bold text-emerald-950">${stats.freshCount}</span>
                        </div>
                        <div class="bg-amber-50 border border-amber-200/70 rounded-2xl p-2.5 text-center">
                            <span class="text-[11px] text-amber-800 font-semibold block">Riesgo 1 uso</span>
                            <span class="text-base font-bold text-amber-950">${stats.singleUseWarnings}</span>
                        </div>
                        <div class="bg-teal-50 border border-teal-200/70 rounded-2xl p-2.5 text-center">
                            <span class="text-[11px] text-teal-800 font-semibold block">Estimado</span>
                            <span class="text-base font-bold text-teal-950">~$${stats.totalCost.toLocaleString('es-MX')}</span>
                        </div>
                    </div>

                    <div class="bg-white border border-sage-200/80 rounded-2xl p-3 text-xs text-slate-700 space-y-1">
                        <p><strong>⚡ Tanda 1 (Lun–Mié):</strong> ${stats.tanda1Count} fresco(s) · <strong>🌿 Tanda 2 (Jue–Dom):</strong> ${stats.tanda2Count} fresco(s)</p>
                        ${stats.singleUseWarnings > 0
                            ? `<p class="text-amber-800">⚠️ Hay ${stats.singleUseWarnings} ingrediente(s) fresco(s) de 1 solo uso. Puedes probar <strong>Regenerar</strong> o cambiar esa comida.</p>`
                            : `<p class="text-emerald-800 font-semibold">✅ Excelente balance: todos los perecederos delicados se reutilizan.</p>`}
                    </div>

                    <div class="space-y-2.5">
                        ${daysHtml}
                    </div>
                </div>
            `;
        }

        body.innerHTML = `
            <div class="flex items-center gap-1.5 mb-4">${progressDots}</div>
            ${contentHtml}
        `;

        footer.innerHTML = `
            <button type="button" onclick="${step === 1 ? 'PlaneadorSemanal.closeWizard()' : 'PlaneadorSemanal.wizardBack()'}"
                class="px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition">
                ${step === 1 ? 'Cancelar' : '← Atrás'}
            </button>
            ${step < 4
                ? `<button type="button" onclick="PlaneadorSemanal.wizardNext()"
                    class="px-5 py-2.5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold shadow-sm transition">
                    ${step === 3 ? 'Generar vista previa ✨' : 'Siguiente →'}
                </button>`
                : `<button type="button" onclick="PlaneadorSemanal.applyWizardPlan()"
                    class="px-5 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition">
                    ✅ Aplicar menú y ver Lista
                </button>`
            }
        `;
    }
};

if (typeof window !== 'undefined') {
    window.PlaneadorSemanal = PlaneadorSemanal;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PlaneadorSemanal;
}
