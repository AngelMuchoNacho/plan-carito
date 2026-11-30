/**
 * Plan de Carito — Módulo de Plan de Comidas (plan-comidas.js)
 * Contiene el menú rotativo de 5 comidas, catálogo, lista del súper y utensilios.
 */

const PlanComidas = {
    // Configuración de los 5 tiempos de comida
    MEAL_SLOTS: [
        { key: 'desayuno', label: 'Desayuno', time: '9:30 – 10:00 AM', icon: '🌅', badgeColor: 'bg-amber-100 text-amber-800' },
        { key: 'colacion1', label: 'Colación Matutina', time: '12:30 – 1:00 PM', icon: '🍎', badgeColor: 'bg-emerald-100 text-emerald-800' },
        { key: 'comida', label: 'Comida', time: '3:00 – 3:30 PM', icon: '🍲', badgeColor: 'bg-teal-100 text-teal-800' },
        { key: 'colacion2', label: 'Colación Vespertina', time: '6:00 – 6:30 PM', icon: '🍵', badgeColor: 'bg-sky-100 text-sky-800' },
        { key: 'cena', label: 'Cena', time: '9:00 – 9:30 PM', icon: '🌙', badgeColor: 'bg-indigo-100 text-indigo-800' }
    ],

    // Opciones detalladas para cada comida
    MEAL_OPTIONS: {
        desayuno: [
            {
                id: 'd1',
                title: 'Huevos revueltos suaves y manzana tibia',
                desc: '2 huevos revueltos en sartén antiadherente (sin aceite o solo 2 gotas de oliva), 1 rebanada de pan blanco tostado, ½ manzana pelada cocida y té de manzanilla.',
                tip: 'El pan tostado se digiere mucho mejor que el pan fresco.',
                utensils: ['Sartén antiadherente', 'Olla pequeña', 'Pelador', 'Tostador o comal'],
                hasDairy: false
            },
            {
                id: 'd2',
                title: 'Queso panela asado con calabacita al vapor',
                desc: 'Rebanadas de queso panela asado a la plancha, calabacita pelada sin semillas bien cocida, 1 pan blanco tostado y té de hierbabuena.',
                tip: 'Quita las semillas de la calabacita si sientes gases.',
                utensils: ['Sartén antiadherente', 'Vaporera o colador', 'Pelador', 'Tostador o comal'],
                hasDairy: true,
                fallbackId: 'd4'
            },
            {
                id: 'd3',
                title: 'Bowl suave de yogur deslactosado y compota',
                desc: '½ taza de yogur natural deslactosado sin azúcar, puré tibio de manzana pelada cocida y 4 galletas María sencillas.',
                tip: 'Ideal para días sin diarrea; aporta probióticos suaves.',
                utensils: ['Olla pequeña', 'Pelador', 'Machacador o tenedor'],
                hasDairy: true,
                fallbackId: 'd1'
            },
            {
                id: 'd4',
                title: 'Tostadas tibias de pechuga de pavo y huevo',
                desc: '1 huevo cocido (duro o tibio), 2 rebanadas de pechuga de pavo natural baja en sodio, 1 pan tostado y taza de té de manzanilla.',
                tip: 'Proteína magra de muy fácil digestión y cero grasa.',
                utensils: ['Olla pequeña', 'Tostador o comal', 'Pocillo para té'],
                hasDairy: false
            }
        ],
        colacion1: [
            {
                id: 'c1_1',
                title: 'Compota casera de manzana tibia',
                desc: '1 manzana pelada y hervida en un poco de agua hasta quedar suave (machacada con tenedor o en gajos blandos).',
                tip: 'La pectina de la manzana cocida desinflama y protege el intestino.',
                utensils: ['Olla pequeña', 'Pelador', 'Machacador o tenedor'],
                hasDairy: false
            },
            {
                id: 'c1_2',
                title: 'Gelatina de agua y galletas María',
                desc: '1 porción de gelatina de agua (sabor manzana o uva) acompañada de 4 galletas tipo María sin relleno.',
                tip: 'Ayuda a hidratar suavemente sin generar gases.',
                utensils: ['Olla pequeña', 'Recipientes con tapa'],
                hasDairy: false
            },
            {
                id: 'c1_3',
                title: 'Pan tostado con queso panela',
                desc: '1 rebanada de pan blanco tostado con 2 láminas delgadas de queso panela fresco y agua natural tibia.',
                tip: 'Merienda ligera que evita la acidez por estómago vacío.',
                utensils: ['Tostador o comal', 'Cuchillo y tabla'],
                hasDairy: true,
                fallbackId: 'c1_1'
            },
            {
                id: 'c1_4',
                title: 'Bastones de zanahoria bien cocida',
                desc: '1 taza de zanahoria pelada cocida al vapor (muy suave) con una pizca mínima de sal y té de hierbabuena.',
                tip: 'La zanahoria cocida es excelente reguladora intestinal.',
                utensils: ['Vaporera o colador', 'Pelador', 'Cuchillo y tabla'],
                hasDairy: false
            }
        ],
        comida: [
            {
                id: 'm1',
                title: 'Caldo reconfortante de pollo y arroz blanco',
                desc: 'Caldo de pollo desgrasado (solo con sal y una ramita de perejil, sin cebolla ni ajo) con pechuga deshebrada, arroz blanco, zanahoria y calabacita bien cocidas.',
                tip: 'El platillo estrella para desinflamar y reponer líquidos.',
                utensils: ['Olla mediana con tapa', 'Colador / espumadera', 'Pelador', 'Cuchillo y tabla'],
                hasDairy: false
            },
            {
                id: 'm2',
                title: 'Pescado blanco al vapor con puré de papa',
                desc: 'Filete de tilapia o basa al vapor o empapelado (solo sal y perejil), puré de papa machacado con agua de cocción (sin leche ni mantequilla) y zanahoria cocida.',
                tip: 'El pescado blanco se digiere más rápido que otras carnes.',
                utensils: ['Vaporera o papel aluminio', 'Olla mediana', 'Machacador de papas', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'm3',
                title: 'Pechuga a la plancha con sopa de fideo',
                desc: 'Pechuga de pollo en tiras a la plancha, sopa caldosa de fideo blanco en caldo ligero (sin jitomate ni condimentos) y calabacita cocida sin semillas.',
                tip: 'Evita dorar demasiado el fideo; cuécelo directo en el caldo.',
                utensils: ['Sartén antiadherente', 'Olla mediana', 'Pelador', 'Cuchillo y tabla'],
                hasDairy: false
            },
            {
                id: 'm4',
                title: 'Arroz suave con cubitos de pollo y verduras',
                desc: 'Arroz blanco bien cocido mezclado con pechuga hervida en cubitos, zanahoria y calabacita al vapor, terminado con ½ cdita de aceite de oliva en crudo.',
                tip: 'Saciante, astringente y muy amable con el colon.',
                utensils: ['Olla con tapa', 'Vaporera o colador', 'Pelador', 'Cuchillo y tabla'],
                hasDairy: false
            },
            {
                id: 'm5',
                title: 'Pescado a la plancha con pasta blanca',
                desc: 'Filete de pescado blanco a la plancha, pasta blanca sencilla (espagueti o codito) con unas gotas de aceite de oliva y puré suave de zanahoria.',
                tip: 'Asegúrate de que la pasta quede bien cocida, no "al dente".',
                utensils: ['Sartén antiadherente', 'Olla mediana', 'Colador', 'Machacador de papas'],
                hasDairy: false
            }
        ],
        colacion2: [
            {
                id: 'c2_1',
                title: 'Galletas saladas con té de manzanilla',
                desc: '1 paquetito de galletas saladas sencillas (sin mantequilla) acompañado de una taza de té de manzanilla tibio.',
                tip: 'Calma espasmos abdominales de la tarde.',
                utensils: ['Pocillo o tetera'],
                hasDairy: false
            },
            {
                id: 'c2_2',
                title: 'Manzana asada suave',
                desc: '1 manzana pelada y sin corazón, cocida al horno o microondas (3 min con un chorrito de agua) hasta que quede tierna.',
                tip: 'Alternativa dulce natural que no inflama.',
                utensils: ['Refractario apto microondas/horno', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'c2_3',
                title: 'Yogur deslactosado con galletas',
                desc: '½ taza de yogur natural deslactosado sin azúcar con 3 galletas María troceadas.',
                tip: 'Consúmelo a temperatura ambiente, no recién salido del refrigerador.',
                utensils: ['Bowl y cuchara'],
                hasDairy: true,
                fallbackId: 'c2_1'
            },
            {
                id: 'c2_4',
                title: 'Puré ligero de papa',
                desc: '½ taza de papa pelada hervida y machacada con un poco de agua tibia y pizca mínima de sal.',
                tip: 'Excelente si sientes vacío en el estómago o molestia gástrica.',
                utensils: ['Olla pequeña', 'Pelador', 'Machacador de papas'],
                hasDairy: false
            }
        ],
        cena: [
            {
                id: 'n1',
                title: 'Sándwich tibio de queso panela y pavo',
                desc: '2 rebanadas de pan blanco tostado con queso panela y 1 rebanada de pechuga de pavo natural + té de manzanilla.',
                tip: 'Cena rápida y ligera para dormir sin pesadez.',
                utensils: ['Tostador o comal', 'Pocillo para té'],
                hasDairy: true,
                fallbackId: 'n2'
            },
            {
                id: 'n2',
                title: 'Sopa caldosa de arroz con pollo y zanahoria',
                desc: 'Porción ligera de arroz blanco caldoso con pollo deshebrado y cubitos de zanahoria bien cocida.',
                tip: 'Muy reconfortante si tuviste inflamación durante el día.',
                utensils: ['Olla mediana con tapa', 'Pelador', 'Cuchillo y tabla'],
                hasDairy: false
            },
            {
                id: 'n3',
                title: 'Papa machacada con huevo cocido',
                desc: '1 papa pequeña hervida y machacada con agua de cocción, acompañada de 1 huevo cocido (duro o tibio) y calabacita al vapor.',
                tip: 'Cena completa sin irritantes ni lácteos.',
                utensils: ['Olla pequeña', 'Vaporera o colador', 'Machacador de papas', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'n4',
                title: 'Crema ligera de zanahoria y papa (sin lácteos)',
                desc: 'Zanahoria y papa peladas hervidas y licuadas con caldo de pollo desgrasado + 1 pan blanco tostado en cuadritos.',
                tip: 'Textura aterciopelada muy fácil de digerir por la noche.',
                utensils: ['Olla mediana', 'Licuadora', 'Pelador', 'Tostador o comal'],
                hasDairy: false
            }
        ]
    },

    SHOPPING_LIST: [
        {
            category: 'Proteínas Suaves',
            icon: '🍗',
            items: [
                { name: 'Pechuga de pollo sin piel ni hueso', unit: '1 kg', price: 170 },
                { name: 'Filetes de pescado blanco (basa o tilapia)', unit: '500 g', price: 60 },
                { name: 'Huevo blanco', unit: '12 piezas', price: 34 },
                { name: 'Pechuga de pavo natural baja en sodio', unit: '250 g', price: 65 }
            ]
        },
        {
            category: 'Tus Frutas y Verduras',
            icon: '🥕',
            items: [
                { name: 'Manzanas (golden o gala)', unit: '1 kg', price: 45 },
                { name: 'Papas blancas', unit: '1 kg', price: 47 },
                { name: 'Zanahorias', unit: '1 kg', price: 18 },
                { name: 'Calabacitas tiernas', unit: '1 kg', price: 39 },
                { name: 'Perejil fresco (para sabor en caldo)', unit: '1 manojo', price: 12 }
            ]
        },
        {
            category: 'Cereales y Carbohidratos',
            icon: '🍚',
            items: [
                { name: 'Arroz blanco', unit: '1 kg', price: 32 },
                { name: 'Pasta blanca (fideo y espagueti/codito)', unit: '2 paq. 200 g', price: 24 },
                { name: 'Pan blanco de caja (para tostar)', unit: '620 g', price: 49 },
                { name: 'Galletas saladas sencillas (sin mantequilla)', unit: '240 g', price: 35 },
                { name: 'Galletas tipo María', unit: '3 rollos', price: 38 }
            ]
        },
        {
            category: 'Lácteos Ligeros',
            icon: '🥛',
            items: [
                { name: 'Queso panela deslactosado o reducido en grasa', unit: '400 g', price: 88 },
                { name: 'Yogur natural deslactosado sin azúcar', unit: '900 g', price: 57 }
            ]
        },
        {
            category: 'Líquidos y Extras',
            icon: '🍵',
            items: [
                { name: 'Té de manzanilla', unit: '25 sobres', price: 26 },
                { name: 'Té de hierbabuena', unit: '25 sobres', price: 26 },
                { name: 'Suero oral / electrolitos (días con diarrea)', unit: '2 botellas', price: 56 },
                { name: 'Gelatina de agua (manzana o uva)', unit: '2 sobres', price: 30 },
                { name: 'Aceite de oliva (uso mínimo, rinde semanas)', unit: '250 ml', price: 95 }
            ]
        }
    ],

    UTENSILS_DATA: [
        {
            name: 'Sartén antiadherente',
            icon: '🍳',
            priceRange: '$220 – $450 MXN',
            usedIn: 'Huevos revueltos, queso panela asado, pechuga y pescado a la plancha.',
            whyHelps: 'Permite cocinar sin aceite o con apenas 2 gotas, evitando grasas quemadas que irritan el colon.',
            alternative: 'Comal de teflón o usar papel encerado/aluminio sobre un sartén común.'
        },
        {
            name: 'Olla mediana y olla pequeña con tapa',
            icon: '🍲',
            priceRange: '$250 – $550 MXN',
            usedIn: 'Caldo de pollo, arroz blanco, sopa de fideo, huevo cocido, papas, compota de manzana y gelatina.',
            whyHelps: 'La cocción hervida ablanda las fibras vegetales y hace que los alimentos sean mucho más fáciles de digerir.',
            alternative: 'Con una sola olla mediana con tapa puedes preparar casi todo en tandas.'
        },
        {
            name: 'Vaporera (o cesta plegable)',
            icon: '♨️',
            priceRange: '$120 – $280 MXN',
            usedIn: 'Pescado al vapor, calabacitas, zanahorias y verduras suaves.',
            whyHelps: 'Cocina sin grasa y conserva mejor el sabor y nutrientes sin dejar los alimentos aguados.',
            alternative: 'Coloca un colador metálico sobre una olla con 2 dedos de agua hirviendo y tápalo.'
        },
        {
            name: 'Pelador de verduras',
            icon: '🔪',
            priceRange: '$35 – $90 MXN',
            usedIn: 'Manzanas, papas, zanahorias y calabacitas en casi todas las comidas.',
            whyHelps: 'Retira rápido la cáscara (fibra insoluble) que suele raspar, generar gases o empeorar la diarrea.',
            alternative: 'Cuchillo pequeño bien afilado (mondador).'
        },
        {
            name: 'Colador metálico y espumadera',
            icon: '🥣',
            priceRange: '$60 – $140 MXN',
            usedIn: 'Desgrasar el caldo de pollo, escurrir pasta blanca y enjuagar el arroz.',
            whyHelps: 'Quitar la capa de grasa del caldo de pollo evita cólicos y pesadez estomacal.',
            alternative: 'Dejar enfriar un poco el caldo y retirar la grasa superficial con una cuchara grande o servilleta.'
        },
        {
            name: 'Machacador de papas',
            icon: '🥔',
            priceRange: '$70 – $150 MXN',
            usedIn: 'Puré de papa con agua de cocción, compota de manzana y puré de zanahoria.',
            whyHelps: 'Logra texturas suaves que reducen el esfuerzo digestivo cuando hay inflamación o dolor.',
            alternative: 'Un tenedor resistente presionando mientras la verdura o fruta sigue caliente.'
        },
        {
            name: 'Licuadora',
            icon: '🌪️',
            priceRange: '$550 – $1,200 MXN',
            usedIn: 'Crema ligera de zanahoria y papa sin lácteos, o purés extra finos.',
            whyHelps: 'Tritura completamente los vegetales para cenas aterciopeladas que no generan gases.',
            alternative: 'Licuadora de inmersión (de mano) o machacar muy bien y pasar por un colador.'
        },
        {
            name: 'Tostador de pan o comal',
            icon: '🍞',
            priceRange: '$280 – $500 MXN (tostador) / $120 MXN (comal)',
            usedIn: 'Pan blanco tostado para desayunos, colaciones, sándwich de panela y crutones caseros.',
            whyHelps: 'Tostar el pan descompone parcialmente los almidones y elimina humedad, evitando inflamación.',
            alternative: 'Tostar el pan a fuego muy bajo directamente en un sartén seco.'
        },
        {
            name: 'Refractario apto para microondas/horno y papel aluminio',
            icon: '🥡',
            priceRange: '$90 – $200 MXN',
            usedIn: 'Manzana asada suave (colación vespertina), pescado empapelado y guardar gelatina o sobrantes.',
            whyHelps: 'Permite preparar colaciones calientes en 3 minutos y conservar porciones higiénicas para el día siguiente.',
            alternative: 'Cocer la manzana tapada en olla pequeña con 3 cucharadas de agua.'
        },
        {
            name: 'Tabla de picar y cuchillo de cocina',
            icon: '🪵',
            priceRange: '$120 – $260 MXN',
            usedIn: 'Cortar pollo en cubitos, dessemillar calabacita y trocear verduras y queso panela.',
            whyHelps: 'Cortar en trozos pequeños ayuda a cocinar parejo y a masticar mejor cada bocado.',
            alternative: 'Usa una tabla distinta para carnes crudas y verduras.'
        }
    ],

    DAYS: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],

    DEFAULT_WEEKLY_PLAN: [
        { desayuno: 'd1', colacion1: 'c1_1', comida: 'm1', colacion2: 'c2_1', cena: 'n1' },
        { desayuno: 'd2', colacion1: 'c1_2', comida: 'm2', colacion2: 'c2_2', cena: 'n2' },
        { desayuno: 'd3', colacion1: 'c1_4', comida: 'm3', colacion2: 'c2_4', cena: 'n3' },
        { desayuno: 'd4', colacion1: 'c1_3', comida: 'm4', colacion2: 'c2_1', cena: 'n4' },
        { desayuno: 'd1', colacion1: 'c1_2', comida: 'm5', colacion2: 'c2_3', cena: 'n2' },
        { desayuno: 'd2', colacion1: 'c1_1', comida: 'm1', colacion2: 'c2_2', cena: 'n3' },
        { desayuno: 'd3', colacion1: 'c1_4', comida: 'm2', colacion2: 'c2_4', cena: 'n1' }
    ],

    // Estado interno
    currentSubTab: 'semanal',
    selectedDayIndex: 0,
    selectedCatalogFilter: 'all',
    diarrheaMode: false,
    weeklyPlan: [],
    checkedShoppingItems: {},

    init() {
        this.selectedDayIndex = this.getTodayDayIndex();
        this.loadState();
        this.renderDaySelector();
        this.renderDailyMeals();
        this.updateDiarrheaUI();
    },

    getTodayDayIndex() {
        // En JS, 0 es Domingo, 1 Lunes... convertimos para que 0 sea Lunes y 6 Domingo
        const day = new Date().getDay();
        return day === 0 ? 6 : day - 1;
    },

    loadState() {
        this.weeklyPlan = Storage.get('dieta_blanda_plan_v1', this.DEFAULT_WEEKLY_PLAN);
        this.checkedShoppingItems = Storage.get('dieta_blanda_shopping_v1', {});
        this.diarrheaMode = Storage.get('dieta_blanda_diarrhea_v1', false);
    },

    saveState() {
        Storage.set('dieta_blanda_plan_v1', this.weeklyPlan);
        Storage.set('dieta_blanda_shopping_v1', this.checkedShoppingItems);
        Storage.set('dieta_blanda_diarrhea_v1', this.diarrheaMode);
    },

    switchSubTab(subTabName) {
        this.currentSubTab = subTabName;
        const subTabs = ['semanal', 'opciones', 'compras', 'utensilios', 'guia'];

        subTabs.forEach(st => {
            const el = document.getElementById(`plan-view-${st}`);
            const btn = document.getElementById(`plan-subtab-${st}`);
            if (el && btn) {
                if (st === subTabName) {
                    el.classList.remove('hidden');
                    btn.className = 'plan-subtab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all bg-sage-600 text-white shadow-sm';
                } else {
                    el.classList.add('hidden');
                    btn.className = 'plan-subtab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all bg-sage-100/70 text-sage-800 hover:bg-sage-200/70';
                }
            }
        });

        if (subTabName === 'opciones') this.renderOptionsCatalog();
        if (subTabName === 'compras') this.renderShoppingList();
        if (subTabName === 'utensilios') this.renderUtensils();
    },

    toggleDiarrheaMode() {
        this.diarrheaMode = !this.diarrheaMode;
        this.updateDiarrheaUI();
        this.saveState();
        this.renderDailyMeals();
        if (this.currentSubTab === 'opciones') this.renderOptionsCatalog();

        App.showToast(
            this.diarrheaMode ? 'Modo día con diarrea activado (sin lácteos)' : 'Modo estándar restaurado',
            this.diarrheaMode ? '🩹' : '🌿'
        );
    },

    updateDiarrheaUI() {
        const btn = document.getElementById('diarrhea-toggle');
        const knob = document.getElementById('diarrhea-knob');
        const banner = document.getElementById('diarrhea-banner');

        if (!btn || !knob || !banner) return;

        btn.setAttribute('aria-checked', String(this.diarrheaMode));
        if (this.diarrheaMode) {
            btn.classList.remove('bg-amber-200');
            btn.classList.add('bg-amber-500');
            knob.classList.remove('translate-x-0');
            knob.classList.add('translate-x-5');
            banner.classList.remove('hidden');
        } else {
            btn.classList.add('bg-amber-200');
            btn.classList.remove('bg-amber-500');
            knob.classList.add('translate-x-0');
            knob.classList.remove('translate-x-5');
            banner.classList.add('hidden');
        }
    },

    renderDaySelector() {
        const container = document.getElementById('day-selector');
        if (!container) return;

        container.innerHTML = this.DAYS.map((day, idx) => {
            const isActive = idx === this.selectedDayIndex;
            return `
                <button onclick="PlanComidas.selectDay(${idx})"
                    class="py-2.5 px-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all text-center ${isActive
                    ? 'bg-sage-600 text-white shadow-md scale-[1.02]'
                    : 'bg-sage-50 text-sage-800 hover:bg-sage-100 border border-sage-200/60'
                }">
                    <span class="hidden sm:inline">${day}</span>
                    <span class="sm:hidden">${day.slice(0, 3)}</span>
                </button>
            `;
        }).join('');
    },

    selectDay(index) {
        this.selectedDayIndex = index;
        this.renderDaySelector();
        this.renderDailyMeals();
    },

    rotateMeal(slotKey) {
        const options = this.MEAL_OPTIONS[slotKey].filter(opt => !this.diarrheaMode || !opt.hasDairy);
        const currentId = this.weeklyPlan[this.selectedDayIndex][slotKey];
        const currentIdx = options.findIndex(o => o.id === currentId);
        const nextOption = options[(currentIdx + 1) % options.length];

        this.weeklyPlan[this.selectedDayIndex][slotKey] = nextOption.id;
        this.saveState();
        this.renderDailyMeals();
        App.showToast(`Plato rotado: ${nextOption.title}`, '🔄');
    },

    randomizeCurrentDay() {
        this.MEAL_SLOTS.forEach(slot => {
            const pool = this.MEAL_OPTIONS[slot.key].filter(opt => !this.diarrheaMode || !opt.hasDairy);
            const randomOpt = pool[Math.floor(Math.random() * pool.length)];
            this.weeklyPlan[this.selectedDayIndex][slot.key] = randomOpt.id;
        });
        this.saveState();
        this.renderDailyMeals();
        App.showToast(`Menú combinado para el ${this.DAYS[this.selectedDayIndex]}`, '🎲');
    },

    renderDailyMeals() {
        const titleEl = document.getElementById('selected-day-title');
        if (titleEl) titleEl.textContent = this.DAYS[this.selectedDayIndex];

        const container = document.getElementById('daily-meals-container');
        if (!container) return;

        const dayPlan = this.weeklyPlan[this.selectedDayIndex] || this.DEFAULT_WEEKLY_PLAN[0];

        container.innerHTML = this.MEAL_SLOTS.map((slot, index) => {
            let meal = this.MEAL_OPTIONS[slot.key].find(m => m.id === dayPlan[slot.key]) || this.MEAL_OPTIONS[slot.key][0];
            let swappedNotice = '';

            if (this.diarrheaMode && meal.hasDairy && meal.fallbackId) {
                const fallback = this.MEAL_OPTIONS[slot.key].find(m => m.id === meal.fallbackId);
                if (fallback) {
                    swappedNotice = `
                        <span class="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                            🩹 Adaptado sin lácteos
                        </span>`;
                    meal = fallback;
                }
            }

            const totalOpts = this.MEAL_OPTIONS[slot.key].filter(o => !this.diarrheaMode || !o.hasDairy).length;

            return `
                <article class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-sage-200/80 hover:border-sage-300 transition print-break">
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div class="flex items-start gap-3 sm:gap-3.5">
                            <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-sage-50 border border-sage-200/70 flex items-center justify-center text-xl sm:text-2xl shrink-0">
                                ${slot.icon}
                            </div>
                            <div class="space-y-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="text-xs font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${slot.badgeColor}">
                                        ${index + 1}. ${slot.label}
                                    </span>
                                    <span class="text-xs text-slate-400 font-medium">⏰ ${slot.time}</span>
                                    ${meal.hasDairy ? '<span class="text-[11px] font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">🥛 Lácteo ligero</span>' : ''}
                                    ${swappedNotice}
                                </div>
                                <h4 class="text-base sm:text-lg font-bold text-slate-900 pt-0.5">
                                    ${meal.title}
                                </h4>
                                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    ${meal.desc}
                                </p>
                                <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                    <span class="text-[11px] font-semibold text-slate-500">🍳 Utensilios:</span>
                                    ${(meal.utensils || []).map(u => `<span class="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg">${u}</span>`).join('')}
                                </div>
                                <p class="text-xs text-sage-700 bg-sage-50 inline-block px-3 py-1.5 rounded-xl mt-2">
                                    💡 <strong>Tip:</strong> ${meal.tip}
                                </p>
                            </div>
                        </div>

                        <div class="flex sm:flex-col items-center gap-2 mt-2 sm:mt-0 shrink-0">
                            <button onclick="PlanComidas.rotateMeal('${slot.key}')"
                                class="no-print flex-1 sm:flex-initial px-3.5 py-2.5 rounded-xl bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200 text-xs font-semibold transition flex items-center justify-center gap-1.5">
                                <span>🔄</span> Rotar (${totalOpts})
                            </button>
                            <button onclick="Diario.registrarComidaDirecta('${slot.label}', '${meal.title}')"
                                class="no-print flex-1 sm:flex-initial px-3.5 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-semibold transition flex items-center justify-center gap-1.5"
                                title="Registrar cómo te cayó esta comida en el Diario">
                                <span>✍️</span> En Diario
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    },

    renderOptionsCatalog() {
        const filterContainer = document.getElementById('meal-filter-buttons');
        if (!filterContainer) return;

        const filters = [{ key: 'all', label: 'Todas las comidas' }, ...this.MEAL_SLOTS.map(s => ({ key: s.key, label: `${s.icon} ${s.label}` }))];

        filterContainer.innerHTML = filters.map(f => {
            const active = this.selectedCatalogFilter === f.key;
            return `
                <button onclick="PlanComidas.setCatalogFilter('${f.key}')"
                    class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${active
                    ? 'bg-sage-600 text-white shadow-sm'
                    : 'bg-sage-50 text-sage-800 hover:bg-sage-100 border border-sage-200/70'
                }">
                    ${f.label}
                </button>
            `;
        }).join('');

        const catalog = document.getElementById('options-catalog-container');
        if (!catalog) return;

        const slotsToShow = this.selectedCatalogFilter === 'all'
            ? this.MEAL_SLOTS
            : this.MEAL_SLOTS.filter(s => s.key === this.selectedCatalogFilter);

        let html = '';
        slotsToShow.forEach(slot => {
            this.MEAL_OPTIONS[slot.key].forEach(opt => {
                const isPaused = this.diarrheaMode && opt.hasDairy;
                const isAssigned = (this.weeklyPlan[this.selectedDayIndex] || {})[slot.key] === opt.id;

                html += `
                    <div class="bg-white rounded-3xl p-5 shadow-sm border ${isPaused ? 'border-amber-200 opacity-70' : 'border-sage-200/80'} flex flex-col justify-between gap-4">
                        <div class="space-y-2">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${slot.badgeColor}">
                                    ${slot.icon} ${slot.label}
                                </span>
                                ${opt.hasDairy
                        ? `<span class="text-[11px] font-medium px-2 py-0.5 rounded-full ${isPaused ? 'bg-amber-100 text-amber-800' : 'bg-blue-50 text-blue-700'}">
                                        ${isPaused ? '⏸️ Pausado hoy (diarrea)' : '🥛 Lácteo ligero'}
                                       </span>`
                        : '<span class="text-[11px] font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">🌿 Apto siempre</span>'
                    }
                            </div>
                            <h3 class="text-base font-bold text-slate-900">${opt.title}</h3>
                            <p class="text-sm text-slate-600 leading-relaxed">${opt.desc}</p>
                            <div class="flex flex-wrap items-center gap-1 pt-0.5">
                                <span class="text-[11px] font-semibold text-slate-500">🍳</span>
                                ${(opt.utensils || []).map(u => `<span class="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">${u}</span>`).join('')}
                            </div>
                            <p class="text-xs text-sage-700">💡 ${opt.tip}</p>
                        </div>

                        <button onclick="PlanComidas.assignOptionToDay('${slot.key}', '${opt.id}')"
                            ${isPaused ? 'disabled' : ''}
                            class="w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition ${isPaused
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : isAssigned
                            ? 'bg-sage-100 text-sage-800 border border-sage-300'
                            : 'bg-sage-600 hover:bg-sage-700 text-white shadow-sm'
                    }">
                            ${isAssigned
                        ? `✓ Elegido para el ${this.DAYS[this.selectedDayIndex]}`
                        : `Poner en el menú del ${this.DAYS[this.selectedDayIndex]}`}
                        </button>
                    </div>
                `;
            });
        });

        catalog.innerHTML = html;
    },

    setCatalogFilter(filterKey) {
        this.selectedCatalogFilter = filterKey;
        this.renderOptionsCatalog();
    },

    assignOptionToDay(slotKey, optionId) {
        this.weeklyPlan[this.selectedDayIndex][slotKey] = optionId;
        this.saveState();
        this.renderDailyMeals();
        this.renderOptionsCatalog();
        App.showToast(`Agregado al menú del ${this.DAYS[this.selectedDayIndex]}`, '🍽️');
    },

    renderShoppingList() {
        const container = document.getElementById('shopping-categories-container');
        if (!container) return;

        let total = 0;
        let completed = 0;
        let totalCost = 0;
        let remainingCost = 0;

        container.innerHTML = this.SHOPPING_LIST.map((group, gIdx) => {
            let categorySubtotal = 0;
            const itemsHtml = group.items.map((item, iIdx) => {
                const key = `${gIdx}-${iIdx}`;
                const isChecked = Boolean(this.checkedShoppingItems[key]);
                total++;
                totalCost += item.price;
                categorySubtotal += item.price;
                if (isChecked) {
                    completed++;
                } else {
                    remainingCost += item.price;
                }

                return `
                    <label class="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-sage-50 cursor-pointer transition select-none">
                        <div class="flex items-center gap-3 min-w-0">
                            <input type="checkbox" ${isChecked ? 'checked' : ''}
                                onchange="PlanComidas.toggleShoppingItem('${key}')"
                                class="w-5 h-5 shrink-0 rounded-lg border-sage-300 text-sage-600 focus:ring-sage-500 cursor-pointer accent-sage-600">
                            <div class="min-w-0">
                                <span class="text-sm block truncate ${isChecked ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}">
                                    ${item.name}
                                </span>
                                <span class="text-[11px] text-slate-400">${item.unit}</span>
                            </div>
                        </div>
                        <span class="text-xs font-semibold shrink-0 px-2.5 py-1 rounded-lg ${isChecked ? 'bg-slate-100 text-slate-400 line-through' : 'bg-sage-100/80 text-sage-800'}">
                            ~$${item.price}
                        </span>
                    </label>
                `;
            }).join('');

            return `
                <div class="bg-white rounded-3xl p-5 shadow-sm border border-sage-200/80">
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
                            <span>${group.icon}</span> ${group.category}
                        </h3>
                        <span class="text-xs font-semibold text-slate-500">~$${categorySubtotal} MXN</span>
                    </div>
                    <div class="space-y-1">
                        ${itemsHtml}
                    </div>
                </div>
            `;
        }).join('');

        const savedCost = totalCost - remainingCost;
        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

        const bTotal = document.getElementById('budget-total');
        const bRem = document.getElementById('budget-remaining');
        const bSav = document.getElementById('budget-saved');
        const pText = document.getElementById('shopping-progress-text');
        const pPct = document.getElementById('shopping-progress-pct');
        const pBar = document.getElementById('shopping-progress-bar');

        if (bTotal) bTotal.textContent = `~$${totalCost.toLocaleString('es-MX')} MXN`;
        if (bRem) bRem.textContent = `~$${remainingCost.toLocaleString('es-MX')} MXN`;
        if (bSav) bSav.textContent = `~$${savedCost.toLocaleString('es-MX')} MXN`;
        if (pText) pText.textContent = `${completed} de ${total} artículos listos`;
        if (pPct) pPct.textContent = `${pct}%`;
        if (pBar) pBar.style.width = `${pct}%`;
    },

    toggleShoppingItem(key) {
        this.checkedShoppingItems[key] = !this.checkedShoppingItems[key];
        this.saveState();
        this.renderShoppingList();
    },

    resetShoppingList() {
        this.checkedShoppingItems = {};
        this.saveState();
        this.renderShoppingList();
        App.showToast('Lista de compras reiniciada', '↺');
    },

    copyShoppingList() {
        const missing = [];
        let missingTotal = 0;

        this.SHOPPING_LIST.forEach((group, gIdx) => {
            const groupMissing = group.items.filter((_, iIdx) => !this.checkedShoppingItems[`${gIdx}-${iIdx}`]);
            if (groupMissing.length > 0) {
                const lines = groupMissing.map(item => {
                    missingTotal += item.price;
                    return `- ${item.name} (${item.unit}) — ~$${item.price} MXN`;
                });
                missing.push(`${group.icon} ${group.category}:\n${lines.join('\n')}`);
            }
        });

        if (missing.length === 0) {
            App.showToast('¡Ya tienes todos los artículos marcados!', '🎉');
            return;
        }

        const textToCopy = `🛒 Lista del Súper (Plan de Carito — Dieta Blanda)\nEstimado por comprar: ~$${missingTotal} MXN\n\n${missing.join('\n\n')}`;

        Storage.copyToClipboard(textToCopy)
            .then(() => App.showToast('Artículos faltantes copiados al portapapeles', '📋'))
            .catch(() => App.showToast('No se pudo copiar automáticamente', '⚠️'));
    },

    renderUtensils() {
        const container = document.getElementById('utensils-container');
        if (!container) return;

        container.innerHTML = this.UTENSILS_DATA.map(u => `
            <article class="bg-white rounded-3xl p-5 shadow-sm border border-sage-200/80 flex flex-col justify-between gap-3">
                <div class="space-y-2.5">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <span class="w-11 h-11 rounded-2xl bg-sage-50 border border-sage-200/70 flex items-center justify-center text-2xl shrink-0">
                                ${u.icon}
                            </span>
                            <h3 class="text-base font-bold text-slate-900 leading-snug">${u.name}</h3>
                        </div>
                        <span class="text-[11px] font-semibold bg-sage-100 text-sage-800 px-2.5 py-1 rounded-xl shrink-0">
                            ${u.priceRange}
                        </span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-700">
                        <strong class="text-slate-900">Uso en tu menú:</strong> ${u.usedIn}
                    </p>
                    <p class="text-xs sm:text-sm text-emerald-800 bg-emerald-50/80 border border-emerald-100 rounded-2xl p-3">
                        <strong>🌿 ¿Por qué ayuda?</strong> ${u.whyHelps}
                    </p>
                </div>
                <p class="text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <strong>💡 Si no tienes uno:</strong> ${u.alternative}
                </p>
            </article>
        `).join('');
    }
};

window.PlanComidas = PlanComidas;
