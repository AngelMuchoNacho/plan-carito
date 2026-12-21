/**
 * Plan de Carito — Recetario Detallado Paso a Paso (recetas.js)
 * Contiene ingredientes exactos, tiempo de preparación, dificultad, procedimiento tradicional
 * y guías para Thermomix TM6 (v 6-0) en 88 de las 110 recetas (64 dieta blanda + 46 transición).
 */

const RECETAS_DETALLE = {
    // =========================================================================
    // DESAYUNOS (d1 – d12)
    // =========================================================================
    d1: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 huevos blancos',
            '1 rebanada de pan blanco de caja',
            '½ manzana (golden o gala)',
            '1 sobre de té de manzanilla y 1 taza de agua',
            '1 pizca mínima de sal y 2 gotas de aceite de oliva (opcional)'
        ],
        items: [
            { foodId: 'huevo', qty: 2, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'manzana', qty: 0.5, unit: 'pza', label: 'manzana', shortLabel: 'manzana', note: '(golden o gala)', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', note: 'en 1 taza de agua', role: 'fijo' },
            { foodId: 'aceite_oliva', qty: 2, unit: 'gota', label: 'aceite de oliva', note: '(opcional) y pizca de sal', role: 'fijo' }
        ],
        steps: [
            'Pela la media manzana, retira el corazón y córtala en gajos pequeños. Hiérvela en una olla pequeña con 3 cucharadas de agua a fuego medio-bajo por 6–8 minutos hasta que esté muy suave.',
            'Mientras tanto, calienta agua en un pocillo para preparar tu té de manzanilla y deja reposar el sobre 3 minutos.',
            'Tuesta la rebanada de pan blanco en el tostador o comal seco hasta que quede doradita y crujiente.',
            'Bate los huevos en un tazón con una pizca mínima de sal. Viértelos en un sartén antiadherente a fuego bajo y mueve constantemente con espátula hasta que cuajen suaves y húmedos (sin dorarlos).',
            'Sirve todo tibio y mastica despacio.'
        ],
        thermomix: {
            time: '10 min en TM6',
            summary: 'Cuece la compota de manzana en el vaso mientras tuestas el pan y luego bate huevos sin esfuerzo.',
            steps: [
                'Coloca la manzana pelada en cubos con 3 cdas de agua; cuece 6 min / 100 °C / Vel 1 y retira.',
                'En el vaso limpio, bate los huevos con sal 5 seg / Vel 4; si prefieres huevo cocido cremoso usa el modo Cocción de Huevos.'
            ]
        }
    },
    d2: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 a 3 rebanadas de queso panela deslactosado o bajo en grasa (60–80 g)',
            '½ calabacita tierna',
            '1 rebanada de pan blanco de caja',
            '1 sobre de té de hierbabuena y 1 taza de agua',
            '1 pizca mínima de sal'
        ],
        items: [
            { foodId: 'panela', qty: 70, unit: 'g', label: 'queso panela deslactosado', shortLabel: 'queso panela', note: '(2–3 rebanadas)', role: 'proteina', step: 20, min: 40, max: 100 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita tierna', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'te_hierbabuena', qty: 1, unit: 'sobre', label: 'té de hierbabuena', note: 'en 1 taza de agua', role: 'fijo' },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Pela la calabacita, pártela a lo largo, retira las semillas del centro con una cucharita y córtala en medias lunas.',
            'Cuece la calabacita al vapor (en vaporera o colador tapado sobre agua hirviendo) durante 6–8 minutos hasta que entre un tenedor con facilidad.',
            'Tuesta el pan blanco en tostador o comal seco y prepara tu té de hierbabuena tibio.',
            'En un sartén antiadherente seco a fuego medio-bajo, asa las rebanadas de queso panela 1–2 minutos por lado hasta que estén tibias y ligeramente doradas.',
            'Sirve el queso junto con la calabacita tibia (pizca mínima de sal) y el pan tostado.'
        ],
        thermomix: {
            time: '10 min en TM6 (+ comal)',
            summary: 'Calabacita al vapor en Varoma al punto sin aguarse y agua caliente para té en el mismo paso.',
            steps: [
                'Pon 400 ml de agua en el vaso y la calabacita pelada sin semillas en el Varoma; programa 9 min / Varoma / Vel 1.',
                'Usa el agua caliente del vaso para tu té de hierbabuena y asa el panela 1 min en comal.'
            ]
        }
    },
    d3: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de yogur natural deslactosado sin azúcar',
            '½ manzana (golden o gala)',
            '4 galletas tipo María sencillas',
            '1 trocito de canela en raja (opcional)'
        ],
        items: [
            { foodId: 'yogur', qty: 0.5, unit: 'taza', label: 'yogur natural deslactosado', shortLabel: 'yogur', note: 'sin azúcar', role: 'proteina', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'manzana', qty: 0.5, unit: 'pza', label: 'manzana', note: '(golden o gala)', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'galletas_maria', qty: 4, unit: 'pza', label: 'galletas tipo María sencillas', labelSing: 'galleta tipo María', shortLabel: 'galletas María', role: 'energia', step: 2, min: 2, max: 8 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'canela en raja', note: '(opcional)', role: 'fijo' }
        ],
        steps: [
            'Saca el yogur del refrigerador 10 minutos antes para que no esté helado al comerlo.',
            'Pela la media manzana, quita el centro y córtala en cuadritos. Cuécela en olla pequeña con 3 cucharadas de agua y la rajita de canela por 7 minutos.',
            'Retira la canela y machaca la manzana con tenedor hasta formar una compota tibia y suave.',
            'Sirve el yogur en un bowl, agrega encima la compota tibia y acompaña con las galletas María enteras o troceadas.'
        ],
        thermomix: {
            time: '8 min en TM6',
            summary: 'Compota tibia en el vaso sin vigilar la olla, lista para servir sobre tu yogur.',
            steps: [
                'Pon la manzana pelada en cubitos, 3 cdas de agua y la canela en el vaso; cuece 7 min / 100 °C / Vel 1.',
                'Retira la canela, tritura 8 seg / Vel 5 y sirve tibia sobre el yogur deslactosado.'
            ]
        }
    },
    d4: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 huevo blanco',
            '2 rebanadas de pechuga de pavo natural baja en sodio',
            '1 rebanada de pan blanco de caja',
            '1 sobre de té de manzanilla y 1 taza de agua'
        ],
        items: [
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'jamon_pavo', qty: 2, unit: 'rebanada', label: 'pechuga de pavo natural', labelSing: 'pechuga de pavo natural', shortLabel: 'pavo', note: 'baja en sodio', role: 'proteina', step: 1, min: 1, max: 4 },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Coloca el huevo en una olla pequeña cubierto con agua. Al romper hervor, baja el fuego y cuece 8 minutos (huevo tibio-firme) o 10 minutos (duro).',
            'Pasa el huevo por agua templada para pelarlo fácilmente y córtalo en rodajas.',
            'Tuesta el pan blanco hasta que quede bien seco y crujiente. Si deseas, entibia 20 segundos la pechuga de pavo en el comal seco.',
            'Prepara el té de manzanilla y disfruta el desayuno tibio.'
        ],
        thermomix: {
            time: '12 min en TM6',
            summary: 'Usa el modo Cocción de Huevos de la TM6 para lograr el punto exacto (mollet o duro) y calentar agua del té.',
            steps: [
                'Coloca el huevo en el vaso y cubre con agua hasta la marca de 1 L; activa el modo Cocción de Huevos (Mollet o Duro).',
                'Saca el huevo, pasa por agua templada y aprovecha el agua caliente para infusionar tu té.'
            ]
        }
    },
    d5: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de avena en hojuelas o molida',
            '1¼ tazas de agua natural',
            '½ plátano tabasco maduro (amarillo, sin partes verdes)',
            '1 rajita pequeña de canela',
            '1 sobre de té de manzanilla'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'avena en hojuelas o molida', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'agua', qty: 1.25, unit: 'taza', label: 'agua natural', role: 'fijo' },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', note: '(sin partes verdes)', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'canela', qty: 1, unit: 'pza', label: 'rajita pequeña de canela', labelSing: 'rajita pequeña de canela', role: 'fijo' },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', role: 'fijo' }
        ],
        steps: [
            'Pon a hervir el agua en una olla pequeña junto con la rajita de canela.',
            'Agrega la avena, baja a fuego lento y cocina removiendo frecuentemente durante 6–8 minutos hasta que la avena esté muy blanda y cremosa (agrega un chorrito extra de agua si espesa demasiado).',
            'Mientras se cocina, machaca el medio plátano con un tenedor hasta hacerlo puré suave.',
            'Retira la canela, mezcla el puré de plátano con la avena tibia y sirve acompañado de té de manzanilla.'
        ],
        thermomix: {
            time: '9 min en TM6',
            summary: 'Cuece la avena cremosa sin que se pegue ni derrame y mezcla el plátano al final.',
            steps: [
                'Coloca en el vaso el agua, la avena y la rajita de canela; programa 8 min / 95 °C / Vel 1.5.',
                'Retira la canela, agrega el plátano troceado y mezcla 15 seg / Vel 4 hasta integrar suave.'
            ]
        }
    },
    d6: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '3 claras de huevo (o 1 huevo entero + 2 claras)',
            '½ taza de chayote pelado en cubitos pequeños',
            '1 rebanada de pechuga de pavo picada en cuadritos',
            '1 rebanada de pan blanco de caja',
            '1 pizca mínima de sal'
        ],
        items: [
            { foodId: 'clara_huevo', qty: 3, unit: 'pza', label: 'claras de huevo', labelSing: 'clara de huevo', shortLabel: 'claras', note: '(o 1 huevo + 2 claras)', role: 'proteina', step: 1, min: 2, max: 4 },
            { foodId: 'chayote', qty: 0.5, unit: 'taza', label: 'chayote pelado en cubitos', role: 'volumen', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'jamon_pavo', qty: 1, unit: 'rebanada', label: 'pechuga de pavo picada', shortLabel: 'pavo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cuece los cubitos de chayote en agua hirviendo durante 8 minutos hasta que estén muy blandos; escúrrelos bien.',
            'Bate las claras (o huevo + claras) con una pizca mínima de sal y mezcla dentro el chayote cocido y la pechuga de pavo picada.',
            'Calienta el sartén antiadherente a fuego bajo, vierte la mezcla, tapa y deja cuajar suavemente 3–4 minutos. Dobla por la mitad sin dorar de más.',
            'Tuesta la rebanada de pan blanco y sirve todo tibio.'
        ],
        thermomix: {
            time: '10 min en TM6 (+ sartén)',
            summary: 'Chayote al vapor en el cestillo y claras espumosas en segundos.',
            steps: [
                'Pon 400 ml de agua en el vaso y el chayote en cubitos en el cestillo; cocina 9 min / Varoma / Vel 1.',
                'En el vaso seco, bate claras y sal 8 seg / Vel 4, integra chayote y pavo y cuaja en sartén tapado.'
            ]
        }
    },
    d7: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pan blanco de caja',
            '3 cucharadas de requesón o queso cottage deslactosado',
            '½ pera madura',
            '1 sobre de té de tila y 1 taza de agua'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 2, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'requeson', qty: 3, unit: 'cda', label: 'requesón o cottage deslactosado', shortLabel: 'requesón', role: 'proteina', step: 1, min: 2, max: 5 },
            { foodId: 'pera', qty: 0.5, unit: 'pza', label: 'pera madura', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'te_tila', qty: 1, unit: 'sobre', label: 'té de tila', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Pela la media pera, retira semillas y corazón, y córtala en gajos. Cuécela al vapor o en olla con 3 cucharadas de agua durante 6–7 minutos hasta que quede tierna.',
            'Tuesta el pan blanco hasta que esté crujiente y tibio.',
            'Unta el requesón (a temperatura ambiente) sobre el pan tostado.',
            'Acompaña con la pera tibia y una taza de té de tila.'
        ],
        thermomix: {
            time: '8 min en TM6',
            summary: 'Cuece la pera al vapor en Varoma y deja agua lista para tu té de tila.',
            steps: [
                'Pon 400 ml de agua en el vaso y la pera pelada en gajos en el Varoma; cocina 7 min / Varoma / Vel 1.',
                'Sirve el agua caliente para tu té y acompaña tu pan tostado con requesón.'
            ]
        }
    },
    d8: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '80 g de pechuga de pollo cocida y deshebrada',
            '½ calabacita tierna',
            '2 cucharadas de caldo de pollo desgrasado',
            '1 sobre de té de hierbabuena'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'pollo', qty: 80, unit: 'g', label: 'pechuga de pollo cocida deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita tierna', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'caldo_pollo', qty: 2, unit: 'cda', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'te_hierbabuena', qty: 1, unit: 'sobre', label: 'té de hierbabuena', role: 'fijo' }
        ],
        steps: [
            'Pela la calabacita, retira las semillas y córtala en tiritas finas. Cuécela al vapor 6 minutos hasta que quede suave.',
            'Calienta el pollo deshebrado en un sartén pequeño con 2 cucharadas de su propio caldo para que quede jugoso sin usar aceite.',
            'Calienta las tortillas de maíz en el comal hasta que estén flexibles y tibias.',
            'Rellena cada tortilla con el pollo jugoso y las tiritas de calabacita. Acompaña con té de hierbabuena.'
        ],
        thermomix: {
            time: '7 min en TM6 (+ comal)',
            summary: 'Calabacita al vapor en Varoma y pollo deshebrado en 4 segundos en el vaso.',
            steps: [
                'Deshebra la pechuga cocida en el vaso 4 seg / ↺ Giro inverso / Vel 4 y retira.',
                'Pon 300 ml de agua en el vaso y las tiritas de calabacita en Varoma; cocina 6 min / Varoma / Vel 1.'
            ]
        }
    },
    d9: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '60 g de queso panela en rebanadas delgadas',
            '1 taza de flor de calabaza limpia',
            '1 sobre de té de manzanilla y 1 taza de agua',
            '1 pizca mínima de sal'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'panela', qty: 60, unit: 'g', label: 'queso panela en rebanadas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 40, max: 100 },
            { foodId: 'flor_calabaza', qty: 1, unit: 'taza', label: 'flor de calabaza limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', note: 'en 1 taza de agua', role: 'fijo' },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Limpia la flor de calabaza retirando el tallo, los sépalos verdes de la base y el pistilo del centro; enjuágala suavemente en un colador.',
            'Cuece la flor de calabaza al vapor (o en sartén tapado con 1 cucharada de agua) por 2–3 minutos hasta que se suavice.',
            'Calienta las tortillas en un comal seco a fuego bajo. Coloca el queso panela y la flor de calabaza en cada tortilla y dóblalas.',
            'Calienta 1–2 minutos por lado hasta que el queso panela se entibie y ablande. Sirve con té de manzanilla.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Flor de calabaza al vapor sin romperse en el Varoma y agua para té lista al mismo tiempo.',
            steps: [
                'Coloca 350 ml de agua en el vaso y la flor de calabaza limpia en el Varoma; cuece 5 min / Varoma / Vel 1.',
                'Arma las quesadillas en comal con panela y sirve con tu té preparado con el agua del vaso.'
            ]
        }
    },
    d10: {
        prepTime: '12 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 rebanada de pan blanco de caja',
            '1 huevo blanco (o 2 claras)',
            '1 cucharada de agua tibia y 1 pizca de canela molida',
            '½ pera madura pelada'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'canela molida', note: 'con 1 cda de agua tibia', role: 'fijo' },
            { foodId: 'pera', qty: 0.5, unit: 'pza', label: 'pera madura pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1 }
        ],
        steps: [
            'Pela la pera, retira el centro y cuécela con 3 cucharadas de agua durante 7 minutos. Machácala con tenedor hasta obtener una papilla tibia.',
            'En un plato hondo, bate el huevo con la cucharada de agua tibia y una pizca suave de canela.',
            'Sumerge rápidamente la rebanada de pan blanco por ambos lados (que absorba sin deshacerse).',
            'Cocina en sartén antiadherente seco a fuego muy bajo, tapado, 2–3 minutos por lado hasta que cuaje bien y tome un dorado suave.',
            'Sirve el pan francés tibio cubierto con la papilla de pera.'
        ],
        thermomix: {
            time: '8 min en TM6 (+ sartén)',
            summary: 'Papilla tibia de pera sedosa en el vaso mientras bates el huevo y doras el pan.',
            steps: [
                'Cuece la pera pelada en cubos con 3 cdas de agua 7 min / 100 °C / Vel 1 y tritura 15 seg / Vel 6.',
                'Enjuaga rápido, bate huevo con agua y canela 5 seg / Vel 4, remoja el pan y dora en sartén.'
            ]
        }
    },
    d11: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de avena molida (o licuada en seco)',
            '1¼ tazas de agua',
            '½ plátano maduro',
            '1 rebanada de pan blanco de caja',
            '1 rajita de canela'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'avena molida', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'agua', qty: 1.25, unit: 'taza', label: 'agua natural', role: 'fijo' },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'canela', qty: 1, unit: 'pza', label: 'rajita de canela', role: 'fijo' }
        ],
        steps: [
            'Si usas hojuelas, licúalas 10 segundos en seco para hacerla fina tipo papilla.',
            'Hierve el agua con la canela, añade la avena molida y cocina a fuego lento removiendo sin parar durante 5–6 minutos hasta obtener textura de papilla sedosa.',
            'Retira la canela e incorpora el plátano machacado muy fino mezclando hasta integrar.',
            'Tuesta el pan blanco hasta que quede crujiente y sírvelo aparte para alternar texturas.'
        ],
        thermomix: {
            time: '8 min en TM6',
            summary: 'Muele la avena en seco a harina fina y cocina la papilla sedosa en el mismo vaso.',
            steps: [
                'Si usas hojuelas, muélelas en el vaso seco 10 seg / Vel 10 para hacer harina fina de avena.',
                'Agrega el agua y la canela; programa 6 min / 95 °C / Vel 2.',
                'Retira la canela, añade el plátano en trozos y tritura 20 seg / Vel 6 hasta lograr papilla sedosa.'
            ]
        }
    },
    d12: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pan blanco de caja',
            '60 g de queso panela en láminas',
            '1 taza de flor de calabaza limpia',
            '1 sobre de té de hierbabuena'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 2, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'panela', qty: 60, unit: 'g', label: 'queso panela en láminas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 40, max: 100 },
            { foodId: 'flor_calabaza', qty: 1, unit: 'taza', label: 'flor de calabaza limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'te_hierbabuena', qty: 1, unit: 'sobre', label: 'té de hierbabuena', role: 'fijo' }
        ],
        steps: [
            'Limpia y enjuaga suavemente las flores de calabaza (sin tallo ni pistilo) y cuécelas al vapor 2–3 minutos con una pizca mínima de sal.',
            'Tuesta las dos rebanadas de pan blanco en el tostador o comal seco.',
            'Pasa las láminas de queso panela por el comal seco 1 minuto por lado hasta entibiarlas.',
            'Arma el sándwich con el queso panela y la flor de calabaza tibia, y disfruta con té de hierbabuena.'
        ]
    },

    // =========================================================================
    // COLACIÓN MATUTINA (c1_1 – c1_12)
    // =========================================================================
    c1_1: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 manzana (golden o gala)',
            '½ taza de agua',
            '1 trocito pequeño de canela en raja'
        ],
        items: [
            { foodId: 'manzana', qty: 1, unit: 'pza', label: 'manzanas', labelSing: 'manzana (golden o gala)', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'agua', qty: 0.5, unit: 'taza', label: 'agua natural', role: 'fijo' },
            { foodId: 'canela', qty: 1, unit: 'pza', label: 'trocito de canela en raja', role: 'fijo' }
        ],
        steps: [
            'Pela completamente la manzana, quita el corazón y las semillas, y córtala en cubos pequeños.',
            'Colócala en una olla pequeña con el agua y la rajita de canela; tapa y cocina a fuego medio-bajo por 8–10 minutos hasta que esté muy blanda.',
            'Retira la canela y machaca con un tenedor (o deja en gajos muy tiernos si prefieres).',
            'Deja entibiar un par de minutos y consume despacio.'
        ],
        thermomix: {
            time: '10 min en TM6',
            summary: 'Compota tibia sin vigilar la estufa y con textura de papilla o trocitos suaves.',
            steps: [
                'Pon la manzana pelada en cubos, el agua y la canela en el vaso; cocina 8 min / 100 °C / Vel 1.',
                'Retira la canela y tritura 10 seg / Vel 4 (o Vel 7 si la prefieres tipo papilla).'
            ]
        }
    },
    c1_2: {
        prepTime: '5 min (+ refrigeración)',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 porción (½ taza) de gelatina de agua preparada (manzana o uva)',
            '4 galletas tipo María sencillas sin relleno'
        ],
        items: [
            { foodId: 'gelatina', qty: 1, unit: 'porcion', label: 'gelatina de agua preparada', note: '(½ taza)', role: 'energia', step: 0.5, min: 1, max: 2 },
            { foodId: 'galletas_maria', qty: 4, unit: 'pza', label: 'galletas tipo María sencillas', shortLabel: 'galletas María', role: 'energia', step: 2, min: 2, max: 8 }
        ],
        steps: [
            'Si preparas la gelatina desde sobre, disuélvela en agua caliente según instrucciones y refrigera con anticipación en recipientes individuales.',
            'Saca tu porción 10 minutos antes de comerla para que no esté demasiado fría al entrar al estómago.',
            'Acompaña la gelatina con las 4 galletas María masticando bien cada bocado.'
        ],
        thermomix: {
            time: '3 min en TM6 (+ refrigeración)',
            summary: 'Hierve el agua con el modo Hervidor y disuelve el sobre de gelatina sin grumos.',
            steps: [
                'Calienta el agua en el modo Hervidor a 90 °C (o 4 min / 95 °C / Vel 1).',
                'Agrega el polvo de gelatina y mezcla 30 seg / Vel 3; reparte en moldes y refrigera.'
            ]
        }
    },
    c1_3: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan blanco de caja',
            '2 láminas delgadas de queso panela (40 g)',
            '1 vaso de agua natural tibia'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'panela', qty: 40, unit: 'g', label: 'queso panela en láminas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 20, max: 80 },
            { foodId: 'agua', qty: 1, unit: 'taza', label: 'vaso de agua natural tibia', role: 'fijo' }
        ],
        steps: [
            'Tuesta el pan blanco en tostador o comal seco hasta que quede crujiente.',
            'Coloca las láminas de queso panela sobre el pan tibio para que el queso pierda el frío del refrigerador.',
            'Acompaña con sorbos pequeños de agua natural tibia.'
        ]
    },
    c1_4: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 zanahorias medianas (aprox. 1 taza)',
            '1 pizca mínima de sal',
            '1 sobre de té de hierbabuena y 1 taza de agua'
        ],
        items: [
            { foodId: 'zanahoria', qty: 2, unit: 'pza', label: 'zanahorias medianas', labelSing: 'zanahoria mediana', note: '(aprox. 1 taza)', role: 'volumen', step: 0.5, min: 1, max: 3 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' },
            { foodId: 'te_hierbabuena', qty: 1, unit: 'sobre', label: 'té de hierbabuena', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Pela las zanahorias, corta los extremos y pártelas en bastones delgados.',
            'Cuécelas al vapor en vaporera o colador tapado durante 10–12 minutos hasta que queden muy suaves (deben partirse fácil con tenedor).',
            'Espolvorea una pizca mínima de sal y acompaña con una taza de té de hierbabuena tibio.'
        ],
        thermomix: {
            time: '12 min en TM6',
            summary: 'Bastones de zanahoria tiernos al vapor en Varoma y agua caliente lista para el té.',
            steps: [
                'Pon 400 ml de agua en el vaso y los bastones de zanahoria pelados en el Varoma; cuece 12 min / Varoma / Vel 1.',
                'Sirve con sal mínima y usa el agua caliente del vaso para preparar tu té de hierbabuena.'
            ]
        }
    },
    c1_5: {
        prepTime: '3 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ plátano tabasco maduro (amarillo sin puntas verdes)',
            '3 galletas tipo María sencillas'
        ],
        items: [
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'galletas_maria', qty: 3, unit: 'pza', label: 'galletas tipo María sencillas', shortLabel: 'galletas María', role: 'energia', step: 2, min: 2, max: 7 }
        ],
        steps: [
            'Pela el medio plátano, colócalo en un bowl pequeño y machácalo con un tenedor hasta que quede una pasta cremosa y sin grumos.',
            'Trocea las 3 galletas María encima o úsalas para tomar porciones pequeñas del puré.',
            'Come despacio a temperatura ambiente.'
        ],
        thermomix: {
            time: '15 seg en TM6',
            summary: 'Puré de plátano ultra cremoso y sin un solo grumo en segundos.',
            steps: [
                'Coloca el plátano maduro en trozos en el vaso y tritura 10 seg / Vel 5.',
                'Sirve en tazón y acompaña con las galletas María troceadas.'
            ]
        }
    },
    c1_6: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 pera madura',
            '½ taza de agua',
            '1 trocito de canela en raja'
        ],
        items: [
            { foodId: 'pera', qty: 1, unit: 'pza', label: 'peras maduras', labelSing: 'pera madura', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'agua', qty: 0.5, unit: 'taza', label: 'agua natural', role: 'fijo' },
            { foodId: 'canela', qty: 1, unit: 'pza', label: 'trocito de canela en raja', role: 'fijo' }
        ],
        steps: [
            'Pela la pera, pártela en cuartos y retira con cuidado el centro y las semillas.',
            'Colócala en una olla pequeña con el agua y la canela. Tapa y cuece a fuego medio-bajo por 8 minutos hasta que esté muy tierna.',
            'Retira la canela, sirve en un plato hondo con 1 cucharada de su agüita tibia y disfruta.'
        ],
        thermomix: {
            time: '9 min en TM6',
            summary: 'Pera cocida al punto con calor parejo sin deshacerla de más.',
            steps: [
                'Coloca la pera pelada en gajos, el agua y la canela en el vaso; programa 8 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Retira la canela y sirve tibia con 1 cucharada de su caldito aromático.'
            ]
        }
    },
    c1_7: {
        prepTime: '8 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 taza de agua natural',
            '1 cucharada rasa de fécula de maíz (maicena natural)',
            '1 trocito de canela en raja',
            '½ cucharadita de miel o azúcar (opcional)'
        ],
        items: [
            { foodId: 'agua', qty: 1, unit: 'taza', label: 'agua natural', role: 'fijo' },
            { foodId: 'maicena', qty: 1, unit: 'cda', label: 'fécula de maíz (maicena natural)', shortLabel: 'maicena', role: 'energia', step: 0.5, min: 1, max: 2 },
            { foodId: 'canela', qty: 1, unit: 'pza', label: 'trocito de canela en raja', role: 'fijo' },
            { foodId: 'azucar', qty: 0.5, unit: 'cdita', label: 'miel o azúcar', note: '(opcional)', role: 'fijo' }
        ],
        steps: [
            'Separa 3 cucharadas de agua fría en un vasito y disuelve ahí la maicena hasta que no queden grumos.',
            'Pon a hervir el resto del agua en una olla pequeña junto con la canela.',
            'Al hervir, baja el fuego y agrega la maicena disuelta en hilo fino sin dejar de mover con cuchara.',
            'Cocina 2–3 minutos moviendo suavemente hasta que espese ligero. Retira la canela y bebe tibio a sorbos lentos.'
        ],
        thermomix: {
            time: '7 min en TM6',
            summary: 'Atole ligero sin un solo grumo y sin necesidad de estar moviendo a mano.',
            steps: [
                'Coloca agua, maicena y azúcar/miel (si usas) en el vaso y mezcla 10 seg / Vel 4.',
                'Agrega la canela y cocina 6 min / 95 °C / Vel 2 hasta que espese suave; retira la canela y sirve.'
            ]
        }
    },
    c1_8: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ chayote tierno (1 taza en cubitos)',
            '1 pizca mínima de sal',
            '3 hojitas de perejil fresco finamente picadas'
        ],
        items: [
            { foodId: 'chayote', qty: 1, unit: 'taza', label: 'chayote tierno en cubitos', note: '(½ chayote)', role: 'volumen', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' },
            { foodId: 'perejil', qty: 3, unit: 'hoja', label: 'hojitas de perejil fresco', role: 'fijo' }
        ],
        steps: [
            'Pela el chayote bajo el chorro de agua, pártelo por la mitad y retira el corazón/semilla central.',
            'Córtalo en cubitos pequeños y hiérvelo (o cuece al vapor) durante 10–12 minutos hasta que quede completamente tierno.',
            'Escurre bien, agrega una pizca mínima de sal y las hojitas de perejil. Sirve tibio.'
        ],
        thermomix: {
            time: '12 min en TM6',
            summary: 'Cuece el chayote al vapor en el cestillo conservando su textura tierna.',
            steps: [
                'Pon 400 ml de agua en el vaso y los cubitos de chayote en el cestillo; programa 12 min / Varoma / Vel 1.',
                'Retira el cestillo, sazona con pizca de sal y perejil fresco.'
            ]
        }
    },
    c1_9: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '3 galletas suaves de avena sencillas (sin nueces, semillas ni chocolate)',
            '1 sobre de té de manzanilla',
            '1 taza de agua caliente'
        ],
        items: [
            { foodId: 'galletas_avena', qty: 3, unit: 'pza', label: 'galletas suaves de avena sencillas', shortLabel: 'galletas de avena', role: 'energia', step: 1, min: 2, max: 5 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Calienta el agua y prepara tu taza de té de manzanilla dejando reposar el sobre 3 minutos.',
            'Disfruta las 3 galletas de avena masticando despacio y alternando con sorbos de té tibio para facilitar la hidratación de la fibra soluble.'
        ]
    },
    c1_10: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ camote pequeño (amarillo o naranja)',
            '½ manzana (golden o gala)',
            '½ taza de agua',
            '1 pizca de canela'
        ],
        items: [
            { foodId: 'camote', qty: 0.5, unit: 'pza', label: 'camote pequeño', shortLabel: 'camote', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'manzana', qty: 0.5, unit: 'pza', label: 'manzana', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'agua', qty: 0.5, unit: 'taza', label: 'agua natural', role: 'fijo' },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'pizca de canela', role: 'fijo' }
        ],
        steps: [
            'Pela el camote y la manzana (sin semillas), y córtalos en cubitos del mismo tamaño para que se cuezan parejo.',
            'Cuécelos en una olla pequeña con el agua tapada durante 12–14 minutos hasta que ambos se deshagan al presionar con tenedor.',
            'Escurre reservando 2 cucharadas del agua de cocción y machaca (o licúa) hasta lograr una papilla sedosa y tibia.',
            'Agrega una pizquita de canela y sirve.'
        ],
        thermomix: {
            time: '13 min en TM6',
            summary: 'Cocina y convierte en papilla aterciopelada en un solo paso.',
            steps: [
                'Pon los cubitos de camote y manzana con el agua en el vaso; programa 12 min / 100 °C / Vel 1.',
                'Agrega la canela y tritura 20 seg / Vel 5→8 progresivo hasta obtener papilla sedosa.'
            ]
        }
    },
    c1_11: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tortilla de maíz',
            '2 láminas delgadas de queso panela (40 g)',
            '1 vaso de agua tibia'
        ],
        items: [
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'panela', qty: 40, unit: 'g', label: 'queso panela en láminas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 20, max: 80 },
            { foodId: 'agua', qty: 1, unit: 'taza', label: 'vaso de agua tibia', role: 'fijo' }
        ],
        steps: [
            'Calienta un comal o sartén antiadherente seco a fuego bajo.',
            'Calienta la tortilla por ambos lados, coloca las láminas de queso panela en el centro y dóblala.',
            'Deja 1 minuto por cada lado solo hasta que el queso se suavice y entibie sin quemar la tortilla.'
        ]
    },
    c1_12: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan blanco de caja',
            '½ plátano maduro',
            '1 cucharadita de agua tibia y pizca de canela'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'pizca de canela y agua tibia', role: 'fijo' }
        ],
        steps: [
            'Tuesta la rebanada de pan blanco hasta que esté bien dorada y crujiente.',
            'Machaca el medio plátano con la cucharadita de agua tibia hasta lograr textura de papilla untable.',
            'Unta sobre el pan tostado, agrega una pizquita de canela y disfruta despacio.'
        ],
        thermomix: {
            time: '15 seg en TM6 (+ tostador)',
            summary: 'Convierte el plátano en crema untable sedosa al instante.',
            steps: [
                'Coloca el medio plátano, 1 cdita de agua tibia y canela en el vaso; tritura 10 seg / Vel 5.',
                'Unta sobre el pan blanco bien tostado.'
            ]
        }
    },

    // =========================================================================
    // COMIDAS (m1 – m15)
    // =========================================================================
    m1: {
        prepTime: '30 min',
        difficulty: 'Fácil',
        ingredients: [
            '150 g de pechuga de pollo sin piel ni hueso',
            '⅓ taza de arroz blanco bien enjuagado',
            '1 zanahoria pelada en cubitos',
            '½ calabacita pelada sin semillas en cubitos',
            '1 ramita de perejil fresco, 4 tazas de agua y sal al gusto (sin ajo ni cebolla)'
        ],
        items: [
            { foodId: 'pollo', qty: 150, unit: 'g', label: 'pechuga de pollo sin piel', shortLabel: 'pollo', role: 'proteina', step: 20, min: 100, max: 190 },
            { foodId: 'arroz', qty: 0.33, unit: 'taza_crudo', label: 'arroz blanco enjuagado', shortLabel: 'arroz', role: 'energia', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'perejil', qty: 1, unit: 'rama', label: 'perejil fresco', note: '4 tazas de agua y sal', role: 'fijo' }
        ],
        steps: [
            'Coloca la pechuga de pollo en una olla mediana con el agua, el perejil y un poco de sal. Lleva a hervor y retira toda la espuma/grasa superficial con espumadera.',
            'Baja a fuego medio-bajo y cocina 15 minutos. Saca la pechuga para deshebrarla en tiritas delgadas.',
            'Al mismo caldo desgrasado agrega el arroz enjuagado y la zanahoria; cocina tapado 10 minutos.',
            'Añade la calabacita y el pollo deshebrado; cocina 6–8 minutos más hasta que el arroz y verduras estén muy tiernos.',
            'Sirve en plato hondo tibio (no hirviendo).'
        ],
        thermomix: {
            time: '25 min en TM6',
            summary: 'Deshebra la pechuga en 4 segundos en el vaso y cuece caldo + arroz limpio.',
            steps: [
                'Cuece la pechuga en el cestillo con agua, perejil y sal 16 min / 100 °C / Vel 1; saca la pechuga y reserva el caldo.',
                'Coloca la pechuga tibia en el vaso vacío y deshébrala 4 seg / ↺ Giro inverso / Vel 4; resérvala.',
                'Regresa el caldo con arroz y zanahoria 10 min / 100 °C / ↺ / Vel cuchara; añade calabacita y pollo 5 min más.'
            ]
        }
    },
    m2: {
        prepTime: '22 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 filete de pescado blanco (tilapia o basa, 140–160 g)',
            '1 papa blanca mediana pelada',
            '1 zanahoria pelada en rodajas',
            '1 ramita de perejil fresco y sal mínima'
        ],
        items: [
            { foodId: 'pescado', qty: 150, unit: 'g', label: 'filete de pescado blanco', shortLabel: 'pescado', note: '(tilapia o basa)', role: 'proteina', step: 25, min: 120, max: 220 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas blancas medianas peladas', labelSing: 'papa blanca mediana pelada', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria pelada en rodajas', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'perejil', qty: 1, unit: 'rama', label: 'perejil fresco y sal mínima', role: 'fijo' }
        ],
        steps: [
            'Corta la papa en cubos y hiérvela en una olla mediana con agua y una pizca de sal durante 15 minutos hasta que esté muy blanda.',
            'Mientras tanto, coloca el filete de pescado con sal mínima y perejil en una vaporera (o envuelto en papel aluminio en sartén tapado) junto con la zanahoria. Cuece al vapor 10–12 minutos hasta que el pescado esté blanco opaco.',
            'Escurre la papa guardando 3–4 cucharadas de su agua de cocción y machácala hasta obtener un puré cremoso sin leche ni mantequilla.',
            'Sirve el pescado al vapor con el puré tibio y las zanahorias.'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Papa en el cestillo y pescado con zanahorias en el Varoma al mismo tiempo.',
            steps: [
                'Pon 500 ml de agua en el vaso, coloca los cubos de papa en el cestillo y el pescado con perejil y zanahoria en la bandeja Varoma.',
                'Programa 18 min / Varoma / Vel 1.',
                'Retira el agua dejando 50 ml, pasa la papa al vaso con pizca de sal y tritura 15 seg / Vel 4 para hacer el puré.'
            ]
        }
    },
    m3: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '140 g de pechuga de pollo en tiras delgadas',
            '⅓ paquete de fideo blanco fino',
            '2½ tazas de caldo de pollo desgrasado ligero (sin jitomate)',
            '½ calabacita pelada sin semillas en cubitos',
            '1 pizca de sal y 2 gotas de aceite de oliva'
        ],
        items: [
            { foodId: 'pollo', qty: 140, unit: 'g', label: 'pechuga de pollo en tiras', shortLabel: 'pollo', role: 'proteina', step: 20, min: 100, max: 180 },
            { foodId: 'pasta', qty: 0.33, unit: 'paq', label: 'fideo blanco fino', shortLabel: 'fideo', note: '(≈65 g)', role: 'energia', step: 0.1667, min: 0.25, max: 0.667 },
            { foodId: 'caldo_pollo', qty: 2.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'aceite_oliva', qty: 2, unit: 'gota', label: 'aceite de oliva y sal', role: 'fijo' }
        ],
        steps: [
            'Pon a hervir el caldo desgrasado en una olla mediana. Agrega el fideo directo sin freír ni dorar en aceite y cuece 8 minutos hasta que esté muy blando.',
            'En los últimos 5 minutos añade los cubitos de calabacita a la sopa para que se ablanden.',
            'Aparte, calienta el sartén antiadherente a fuego medio-bajo con 2 gotas de aceite y asa las tiras de pechuga 3 minutos por lado hasta cocer por completo sin quemar.',
            'Sirve la sopa de fideo tibia acompañada de las tiras de pollo.'
        ],
        thermomix: {
            time: '16 min en TM6 (+ sartén)',
            summary: 'Sopa de fideo blanco con calabacita cocida al punto sin batirse usando el giro inverso.',
            steps: [
                'Pon el caldo desgrasado y la calabacita en el vaso; calienta 6 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Agrega el fideo y cuece 8 min / 100 °C / ↺ Giro inverso / Vel cuchara; acompaña con las tiras de pollo a la plancha.'
            ]
        }
    },
    m4: {
        prepTime: '25 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de arroz blanco enjuagado',
            '140 g de pechuga de pollo hervida en cubitos',
            '½ zanahoria pelada en cubitos',
            '½ calabacita pelada sin semillas en cubitos',
            '1¼ tazas de agua o caldo claro y ½ cucharadita de aceite de oliva'
        ],
        items: [
            { foodId: 'arroz', qty: 0.5, unit: 'taza_crudo', label: 'arroz blanco enjuagado', shortLabel: 'arroz', role: 'energia', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'pollo', qty: 140, unit: 'g', label: 'pechuga de pollo en cubitos', shortLabel: 'pollo', role: 'proteina', step: 20, min: 100, max: 180 },
            { foodId: 'zanahoria', qty: 0.5, unit: 'pza', label: 'zanahoria pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'caldo_pollo', qty: 1.25, unit: 'taza', label: 'caldo claro o agua', role: 'fijo' },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'Enjuaga el arroz hasta que el agua salga clara. Ponlo en una olla con el agua/caldo, pizca de sal y los cubitos de zanahoria.',
            'Cuando hierva, tapa y cocina a fuego mínimo 12 minutos. Agrega la calabacita encima, vuelve a tapar y cocina 5 minutos más hasta absorber el líquido.',
            'Retira del fuego y deja reposar tapado 3 minutos para que quede esponjoso y suave.',
            'Mezcla con los cubitos de pechuga tibia y rocía la media cucharadita de aceite de oliva en crudo al servir.'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Arroz blanco en el cestillo y verduras + pollo al vapor arriba en el Varoma sin pasarse de cocción.',
            steps: [
                'Pon 900 ml de agua con sal en el vaso y el arroz enjuagado en el cestillo; coloca zanahoria, calabacita y pollo en el Varoma.',
                'Programa 18 min / Varoma / Vel 4; mezcla todo en un tazón y rocía ½ cdita de aceite de oliva.'
            ]
        }
    },
    m5: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 filete de pescado blanco (140 g)',
            '1 taza de pasta blanca cocida (codito o espagueti)',
            '1 zanahoria grande pelada',
            '½ cucharadita de aceite de oliva y pizca de sal'
        ],
        items: [
            { foodId: 'pescado', qty: 140, unit: 'g', label: 'filete de pescado blanco', shortLabel: 'pescado', role: 'proteina', step: 25, min: 120, max: 220 },
            { foodId: 'pasta', qty: 1, unit: 'taza_cocido', label: 'pasta blanca cocida', shortLabel: 'pasta cocida', note: '(codito o espagueti)', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'zanahoria', qty: 1.25, unit: 'pza', label: 'zanahoria grande pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva y sal', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'Cuece la pasta en agua hirviendo con sal 2 minutos más de lo que indica el paquete para que quede muy blanda (no al dente); escúrrela bien y mézclala con unas gotas de aceite de oliva.',
            'Cuece la zanahoria en rodajas durante 12 minutos hasta que esté muy tierna y machácala con 2 cucharadas de agua tibia para hacer un puré suave.',
            'Cocina el filete de pescado en sartén antiadherente a fuego medio-bajo 3–4 minutos por lado con pizca de sal.',
            'Sirve el pescado con la pasta blanca y el puré tibio de zanahoria.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Puré de zanahoria sedoso en el vaso y pescado al vapor en el Varoma en un solo ciclo.',
            steps: [
                'Pon 500 ml de agua y la zanahoria en rodajas en el vaso; coloca el pescado con sal mínima en el Varoma y programa 14 min / Varoma / Vel 1.',
                'Retira el Varoma, escurre el agua dejando 2 cdas y tritura la zanahoria 15 seg / Vel 5; sirve con la pasta cocida.'
            ]
        }
    },
    m6: {
        prepTime: '30 min',
        difficulty: 'Fácil',
        ingredients: [
            '140 g de carne molida magra de pavo o pollo',
            '2 cucharadas de arroz blanco ya cocido',
            '1 zanahoria y ½ chayote pelados en cubitos',
            '3 tazas de agua o caldo claro, 1 ramita de perejil y sal mínima'
        ],
        items: [
            { foodId: 'carne_pavo', qty: 140, unit: 'g', label: 'carne molida magra de pavo', shortLabel: 'carne de pavo', role: 'proteina', step: 20, min: 100, max: 200 },
            { foodId: 'arroz', qty: 2, unit: 'cda', label: 'arroz blanco cocido', shortLabel: 'arroz', role: 'energia', step: 2, min: 2, max: 8 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'chayote', qty: 0.5, unit: 'pza', label: 'chayote pelado en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'perejil', qty: 1, unit: 'rama', label: 'perejil, 3 tazas de caldo y sal', role: 'fijo' }
        ],
        steps: [
            'Mezcla en un bowl la carne molida con el arroz cocido y una pizca de sal; forma 5 o 6 bolitas pequeñas y suaves.',
            'Pon a hervir el agua o caldo claro en una olla mediana con la zanahoria, el chayote y la ramita de perejil.',
            'Cuando el agua esté hirviendo suavemente, introduce con cuidado las albóndigas una por una.',
            'Tapa y cocina a fuego medio-bajo durante 18–20 minutos retirando cualquier espuma superior, hasta que las albóndigas y verduras estén completamente cocidas y tiernas.',
            'Sirve en plato hondo con su caldito claro.'
        ],
        thermomix: {
            time: '22 min en TM6',
            summary: 'Caldo claro en el vaso mientras las albóndigas se cuecen suaves al vapor en el cestillo o Varoma sin romperse.',
            steps: [
                'Forma las bolitas de pavo con arroz y acomódalas en el Varoma; pon el agua, zanahoria, chayote, perejil y sal en el vaso.',
                'Programa 20 min / Varoma / ↺ Giro inverso / Vel cuchara y luego junta el caldillo con las albóndigas para servir.'
            ]
        }
    },
    m7: {
        prepTime: '22 min',
        difficulty: 'Fácil',
        ingredients: [
            '140 g de pechuga de pollo en medallón o bistec delgado',
            '1 camote pequeño (amarillo o naranja) pelado',
            '½ calabacita pelada sin semillas',
            'Pizca mínima de sal'
        ],
        items: [
            { foodId: 'pollo', qty: 135, unit: 'g', label: 'pechuga de pollo en medallón', shortLabel: 'pollo', role: 'proteina', step: 20, min: 100, max: 180 },
            { foodId: 'camote', qty: 1, unit: 'pza', label: 'camotes pequeños pelados', labelSing: 'camote pequeño pelado', shortLabel: 'camote', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Corta el camote pelado en cubos y hiérvelo en olla mediana con agua por 15 minutos hasta que esté muy suave.',
            'Escurre el camote guardando 3 cucharadas de su agua de cocción y machácalo hasta lograr un puré cremoso y aterciopelado.',
            'Cuece la calabacita en medias lunas al vapor durante 6 minutos.',
            'Asa la pechuga en sartén antiadherente tapado a fuego medio-bajo (con 1 cucharada de agua si necesita humedad) 4 minutos por lado.',
            'Sirve la pechuga jugosa junto al puré de camote y calabacita.'
        ],
        thermomix: {
            time: '18 min en TM6 (+ plancha)',
            summary: 'Camote y calabacita al vapor juntos, y puré aterciopelado en el mismo vaso.',
            steps: [
                'Pon 500 ml de agua y el camote en el cestillo; coloca la calabacita en el Varoma y programa 16 min / Varoma / Vel 1.',
                'Vacía el vaso dejando 3 cdas de agua, pasa el camote y tritura 20 seg / Vel 5; sirve con pechuga a la plancha.'
            ]
        }
    },
    m8: {
        prepTime: '18 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de arroz blanco enjuagado',
            '½ a 1 lata de atún en agua (bien escurrido)',
            '1 zanahoria pelada en cuadritos finos',
            '1¾ tazas de agua o caldo claro y ½ cucharadita de aceite de oliva'
        ],
        items: [
            { foodId: 'arroz', qty: 0.5, unit: 'taza_crudo', label: 'arroz blanco enjuagado', shortLabel: 'arroz', role: 'energia', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'atun', qty: 1, unit: 'lata', label: 'atún en agua escurrido', shortLabel: 'atún', role: 'proteina', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria pelada en cuadritos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'caldo_pollo', qty: 1.75, unit: 'taza', label: 'agua o caldo claro', role: 'fijo' },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'Cuece el arroz enjuagado con el agua/caldo, la zanahoria en cuadritos y pizca de sal durante 15 minutos a fuego bajo hasta que quede ligeramente caldoso y muy suave.',
            'Escurre perfectamente el atún en agua usando un colador y desmenúzalo con tenedor.',
            'Incorpora el atún al arroz caliente, mezcla suavemente y deja reposar tapado 2 minutos para que se entibie parejo.',
            'Termina con ½ cucharadita de aceite de oliva en crudo y sirve.'
        ],
        thermomix: {
            time: '17 min en TM6',
            summary: 'Arroz caldoso con zanahoria sin que se pegue al fondo gracias al giro inverso.',
            steps: [
                'Coloca el agua/caldo, arroz enjuagado, zanahoria en cuadritos y sal en el vaso; cocina 15 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Añade el atún escurrido y mezcla 10 seg / ↺ Giro inverso / Vel 2; termina con ½ cdita de aceite de oliva.'
            ]
        }
    },
    m9: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '120 g de pechuga de pollo cocida y deshebrada',
            '1 papa pequeña y ½ chayote pelados en cubitos',
            '3 cucharadas de caldo de pollo desgrasado'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 5 },
            { foodId: 'pollo', qty: 120, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas pequeñas peladas', labelSing: 'papa pequeña pelada', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'chayote', qty: 0.5, unit: 'pza', label: 'chayote pelado en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'caldo_pollo', qty: 3, unit: 'cda', label: 'caldo de pollo desgrasado', role: 'fijo' }
        ],
        steps: [
            'Cuece los cubitos de papa y chayote al vapor (o hervidos) durante 12–14 minutos hasta que estén muy suaves; escurre y agrega pizca mínima de sal.',
            'Calienta la pechuga deshebrada en una olla pequeña con las 3 cucharadas de caldo para que esté tibia y jugosa.',
            'Calienta las tortillas de maíz en el comal seco hasta que queden suaves.',
            'Forma dos tacos generosos con el pollo y acompáñalos con los cubitos de papa y chayote.'
        ],
        thermomix: {
            time: '14 min en TM6',
            summary: 'Verduras al vapor en cestillo y pollo deshebrado en segundos.',
            steps: [
                'Coloca 500 ml de agua en el vaso y papa + chayote en el cestillo; cocina 13 min / Varoma / Vel 1.',
                'Si la pechuga está entera, deshébrala en el vaso seco 4 seg / ↺ Giro inverso / Vel 4 con 2 cdas de caldo.'
            ]
        }
    },
    m10: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 filete de pescado blanco (tilapia o basa, 150 g)',
            '½ papa blanca pelada en láminas muy delgadas',
            '½ calabacita pelada sin semillas en rodajas finas',
            '1 ramita de perejil fresco, pizca de sal y 1 cuadro de papel aluminio'
        ],
        items: [
            { foodId: 'pescado', qty: 150, unit: 'g', label: 'filete de pescado blanco', shortLabel: 'pescado', role: 'proteina', step: 25, min: 120, max: 220 },
            { foodId: 'papa', qty: 0.5, unit: 'pza', label: 'papa blanca en láminas', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada en rodajas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'perejil', qty: 1, unit: 'rama', label: 'perejil fresco y sal', role: 'fijo' },
            { foodId: 'papel_aluminio', qty: 1, unit: 'cuadro', label: 'papel aluminio', role: 'fijo' }
        ],
        steps: [
            'Extiende el papel aluminio y coloca al centro una cama con las láminas delgadas de papa (cortarlas muy finas asegura que se cuezan rápido).',
            'Acomoda encima el filete de pescado, las rodajas de calabacita, la ramita de perejil, una pizca mínima de sal y 1 cucharada de agua.',
            'Cierra el aluminio doblando bien las orillas como un sobrecito sellado.',
            'Colócalo en un sartén tapado a fuego medio-bajo durante 14–16 minutos hasta que el sobre se infle y la papa esté blanda.',
            'Abre con cuidado por el vapor y sirve tibio.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Prepara el papillote dentro del recipiente Varoma con vapor constante y parejo.',
            steps: [
                'Pon 600 ml de agua en el vaso y acomoda el sobrecito de papel aluminio sellado en el recipiente Varoma.',
                'Cocina 17 min / Varoma / Vel 1; abre con cuidado y sirve tibio.'
            ]
        }
    },
    m11: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 lata de atún en agua (140 g) bien escurrida',
            '1 papa pequeña y ½ zanahoria peladas en cubitos',
            '1 cucharadita de mayonesa ligera o con aceite de oliva',
            '2 rebanadas de pan blanco de caja (para tostar)'
        ],
        items: [
            { foodId: 'atun', qty: 1, unit: 'lata', label: 'atún en agua bien escurrido', shortLabel: 'atún', note: '(140 g)', role: 'proteina', step: 0.25, min: 0.75, max: 1.5 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas pequeñas peladas', labelSing: 'papa pequeña pelada', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'zanahoria', qty: 0.5, unit: 'pza', label: 'zanahoria pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'mayonesa', qty: 1, unit: 'cdita', label: 'mayonesa ligera o con oliva', shortLabel: 'mayonesa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'pan_blanco', qty: 2, unit: 'rebanada', label: 'pan blanco de caja (tostado)', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        steps: [
            'Cuece la papa y la zanahoria en cubitos en agua hirviendo con pizca de sal durante 12–14 minutos hasta que estén muy suaves; escúrrelas y deja entibiar.',
            'Escurre perfectamente el atún en agua con un colador.',
            'En un bowl mezcla con delicadeza el atún, la papa, la zanahoria y la cucharadita de mayonesa ligera solo para humectar y dar cremosidad.',
            'Tuesta las rebanadas de pan blanco y sirve la ensalada suave sobre el pan o a un lado.'
        ],
        thermomix: {
            time: '15 min en TM6',
            summary: 'Cuece los cubitos de papa y zanahoria al vapor en el cestillo sin pasarse de cocción.',
            steps: [
                'Pon 500 ml de agua con pizca de sal en el vaso y los cubitos de papa y zanahoria en el cestillo; programa 14 min / Varoma / Vel 1.',
                'Deja entibiar y mezcla suave con el atún escurrido y 1 cdita de mayonesa ligera.'
            ]
        }
    },
    m12: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '2 tortillas de maíz',
            '90 g de pechuga de pollo cocida y deshebrada',
            '1 taza de flor de calabaza limpia',
            '50 g de queso panela en rebanadas delgadas',
            '½ taza de caldo de pollo desgrasado (opcional para acompañar)'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 5 },
            { foodId: 'pollo', qty: 90, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'flor_calabaza', qty: 1, unit: 'taza', label: 'flor de calabaza limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'panela', qty: 50, unit: 'g', label: 'queso panela en rebanadas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 30, max: 90 },
            { foodId: 'caldo_pollo', qty: 0.5, unit: 'taza', label: 'caldo de pollo desgrasado', note: '(opcional)', role: 'fijo' }
        ],
        steps: [
            'Limpia la flor de calabaza (sin tallos ni pistilo) y cuécela al vapor 2–3 minutos hasta suavizar.',
            'Entibia el pollo deshebrado con 1 cucharada de caldo para que no esté seco.',
            'Calienta las tortillas en comal seco a fuego bajo; coloca queso panela, pollo deshebrado y la flor de calabaza, y dobla cada tortilla.',
            'Deja 1–2 minutos por lado hasta que el queso se ablande y sirve calientitas junto con una tacita de caldo ligero.'
        ],
        thermomix: {
            time: '8 min en TM6 (+ comal)',
            summary: 'Flor de calabaza al vapor y pollo deshebrado al instante antes de armar en comal.',
            steps: [
                'Deshebra la pechuga cocida 4 seg / ↺ Giro inverso / Vel 4 y retira.',
                'Coloca 300 ml de agua en el vaso y la flor de calabaza en el Varoma; cuece 5 min / Varoma / Vel 1, luego arma las quesadillas en comal.'
            ]
        }
    },
    m13: {
        prepTime: '22 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 filete de pescado blanco (150 g)',
            '1 camote mediano pelado en cubos',
            '½ calabacita pelada sin semillas',
            '3 cucharadas de caldo claro desgrasado o agua de cocción'
        ],
        items: [
            { foodId: 'pescado', qty: 150, unit: 'g', label: 'filete de pescado blanco', shortLabel: 'pescado', role: 'proteina', step: 25, min: 120, max: 220 },
            { foodId: 'camote', qty: 1, unit: 'pza', label: 'camotes medianos pelados', labelSing: 'camote mediano pelado', shortLabel: 'camote', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'caldo_pollo', qty: 3, unit: 'cda', label: 'caldo claro o agua de cocción', role: 'fijo' }
        ],
        steps: [
            'Hierve los cubos de camote en agua durante 15 minutos hasta que estén completamente tiernos.',
            'Licúa o machaca el camote con las 3 cucharadas de caldo claro hasta lograr una papilla dulce, lisa y aterciopelada.',
            'Cuece al vapor el filete de pescado (con sal mínima y perejil) y la calabacita durante 10–12 minutos.',
            'Sirve la cama de papilla de camote en un plato extendido y coloca encima el pescado tierno.'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Camote en el vaso/cestillo mientras el pescado y la calabacita se cuecen en Varoma.',
            steps: [
                'Pon 500 ml de agua y el camote en el cestillo; acomoda pescado y calabacita en el Varoma y programa 18 min / Varoma / Vel 1.',
                'Vacía el agua dejando 3 cdas, coloca el camote en el vaso y tritura 20 seg / Vel 6 hasta lograr papilla sedosa.'
            ]
        }
    },
    m14: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '⅓ paquete de fideo blanco fino',
            '3 tazas de caldo de pollo desgrasado (sin jitomate)',
            '100 g de pechuga de pollo hervida en tiritas',
            '1 taza de flor de calabaza limpia picada',
            '½ chayote pelado en cubitos pequeños'
        ],
        items: [
            { foodId: 'pasta', qty: 0.33, unit: 'paq', label: 'fideo blanco fino', shortLabel: 'fideo', role: 'energia', step: 0.1667, min: 0.25, max: 0.667 },
            { foodId: 'caldo_pollo', qty: 3, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'pollo', qty: 100, unit: 'g', label: 'pechuga de pollo en tiritas', shortLabel: 'pollo', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'flor_calabaza', qty: 1, unit: 'taza', label: 'flor de calabaza picada', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'chayote', qty: 0.5, unit: 'pza', label: 'chayote pelado en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 }
        ],
        steps: [
            'Pon a hervir el caldo desgrasado en una olla mediana junto con los cubitos de chayote durante 6 minutos.',
            'Añade el fideo directo (sin freír en aceite) y cuece 8 minutos a fuego medio hasta que quede muy blando.',
            'En los últimos 3 minutos agrega las tiritas de pollo y la flor de calabaza limpia.',
            'Verifica la sal suave y sirve la sopa caldosita y tibia.'
        ],
        thermomix: {
            time: '16 min en TM6',
            summary: 'Sopa completa en un vaso con chayote, fideo suave, pollo y flor de calabaza.',
            steps: [
                'Pon el caldo y los cubitos de chayote en el vaso; cocina 6 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Agrega el fideo 7 min / 100 °C / ↺ / Vel cuchara; incorpora pollo y flor de calabaza los últimos 3 min.'
            ]
        }
    },
    m15: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '1 lata de atún en agua (escurrido)',
            '1 taza de flor de calabaza limpia',
            '½ taza de arroz blanco cocido para acompañar',
            '2 gotas de aceite de oliva'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'atun', qty: 1, unit: 'lata', label: 'atún en agua escurrido', shortLabel: 'atún', role: 'proteina', step: 0.25, min: 0.75, max: 1.5 },
            { foodId: 'flor_calabaza', qty: 1, unit: 'taza', label: 'flor de calabaza limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'arroz', qty: 0.5, unit: 'taza_cocido', label: 'arroz blanco cocido', shortLabel: 'arroz cocido', role: 'energia', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'aceite_oliva', qty: 2, unit: 'gota', label: 'aceite de oliva', role: 'fijo' }
        ],
        steps: [
            'Limpia la flor de calabaza y saltea suavemente en sartén antiadherente con 2 gotas de aceite y 1 cucharada de agua durante 2 minutos hasta que se ablande.',
            'Agrega el atún bien escurrido al sartén solo 1 minuto para que tome calor y se mezcle con la flor.',
            'Calienta las tortillas de maíz en el comal seco, rellénalas con el atún y flor de calabaza, y dóblalas como quesadillas.',
            'Sirve tibias acompañadas de ½ taza de arroz blanco.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Flor de calabaza al vapor en Varoma y mezcla tibia sin freír antes de llevar al comal.',
            steps: [
                'Pon 300 ml de agua en el vaso y la flor de calabaza en el Varoma; cuece 4 min / Varoma / Vel 1.',
                'Mezcla la flor tierna con el atún escurrido y 2 gotas de aceite, y arma las quesadillas en comal.'
            ]
        }
    },

    // =========================================================================
    // COLACIÓN VESPERTINA (c2_1 – c2_12)
    // =========================================================================
    c2_1: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 paquetito (4 a 6 piezas) de galletas saladas sencillas sin mantequilla',
            '1 sobre de té de manzanilla y 1 taza de agua'
        ],
        items: [
            { foodId: 'galletas_saladas', qty: 1, unit: 'paquetito', label: 'galletas saladas sencillas', shortLabel: 'galletas saladas', note: '(4 a 6 piezas)', role: 'energia', step: 0.5, min: 1, max: 2 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Calienta el agua y prepara el té de manzanilla dejando reposar el sobre 3 minutos.',
            'Come las galletas saladas lentamente alternando con sorbos de té tibio para calmar espasmos de la tarde.'
        ]
    },
    c2_2: {
        prepTime: '6 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 manzana (golden o gala)',
            '2 cucharadas de agua',
            '1 pizquita de canela molida o en raja'
        ],
        items: [
            { foodId: 'manzana', qty: 1, unit: 'pza', label: 'manzanas', labelSing: 'manzana (golden o gala)', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'agua', qty: 2, unit: 'cda', label: 'agua natural', role: 'fijo' },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'canela molida o en raja', role: 'fijo' }
        ],
        steps: [
            'Pela la manzana, córtala por la mitad y retira el corazón y semillas con una cucharita.',
            'Colócala en un refractario pequeño apto para microondas con las 2 cucharadas de agua y la canela. Tapa con un plato o papel encerado.',
            'Cocina en microondas 3 minutos (o en olla tapada 8 minutos) hasta que quede muy blanda al pincharla.',
            'Deja entibiar 2 minutos y disfruta a cucharadas.'
        ],
        thermomix: {
            time: '9 min en TM6',
            summary: 'Manzana tierna al vapor en el cestillo o Varoma conservando toda su forma para comer a cucharadas.',
            steps: [
                'Pon 400 ml de agua y la canela en el vaso; coloca las mitades de manzana peladas en el cestillo.',
                'Programa 9 min / Varoma / Vel 1 y disfruta tibia.'
            ]
        }
    },
    c2_3: {
        prepTime: '3 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de yogur natural deslactosado sin azúcar',
            '3 galletas tipo María sencillas'
        ],
        items: [
            { foodId: 'yogur', qty: 0.5, unit: 'taza', label: 'yogur natural deslactosado', shortLabel: 'yogur', role: 'proteina', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'galletas_maria', qty: 3, unit: 'pza', label: 'galletas tipo María sencillas', shortLabel: 'galletas María', role: 'energia', step: 2, min: 2, max: 7 }
        ],
        steps: [
            'Saca el yogur del refrigerador 10 minutos antes para comerlo a temperatura ambiente.',
            'Trocea las 3 galletas María dentro del bowl, mezcla suavemente y disfruta despacio.'
        ]
    },
    c2_4: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 papa blanca pequeña (aprox. ½ taza cocida)',
            '2 a 3 cucharadas de agua tibia de cocción',
            '1 pizca mínima de sal'
        ],
        items: [
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas blancas pequeñas', labelSing: 'papa blanca pequeña', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'agua', qty: 3, unit: 'cda', label: 'agua tibia de cocción', role: 'fijo' },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Pela la papa, córtala en cubos pequeños y hiérvela en agua durante 12–14 minutos hasta que esté completamente suave.',
            'Escurre reservando un poco del agua de cocción.',
            'Machaca con tenedor o machacador agregando el agua tibia poco a poco hasta dejar un puré ligero y suave con pizca mínima de sal.'
        ],
        thermomix: {
            time: '14 min en TM6',
            summary: 'Cuece y bate el puré ligero de papa en el mismo vaso sin grumos.',
            steps: [
                'Pon los cubos de papa pelada con 150 ml de agua y pizca de sal en el vaso; cocina 13 min / 100 °C / Vel 1.',
                'Escurre dejando 3 cdas de agua y tritura 15 seg / Vel 4.'
            ]
        }
    },
    c2_5: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ camote mediano pelado',
            '2 cucharadas de agua tibia de cocción',
            '1 pizca suave de canela'
        ],
        items: [
            { foodId: 'camote', qty: 0.75, unit: 'pza', label: 'camote mediano pelado', shortLabel: 'camote', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'agua', qty: 2, unit: 'cda', label: 'agua tibia de cocción', role: 'fijo' },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'pizca suave de canela', role: 'fijo' }
        ],
        steps: [
            'Pela el camote, pártelo en cubitos y hiérvelo 12–14 minutos hasta que esté muy blando.',
            'Escurre y machaca finamente con 2 cucharadas de su agua tibia hasta lograr un puré cremoso.',
            'Agrega una pizca suave de canela y disfruta tibio.'
        ],
        thermomix: {
            time: '13 min en TM6',
            summary: 'Cuece y tritura el puré tibio de camote en el mismo vaso sin ensuciar machacador.',
            steps: [
                'Coloca el camote en cubos con 150 ml de agua en el vaso; cuece 12 min / 100 °C / Vel 1.',
                'Escurre dejando 2 cdas de agua, añade la canela y tritura 15 seg / Vel 5.'
            ]
        }
    },
    c2_6: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pechuga de pavo natural baja en sodio',
            '4 galletas saladas sencillas sin mantequilla',
            '1 sobre de té de tila y 1 taza de agua'
        ],
        items: [
            { foodId: 'jamon_pavo', qty: 2, unit: 'rebanada', label: 'pechuga de pavo natural', shortLabel: 'pavo', role: 'proteina', step: 1, min: 1, max: 4 },
            { foodId: 'galletas_saladas', qty: 4, unit: 'pza', label: 'galletas saladas sencillas', shortLabel: 'galletas saladas', role: 'energia', step: 2, min: 2, max: 8 },
            { foodId: 'te_tila', qty: 1, unit: 'sobre', label: 'té de tila', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Prepara una taza de té de tila tibio dejando infusionar 3 minutos.',
            'Enrolla las 2 rebanadas de pechuga de pavo (puedes entibiarlas 15 segundos en el comal si prefieres evitar alimentos fríos).',
            'Acompaña con las 4 galletas saladas y el té.'
        ]
    },
    c2_7: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan blanco de caja',
            '½ plátano tabasco maduro'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1 }
        ],
        steps: [
            'Tuesta el pan blanco hasta que quede crujiente y tibio.',
            'Machaca el medio plátano con un tenedor hasta que quede cremoso.',
            'Unta el puré de plátano sobre el pan tostado y come despacio.'
        ]
    },
    c2_8: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 porción (½ taza) de gelatina de agua (manzana o uva)',
            '½ pera madura pelada'
        ],
        items: [
            { foodId: 'gelatina', qty: 1, unit: 'porcion', label: 'gelatina de agua', note: '(½ taza)', role: 'energia', step: 0.5, min: 1, max: 2 },
            { foodId: 'pera', qty: 0.5, unit: 'pza', label: 'pera madura pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1 }
        ],
        steps: [
            'Pela la media pera, quita semillas y córtala en cubitos pequeños. Cuécela 6 minutos con 3 cucharadas de agua hasta que quede tierna y deja enfriar a temperatura ambiente.',
            'Saca la gelatina unos minutos antes para que no esté helada y sirve encima los cubitos suaves de pera.'
        ],
        thermomix: {
            time: '7 min en TM6',
            summary: 'Cuece los cubitos de pera sin deshacerlos y prepara la gelatina en modo Hervidor.',
            steps: [
                'Pon los cubitos de pera con 3 cdas de agua en el vaso y cocina 6 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Deja entibiar a temperatura ambiente y sirve sobre la gelatina de agua.'
            ]
        }
    },
    c2_9: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '3 galletas suaves de avena sencillas',
            '½ pera madura pelada',
            '1 sobre de té de manzanilla y pizca de canela'
        ],
        items: [
            { foodId: 'galletas_avena', qty: 3, unit: 'pza', label: 'galletas suaves de avena sencillas', shortLabel: 'galletas de avena', role: 'energia', step: 1, min: 2, max: 5 },
            { foodId: 'pera', qty: 0.5, unit: 'pza', label: 'pera madura pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla y canela', role: 'fijo' }
        ],
        steps: [
            'Pela la media pera, quita el centro y cuécela en olla pequeña con 3 cucharadas de agua por 7 minutos.',
            'Machaca la pera con un tenedor hasta lograr una papilla tibia con un toque de canela.',
            'Sirve junto con las 3 galletas de avena y una taza de té de manzanilla.'
        ],
        thermomix: {
            time: '8 min en TM6',
            summary: 'Papilla tibia de pera lista en 1 vaso sin ensuciar olla ni machacador.',
            steps: [
                'Coloca la pera pelada en cubos, 3 cdas de agua y canela en el vaso; cuece 7 min / 100 °C / Vel 1.',
                'Tritura 12 seg / Vel 6 y sirve tibia junto a las galletas de avena.'
            ]
        }
    },
    c2_10: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ camote pelado en cubos',
            '1 rebanada de pan blanco de caja',
            '2 cucharadas de agua tibia y pizca de canela'
        ],
        items: [
            { foodId: 'camote', qty: 0.5, unit: 'pza', label: 'camote pelado en cubos', shortLabel: 'camote', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'pizca de canela y agua tibia', role: 'fijo' }
        ],
        steps: [
            'Hierve el camote en cubitos durante 12–14 minutos hasta que se deshaga con facilidad.',
            'Machaca muy fino (o licúa) con 2 cucharadas de su agua de cocción y una pizca de canela hasta lograr textura de papilla caliente.',
            'Tuesta la rebanada de pan blanco hasta que esté crujiente y acompaña la papilla.'
        ],
        thermomix: {
            time: '13 min en TM6',
            summary: 'Papilla de camote sedosa en el vaso mientras tuestas tu pan.',
            steps: [
                'Cuece el camote en cubos con 150 ml de agua 12 min / 100 °C / Vel 1.',
                'Escurre dejando 2 cdas de líquido, añade canela y tritura 20 seg / Vel 7 hasta quedar tipo papilla.'
            ]
        }
    },
    c2_11: {
        prepTime: '8 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tortilla de maíz',
            '½ taza de flor de calabaza limpia',
            '1 pizca mínima de sal'
        ],
        items: [
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'flor_calabaza', qty: 0.5, unit: 'taza', label: 'flor de calabaza limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Limpia la flor de calabaza (sin tallo ni pistilo) y cuécela al vapor 2–3 minutos con una pizca mínima de sal.',
            'Calienta la tortilla de maíz en un comal seco a fuego bajo.',
            'Coloca la flor de calabaza tibia al centro, dobla la tortilla y calienta 30 segundos más.'
        ],
        thermomix: {
            time: '5 min en TM6 (+ comal)',
            summary: 'Flor de calabaza al vapor en el Varoma en minutos conservando su textura suave.',
            steps: [
                'Pon 300 ml de agua en el vaso y la flor limpia en el Varoma; cuece 4 min / Varoma / Vel 1.',
                'Rellena la tortilla tibia al comal con una pizca mínima de sal.'
            ]
        }
    },
    c2_12: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan blanco de caja',
            '2 rebanadas delgadas de queso panela (40 g)',
            '1 sobre de té de hierbabuena y 1 taza de agua'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'panela', qty: 40, unit: 'g', label: 'queso panela en rebanadas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 20, max: 80 },
            { foodId: 'te_hierbabuena', qty: 1, unit: 'sobre', label: 'té de hierbabuena', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Prepara tu té de hierbabuena tibio.',
            'Tuesta la rebanada de pan blanco y coloca encima las láminas de queso panela (puedes entibiar el queso 30 segundos en el comal seco).',
            'Disfruta despacio antes de la cena.'
        ]
    },

    // =========================================================================
    // CENAS (n1 – n13)
    // =========================================================================
    n1: {
        prepTime: '8 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pan blanco de caja',
            '50 g de queso panela en láminas',
            '1 rebanada de pechuga de pavo natural baja en sodio',
            '1 sobre de té de manzanilla y 1 taza de agua'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 2, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'panela', qty: 50, unit: 'g', label: 'queso panela en láminas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 40, max: 90 },
            { foodId: 'jamon_pavo', qty: 1, unit: 'rebanada', label: 'pechuga de pavo natural', shortLabel: 'pavo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Tuesta ligeramente las 2 rebanadas de pan blanco en el tostador o comal seco.',
            'Entibia el queso panela y la rebanada de pavo 30 segundos en el comal seco para que el sándwich quede tibio y reconfortante.',
            'Arma el sándwich y acompaña con una taza de té de manzanilla tibio.'
        ]
    },
    n2: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '⅓ taza de arroz blanco enjuagado',
            '80 g de pechuga de pollo cocida y deshebrada',
            '½ zanahoria pelada en cubitos pequeños',
            '2½ tazas de caldo de pollo desgrasado ligero'
        ],
        items: [
            { foodId: 'arroz', qty: 0.33, unit: 'taza_crudo', label: 'arroz blanco enjuagado', shortLabel: 'arroz', role: 'energia', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'pollo', qty: 80, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'zanahoria', qty: 0.5, unit: 'pza', label: 'zanahoria pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'caldo_pollo', qty: 2.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' }
        ],
        steps: [
            'Pon a hervir el caldo desgrasado con la zanahoria en cubitos y el arroz blanco enjuagado.',
            'Tapa y cocina a fuego bajo durante 15–17 minutos hasta que el arroz esté muy blando y la sopa quede caldosa.',
            'Incorpora el pollo deshebrado en los últimos 3 minutos para que tome calor.',
            'Sirve tibia en tazón hondo.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Sopa caldosa de arroz y pollo deshebrado en 1 vaso sin que se pegue.',
            steps: [
                'Si la pechuga está entera, deshébrala 4 seg / ↺ Giro inverso / Vel 4 y reserva.',
                'Coloca caldo, zanahoria y arroz en el vaso; cuece 16 min / 100 °C / ↺ Giro inverso / Vel cuchara, integrando el pollo los últimos 3 min.'
            ]
        }
    },
    n3: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 papa blanca pequeña pelada',
            '1 huevo blanco',
            '½ calabacita pelada sin semillas',
            '1 pizca mínima de sal'
        ],
        items: [
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas blancas pequeñas peladas', labelSing: 'papa blanca pequeña pelada', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Hierve la papa en cubos durante 13–14 minutos hasta que quede muy blanda; machácala con 2 cucharadas de su agua de cocción y una pizca de sal.',
            'En otra olla pequeña, cuece el huevo en agua hirviendo durante 9 minutos, pélalo bajo agua tibia y córtalo en cuartos.',
            'Cuece la calabacita en medias lunas al vapor durante 6 minutos.',
            'Sirve todo tibio para una cena ligera y completa.'
        ],
        thermomix: {
            time: '15 min en TM6',
            summary: 'Papa y huevo en el cestillo mientras la calabacita se cuece arriba en el Varoma.',
            steps: [
                'Pon 500 ml de agua en el vaso; coloca cubos de papa y el huevo en el cestillo, y la calabacita en el Varoma. Cocina 14 min / Varoma / Vel 1.',
                'Retira huevo y calabacita; pasa la papa al vaso con 2 cdas de agua y pizca de sal y tritura 15 seg / Vel 4.'
            ]
        }
    },
    n4: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 zanahoria mediana pelada en rodajas',
            '1 papa pequeña pelada en cubos',
            '1½ tazas de caldo de pollo desgrasado',
            '1 rebanada de pan blanco tostado en cuadritos'
        ],
        items: [
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria mediana pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas pequeñas peladas', labelSing: 'papa pequeña pelada', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'caldo_pollo', qty: 1.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco tostado', shortLabel: 'pan tostado', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        steps: [
            'Hierve la zanahoria y la papa en el caldo de pollo desgrasado durante 15 minutos hasta que estén completamente suaves.',
            'Deja entibiar 2 minutos y licúa todo perfectamente hasta obtener una crema lisa y aterciopelada (sin crema ni leche).',
            'Regresa a la olla 2 minutos para calentar suave y rectifica con pizca mínima de sal.',
            'Tuesta el pan blanco, córtalo en cuadritos (crutones caseros) y agrégalos justo al servir.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Crema sin lácteos cocinada y emulsionada a 100 % suavidad en 1 vaso.',
            steps: [
                'Coloca zanahoria, papa y el caldo en el vaso; programa 15 min / 100 °C / Vel 1.',
                'Espera 1 minuto a que baje el vapor y tritura 40 seg / Vel 5→10 progresivo hasta quedar aterciopelada.'
            ]
        }
    },
    n5: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 calabacita mediana pelada y sin semillas',
            '½ chayote pelado sin corazón',
            '1½ tazas de caldo de pollo desgrasado',
            '1 rebanada de pan blanco tostado en cuadritos'
        ],
        items: [
            { foodId: 'calabacita', qty: 1, unit: 'pza', label: 'calabacita mediana pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'chayote', qty: 0.5, unit: 'pza', label: 'chayote pelado sin corazón', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'caldo_pollo', qty: 1.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco tostado', shortLabel: 'pan tostado', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        steps: [
            'Corta la calabacita y el chayote en cubos y hiérvelos en el caldo desgrasado durante 12–14 minutos hasta que estén muy blandos.',
            'Licúa todo hasta obtener una crema verde suave y uniforme (si queda espesa, añade un chorrito de agua tibia).',
            'Calienta 2 minutos a fuego bajo y sirve en plato hondo con los cuadritos de pan tostado encima.'
        ],
        thermomix: {
            time: '16 min en TM6',
            summary: 'Crema verde ligera en un solo vaso sin lavar licuadora ni olla.',
            steps: [
                'Pon calabacita, chayote y caldo desgrasado en el vaso; cuece 13 min / 100 °C / Vel 1.',
                'Tritura 35 seg / Vel 5→10 progresivo y sirve tibia con crutones de pan tostado.'
            ]
        }
    },
    n6: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '⅓ taza de pasta blanca pequeña (letras o estrellitas)',
            '2½ tazas de caldo de pollo desgrasado (sin jitomate)',
            '1 huevo blanco',
            '½ zanahoria pelada en cuadritos diminutos'
        ],
        items: [
            { foodId: 'pasta', qty: 0.33, unit: 'taza_crudo', label: 'pasta blanca pequeña', shortLabel: 'pasta', note: '(letras o estrellitas)', role: 'energia', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'caldo_pollo', qty: 2.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2 },
            { foodId: 'zanahoria', qty: 0.5, unit: 'pza', label: 'zanahoria en cuadritos diminutos', role: 'volumen', step: 0.5, min: 0.5, max: 1 }
        ],
        steps: [
            'Pon a hervir el caldo desgrasado con los cuadritos de zanahoria durante 5 minutos.',
            'Agrega la pasta pequeña (sin freír) y cuece 8 minutos hasta que quede muy tierna.',
            'Bate ligeramente el huevo en un vaso. Con la sopa en hervor muy suave, vierte el huevo en hilo fino mientras mueves en círculos con tenedor para que cuaje en hilos suaves.',
            'Cocina 1 minuto más, apaga y sirve tibia.'
        ],
        thermomix: {
            time: '15 min en TM6',
            summary: 'Pasta pequeña al punto y huevo en hilo uniforme girando suavemente con las cuchillas.',
            steps: [
                'Calienta caldo y zanahoria 5 min / 100 °C / ↺ Giro inverso / Vel cuchara; agrega la pasta 8 min / 100 °C / ↺ / Vel cuchara.',
                'Con la máquina andando 2 min / 95 °C / ↺ Giro inverso / Vel 1, vierte el huevo batido por el bocal en hilo fino.'
            ]
        }
    },
    n7: {
        prepTime: '18 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '100 g de filete de pescado blanco (tilapia o basa)',
            '½ taza de arroz blanco caldoso cocido',
            '½ cucharadita de aceite de oliva',
            '1 sobre de té de tila'
        ],
        items: [
            { foodId: 'pescado', qty: 100, unit: 'g', label: 'filete de pescado blanco', shortLabel: 'pescado', role: 'proteina', step: 25, min: 100, max: 175 },
            { foodId: 'arroz', qty: 0.5, unit: 'taza_cocido', label: 'arroz blanco caldoso cocido', shortLabel: 'arroz cocido', role: 'energia', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'te_tila', qty: 1, unit: 'sobre', label: 'té de tila', role: 'fijo' }
        ],
        steps: [
            'Cuece el filete de pescado al vapor durante 8–10 minutos con una pizca mínima de sal hasta que se desmenuce con facilidad.',
            'Calienta el arroz blanco con un chorrito de agua o caldo claro para que quede caldosito y suave.',
            'Desmenuza el pescado sobre el arroz tibio, rocía ½ cucharadita de aceite de oliva y acompaña con té de tila.'
        ],
        thermomix: {
            time: '15 min en TM6',
            summary: 'Pescado al vapor en Varoma mientras se entibia el arroz caldoso y preparas el té.',
            steps: [
                'Pon 400 ml de agua en el vaso y el pescado en el Varoma; cuece 10 min / Varoma / Vel 1.',
                'Entibia el arroz con un chorrito de agua 3 min / 90 °C / ↺ / Vel cuchara y sirve con el pescado desmenuzado y aceite de oliva.'
            ]
        }
    },
    n8: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ lata de atún en agua bien escurrido',
            '2 rebanadas de pan blanco de caja',
            '1 papa pequeña pelada (para puré ligero)',
            '1 sobre de té de manzanilla'
        ],
        items: [
            { foodId: 'atun', qty: 0.65, unit: 'lata', label: 'atún en agua bien escurrido', shortLabel: 'atún', role: 'proteina', step: 0.25, min: 0.5, max: 1.25 },
            { foodId: 'pan_blanco', qty: 2, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas pequeñas peladas', labelSing: 'papa pequeña pelada', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', role: 'fijo' }
        ],
        steps: [
            'Hierve la papa en cubitos durante 13 minutos y machácala con 2 cucharadas de agua tibia de cocción y pizca mínima de sal.',
            'Tuesta las 2 rebanadas de pan blanco hasta que estén crujientes.',
            'Escurre muy bien el atún y repártelo sobre las tostaditas de pan.',
            'Sirve acompañado del puré tibio y té de manzanilla.'
        ],
        thermomix: {
            time: '14 min en TM6',
            summary: 'Puré de papa cremoso sin ensuciar olla ni machacador, listo junto con el agua del té.',
            steps: [
                'Pon los cubos de papa con 150 ml de agua y pizca de sal en el vaso; cuece 13 min / 100 °C / Vel 1.',
                'Escurre dejando 2 cdas de agua y tritura 15 seg / Vel 4; sirve con el pan tostado y atún.'
            ]
        }
    },
    n9: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '60 g de queso panela en láminas',
            '1 taza de flor de calabaza limpia',
            '1 sobre de té de tila o manzanilla'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'panela', qty: 60, unit: 'g', label: 'queso panela en láminas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 40, max: 100 },
            { foodId: 'flor_calabaza', qty: 1, unit: 'taza', label: 'flor de calabaza limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'te_tila', qty: 1, unit: 'sobre', label: 'té de tila o manzanilla', role: 'fijo' }
        ],
        steps: [
            'Limpia la flor de calabaza retirando tallos y pistilo; cuécela al vapor 2–3 minutos con una pizca mínima de sal.',
            'Calienta las tortillas de maíz en un comal seco a fuego bajo.',
            'Coloca las láminas de queso panela y la flor de calabaza tibia dentro de cada tortilla, dóblalas y calienta 1–2 minutos por lado hasta que el queso ablande.',
            'Sirve calientitas con una taza de té de tila.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Cuece al vapor la flor de calabaza sin romperse en el Varoma y deja agua lista para tu té.',
            steps: [
                'Pon 350 ml de agua en el vaso y la flor limpia en el Varoma; cuece 5 min / Varoma / Vel 1.',
                'Usa el agua caliente para el té de tila y arma tus quesadillas en comal con panela.'
            ]
        }
    },
    n10: {
        prepTime: '8 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pan blanco de caja',
            '½ a 1 lata de atún en agua bien escurrido',
            '1 cucharadita de mayonesa ligera o con aceite de oliva',
            '1 sobre de té de manzanilla'
        ],
        items: [
            { foodId: 'pan_blanco', qty: 2, unit: 'rebanada', label: 'pan blanco de caja', shortLabel: 'pan blanco', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'atun', qty: 0.75, unit: 'lata', label: 'atún en agua bien escurrido', shortLabel: 'atún', role: 'proteina', step: 0.25, min: 0.5, max: 1.25 },
            { foodId: 'mayonesa', qty: 1, unit: 'cdita', label: 'mayonesa ligera o con oliva', shortLabel: 'mayonesa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', role: 'fijo' }
        ],
        steps: [
            'Tuesta las dos rebanadas de pan blanco en tostador o comal seco.',
            'Escurre el atún perfectamente en un colador y mézclalo con la cucharadita de mayonesa ligera para darle suavidad.',
            'Unta la mezcla sobre el pan tostado tibio, cierra el sándwich y acompaña con té de manzanilla.'
        ]
    },
    n11: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 papa pequeña y 1 zanahoria peladas en cubos',
            '80 g de pechuga de pollo cocida y deshebrada fina',
            '1½ tazas de caldo de pollo desgrasado',
            '1 rebanada de pan blanco tostado en cuadritos'
        ],
        items: [
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas pequeñas peladas', labelSing: 'papa pequeña pelada', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria pelada en cubos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'pollo', qty: 80, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'caldo_pollo', qty: 1.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'pan_blanco', qty: 1, unit: 'rebanada', label: 'pan blanco tostado', shortLabel: 'pan tostado', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        steps: [
            'Hierve la papa y la zanahoria en el caldo de pollo desgrasado durante 15 minutos hasta que estén completamente suaves.',
            'Licúa las verduras con el caldo (y si deseas textura de papilla 100% lisa, licúa también la mitad del pollo) hasta lograr una consistencia espesa y aterciopelada.',
            'Regresa a la olla 2 minutos, mezcla el resto del pollo deshebrado fino y sirve en plato hondo con cuadritos de pan tostado encima.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Verduras cocidas, licuadas y mezcladas con pollo en el mismo vaso.',
            steps: [
                'Cuece papa y zanahoria con el caldo 15 min / 100 °C / Vel 1.',
                'Tritura 30 seg / Vel 5→9 progresivo para lograr papilla suave, luego añade el pollo deshebrado 2 min / 90 °C / ↺ / Vel 1.'
            ]
        }
    },
    n12: {
        prepTime: '18 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ camote mediano pelado',
            '1 huevo blanco',
            '½ calabacita pelada sin semillas',
            '1 pizca suave de canela y sal mínima'
        ],
        items: [
            { foodId: 'camote', qty: 0.75, unit: 'pza', label: 'camote mediano pelado', shortLabel: 'camote', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita pelada sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'canela y sal mínima', role: 'fijo' }
        ],
        steps: [
            'Hierve el camote en cubitos durante 14 minutos y machácalo con 2 cucharadas de su agua de cocción y una pizca de canela hasta hacer papilla tibia.',
            'Cuece el huevo en agua hirviendo 9 minutos, pélalo y pártelo por la mitad.',
            'Cuece la calabacita en medias lunas al vapor durante 6 minutos.',
            'Sirve la papilla dulce de camote junto con el huevo cocido y la calabacita.'
        ],
        thermomix: {
            time: '16 min en TM6',
            summary: 'Huevo cocido al punto en el cestillo, calabacita en Varoma y papilla de camote al final.',
            steps: [
                'Pon 500 ml de agua en el vaso; coloca el huevo y cubos de camote en el cestillo y calabacita en el Varoma. Cuece 14 min / Varoma / Vel 1.',
                'Retira huevo y calabacita; vacía el agua dejando 2 cdas, pasa el camote al vaso con canela y tritura 15 seg / Vel 6.'
            ]
        }
    },
    n13: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '50 g de queso panela en rebanadas delgadas',
            '1 rebanada de pechuga de pavo natural baja en sodio',
            '¾ taza de flor de calabaza limpia',
            '1 sobre de té de hierbabuena'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'panela', qty: 50, unit: 'g', label: 'queso panela en rebanadas', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 40, max: 90 },
            { foodId: 'jamon_pavo', qty: 1, unit: 'rebanada', label: 'pechuga de pavo natural', shortLabel: 'pavo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'flor_calabaza', qty: 0.75, unit: 'taza', label: 'flor de calabaza limpia', role: 'volumen', step: 0.25, min: 0.5, max: 1.25 },
            { foodId: 'te_hierbabuena', qty: 1, unit: 'sobre', label: 'té de hierbabuena', role: 'fijo' }
        ],
        steps: [
            'Limpia y cuece al vapor la flor de calabaza durante 2–3 minutos con una pizca mínima de sal.',
            'Coloca una tortilla en el comal seco a fuego bajo; pon encima el queso panela, la pechuga de pavo y la flor de calabaza tibia, y cubre con la segunda tortilla.',
            'Calienta 1–2 minutos por lado presionando suavemente con espátula hasta que el queso se suavice.',
            'Corta en cuartos y disfruta tibia con té de hierbabuena.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Flor de calabaza al vapor en Varoma y agua caliente lista para la infusión nocturna.',
            steps: [
                'Coloca 350 ml de agua en el vaso y la flor limpia en el Varoma; programa 5 min / Varoma / Vel 1.',
                'Arma la sincronizada en comal con panela y pechuga de pavo, y acompaña con el té.'
            ]
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — DESAYUNOS (d13 – d18)
    // =========================================================================
    d13: {
        prepTime: '12 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 rebanada de pan integral suave (sin semillas enteras)',
            '¼ de aguacate Hass maduro (40 g)',
            '1 huevo blanco',
            '1 cucharadita de aceite de oliva (opcional) y pizca de sal',
            '1 sobre de té de manzanilla y 1 taza de agua'
        ],
        items: [
            { foodId: 'pan_integral', qty: 1, unit: 'rebanada', label: 'pan integral suave', shortLabel: 'pan integral', note: '(sin semillas enteras)', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', note: '(≈40 g)', role: 'energia', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', note: '(opcional) y pizca de sal', role: 'energia', step: 0.5, min: 0, max: 2 },
            { foodId: 'te_manzanilla', qty: 1, unit: 'sobre', label: 'té de manzanilla', note: 'en 1 taza de agua', role: 'fijo' }
        ],
        steps: [
            'Tuesta la rebanada de pan integral en el tostador o comal hasta que quede crujiente y ligera.',
            'Pon a hervir agua en una olla pequeña con una pizca de sal. Baja el fuego a hervor suave, casca el huevo en una taza y deslízalo con cuidado al agua por 3–4 minutos hasta que la clara cuaje y la yema quede cremosa (o cuece 8 minutos si prefieres yema firme).',
            'Machaca el aguacate con tenedor y una pizca de sal, úntalo sobre el pan tostado y coloca encima el huevo.',
            'Prepara el té de manzanilla y disfruta tibio, masticando despacio.'
        ],
        thermomix: {
            time: '12 min en TM6',
            summary: 'Huevo cocido cremoso en punto Mollet automático con el modo Cocción de Huevos de la TM6.',
            steps: [
                'Coloca el huevo en el vaso, cubre con agua hasta la marca de 1 L y usa el modo Cocción de Huevos en punto Mollet.',
                'Aplasta el aguacate sobre el pan integral tostado, pon el huevo encima y aprovecha el agua caliente para tu té.'
            ]
        }
    },
    d14: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '2 huevos blancos',
            '1 taza de espinaca baby limpia y picada',
            '½ taza de champiñones frescos rebanados fino',
            '40 g de queso panela en cubitos',
            '1 tortilla de maíz tibia y ½ cucharadita de aceite de oliva'
        ],
        items: [
            { foodId: 'huevo', qty: 2, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'espinaca', qty: 1, unit: 'taza', label: 'espinaca baby limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'champinones', qty: 0.5, unit: 'taza', label: 'champiñones rebanados', role: 'volumen', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'panela', qty: 40, unit: 'g', label: 'queso panela en cubitos', shortLabel: 'queso panela', role: 'proteina', step: 20, min: 20, max: 80 },
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz tibia', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'En un sartén antiadherente a fuego medio-bajo, saltea los champiñones con ½ cucharadita de aceite de oliva y 1 cucharada de agua durante 4 minutos hasta que queden bien tiernos.',
            'Agrega la espinaca picada y cocina 1 minuto más hasta que se reduzca por completo.',
            'Vierte los huevos batidos con una pizca de sal, añade el queso panela y cocina tapado a fuego bajo 3 minutos; dobla con suavidad.',
            'Calienta la tortilla de maíz en el comal y sirve todo tibio.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ sartén)',
            summary: 'Pica y sofríe suave champiñones + espinaca en segundos y bate los huevos en el mismo vaso.',
            steps: [
                'Trocea los champiñones 3 seg / Vel 4, añade ½ cdita de aceite y 1 cda de agua y cocina 4 min / 100 °C / ↺ / Vel cuchara.',
                'Agrega espinaca 1 min / 90 °C / ↺ / Vel cuchara, retira al sartén con huevo batido y queso panela para cuajar.'
            ]
        }
    },
    d15: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de avena en hojuelas',
            '½ plátano tabasco maduro',
            '1 huevo blanco',
            '2 cucharadas de agua tibia y 1 pizca de canela',
            '1 cucharadita de miel natural de abeja'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'avena en hojuelas', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1, batch: true },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1.5, batch: true },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2, batch: true },
            { foodId: 'agua', qty: 2, unit: 'cda', label: 'agua tibia y pizca de canela', role: 'fijo', batch: true },
            { foodId: 'miel', qty: 1, unit: 'cdita', label: 'miel natural de abeja', shortLabel: 'miel', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        scaleMode: 'batch',
        steps: [
            'Licúa la avena, el plátano maduro, el huevo, el agua y la canela durante 20 segundos hasta obtener una mezcla homogénea y cremosa.',
            'Calienta un sartén antiadherente a fuego bajo y vierte dos porciones pequeñas de mezcla.',
            'Cocina 2–3 minutos por lado hasta que salgan burbujitas y queden doraditos suaves sin quemarse.',
            'Sirve tibios con 1 cucharadita de miel natural distribuida encima.'
        ],
        thermomix: {
            time: '1 min en TM6 (+ plancha)',
            summary: 'Convierte hojuelas en harina de avena en 10 seg y mezcla la masa sin grumos en el mismo vaso.',
            steps: [
                'Muele la avena en el vaso seco 10 seg / Vel 10 hasta hacerla harina fina.',
                'Añade plátano, huevo, agua y canela; mezcla 15 seg / Vel 5 (baja restos con espátula y mezcla 5 seg más) y cocina en sartén.'
            ]
        }
    },
    d16: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '2 huevos blancos',
            '1 jitomate saladet maduro',
            '1 cucharada de cilantro fresco picado fino',
            '2 tortillas de maíz',
            '½ cucharadita de aceite de oliva y pizca de sal'
        ],
        items: [
            { foodId: 'huevo', qty: 2, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 3 },
            { foodId: 'jitomate', qty: 1, unit: 'pza', label: 'jitomate saladet maduro', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'cilantro', qty: 1, unit: 'cda', label: 'cilantro fresco picado', role: 'fijo' },
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', note: 'y pizca de sal', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Haz un corte en cruz en la base del jitomate y sumérgelo 1 minuto en agua hirviendo; pélalo, pártelo, retira todas las semillas y pícalo en cubitos.',
            'En un sartén antiadherente con ½ cucharadita de aceite de oliva, cocina el jitomate picado 3 minutos a fuego suave hasta que suelte su jugo.',
            'Agrega los huevos batidos con una pizca de sal y el cilantro; mueve suavemente hasta cuajar sin dorar.',
            'Calienta las tortillas al comal y acompaña.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ sartén)',
            summary: 'Pica el jitomate pelado sin semillas y sofríelo en el vaso en 4 minutos.',
            steps: [
                'Trocea el jitomate pelado y sin semillas 3 seg / Vel 4; añade ½ cdita de aceite de oliva y cocina 4 min / 100 °C / Vel 1.',
                'Vierte sobre sartén tibio con los huevos batidos y cilantro para cuajar suave.'
            ]
        }
    },
    d17: {
        prepTime: '8 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 taza de papaya madura sin semillas en cubos',
            '½ taza de yogur natural deslactosado sin azúcar',
            '2 cucharadas de avena cocida tibia o remojada',
            '½ cucharadita de miel natural'
        ],
        items: [
            { foodId: 'papaya', qty: 1, unit: 'taza', label: 'papaya madura en cubos', role: 'volumen', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'yogur', qty: 0.5, unit: 'taza', label: 'yogur natural deslactosado', shortLabel: 'yogur', role: 'proteina', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'avena', qty: 2, unit: 'cda', label: 'avena cocida o remojada', shortLabel: 'avena', role: 'energia', step: 2, min: 2, max: 6 },
            { foodId: 'miel', qty: 0.5, unit: 'cdita', label: 'miel natural', shortLabel: 'miel', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Saca el yogur del refrigerador 10 minutos antes para evitar tomarlo demasiado frío.',
            'Sirve los cubos de papaya madura a temperatura ambiente en un bowl.',
            'Agrega el yogur deslactosado, la avena suave y ½ cucharadita de miel natural.',
            'Mezcla con suavidad y come despacio.'
        ]
    },
    d18: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '45 g de queso Oaxaca reducido en grasa deshebrado',
            '½ taza de champiñones rebanados',
            '2 hojitas de epazote o cilantro picado y pizca de sal'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'queso_oaxaca', qty: 45, unit: 'g', label: 'queso Oaxaca reducido en grasa', shortLabel: 'queso Oaxaca', role: 'proteina', step: 15, min: 30, max: 75 },
            { foodId: 'champinones', qty: 0.5, unit: 'taza', label: 'champiñones rebanados', role: 'volumen', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'cilantro', qty: 2, unit: 'hoja', label: 'epazote o cilantro picado', note: 'y pizca de sal', role: 'fijo' }
        ],
        steps: [
            'Cuece los champiñones rebanados en sartén tapado con 1 cucharada de agua y una pizca de sal durante 4 minutos hasta ablandar.',
            'Calienta las tortillas en el comal seco, reparte el queso Oaxaca ligero, los champiñones bien escurridos y las hojitas tiernas.',
            'Dobla las tortillas y cocina 1–2 minutos por lado a fuego bajo hasta que el queso se funda suave.',
            'Sirve tibias sin salsas picantes.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Rebana y ablanda los champiñones sin aceite antes de armar las quesadillas en comal.',
            steps: [
                'Pon los champiñones con 1 cda de agua y sal en el vaso; cocina 5 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Escurre y arma las quesadillas en comal con queso Oaxaca ligero y epazote.'
            ]
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — COLACIÓN MATUTINA (c1_13 – c1_17)
    // =========================================================================
    c1_13: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 taza de papaya madura fresca (140 g)',
            '½ cucharadita de miel de abeja natural'
        ],
        items: [
            { foodId: 'papaya', qty: 1, unit: 'taza', label: 'papaya madura fresca', note: '(≈145 g)', role: 'volumen', step: 0.5, min: 1, max: 1.5 },
            { foodId: 'miel', qty: 0.5, unit: 'cdita', label: 'miel de abeja natural', shortLabel: 'miel', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Retira todas las semillas y la cáscara de la papaya y córtala en cubitos tiernos.',
            'Sirve a temperatura ambiente con ½ cucharadita de miel natural encima.',
            'Mastica muy bien cada bocado para aprovechar sus enzimas digestivas.'
        ]
    },
    c1_14: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 taza de melón chino maduro (150 g)'
        ],
        items: [
            { foodId: 'melon', qty: 1, unit: 'taza', label: 'melón chino maduro', note: '(≈155 g)', role: 'volumen', step: 0.5, min: 1, max: 2 }
        ],
        steps: [
            'Quita las semillas y la cáscara del melón y córtalo en cubitos pequeños.',
            'Déjalo reposar unos minutos fuera del refrigerador si estaba muy frío.',
            'Disfruta como colación hidratante y ligera.'
        ]
    },
    c1_15: {
        prepTime: '6 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan integral suave',
            '1 cucharadita rasa de crema de cacahuate natural lisa (sin trocitos)',
            '½ plátano tabasco maduro en rodajas'
        ],
        items: [
            { foodId: 'pan_integral', qty: 1, unit: 'rebanada', label: 'pan integral suave', shortLabel: 'pan integral', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'crema_cacahuate', qty: 1, unit: 'cdita', label: 'crema de cacahuate natural lisa', shortLabel: 'crema de cacahuate', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1 }
        ],
        steps: [
            'Tuesta ligeramente la rebanada de pan integral en el tostador o comal seco.',
            'Unta 1 cucharadita rasa de crema de cacahuate lisa de manera uniforme.',
            'Acomoda encima las rodajas de plátano maduro y come despacio.'
        ]
    },
    c1_16: {
        prepTime: '6 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de yogur natural deslactosado sin azúcar',
            '4 fresas maduras bien lavadas y desinfectadas',
            '½ cucharadita de miel natural'
        ],
        items: [
            { foodId: 'yogur', qty: 0.5, unit: 'taza', label: 'yogur natural deslactosado', shortLabel: 'yogur', role: 'proteina', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'fresas', qty: 4, unit: 'pza', label: 'fresas maduras', labelSing: 'fresa madura', role: 'volumen', step: 2, min: 2, max: 6 },
            { foodId: 'miel', qty: 0.5, unit: 'cdita', label: 'miel natural', shortLabel: 'miel', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Lava, desinfecta y retira las hojas de las fresas; pícalas en cuadritos pequeños.',
            'Sirve el yogur deslactosado a temperatura fresca (no helado), mezcla las fresas y añade ½ cucharadita de miel.',
            'Observa cómo te cae al ser tu primera prueba de frutos rojos.'
        ]
    },
    c1_17: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tostada de maíz horneada',
            '2 cucharadas de aguacate Hass maduro (30 g)',
            '1 lámina de queso panela fresco (30 g) y pizca de sal'
        ],
        items: [
            { foodId: 'tostadas_horneadas', qty: 1, unit: 'pza', label: 'tostadas de maíz horneadas', labelSing: 'tostada de maíz horneada', shortLabel: 'tostada', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'aguacate', qty: 30, unit: 'g', label: 'aguacate Hass maduro', shortLabel: 'aguacate', note: '(2 cdas)', role: 'energia', step: 15, min: 20, max: 60 },
            { foodId: 'panela', qty: 30, unit: 'g', label: 'queso panela fresco', shortLabel: 'queso panela', role: 'proteina', step: 15, min: 20, max: 60 }
        ],
        steps: [
            'Machaca el aguacate con un tenedor y una pizca mínima de sal.',
            'Úntalo sobre la tostada horneada y coloca encima el queso panela desmenuzado o en lámina.',
            'Consume de inmediato para disfrutar la textura crujiente.'
        ]
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — COMIDAS (m16 – m23)
    // =========================================================================
    m16: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '140 g de filete de salmón fresco o descongelado',
            '½ taza de arroz blanco cocido (aprox. 1 taza cocida)',
            '1 taza de ejotes verdes tiernos sin puntas',
            '½ cucharadita de aceite de oliva y pizca de sal'
        ],
        items: [
            { foodId: 'salmon', qty: 140, unit: 'g', label: 'filete de salmón', shortLabel: 'salmón', role: 'proteina', step: 20, min: 100, max: 180 },
            { foodId: 'arroz', qty: 1, unit: 'taza_cocido', label: 'arroz blanco cocido', shortLabel: 'arroz cocido', note: '(½ taza crudo)', role: 'energia', step: 0.25, min: 0.5, max: 1.75 },
            { foodId: 'ejotes', qty: 1, unit: 'taza', label: 'ejotes tiernos sin puntas', role: 'volumen', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva y sal', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Corta los ejotes en trozos pequeños y cuécelos al vapor o en agua hirviendo 8–10 minutos hasta que queden muy tiernos.',
            'Unta el filete de salmón con ½ cucharadita de aceite de oliva y una pizca de sal.',
            'Séllalo en sartén antiadherente tapado a fuego medio-bajo 3–4 minutos por lado hasta que se desmenuce fácil con tenedor.',
            'Sirve acompañado del arroz blanco tibio y los ejotes suaves.'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Arroz blanco en el cestillo mientras el salmón y los ejotes se cocinan al vapor en el Varoma.',
            steps: [
                'Pon 900 ml de agua y sal en el vaso, coloca el arroz enjuagado en el cestillo, y el salmón (con ½ cdita de aceite) y ejotes en el Varoma.',
                'Programa 18 min / Varoma / Vel 1; si prefieres dorado ligero, sella el salmón 1 min en sartén al final.'
            ]
        }
    },
    m17: {
        prepTime: '25 min',
        difficulty: 'Fácil',
        ingredients: [
            '120 g de pechuga de pollo en cubos o deshebrada',
            '2 jitomates saladet maduros',
            '1 zanahoria pequeña pelada en cubitos',
            '½ taza de arroz blanco cocido (aprox. 1 taza cocida)',
            '1 ramita de cilantro fresco y 1 taza de caldo ligero de pollo'
        ],
        items: [
            { foodId: 'pollo', qty: 120, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'jitomate', qty: 2, unit: 'pza', label: 'jitomates saladet maduros', labelSing: 'jitomate saladet maduro', role: 'volumen', step: 0.5, min: 1, max: 3 },
            { foodId: 'zanahoria', qty: 0.75, unit: 'pza', label: 'zanahoria pequeña en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'arroz', qty: 1, unit: 'taza_cocido', label: 'arroz blanco cocido', shortLabel: 'arroz cocido', note: '(½ taza crudo)', role: 'energia', step: 0.25, min: 0.5, max: 1.75 },
            { foodId: 'cilantro', qty: 1, unit: 'rama', label: 'cilantro fresco', role: 'fijo' },
            { foodId: 'caldo_pollo', qty: 1, unit: 'taza', label: 'caldo ligero de pollo', role: 'fijo' }
        ],
        steps: [
            'Hierve los jitomates 3 minutos, pélalos, retira las semillas y licúalos con ½ taza de caldo de pollo; cuela si queda algún resto.',
            'Vierte el caldillo en una olla mediana, agrega la zanahoria y cocina 8 minutos.',
            'Añade la pechuga de pollo y la ramita de cilantro; cocina 5 minutos más a fuego bajo con pizca de sal.',
            'Sirve caliente acompañado del arroz blanco.'
        ],
        thermomix: {
            time: '22 min en TM6',
            summary: 'Caldillo licuado ultra terso sin colador y cocido en el mismo vaso.',
            steps: [
                'Pon los jitomates pelados sin semillas con ½ taza de caldo en el vaso y tritura 20 seg / Vel 5→9.',
                'Agrega el resto del caldo, zanahoria y pollo en cubos; cocina 14 min / 100 °C / ↺ Giro inverso / Vel cuchara, añadiendo cilantro los últimos 3 min.'
            ]
        }
    },
    m18: {
        prepTime: '25 min',
        difficulty: 'Fácil',
        ingredients: [
            '110 g de carne molida magra de res (95/5)',
            '1 papa pequeña y 1 zanahoria mediana peladas en cubitos',
            '½ taza de ejotes tiernos picados',
            '1½ jitomates maduros pelados y sin semillas',
            '2 tortillas de maíz'
        ],
        items: [
            { foodId: 'res_magra', qty: 110, unit: 'g', label: 'carne molida magra de res (95/5)', shortLabel: 'res magra', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas pequeñas en cubitos', labelSing: 'papa pequeña en cubitos', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria mediana en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'ejotes', qty: 0.5, unit: 'taza', label: 'ejotes tiernos picados', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'jitomate', qty: 1.5, unit: 'pza', label: 'jitomates maduros pelados', role: 'volumen', step: 0.5, min: 1, max: 2 },
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 5 }
        ],
        steps: [
            'Licúa los jitomates pelados y sin semillas con ½ taza de agua y una pizca de sal.',
            'En un sartén antiadherente sin aceite extra, cuece la carne molida magra moviendo hasta que cambie de color.',
            'Agrega la papa, zanahoria, ejotes y el caldillo de jitomate; tapa y cocina a fuego medio-bajo 15 minutos hasta que todas las verduras estén bien suaves.',
            'Sirve tibio con las 2 tortillas de maíz.'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Tritura la salsa de jitomate sin semillas y cuece el picadillo moviendo solo.',
            steps: [
                'Tritura los jitomates pelados sin semillas con ½ taza de agua 15 seg / Vel 8.',
                'Agrega la carne molida magra, papa, zanahoria, ejotes y sal; cocina 16 min / 100 °C / ↺ Giro inverso / Vel cuchara.'
            ]
        }
    },
    m19: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '70 g de pasta seca (espagueti o penne, aprox. 1 taza cocida)',
            '100 g de pechuga de pollo en tiras a la plancha',
            '2 jitomates maduros pelados y sin semillas',
            '1 taza de espinaca baby limpia y ½ cucharadita de aceite de oliva'
        ],
        items: [
            { foodId: 'pasta', qty: 70, unit: 'g', label: 'pasta seca (espagueti o penne)', shortLabel: 'pasta', note: '(≈1 taza cocida)', role: 'energia', step: 20, min: 50, max: 120 },
            { foodId: 'pollo', qty: 100, unit: 'g', label: 'pechuga de pollo en tiras', shortLabel: 'pollo', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'jitomate', qty: 2, unit: 'pza', label: 'jitomates maduros pelados', labelSing: 'jitomate maduro pelado', role: 'volumen', step: 0.5, min: 1, max: 3 },
            { foodId: 'espinaca', qty: 1, unit: 'taza', label: 'espinaca baby limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'Cuece la pasta en agua hirviendo con sal hasta que quede bien suave (no dura); escúrrela.',
            'Licúa los jitomates pelados y sin semillas con ¼ taza de agua de cocción.',
            'En un sartén con ½ cucharadita de aceite de oliva, cocina la salsa 4 minutos, añade la espinaca hasta suavizar y mezcla la pasta y el pollo a la plancha.',
            'Sirve tibia con un poco más de caldo si la prefieres más jugosa.'
        ],
        thermomix: {
            time: '15 min en TM6',
            summary: 'Salsa sedosa de jitomate sin semillas en 30 seg y cocción suave con espinaca.',
            steps: [
                'Tritura los jitomates pelados sin semillas con ¼ taza de agua de cocción 20 seg / Vel 8.',
                'Añade ½ cdita de aceite de oliva y cocina 5 min / 100 °C / Vel 1; agrega la espinaca 1 min / 90 °C / ↺ / Vel 1 y mezcla con pasta y pollo.'
            ]
        }
    },
    m20: {
        prepTime: '18 min',
        difficulty: 'Fácil',
        ingredients: [
            '3 tostadas de maíz horneadas',
            '110 g de pechuga de pollo cocida y deshebrada',
            '1½ jitomates maduros pelados y sin semillas',
            '¼ de aguacate Hass en rebanadas delgadas y pizca de sal'
        ],
        items: [
            { foodId: 'tostadas_horneadas', qty: 3, unit: 'pza', label: 'tostadas de maíz horneadas', labelSing: 'tostada de maíz horneada', shortLabel: 'tostadas', role: 'energia', step: 1, min: 2, max: 5 },
            { foodId: 'pollo', qty: 110, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'jitomate', qty: 1.5, unit: 'pza', label: 'jitomates maduros pelados', role: 'volumen', step: 0.5, min: 1, max: 2 },
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass en rebanadas', shortLabel: 'aguacate', role: 'energia', step: 0.25, min: 0.25, max: 0.75 }
        ],
        steps: [
            'Licúa los jitomates pelados y sin semillas con ¼ taza de caldo de pollo (sin chile ni cebolla cruda).',
            'Hierve el caldillo 4 minutos en sartén y mezcla el pollo deshebrado para que absorba el sabor suave.',
            'Reparte la tinga tibia sobre las 3 tostadas horneadas y decora con las rebanadas de aguacate.'
        ],
        thermomix: {
            time: '10 min en TM6',
            summary: 'Deshebra el pollo en 4 seg y prepara la tinga suave sin ensuciar sartén.',
            steps: [
                'Deshebra la pechuga cocida en el vaso 4 seg / ↺ Giro inverso / Vel 4 y retira.',
                'Tritura jitomates pelados sin semillas y caldo 15 seg / Vel 8, cocina 4 min / 100 °C / Vel 1 e integra el pollo 2 min / 90 °C / ↺ / Vel 1.'
            ]
        }
    },
    m21: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '110 g de bistec magro de res (cortado en tiritas)',
            '1 taza de nopalitos limpios en tiras',
            '1 camote pequeño pelado (aprox. 150 g)',
            '2 tortillas de maíz y ½ cucharadita de aceite de oliva'
        ],
        items: [
            { foodId: 'res_magra', qty: 110, unit: 'g', label: 'bistec magro de res en tiritas', shortLabel: 'res magra', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'nopales', qty: 1, unit: 'taza', label: 'nopalitos limpios en tiras', role: 'volumen', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'camote', qty: 150, unit: 'g', label: 'camote pequeño pelado', shortLabel: 'camote', role: 'energia', step: 40, min: 100, max: 250 },
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 5 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'Hierve el camote en cubos 12–14 minutos y machácalo con un chorrito de agua tibia hasta formar un puré suave.',
            'Cuece los nopales en agua hirviendo con una pizca de sal 8–10 minutos; escúrrelos y enjuágalos brevemente con agua tibia para retirar la baba.',
            'Asa las tiritas de bistec magro en sartén antiadherente con ½ cucharadita de aceite de oliva 2–3 minutos por lado hasta que estén tiernas.',
            'Sirve todo junto con las tortillas tibias.'
        ],
        thermomix: {
            time: '18 min en TM6 (+ plancha)',
            summary: 'Camote en el cestillo y nopalitos al vapor en el Varoma, luego puré de camote en el vaso.',
            steps: [
                'Pon 500 ml de agua en el vaso, cubos de camote en el cestillo y nopalitos en el Varoma; cuece 15 min / Varoma / Vel 1.',
                'Enjuaga rápido los nopales, pasa el camote al vaso con 2 cdas de agua y tritura 15 seg / Vel 5; sirve con el bistec asado.'
            ]
        }
    },
    m22: {
        prepTime: '30 min',
        difficulty: 'Fácil',
        ingredients: [
            '⅓ taza de lentejas secas (remojadas al menos 4 horas)',
            '80 g de pechuga de pollo cocida y deshebrada',
            '1 zanahoria pequeña pelada en cubitos',
            '1 jitomate pelado sin semillas picado y 1 ramita de cilantro'
        ],
        items: [
            { foodId: 'lentejas', qty: 0.33, unit: 'taza_crudo', label: 'lentejas secas remojadas', shortLabel: 'lentejas', role: 'energia', step: 0.125, min: 0.25, max: 0.625 },
            { foodId: 'pollo', qty: 80, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'zanahoria', qty: 0.75, unit: 'pza', label: 'zanahoria pequeña en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'jitomate', qty: 1, unit: 'pza', label: 'jitomate pelado sin semillas', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'cilantro', qty: 1, unit: 'rama', label: 'cilantro fresco', role: 'fijo' }
        ],
        steps: [
            'Escurre y enjuaga las lentejas remojadas; ponlas a cocer en 2½ tazas de agua con la zanahoria y el jitomate durante 22–25 minutos hasta que queden muy suaves y casi se deshagan.',
            'Agrega la pechuga deshebrada, la ramita de cilantro y una pizca de sal; cocina 3 minutos más.',
            'Sirve tibia en plato hondo masticando muy bien.'
        ],
        thermomix: {
            time: '26 min en TM6',
            summary: 'Lentejas remojadas cocidas con calor constante y pollo deshebrado sin que se deshagan de más.',
            steps: [
                'Deshebra el pollo 4 seg / ↺ Giro inverso / Vel 4 y reserva. Pon agua, lentejas remojadas, zanahoria y jitomate pelado en el vaso.',
                'Cocina 22 min / 100 °C / ↺ Giro inverso / Vel cuchara; agrega el pollo, cilantro y sal 3 min más.'
            ]
        }
    },
    m23: {
        prepTime: '18 min',
        difficulty: 'Fácil',
        ingredients: [
            '130 g de salmón en cubos a la plancha',
            '½ taza de arroz blanco cocido (aprox. 1 taza cocida)',
            '½ calabacita pelada al vapor en cubitos',
            '¼ de aguacate Hass en láminas y ½ cucharadita de jugo de limón suave'
        ],
        items: [
            { foodId: 'salmon', qty: 130, unit: 'g', label: 'salmón en cubos a la plancha', shortLabel: 'salmón', role: 'proteina', step: 20, min: 100, max: 180 },
            { foodId: 'arroz', qty: 1, unit: 'taza_cocido', label: 'arroz blanco cocido', shortLabel: 'arroz cocido', note: '(½ taza crudo)', role: 'energia', step: 0.25, min: 0.5, max: 1.75 },
            { foodId: 'calabacita', qty: 0.5, unit: 'pza', label: 'calabacita al vapor en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass en láminas', shortLabel: 'aguacate', role: 'energia', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'limon', qty: 0.5, unit: 'cdita', label: 'jugo de limón suave', role: 'fijo' }
        ],
        steps: [
            'Cocina los cubos de salmón en sartén antiadherente a fuego medio-bajo 4–5 minutos con pizca de sal.',
            'Coloca en un bowl el arroz blanco tibio, la calabacita cocida al vapor y el salmón.',
            'Agrega encima el aguacate en láminas y rocía unas gotitas suaves de limón.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Arroz blanco en el cestillo mientras los cubos de salmón y calabacita se cuecen al vapor en Varoma.',
            steps: [
                'Pon 900 ml de agua con sal en el vaso y arroz enjuagado en el cestillo; coloca salmón y calabacita en el Varoma.',
                'Programa 18 min / Varoma / Vel 4; arma el bowl tibio con aguacate y gotitas de limón.'
            ]
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — COLACIÓN VESPERTINA (c2_13 – c2_17)
    // =========================================================================
    c2_13: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 manzana fresca (golden o gala)',
            '1 cucharadita rasa de crema de cacahuate natural lisa'
        ],
        items: [
            { foodId: 'manzana', qty: 1, unit: 'pza', label: 'manzanas frescas', labelSing: 'manzana fresca (golden o gala)', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'crema_cacahuate', qty: 1, unit: 'cdita', label: 'crema de cacahuate natural lisa', shortLabel: 'crema de cacahuate', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        steps: [
            'Pela completamente la manzana, quita el centro y córtala en gajos delgados.',
            'Sirve junto a 1 cucharadita de crema de cacahuate para untar suavemente en cada gajo.',
            'Mastica despacio para facilitar la digestión de la fruta cruda.'
        ]
    },
    c2_14: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tostada horneada de maíz',
            '2 cucharadas de requesón o cottage deslactosado',
            '2 cucharadas de aguacate maduro (30 g) y pizca de sal'
        ],
        items: [
            { foodId: 'tostadas_horneadas', qty: 1, unit: 'pza', label: 'tostadas horneadas de maíz', labelSing: 'tostada horneada de maíz', shortLabel: 'tostada', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'requeson', qty: 2, unit: 'cda', label: 'requesón o cottage deslactosado', shortLabel: 'requesón', role: 'proteina', step: 1, min: 1, max: 4 },
            { foodId: 'aguacate', qty: 30, unit: 'g', label: 'aguacate Hass maduro', shortLabel: 'aguacate', note: '(2 cdas)', role: 'energia', step: 15, min: 20, max: 60 }
        ],
        steps: [
            'Unta el requesón sobre la tostada horneada.',
            'Coloca encima el aguacate en rebanadas delgadas o machacado y espolvorea una pizca mínima de sal.'
        ]
    },
    c2_15: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de yogur natural deslactosado sin azúcar',
            '½ plátano tabasco maduro',
            '3 fresas maduras lavadas y desinfectadas',
            '¼ taza de agua natural (a temperatura ambiente)'
        ],
        items: [
            { foodId: 'yogur', qty: 0.5, unit: 'taza', label: 'yogur natural deslactosado', shortLabel: 'yogur', role: 'proteina', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'fresas', qty: 3, unit: 'pza', label: 'fresas maduras', labelSing: 'fresa madura', role: 'volumen', step: 2, min: 2, max: 6 },
            { foodId: 'agua', qty: 0.25, unit: 'taza', label: 'agua natural', role: 'fijo' }
        ],
        steps: [
            'Coloca en la licuadora el yogur, el plátano, las fresas sin tallo y el chorrito de agua.',
            'Licúa 20 segundos hasta que quede completamente liso y cremoso (sin hielo).',
            'Tómalo despacio a sorbos.'
        ],
        thermomix: {
            time: '30 seg en TM6',
            summary: 'Emulsión completamente lisa en segundos sin trocitos de fresa.',
            steps: [
                'Coloca en el vaso el yogur, plátano, fresas lavadas y agua.',
                'Tritura 25 seg / Vel 5→9 progresivo hasta lograr textura ultra cremosa.'
            ]
        }
    },
    c2_16: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pechuga de pavo natural baja en sodio',
            '¼ de aguacate Hass en tiritas',
            '2 galletas de avena sencillas'
        ],
        items: [
            { foodId: 'jamon_pavo', qty: 2, unit: 'rebanada', label: 'pechuga de pavo natural', shortLabel: 'pavo', role: 'proteina', step: 1, min: 1, max: 4 },
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass en tiritas', shortLabel: 'aguacate', role: 'energia', step: 0.25, min: 0.25, max: 0.5 },
            { foodId: 'galletas_avena', qty: 2, unit: 'pza', label: 'galletas de avena sencillas', shortLabel: 'galletas de avena', role: 'energia', step: 1, min: 2, max: 4 }
        ],
        steps: [
            'Coloca tiritas de aguacate dentro de cada rebanada de pechuga de pavo y enróllalas.',
            'Acompaña con las 2 galletas de avena como merienda equilibrada.'
        ]
    },
    c2_17: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de melón maduro en cubitos',
            '½ taza de papaya madura en cubitos',
            '2 galletas de avena sencillas'
        ],
        items: [
            { foodId: 'melon', qty: 0.5, unit: 'taza', label: 'melón maduro en cubitos', role: 'volumen', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'papaya', qty: 0.5, unit: 'taza', label: 'papaya madura en cubitos', role: 'volumen', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'galletas_avena', qty: 2, unit: 'pza', label: 'galletas de avena sencillas', shortLabel: 'galletas de avena', role: 'energia', step: 1, min: 2, max: 4 }
        ],
        steps: [
            'Mezcla el melón y la papaya en cubos pequeños en un tazón (a temperatura ambiente).',
            'Acompaña con 2 galletas de avena sencillas.'
        ]
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — CENAS (n14 – n19)
    // =========================================================================
    n14: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tortilla de harina integral suave (tamaño mediano)',
            '90 g de pechuga de pollo cocida y deshebrada',
            '1 taza de espinaca baby cocida suavemente en sartén',
            '¼ de aguacate Hass en rebanadas'
        ],
        items: [
            { foodId: 'tortilla_harina_integral', qty: 1, unit: 'pza', label: 'tortillas de harina integral', labelSing: 'tortilla de harina integral suave', shortLabel: 'tortilla integral', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'pollo', qty: 90, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'espinaca', qty: 1, unit: 'taza', label: 'espinaca baby cocida', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass en rebanadas', shortLabel: 'aguacate', role: 'energia', step: 0.25, min: 0.25, max: 0.75 }
        ],
        steps: [
            'Saltea la espinaca en sartén tapado con 1 cucharada de agua durante 2 minutos hasta que quede tierna.',
            'Entibia el pollo deshebrado con un poquito de su caldo y calienta la tortilla integral en el comal 30 segundos por lado.',
            'Coloca la espinaca, el pollo y el aguacate en la tortilla, enrolla tipo wrap y disfruta tibia.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Deshebra el pollo en 4 seg y saltea la espinaca tierna sin aceite en el mismo vaso.',
            steps: [
                'Deshebra la pechuga cocida 4 seg / ↺ Giro inverso / Vel 4 y retira.',
                'Pon la espinaca con 1 cda de agua en el vaso y cocina 3 min / 100 °C / ↺ / Vel cuchara; arma el wrap con aguacate.'
            ]
        }
    },
    n15: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '2 tortillas de maíz',
            '90 g de pechuga de pollo cocida y deshebrada',
            '2 jitomates maduros pelados y sin semillas',
            '45 g de queso panela desmoronado y ¼ taza de caldo de pollo'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'pollo', qty: 90, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'jitomate', qty: 2, unit: 'pza', label: 'jitomates pelados sin semillas', labelSing: 'jitomate pelado sin semillas', role: 'volumen', step: 0.5, min: 1, max: 2.5 },
            { foodId: 'panela', qty: 45, unit: 'g', label: 'queso panela desmoronado', shortLabel: 'queso panela', role: 'proteina', step: 15, min: 30, max: 75 },
            { foodId: 'caldo_pollo', qty: 0.25, unit: 'taza', label: 'caldo de pollo', role: 'fijo' }
        ],
        steps: [
            'Licúa los jitomates pelados y sin semillas con el caldo de pollo y una pizca de sal; cocina la salsa 4 minutos en olla pequeña.',
            'Calienta las tortillas en el comal seco (sin freír), rellénalas con el pollo deshebrado y dóblalas.',
            'Báñalas con la salsa tibia de jitomate y espolvorea el queso panela encima.'
        ],
        thermomix: {
            time: '10 min en TM6 (+ comal)',
            summary: 'Salsa suave y pollo deshebrado en el mismo vaso en minutos.',
            steps: [
                'Deshebra el pollo cocido 4 seg / ↺ Giro inverso / Vel 4 y reserva.',
                'Tritura los jitomates pelados sin semillas con el caldo 15 seg / Vel 8 y cocina 5 min / 100 °C / Vel 1 antes de bañar los tacos.'
            ]
        }
    },
    n16: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pan integral suave',
            '½ lata de atún en agua bien escurrido (70 g)',
            '¼ de aguacate Hass maduro',
            '½ taza de espinaca cocida o tierna sin tallos'
        ],
        items: [
            { foodId: 'pan_integral', qty: 2, unit: 'rebanada', label: 'pan integral suave', shortLabel: 'pan integral', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'atun', qty: 0.7, unit: 'lata', label: 'atún en agua bien escurrido', shortLabel: 'atún', note: '(70 g)', role: 'proteina', step: 0.25, min: 0.5, max: 1.25 },
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', role: 'energia', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'espinaca', qty: 0.5, unit: 'taza', label: 'espinaca cocida o tierna', role: 'volumen', step: 0.5, min: 0.5, max: 1 }
        ],
        steps: [
            'Tuesta ligeramente las rebanadas de pan integral en el tostador o comal.',
            'Machaca el aguacate y mézclalo con el atún bien escurrido y una pizca de sal (sustituyendo la mayonesa).',
            'Arma el sándwich con la pasta de atún-aguacate y las hojitas de espinaca tierna.'
        ]
    },
    n17: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '40 g de queso Oaxaca reducido en grasa deshebrado',
            '½ taza de champiñones rebanados cocidos',
            '¾ taza de flor de calabaza limpia al vapor'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'queso_oaxaca', qty: 40, unit: 'g', label: 'queso Oaxaca reducido en grasa', shortLabel: 'queso Oaxaca', role: 'proteina', step: 15, min: 30, max: 70 },
            { foodId: 'champinones', qty: 0.5, unit: 'taza', label: 'champiñones rebanados', role: 'volumen', step: 0.25, min: 0.5, max: 1 },
            { foodId: 'flor_calabaza', qty: 0.75, unit: 'taza', label: 'flor de calabaza al vapor', role: 'volumen', step: 0.25, min: 0.5, max: 1.25 }
        ],
        steps: [
            'Cuece los champiñones con la flor de calabaza en sartén tapado y 1 cucharada de agua durante 3–4 minutos hasta ablandar; escurre el exceso de líquido.',
            'Pon una tortilla en el comal a fuego bajo, distribuye el queso Oaxaca ligero, los champiñones y la flor de calabaza, y cubre con la otra tortilla.',
            'Cocina 1–2 minutos por lado hasta que se derrita suavemente el queso y sirve con té de tila.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Cuece champiñones y flor de calabaza juntos en Varoma conservando todo su sabor.',
            steps: [
                'Pon 350 ml de agua en el vaso y acomoda los champiñones rebanados y la flor de calabaza en el Varoma; cuece 5 min / Varoma / Vel 1.',
                'Rellena las tortillas con el queso Oaxaca ligero en comal y sirve con tu té preparado con el agua del vaso.'
            ]
        }
    },
    n18: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '2 jitomates maduros asados o hervidos',
            '80 g de pechuga de pollo cocida y deshebrada',
            '1½ tazas de caldo de pollo desgrasado',
            '1 rebanada de pan integral tostado en cuadritos y ½ cdita de aceite de oliva'
        ],
        items: [
            { foodId: 'jitomate', qty: 2, unit: 'pza', label: 'jitomates maduros asados', labelSing: 'jitomate maduro asado', role: 'volumen', step: 0.5, min: 1, max: 3 },
            { foodId: 'pollo', qty: 80, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'caldo_pollo', qty: 1.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'pan_integral', qty: 1, unit: 'rebanada', label: 'pan integral tostado', shortLabel: 'pan integral', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Asa o hierve los jitomates, retira toda la piel y las semillas, y licúalos con el caldo de pollo hasta obtener una crema tersa.',
            'Calienta la crema en olla mediana con ½ cucharadita de aceite de oliva y pizca de sal durante 4 minutos.',
            'Sirve con el pollo deshebrado y los crutones de pan integral tostado encima.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Crema de jitomate suave y aterciopelada lista sin colador.',
            steps: [
                'Coloca los jitomates asados (sin piel ni semillas) y el caldo en el vaso; tritura 30 seg / Vel 5→10 progresivo.',
                'Añade ½ cdita de aceite de oliva y sal; cocina 6 min / 100 °C / Vel 1 y sirve con el pollo y crutones.'
            ]
        }
    },
    n19: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 tortillas de maíz',
            '¾ taza de nopalitos tiernos cocidos en tiras',
            '45 g de queso panela asado en tiras',
            '¼ de aguacate Hass en cubitos y pizca de cilantro fino'
        ],
        items: [
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'nopales', qty: 0.75, unit: 'taza', label: 'nopalitos tiernos en tiras', role: 'volumen', step: 0.25, min: 0.5, max: 1.25 },
            { foodId: 'panela', qty: 45, unit: 'g', label: 'queso panela asado', shortLabel: 'queso panela', role: 'proteina', step: 15, min: 30, max: 75 },
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass en cubitos', shortLabel: 'aguacate', role: 'energia', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'cilantro', qty: 1, unit: 'pizca', label: 'cilantro fino', role: 'fijo' }
        ],
        steps: [
            'Cuece los nopalitos en agua hirviendo 8–10 minutos, escúrrelos y enjuágalos con agua tibia.',
            'Asa las tiras de queso panela en comal seco 1 minuto por lado y calienta ahí mismo las tortillas.',
            'Arma los tacos con los nopales, queso panela, aguacate y cilantro picado fino.'
        ],
        thermomix: {
            time: '10 min en TM6 (+ comal)',
            summary: 'Nopales al vapor en el cestillo o Varoma sin derrames y listos para taquear.',
            steps: [
                'Pon 400 ml de agua y pizca de sal en el vaso y los nopalitos en el Varoma; cuece 10 min / Varoma / Vel 1.',
                'Enjuaga brevemente con agua tibia y arma tus tacos con panela asado, aguacate y cilantro.'
            ]
        }
    },

    // =========================================================================
    // HOT CAKES DE HARINA DE AVENA CON FRUTOS Y TOPPINGS (d19–d22, c1_18, c2_18)
    // =========================================================================
    d19: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de harina de avena (o ½ taza de hojuelas molidas)',
            '1 huevo blanco',
            '⅓ taza de bebida de avena sin azúcar (80 ml)',
            '½ cucharadita de polvo para hornear y ½ cdita de vainilla',
            '⅓ taza de moras azules frescas (50 g) y 1 cdita de miel de maple pura'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'harina de avena', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1, batch: true },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2, batch: true },
            { foodId: 'bebida_avena', qty: 80, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(⅓ taza)', role: 'energia', step: 40, min: 60, max: 160, batch: true },
            { foodId: 'polvo_hornear', qty: 0.5, unit: 'cdita', label: 'polvo para hornear y vainilla', role: 'fijo', batch: true },
            { foodId: 'moras_azules', qty: 0.33, unit: 'taza', label: 'moras azules frescas', note: '(≈50 g)', role: 'volumen', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'miel_maple', qty: 1, unit: 'cdita', label: 'miel de maple pura', shortLabel: 'miel de maple', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        scaleMode: 'batch',
        steps: [
            'Si partes de hojuelas, muélelas en licuadora seca hasta obtener harina de avena fina.',
            'Bate el huevo con la bebida de avena, la vainilla, el polvo para hornear y la harina de avena hasta formar una masa tersa; deja reposar 3 minutos.',
            'Calienta un sartén antiadherente a fuego bajo, vierte dos porciones de masa y reparte encima la mitad de las moras azules para que se cuezan suaves dentro del hot cake.',
            'Cocina 2–3 minutos por lado hasta dorar ligero. Mientras, entibia el resto de las moras 1 minuto en olla con 1 cda de agua para hacer una compota exprés y sirve con 1 cdita de miel de maple pura.'
        ],
        thermomix: {
            time: '3 min en TM6 (+ sartén)',
            summary: 'Muele tu harina de avena en 10 seg, mezcla la masa sin grumos y prepara una compota rápida de moras.',
            steps: [
                'Coloca las hojuelas en el vaso bien seco y pulveriza 10 seg / Vel 10 para hacer harina de avena.',
                'Agrega huevo, bebida de avena, vainilla y polvo para hornear; mezcla 15 seg / Vel 5, baja con espátula y mezcla 5 seg más.',
                'Dora los hot cakes en sartén con la mitad de las moras. En el vaso enjuagado puedes entibiar el resto de moras con 1 cda de agua 3 min / 90 °C / Vel 1.'
            ]
        }
    },
    d20: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de harina de avena',
            '1 huevo blanco',
            '⅓ taza de bebida de avena sin azúcar (80 ml)',
            '½ cucharadita de polvo para hornear y ½ cdita de vainilla',
            '¼ taza de yogur natural deslactosado, 4 fresas maduras picadas y 1 cdita de miel de maple pura'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'harina de avena', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1, batch: true },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2, batch: true },
            { foodId: 'bebida_avena', qty: 80, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(⅓ taza)', role: 'energia', step: 40, min: 60, max: 160, batch: true },
            { foodId: 'polvo_hornear', qty: 0.5, unit: 'cdita', label: 'polvo para hornear y vainilla', role: 'fijo', batch: true },
            { foodId: 'yogur', qty: 0.25, unit: 'taza', label: 'yogur natural deslactosado', shortLabel: 'yogur', role: 'proteina', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'fresas', qty: 4, unit: 'pza', label: 'fresas maduras picadas', labelSing: 'fresa madura', role: 'volumen', step: 2, min: 2, max: 6 },
            { foodId: 'miel_maple', qty: 1, unit: 'cdita', label: 'miel de maple pura', shortLabel: 'miel de maple', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        scaleMode: 'batch',
        steps: [
            'Mezcla la harina de avena, el polvo para hornear, el huevo, la bebida de avena y la vainilla en licuadora o bowl hasta tener una masa homogénea.',
            'Deja reposar la masa 3 minutos para que espese naturalmente.',
            'Cocina 2 hot cakes en sartén antiadherente a fuego bajo durante 2–3 minutos por lado.',
            'Sirve tibios cubiertos con el yogur deslactosado (a temperatura ambiente), las fresas picadas en cuadritos y 1 cdita de miel de maple pura.'
        ],
        thermomix: {
            time: '1 min en TM6 (+ sartén)',
            summary: 'Harina de avena recién molida y masa lista en el mismo vaso en menos de 1 minuto.',
            steps: [
                'Pulveriza las hojuelas de avena en el vaso seco 10 seg / Vel 10.',
                'Agrega huevo, bebida de avena, polvo para hornear y vainilla; mezcla 15 seg / Vel 5.',
                'Dora en sartén a fuego bajo y decora con yogur deslactosado, fresas y maple.'
            ]
        }
    },
    d21: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de harina de avena',
            '1 huevo blanco',
            '⅓ taza de bebida de avena sin azúcar (80 ml)',
            '½ cucharadita de polvo para hornear y pizca de canela',
            '½ plátano tabasco maduro en rodajas y 1 cdita rasa de crema de cacahuate lisa'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'harina de avena', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1, batch: true },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2, batch: true },
            { foodId: 'bebida_avena', qty: 80, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(⅓ taza)', role: 'energia', step: 40, min: 60, max: 160, batch: true },
            { foodId: 'polvo_hornear', qty: 0.5, unit: 'cdita', label: 'polvo para hornear y canela', role: 'fijo', batch: true },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'crema_cacahuate', qty: 1, unit: 'cdita', label: 'crema de cacahuate lisa', shortLabel: 'crema de cacahuate', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        scaleMode: 'batch',
        steps: [
            'Combina harina de avena, huevo, bebida de avena, polvo para hornear y canela hasta obtener una masa suave sin grumos.',
            'Cocina 2 hot cakes en sartén antiadherente a fuego bajo 2–3 minutos por lado.',
            'En el mismo sartén tibio, coloca las rodajas de plátano maduro 1 minuto por lado hasta que se entibien y caramelicen suave.',
            'Sirve los hot cakes con el plátano tibio y 1 cucharadita rasa de crema de cacahuate distribuida en hilos suaves.'
        ],
        thermomix: {
            time: '1 min en TM6 (+ sartén)',
            summary: 'Prepara la harina de avena y la mezcla completa en el vaso sin ensuciar tazones.',
            steps: [
                'Muele la avena en vaso seco 10 seg / Vel 10.',
                'Añade huevo, bebida de avena, polvo para hornear y canela; mezcla 15 seg / Vel 5.',
                'Cocina los hot cakes y entibia el plátano en sartén; termina con la crema de cacahuate.'
            ]
        }
    },
    d22: {
        prepTime: '18 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de harina de avena',
            '1 huevo blanco',
            '⅓ taza de bebida de avena sin azúcar (80 ml)',
            '½ cucharadita de polvo para hornear y pizca de canela',
            '½ manzana pelada en cubitos y 2 cucharadas de requesón deslactosado'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'harina de avena', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1, batch: true },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2, batch: true },
            { foodId: 'bebida_avena', qty: 80, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(⅓ taza)', role: 'energia', step: 40, min: 60, max: 160, batch: true },
            { foodId: 'polvo_hornear', qty: 0.5, unit: 'cdita', label: 'polvo para hornear y canela', role: 'fijo', batch: true },
            { foodId: 'manzana', qty: 0.5, unit: 'pza', label: 'manzana pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'requeson', qty: 2, unit: 'cda', label: 'requesón deslactosado', shortLabel: 'requesón', role: 'proteina', step: 1, min: 2, max: 4 }
        ],
        scaleMode: 'batch',
        steps: [
            'Hierve la media manzana pelada en cubitos con 3 cucharadas de agua y canela por 7 minutos hasta que quede como compota tierna.',
            'Bate el huevo con la bebida de avena, la harina de avena y el polvo para hornear; deja reposar 3 minutos.',
            'Cocina 2 hot cakes en sartén antiadherente a fuego bajo 2–3 minutos por lado.',
            'Sirve los hot cakes tibios con el requesón cremoso batido con tenedor y la compota tibia de manzana encima.'
        ],
        thermomix: {
            time: '9 min en TM6 (+ sartén)',
            summary: 'Haz la compota tibia de manzana en el vaso mientras mezclas y cueces los hot cakes.',
            steps: [
                'Muele la avena 10 seg / Vel 10, agrega huevo, bebida de avena y polvo para hornear 15 seg / Vel 5; vacía la masa a una jarra y dora los hot cakes.',
                'Sin lavar mucho, pon la manzana pelada con 3 cdas de agua y canela en el vaso y cocina 7 min / 100 °C / Vel 1; tritura 5 seg / Vel 4 para obtener la compota.'
            ]
        }
    },
    c1_18: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '⅓ taza de harina de avena (30 g)',
            '½ huevo batido (o 2 claras)',
            '¼ taza de bebida de avena sin azúcar (60 ml)',
            '¼ taza de moras azules frescas y 2 cucharadas de yogur natural deslactosado'
        ],
        items: [
            { foodId: 'avena', qty: 0.35, unit: 'taza', label: 'harina de avena', shortLabel: 'avena', note: '(30 g)', role: 'energia', step: 0.25, min: 0.25, max: 0.75, batch: true },
            { foodId: 'huevo', qty: 0.5, unit: 'pza', label: 'huevo batido', shortLabel: 'huevo', note: '(o 2 claras)', role: 'proteina', step: 0.5, min: 0.5, max: 1, batch: true },
            { foodId: 'bebida_avena', qty: 60, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(¼ taza)', role: 'energia', step: 30, min: 60, max: 120, batch: true },
            { foodId: 'moras_azules', qty: 0.25, unit: 'taza', label: 'moras azules frescas', role: 'volumen', step: 0.25, min: 0.25, max: 0.5 },
            { foodId: 'yogur', qty: 2, unit: 'cda', label: 'yogur natural deslactosado', shortLabel: 'yogur', role: 'proteina', step: 1, min: 2, max: 4 }
        ],
        scaleMode: 'batch',
        steps: [
            'Mezcla la harina de avena con el huevo batido, la bebida de avena y una pizca de polvo para hornear.',
            'En sartén antiadherente a fuego bajo, forma 3 mini hot cakes usando 1 cucharada colmada de masa por pieza y coloca 3–4 moras en cada uno.',
            'Cocina 2 minutos por lado y sirve tibios con 2 cucharadas de yogur deslactosado.'
        ],
        thermomix: {
            time: '1 min en TM6 (+ sartén)',
            summary: 'Porción ligera de media mañana lista en segundos en el vaso.',
            steps: [
                'Muele la avena 10 seg / Vel 10 (si usas hojuelas), añade huevo/claras, bebida de avena y polvo para hornear; mezcla 15 seg / Vel 5.',
                'Cocina 3 mini hot cakes en sartén con las moras azules y sirve con el yogur.'
            ]
        }
    },
    c2_18: {
        prepTime: '14 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '⅓ taza de harina de avena (30 g)',
            '½ huevo batido (o 2 claras)',
            '¼ taza de bebida de avena sin azúcar (60 ml)',
            '½ pera madura pelada, pizca de canela y 1 cdita de miel de maple pura'
        ],
        items: [
            { foodId: 'avena', qty: 0.35, unit: 'taza', label: 'harina de avena', shortLabel: 'avena', note: '(30 g)', role: 'energia', step: 0.25, min: 0.25, max: 0.75, batch: true },
            { foodId: 'huevo', qty: 0.5, unit: 'pza', label: 'huevo batido', shortLabel: 'huevo', note: '(o 2 claras)', role: 'proteina', step: 0.5, min: 0.5, max: 1, batch: true },
            { foodId: 'bebida_avena', qty: 60, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(¼ taza)', role: 'energia', step: 30, min: 60, max: 120, batch: true },
            { foodId: 'pera', qty: 0.5, unit: 'pza', label: 'pera madura pelada', note: 'y canela', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'miel_maple', qty: 1, unit: 'cdita', label: 'miel de maple pura', shortLabel: 'miel de maple', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        scaleMode: 'batch',
        steps: [
            'Cuece la media pera pelada en cubitos con 3 cucharadas de agua y canela por 6 minutos hasta que quede bien suave.',
            'Mezcla la harina de avena con el huevo batido, la bebida de avena y una pizca de polvo para hornear.',
            'Dora 3 mini hot cakes en sartén a fuego bajo 2 minutos por lado y sirve con la pera tibia y 1 cdita de miel de maple.'
        ],
        thermomix: {
            time: '7 min en TM6 (+ sartén)',
            summary: 'Prepara la masa primero y luego cuece la pera tibia en el vaso.',
            steps: [
                'Muele avena 10 seg / Vel 10, mezcla con huevo y bebida de avena 15 seg / Vel 5 y pasa la masa a un tazón para dorar los mini hot cakes.',
                'Pon la pera pelada con 3 cdas de agua y canela en el vaso y programa 6 min / 100 °C / ↺ Giro inverso / Vel cuchara.'
            ]
        }
    },

    // =========================================================================
    // ESPECIALES PARA THERMOMIX TM6 v 6-0 (d23–d24, c1_19–c1_20, m24–m25, c2_19–c2_20, n20–n21)
    // =========================================================================
    d23: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de avena en hojuelas',
            '1 taza de bebida de avena sin azúcar (250 ml) y ¼ taza de agua',
            '⅓ taza de moras azules frescas (50 g)',
            '1 cucharadita rasa de crema de cacahuate natural lisa y rajita de canela'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'avena en hojuelas', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'bebida_avena', qty: 250, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(1 taza)', role: 'energia', step: 50, min: 200, max: 350 },
            { foodId: 'agua', qty: 0.25, unit: 'taza', label: 'agua natural', role: 'fijo' },
            { foodId: 'moras_azules', qty: 0.33, unit: 'taza', label: 'moras azules frescas', note: '(≈50 g)', role: 'volumen', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'crema_cacahuate', qty: 1, unit: 'cdita', label: 'crema de cacahuate lisa', shortLabel: 'crema de cacahuate', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'canela', qty: 1, unit: 'pza', label: 'rajita de canela', role: 'fijo' }
        ],
        steps: [
            'Hierve la bebida de avena y el agua en una olla pequeña junto con la canela.',
            'Añade la avena y cocina a fuego lento 7 minutos moviendo seguido hasta que quede cremosa.',
            'Agrega las moras azules los últimos 2 minutos para que se entibien y suelten jugo; retira la canela.',
            'Sirve tibia con 1 cucharadita rasa de crema de cacahuate lisa encima.'
        ],
        thermomix: {
            time: '9 min en TM6',
            summary: 'Porridge de avena y moras azules en 1 vaso sin remover ni riesgo de que se derrame.',
            steps: [
                'Coloca la avena, bebida de avena, agua y canela en el vaso; programa 7 min / 95 °C / ↺ Giro inverso / Vel 1.5.',
                'Añade las moras azules, retira la canela y cocina 2 min / 90 °C / ↺ Giro inverso / Vel cuchara; sirve con la crema de cacahuate.'
            ]
        }
    },
    d24: {
        prepTime: '15 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de harina de avena (o ½ taza de hojuelas)',
            '1 huevo blanco',
            '½ taza de bebida de avena sin azúcar (125 ml)',
            '½ plátano maduro, ¼ taza de yogur natural deslactosado y ½ cdita de miel de maple'
        ],
        items: [
            { foodId: 'avena', qty: 0.5, unit: 'taza', label: 'harina de avena', shortLabel: 'avena', role: 'energia', step: 0.25, min: 0.25, max: 1, batch: true },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2, batch: true },
            { foodId: 'bebida_avena', qty: 125, unit: 'ml', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(½ taza)', role: 'energia', step: 50, min: 100, max: 250, batch: true },
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano maduro', shortLabel: 'plátano', role: 'energia', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'yogur', qty: 0.25, unit: 'taza', label: 'yogur natural deslactosado', shortLabel: 'yogur', role: 'proteina', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'miel_maple', qty: 0.5, unit: 'cdita', label: 'miel de maple pura', shortLabel: 'miel de maple', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        scaleMode: 'batch',
        steps: [
            'Licúa la avena (si está en hojuelas) hasta hacerla harina, luego mezcla con el huevo y la bebida de avena hasta lograr una masa fluida tipo crepa; reposa 3 minutos.',
            'En sartén antiadherente a fuego medio-bajo, vierte la mitad de la mezcla inclinándolo para formar una crepa delgada; cocina 90 seg por lado. Repite con la otra.',
            'Rellena cada crepa con rodajas de plátano entibiadas 30 seg en el sartén, dobla y acompaña con el yogur deslactosado y ½ cdita de maple.'
        ],
        thermomix: {
            time: '1 min en TM6 (+ sartén)',
            summary: 'Harina de avena en 10 seg y masa fluida sin un solo grumo en el mismo vaso.',
            steps: [
                'Pulveriza las hojuelas de avena en vaso seco 10 seg / Vel 10.',
                'Agrega huevo y bebida de avena; mezcla 15 seg / Vel 5, reposa 3 min y cocina las 2 crepas en sartén antiadherente.'
            ]
        }
    },
    c1_19: {
        prepTime: '3 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de moras azules frescas lavadas (70 g)',
            '2 cucharadas de avena en hojuelas',
            '¾ taza de bebida de avena sin azúcar (a temperatura ambiente)',
            '½ cucharadita de miel de abeja natural'
        ],
        items: [
            { foodId: 'moras_azules', qty: 0.5, unit: 'taza', label: 'moras azules frescas', note: '(≈70 g)', role: 'volumen', step: 0.25, min: 0.25, max: 0.75 },
            { foodId: 'avena', qty: 2, unit: 'cda', label: 'avena en hojuelas', shortLabel: 'avena', role: 'energia', step: 1, min: 2, max: 5 },
            { foodId: 'bebida_avena', qty: 0.75, unit: 'taza', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', role: 'energia', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'miel', qty: 0.5, unit: 'cdita', label: 'miel de abeja natural', shortLabel: 'miel', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Coloca la avena en la licuadora y tritúrala unos segundos en seco (o remójala 5 min en la bebida de avena).',
            'Agrega las moras azules, la bebida de avena y ½ cucharadita de miel.',
            'Licúa 30–40 segundos a potencia alta hasta que quede completamente liso y sin restos de piel; bebe despacio.'
        ],
        thermomix: {
            time: '1 min en TM6',
            summary: 'La alta velocidad de la TM6 pulveriza avena y piel de mora azul logrando textura aterciopelada.',
            steps: [
                'Coloca avena, moras azules, bebida de avena y miel en el vaso.',
                'Tritura 40 seg / Vel 5→10 progresivo y sirve sin hielo.'
            ]
        }
    },
    c1_20: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 manzana pelada en cubitos (golden o gala)',
            '3 cucharadas de requesón o cottage deslactosado (45 g)',
            '3 cucharadas de agua, pizca de canela y ½ cdita de miel natural'
        ],
        items: [
            { foodId: 'manzana', qty: 1, unit: 'pza', label: 'manzanas peladas en cubitos', labelSing: 'manzana pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'requeson', qty: 45, unit: 'g', label: 'requesón o cottage deslactosado', shortLabel: 'requesón', note: '(3 cdas)', role: 'proteina', step: 15, min: 30, max: 75 },
            { foodId: 'miel', qty: 0.5, unit: 'cdita', label: 'miel natural', shortLabel: 'miel', note: 'y pizca de canela', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Cuece la manzana pelada con el agua y la canela en olla pequeña por 7 minutos hasta que quede muy blanda; deja entibiar.',
            'Bate el requesón con tenedor (o licúa brevemente) junto con ½ cucharadita de miel hasta hacerlo cremoso.',
            'Sirve en copita alternando el mousse de requesón con la compota tibia de manzana.'
        ],
        thermomix: {
            time: '9 min en TM6',
            summary: 'Cuece la manzana y emulsiona el mousse cremoso con requesón en un solo vaso.',
            steps: [
                'Pon manzana, agua y canela en el vaso; cuece 7 min / 100 °C / Vel 1 y deja entibiar 2 min.',
                'Agrega el requesón deslactosado y la miel; bate 20 seg / Vel 5 hasta obtener mousse ligero.'
            ]
        }
    },
    m24: {
        prepTime: '22 min',
        difficulty: 'Fácil',
        ingredients: [
            '½ taza de arroz blanco (sin enjuagar para conservar almidón suave)',
            '110 g de pechuga de pollo en tiritas o cubitos',
            '½ taza de champiñones rebanados y 1 taza de espinaca baby',
            '1¾ tazas de caldo de pollo desgrasado y ½ cdita de aceite de oliva'
        ],
        items: [
            { foodId: 'arroz', qty: 0.5, unit: 'taza_crudo', label: 'arroz blanco', shortLabel: 'arroz', note: '(sin enjuagar)', role: 'energia', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'pollo', qty: 110, unit: 'g', label: 'pechuga de pollo en tiritas', shortLabel: 'pollo', role: 'proteina', step: 20, min: 80, max: 160 },
            { foodId: 'champinones', qty: 0.5, unit: 'taza', label: 'champiñones rebanados', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'espinaca', qty: 1, unit: 'taza', label: 'espinaca baby limpia', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'caldo_pollo', qty: 1.75, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'En una olla mediana calienta ½ cucharadita de aceite de oliva y saltea ligeramente los champiñones y el pollo 3 minutos.',
            'Agrega el arroz y añade el caldo caliente poco a poco (de ½ taza en ½ taza) moviendo suavemente durante 15 minutos hasta que el arroz esté tierno y cremoso.',
            'Incorpora la espinaca en los últimos 2 minutos para que se integre suave y sirve tibio.'
        ],
        thermomix: {
            time: '19 min en TM6',
            summary: 'Risotto cremoso sin estar junto a la estufa ni revolver manualmente, con cero mantequilla.',
            steps: [
                'Pon aceite de oliva, champiñones y pollo en el vaso; rehoga 3 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Añade el arroz y todo el caldo de pollo caliente con pizca de sal; cocina 14 min / 100 °C / ↺ Giro inverso / Vel 1.',
                'Agrega la espinaca y programa 2 min / 95 °C / ↺ Giro inverso / Vel cuchara; reposa 2 min y sirve.'
            ]
        }
    },
    m25: {
        prepTime: '22 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 filete de pescado blanco (tilapia o basa, 150 g)',
            '1 zanahoria grande pelada en rodajas y 1 papa pequeña en cubos',
            '¾ taza de ejotes tiernos sin puntas en trozos',
            '½ cucharadita de aceite de oliva y pizca de sal'
        ],
        items: [
            { foodId: 'pescado', qty: 150, unit: 'g', label: 'filete de pescado blanco', shortLabel: 'pescado', note: '(tilapia o basa)', role: 'proteina', step: 25, min: 120, max: 220 },
            { foodId: 'zanahoria', qty: 1.25, unit: 'pza', label: 'zanahoria grande pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas pequeñas en cubos', labelSing: 'papa pequeña en cubos', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'ejotes', qty: 0.75, unit: 'taza', label: 'ejotes tiernos en trozos', role: 'volumen', step: 0.25, min: 0.5, max: 1.25 },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva y sal', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'Hierve la papa en agua con pizca de sal 14 minutos; machaca con 2 cucharadas de agua tibia para hacer puré ligero.',
            'Cuece la zanahoria 12 minutos en agua, escúrrela y licúala con 3 cucharadas de caldo o agua y ½ cucharadita de aceite de oliva hasta formar una salsa dorada tersa.',
            'Cocina al vapor el pescado y los ejotes durante 10–12 minutos. Sirve el pescado con los ejotes, puré de papa y la salsa dorada tibia.'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Verduras en cestillo, pescado + ejotes en Varoma y salsa dorada emulsionada en 1 ciclo.',
            steps: [
                'Pon 500 ml de agua y la zanahoria en el vaso, la papa en el cestillo, y el pescado + ejotes en el Varoma; programa 18 min / Varoma / Vel 1.',
                'Retira Varoma y cestillo (machaca la papa rápido con tenedor). Deja 60 ml de agua en el vaso con la zanahoria, añade ½ cdita de aceite de oliva y tritura 25 seg / Vel 5→9 para bañar el pescado.'
            ]
        }
    },
    c2_19: {
        prepTime: '22 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '⅓ taza de arroz blanco bien enjuagado',
            '1½ tazas de bebida de avena sin azúcar (375 ml)',
            '½ manzana pelada en cubitos pequeños',
            '1 rajita de canela y 1 cucharadita de miel de maple pura'
        ],
        items: [
            { foodId: 'arroz', qty: 0.33, unit: 'taza_crudo', label: 'arroz blanco enjuagado', shortLabel: 'arroz', role: 'energia', step: 0.1667, min: 0.25, max: 0.667 },
            { foodId: 'bebida_avena', qty: 1.5, unit: 'taza', label: 'bebida de avena sin azúcar', shortLabel: 'bebida de avena', note: '(375 ml)', role: 'energia', step: 0.25, min: 1, max: 2 },
            { foodId: 'manzana', qty: 0.5, unit: 'pza', label: 'manzana pelada en cubitos', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'canela', qty: 1, unit: 'pza', label: 'rajita de canela', role: 'fijo' },
            { foodId: 'miel_maple', qty: 1, unit: 'cdita', label: 'miel de maple pura', shortLabel: 'miel de maple', role: 'energia', step: 0.5, min: 0.5, max: 2 }
        ],
        steps: [
            'Cuece el arroz en ½ taza de agua durante 8 minutos hasta que absorba casi todo el líquido.',
            'Agrega la bebida de avena, la rajita de canela y los cubitos de manzana; cocina a fuego muy bajo 12 minutos moviendo suavemente hasta espesar.',
            'Retira la canela, endulza con 1 cucharadita de miel de maple y sirve tibio.'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Arroz cremoso sin lácteos ni vigilar que se pegue al fondo del vaso.',
            steps: [
                'Coloca el arroz, bebida de avena, manzana en cubitos y canela en el vaso; programa 19 min / 95 °C / ↺ Giro inverso / Vel cuchara.',
                'Retira la canela, mezcla con 1 cdita de miel de maple y sirve tibio.'
            ]
        }
    },
    c2_20: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '¼ de aguacate Hass maduro (40 g)',
            '2 cucharadas de requesón o cottage deslactosado',
            '2 tostadas horneadas de maíz',
            '4 gotas de limón suave y pizca mínima de sal'
        ],
        items: [
            { foodId: 'aguacate', qty: 0.25, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', note: '(≈40 g)', role: 'energia', step: 0.25, min: 0.25, max: 0.5 },
            { foodId: 'requeson', qty: 2, unit: 'cda', label: 'requesón o cottage deslactosado', shortLabel: 'requesón', role: 'proteina', step: 1, min: 2, max: 4 },
            { foodId: 'tostadas_horneadas', qty: 2, unit: 'pza', label: 'tostadas horneadas de maíz', labelSing: 'tostada horneada de maíz', shortLabel: 'tostadas', role: 'energia', step: 1, min: 1, max: 4 },
            { foodId: 'limon', qty: 4, unit: 'gota', label: 'limón suave y sal mínima', role: 'fijo' }
        ],
        steps: [
            'Machaca el aguacate con un tenedor y bátelo junto con el requesón deslactosado, las gotas de limón y una pizca mínima de sal hasta lograr una crema homogénea.',
            'Unta o acompaña con las 2 tostadas horneadas de maíz.'
        ],
        thermomix: {
            time: '20 seg en TM6',
            summary: 'Emulsión verde súper cremosa tipo mousse salada en segundos.',
            steps: [
                'Pon el aguacate, requesón, gotitas de limón y pizca de sal en el vaso.',
                'Emulsiona 15 seg / Vel 5 (baja con espátula si hace falta) y sirve con las tostadas horneadas.'
            ]
        }
    },
    n20: {
        prepTime: '20 min',
        difficulty: 'Fácil',
        ingredients: [
            '1 taza de champiñones frescos rebanados',
            '1 papa blanca pequeña pelada en cubos',
            '80 g de pechuga de pollo cocida y deshebrada',
            '1½ tazas de caldo de pollo desgrasado, ½ cdita de aceite de oliva y 1 pan integral tostado'
        ],
        items: [
            { foodId: 'champinones', qty: 1, unit: 'taza', label: 'champiñones frescos rebanados', role: 'volumen', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'papa', qty: 1, unit: 'pza', label: 'papas blancas pequeñas', labelSing: 'papa blanca pequeña', shortLabel: 'papa', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'pollo', qty: 80, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'caldo_pollo', qty: 1.5, unit: 'taza', label: 'caldo de pollo desgrasado', role: 'fijo' },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'pan_integral', qty: 1, unit: 'rebanada', label: 'pan integral tostado', shortLabel: 'pan integral', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        steps: [
            'Hierve la papa y los champiñones en el caldo de pollo desgrasado por 14 minutos hasta que queden muy tiernos.',
            'Licúa todo con ½ cucharadita de aceite de oliva hasta lograr una crema tersa sin necesidad de crema ni leche.',
            'Regresa a calentar 2 minutos con el pollo deshebrado y sirve con el pan integral tostado en cuadritos.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Crema de champiñones sedosa sin lácteos + pollo deshebrado en el mismo vaso.',
            steps: [
                'Si el pollo está entero, deshébralo 4 seg / ↺ Giro inverso / Vel 4 y reserva.',
                'Cuece champiñones, papa y caldo 14 min / 100 °C / Vel 1; añade ½ cdita de aceite de oliva y tritura 40 seg / Vel 5→10 progresivo. Sirve con el pollo y crutones integrales.'
            ]
        }
    },
    n21: {
        prepTime: '20 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 camote pequeño pelado en cubos',
            '1 zanahoria mediana pelada en rodajas',
            '1 huevo blanco',
            '1½ tazas de caldo claro desgrasado y ½ cucharadita de aceite de oliva'
        ],
        items: [
            { foodId: 'camote', qty: 1, unit: 'pza', label: 'camotes pequeños pelados', labelSing: 'camote pequeño pelado', shortLabel: 'camote', role: 'energia', step: 0.5, min: 0.5, max: 2 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahoria mediana pelada', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'huevo', qty: 1, unit: 'pza', label: 'huevos blancos', labelSing: 'huevo blanco', shortLabel: 'huevo', role: 'proteina', step: 1, min: 1, max: 2 },
            { foodId: 'caldo_pollo', qty: 1.5, unit: 'taza', label: 'caldo claro desgrasado', role: 'fijo' },
            { foodId: 'aceite_oliva', qty: 0.5, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 }
        ],
        steps: [
            'Cuece el camote y la zanahoria en el caldo claro durante 15 minutos hasta que estén muy suaves; licúa con ½ cucharadita de aceite de oliva hasta formar una crema aterciopelada.',
            'Aparte, cuece el huevo en agua hirviendo 9 minutos, pélalo y córtalo en mitades.',
            'Sirve la crema tibia con el huevo cocido al centro o a un lado.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Crema en el vaso y huevo cocido en el cestillo al mismo tiempo en un solo ciclo.',
            steps: [
                'Pon camote, zanahoria y caldo en el vaso; coloca el huevo en el cestillo y cuece 15 min / 100 °C / Vel 1.',
                'Retira el huevo con cuidado (pélalo en agua templada). Añade ½ cdita de aceite de oliva a las verduras y tritura 35 seg / Vel 5→10; sirve con el huevo.'
            ]
        }
    },

    // =========================================================================
    // RECETAS PLAN ACTUAL DE LA NUTRIÓLOGA (d25–d29, c1_21–c1_24, m26–m30, c2_21–c2_24, n22–n26)
    // =========================================================================
    d25: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de ejotes tiernos cocidos y picados',
            '2 claras de huevo',
            '3 cucharadas de queso cottage bajo en grasa',
            '1 tortilla de maíz tibia',
            '1 cucharadita de aceite de oliva y pizca mínima de sal'
        ],
        items: [
            { foodId: 'ejotes', qty: 0.5, unit: 'taza', label: 'ejotes tiernos cocidos', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'clara_huevo', qty: 2, unit: 'pza', label: 'claras de huevo', labelSing: 'clara de huevo', shortLabel: 'claras', role: 'proteina', step: 1, min: 2, max: 5 },
            { foodId: 'queso_cottage', qty: 3, unit: 'cda', label: 'queso cottage bajo en grasa', shortLabel: 'cottage', role: 'proteina', step: 1, min: 2, max: 6 },
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cuece los ejotes picados al vapor o en agua 8–10 minutos hasta que estén muy tiernos y escúrrelos bien.',
            'Saltea suavemente los ejotes con 1 cdita de aceite de oliva a fuego bajo, agrega las claras ligeramente batidas con pizca de sal y revuelve hasta cuajar sin dorar.',
            'Sirve acompañado del queso cottage frío o a temperatura ambiente y la tortilla de maíz tibia.'
        ],
        thermomix: {
            time: '12 min en TM6 (+ sartén)',
            summary: 'Ejotes al vapor en Varoma al punto perfecto mientras calientas tu tortilla.',
            steps: [
                'Coloca 400 ml de agua en el vaso y los ejotes picados en el Varoma; programa 10 min / Varoma / Vel 1.',
                'Cuaja las claras con los ejotes 2 min en sartén antiadherente a fuego bajo y sirve con cottage.'
            ]
        }
    },
    d26: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tortilla de maíz',
            '40 g de queso panela deslactosado',
            '2 claras de huevo',
            '1 cucharadita de aceite de oliva y pizca mínima de sal'
        ],
        items: [
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'panela', qty: 40, unit: 'g', label: 'queso panela deslactosado', shortLabel: 'panela', role: 'proteina', step: 20, min: 40, max: 80 },
            { foodId: 'clara_huevo', qty: 2, unit: 'pza', label: 'claras de huevo', labelSing: 'clara de huevo', shortLabel: 'claras', role: 'proteina', step: 1, min: 2, max: 5 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cuaja las claras en sartén antiadherente con 1 cdita de aceite de oliva a fuego bajo y una pizca mínima de sal.',
            'Calienta la tortilla de maíz en comal seco, coloca láminas de queso panela hasta entibiar y agrega las claras suaves.',
            'Dobla en quesadilla y sirve tibia.'
        ],
        thermomix: {
            time: '6 min en TM6 (+ comal)',
            summary: 'Claras batidas ligeras en 5 segundos para una textura súper esponjosa.',
            steps: [
                'Bate las claras con pizca de sal 5 seg / Vel 4 en el vaso limpio.',
                'Cuaja en sartén antiadherente a fuego bajo y arma la quesadilla con panela en el comal.'
            ]
        }
    },
    d27: {
        prepTime: '14 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 claras de huevo',
            '½ taza de setas frescas picadas',
            '40 g de queso panela deslactosado',
            '1 tortilla de maíz tibia',
            '1 cucharadita de aceite de oliva y pizca mínima de sal'
        ],
        items: [
            { foodId: 'clara_huevo', qty: 2, unit: 'pza', label: 'claras de huevo', labelSing: 'clara de huevo', shortLabel: 'claras', role: 'proteina', step: 1, min: 2, max: 5 },
            { foodId: 'setas', qty: 0.5, unit: 'taza', label: 'setas frescas bien cocidas', shortLabel: 'setas', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'panela', qty: 40, unit: 'g', label: 'queso panela deslactosado', shortLabel: 'panela', role: 'proteina', step: 20, min: 40, max: 80 },
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Limpia las setas con un paño húmedo, pícalas en tiras finas y cocínalas 5 minutos en sartén tapado con 1 cdita de aceite de oliva hasta que queden muy tiernas.',
            'Vierte las claras batidas con pizca de sal sobre las setas a fuego bajo, añade cubitos de queso panela y dobla en omelette suave.',
            'Acompaña con 1 tortilla de maíz tibia (sin pico de gallo ni chile).'
        ],
        thermomix: {
            time: '12 min en TM6 (+ sartén)',
            summary: 'Setas tiernas cocidas al vapor en Varoma para digestión más suave.',
            steps: [
                'Cuece las setas picadas en Varoma 8 min / Varoma / Vel 1 con 300 ml de agua en el vaso.',
                'Escurre y arma el omelette de claras y panela en sartén antiadherente a fuego bajo.'
            ]
        }
    },
    d28: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan integral suave tostado',
            '3 cucharadas de requesón deslactosado',
            '⅓ de aguacate Hass maduro',
            '½ taza de chayote pelado cocido en cubos',
            '½ taza de betabel pelado cocido en cubos'
        ],
        items: [
            { foodId: 'pan_integral', qty: 1, unit: 'rebanada', label: 'pan integral suave tostado', shortLabel: 'pan integral', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'requeson', qty: 3, unit: 'cda', label: 'requesón deslactosado', shortLabel: 'requesón', role: 'proteina', step: 1, min: 2, max: 6 },
            { foodId: 'aguacate', qty: 0.333, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', role: 'energia', step: 0.1667, min: 0.25, max: 0.5 },
            { foodId: 'chayote', qty: 0.5, unit: 'taza', label: 'chayote pelado cocido', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'betabel', qty: 0.5, unit: 'taza', label: 'betabel pelado cocido', role: 'volumen', step: 0.25, min: 0.25, max: 1 }
        ],
        steps: [
            'Cuece el betabel y el chayote pelados en cubitos hasta que estén muy suaves; escúrrelos y deja entibiar.',
            'Tuesta el pan integral, unta el requesón y coloca encima rebanadas de aguacate maduro.',
            'Sirve acompañado de la ensalada tibia de chayote y betabel (sin germen crudo).'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Betabel y chayote al vapor en Varoma sin perder nutrientes ni ensuciar ollas.',
            steps: [
                'Coloca 500 ml de agua en el vaso y el betabel + chayote en cubitos en el Varoma; programa 18 min / Varoma / Vel 1.',
                'Tuesta el pan y sirve con requesón, aguacate y la ensalada tibia.'
            ]
        }
    },
    d29: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '40 g de pechuga de pollo cocida y deshebrada',
            '½ taza de jitomate cocido, pelado, sin semillas y colado',
            '1 tortilla de maíz tibia',
            '1 cucharadita de aceite de oliva y pizca mínima de sal'
        ],
        items: [
            { foodId: 'pollo', qty: 40, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 40, max: 100 },
            { foodId: 'jitomate', qty: 0.5, unit: 'taza', label: 'jitomate cocido pelado sin semillas', shortLabel: 'jitomate', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Hierve el jitomate 5 minutos, retira la piel y semillas y licúalo con 2 cdas de agua hasta obtener una salsita tersa (sin chile, cebolla ni ajo).',
            'Calienta 1 cdita de aceite de oliva en sartén suave, vierte la salsita colada, integra el pollo deshebrado y cuece 3 minutos a fuego bajo.',
            'Sirve con 1 tortilla de maíz tibia.'
        ],
        thermomix: {
            time: '12 min en TM6',
            summary: 'Salsita tersa de jitomate cocido y pollo deshebrado en el mismo vaso.',
            steps: [
                'Tritura el jitomate pelado sin semillas con 2 cdas de agua 20 seg / Vel 7 y cocina 6 min / 100 °C / Vel 1 con el aceite.',
                'Agrega el pollo deshebrado y mezcla 2 min / 90 °C / ↺ Giro inverso / Vel cuchara.'
            ]
        }
    },
    c1_21: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 manzana pelada en gajos cocida o asada con canela',
            '10 almendras naturales (fileteadas o molidas en dieta estricta)'
        ],
        items: [
            { foodId: 'manzana', qty: 1, unit: 'pza', label: 'manzana pelada cocida', shortLabel: 'manzana', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'almendra', qty: 10, unit: 'pza', label: 'almendras naturales', shortLabel: 'almendras', role: 'energia', step: 2, min: 6, max: 14 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'canela molida', role: 'fijo' }
        ],
        steps: [
            'Pela la manzana, córtala en gajos y cuécela 6–8 minutos en un poco de agua con canela hasta ablandar.',
            'Sirve tibia acompañada de 10 almendras bien masticadas (en dieta estricta, pícalas finamente o úsalas fileteadas).'
        ],
        thermomix: {
            time: '8 min en TM6',
            summary: 'Gajos tiernos de manzana al vapor con canela y almendras picadas al instante.',
            steps: [
                'Pica las almendras 3 seg / Vel 5 si prefieres textura suave y reserva.',
                'Cuece los gajos de manzana con 4 cdas de agua y canela 7 min / 100 °C / ↺ Giro inverso / Vel cuchara.'
            ]
        }
    },
    c1_22: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de moras azules / arándanos frescos lavados',
            '3 cucharadas de queso cottage bajo en grasa',
            '7 mitades de nuez de Castilla'
        ],
        items: [
            { foodId: 'moras_azules', qty: 0.5, unit: 'taza', label: 'moras azules / arándanos frescos', shortLabel: 'arándanos', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'queso_cottage', qty: 3, unit: 'cda', label: 'queso cottage bajo en grasa', shortLabel: 'cottage', role: 'proteina', step: 1, min: 2, max: 6 },
            { foodId: 'nuez', qty: 7, unit: 'mitad', label: 'nuez de Castilla', shortLabel: 'nueces', role: 'energia', step: 2, min: 4, max: 10 }
        ],
        steps: [
            'Lava y escurre bien los arándanos/moras azules frescos.',
            'Coloca el queso cottage en un tazón, añade los arándanos y corona con las 7 mitades de nuez troceadas finamente.'
        ]
    },
    c1_23: {
        prepTime: '4 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '12 uvas sin semilla lavadas',
            '6 mitades de nuez de Castilla'
        ],
        items: [
            { foodId: 'uvas', qty: 12, unit: 'pza', label: 'uvas sin semilla', shortLabel: 'uvas', role: 'volumen', step: 3, min: 9, max: 18 },
            { foodId: 'nuez', qty: 6, unit: 'mitad', label: 'nuez de Castilla', shortLabel: 'nueces', role: 'energia', step: 2, min: 4, max: 10 }
        ],
        steps: [
            'Lava y desinfecta 12 uvas sin semilla (si sientes el colon sensible, córtalas por mitad).',
            'Acompáñalas siempre con las 6 mitades de nuez para moderar el índice glucémico (SOP).'
        ]
    },
    c1_24: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '3 cucharadas de avena en hojuelas tostada sin azúcar',
            '5 almendras naturales picadas',
            '½ manzana pelada cocida con canela'
        ],
        items: [
            { foodId: 'avena', qty: 3, unit: 'cda', label: 'avena tostada sin azúcar', shortLabel: 'avena tostada', role: 'energia', step: 1, min: 2, max: 5 },
            { foodId: 'almendra', qty: 5, unit: 'pza', label: 'almendras picadas', shortLabel: 'almendras', role: 'energia', step: 2, min: 4, max: 10 },
            { foodId: 'manzana', qty: 0.5, unit: 'pza', label: 'manzana pelada cocida', shortLabel: 'manzana', role: 'volumen', step: 0.5, min: 0.5, max: 1 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'canela molida', role: 'fijo' }
        ],
        steps: [
            'Tuesta ligeramente las 3 cdas de avena con canela y almendras picadas en sartén seco a fuego bajo 3–4 minutos hasta aromatizar (sin miel ni azúcar).',
            'Sirve esta granola casera apta para SOP sobre la ½ manzana pelada cocida y tibia.'
        ],
        thermomix: {
            time: '10 min en TM6',
            summary: 'Manzana tibia cocida en el vaso y almendras picadas en segundos.',
            steps: [
                'Trocea las almendras 3 seg / Vel 5 y reserva junto con la avena ligeramente tostada en sartén.',
                'Cuece la manzana pelada en cubos con 3 cdas de agua y canela 7 min / 100 °C / Vel 1; sirve con la granola casera.'
            ]
        }
    },
    m26: {
        prepTime: '18 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '50 g de pechuga de pollo sin piel',
            '2 zanahorias baby o medianas peladas cocidas',
            '½ taza de ejotes tiernos cocidos',
            '2 tortillas de maíz tibias',
            '⅓ de aguacate Hass maduro y pizca de sal'
        ],
        items: [
            { foodId: 'pollo', qty: 50, unit: 'g', label: 'pechuga de pollo asada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 50, max: 130 },
            { foodId: 'zanahoria', qty: 1, unit: 'pza', label: 'zanahorias peladas cocidas', labelSing: 'zanahoria pelada cocida', shortLabel: 'zanahoria', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'ejotes', qty: 0.5, unit: 'taza', label: 'ejotes tiernos cocidos', shortLabel: 'ejotes', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortillas', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'aguacate', qty: 0.333, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', role: 'energia', step: 0.1667, min: 0.25, max: 0.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cuece al vapor las zanahorias peladas y los ejotes 10–12 minutos hasta que queden muy tiernos.',
            'Asa la pechuga de pollo en sartén antiadherente tapado a fuego medio-bajo con pizca mínima de sal hasta que esté jugosa y bien cocida.',
            'Sirve con las verduras tibias, rebanadas de aguacate y 2 tortillas de maíz tibias.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Pechuga jugosa y verduras al vapor en Varoma en un solo paso sin grasa.',
            steps: [
                'Pon 500 ml de agua en el vaso; coloca zanahoria y ejotes en el recipiente Varoma y la pechuga sazonada en la bandeja superior.',
                'Cocina 18 min / Varoma / Vel 1 y sirve con aguacate y tortillas tibias.'
            ]
        }
    },
    m27: {
        prepTime: '20 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '60 g de carne molida magra de pavo',
            '½ taza de zanahoria pelada en cubitos',
            '½ taza de calabacita pelada sin semillas en cubitos',
            '2 tortillas de maíz tibias',
            '⅓ de aguacate Hass maduro y pizca mínima de sal'
        ],
        items: [
            { foodId: 'carne_pavo', qty: 60, unit: 'g', label: 'carne molida magra de pavo', shortLabel: 'pavo molido', role: 'proteina', step: 20, min: 60, max: 140 },
            { foodId: 'zanahoria', qty: 0.5, unit: 'taza', label: 'zanahoria en cubitos', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'calabacita', qty: 0.5, unit: 'taza', label: 'calabacita pelada en cubitos', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortillas', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'aguacate', qty: 0.333, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', role: 'energia', step: 0.1667, min: 0.25, max: 0.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cocina la carne molida de pavo en sartén antiadherente con 3 cdas de agua o caldo claro y pizca de sal, desmenuzando bien hasta que cambie de color.',
            'Agrega la zanahoria y la calabacita en cubitos pequeños, tapa y cuece a fuego bajo 10–12 minutos hasta que las verduras estén muy suaves.',
            'Sirve tibio con aguacate y 2 tortillas de maíz.'
        ],
        thermomix: {
            time: '16 min en TM6',
            summary: 'Picadillo suave de pavo con verduras en un solo vaso sin freír.',
            steps: [
                'Coloca el pavo molido, zanahoria, calabacita, 80 ml de agua y pizca de sal en el vaso.',
                'Cocina 15 min / 100 °C / ↺ Giro inverso / Vel cuchara y sirve con aguacate y tortillas.'
            ]
        }
    },
    m28: {
        prepTime: '16 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '50 g de pechuga de pollo en tiras',
            '⅓ taza de calabacita pelada en tiritas',
            '⅓ taza de chayote pelado en tiritas',
            '1 cucharadita de aceite de oliva',
            '2 tortillas de maíz tibias y pizca mínima de sal'
        ],
        items: [
            { foodId: 'pollo', qty: 50, unit: 'g', label: 'pechuga de pollo en tiras', shortLabel: 'pollo', role: 'proteina', step: 20, min: 50, max: 130 },
            { foodId: 'calabacita', qty: 0.5, unit: 'taza', label: 'calabacita pelada en tiras', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'chayote', qty: 0.5, unit: 'taza', label: 'chayote pelado en tiras', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortillas', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Corta la calabacita pelada sin semillas y el chayote en tiritas finas (tipo rajas suaves sin chile).',
            'Saltea suavemente en sartén tapado con 1 cdita de aceite de oliva y 2 cdas de agua durante 8 minutos.',
            'Añade las tiras de pechuga de pollo con pizca de sal y cuece 6 minutos más hasta que el pollo esté jugoso; sirve con 2 tortillas tibias.'
        ],
        thermomix: {
            time: '15 min en TM6',
            summary: 'Tiritas de pollo y verduras al vapor tiernas sin irritantes.',
            steps: [
                'Coloca 400 ml de agua en el vaso y acomoda tiritas de pollo, calabacita y chayote en el Varoma.',
                'Cocina 15 min / Varoma / Vel 1; rocía 1 cdita de aceite de oliva en crudo al servir con tortillas.'
            ]
        }
    },
    m29: {
        prepTime: '22 min',
        difficulty: 'Fácil',
        ingredients: [
            '50 g de bistec de res magra en tiras delgadas',
            '½ taza de jitomate cocido, pelado, sin semillas y colado',
            '1 taza de chayote pelado cocido',
            '1 taza de betabel pelado cocido',
            '2 tortillas de maíz y ⅓ de aguacate Hass'
        ],
        items: [
            { foodId: 'res_magra', qty: 50, unit: 'g', label: 'bistec de res magra', shortLabel: 'res magra', role: 'proteina', step: 20, min: 50, max: 120 },
            { foodId: 'jitomate', qty: 0.5, unit: 'taza', label: 'jitomate cocido colado', shortLabel: 'jitomate', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'chayote', qty: 1, unit: 'taza', label: 'chayote pelado cocido', role: 'volumen', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'betabel', qty: 1, unit: 'taza', label: 'betabel pelado cocido', role: 'volumen', step: 0.25, min: 0.5, max: 1.5 },
            { foodId: 'tortilla', qty: 2, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortillas', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'aguacate', qty: 0.333, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', role: 'energia', step: 0.1667, min: 0.25, max: 0.5 }
        ],
        steps: [
            'Hierve el jitomate, retira piel y semillas y licúalo con 3 cdas de agua (sin chile, ajo ni cebolla).',
            'Cocina las tiras de res magra en sartén antiadherente a fuego medio-bajo y vierte la salsa tersa de jitomate para cocer 6 minutos tapado.',
            'Acompaña con chayote y betabel cocidos al vapor, aguacate y 2 tortillas tibias (máximo 1 vez por semana; fuera de dieta estricta).'
        ],
        thermomix: {
            time: '20 min en TM6',
            summary: 'Salsa de tomate en el vaso y verduras en Varoma al mismo tiempo.',
            steps: [
                'Tritura el jitomate pelado con 150 ml de agua 20 seg / Vel 7; coloca chayote y betabel en Varoma y cocina 18 min / Varoma / Vel 1.',
                'Mezcla la salsa caliente con el bistec sellado en sartén y sirve con tortillas y aguacate.'
            ]
        }
    },
    m30: {
        prepTime: '18 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '80 g de filete de pescado blanco',
            '½ taza de arroz blanco cocido',
            '½ taza de betabel pelado cocido en cubos',
            '1 cucharadita de aceite de oliva y pizca mínima de sal'
        ],
        items: [
            { foodId: 'pescado', qty: 80, unit: 'g', label: 'filete de pescado blanco', shortLabel: 'pescado', role: 'proteina', step: 25, min: 80, max: 160 },
            { foodId: 'arroz', qty: 0.5, unit: 'taza_cocido', label: 'arroz blanco cocido', shortLabel: 'arroz', role: 'energia', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'betabel', qty: 0.5, unit: 'taza', label: 'betabel pelado cocido', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cuece el arroz blanco en agua sin grasa y el betabel pelado en cubitos hasta quedar tierno.',
            'Cocina el filete de pescado al vapor 8–10 minutos con pizca mínima de sal hasta que se desmenuce fácil.',
            'Sirve todo tibio y añade 1 cdita de aceite de oliva en crudo al final.'
        ],
        thermomix: {
            time: '18 min en TM6',
            summary: 'Arroz en cestillo, betabel en Varoma y pescado en bandeja superior en 1 solo ciclo.',
            steps: [
                'Pon 800 ml de agua en el vaso, arroz en el cestillo, betabel en el Varoma y pescado en la bandeja superior sobre papel húmedo.',
                'Programa 18 min / Varoma / Vel 1; rocía aceite de oliva al servir.'
            ]
        }
    },
    c2_21: {
        prepTime: '4 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 taza de melón chino maduro en cubos',
            '9 mitades de nuez de Castilla'
        ],
        items: [
            { foodId: 'melon', qty: 1, unit: 'taza', label: 'melón chino en cubos', shortLabel: 'melón', role: 'volumen', step: 0.25, min: 0.5, max: 1.25 },
            { foodId: 'nuez', qty: 9, unit: 'mitad', label: 'nuez de Castilla', shortLabel: 'nueces', role: 'energia', step: 2, min: 5, max: 12 }
        ],
        steps: [
            'Sirve 1 taza de melón maduro a temperatura ambiente (no helado) en cubos pequeños.',
            'Acompaña con las 9 mitades de nuez bien masticadas (o picadas finamente en dieta estricta).'
        ]
    },
    c2_22: {
        prepTime: '3 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ plátano tabasco maduro en rodajas',
            '9 mitades de nuez de Castilla'
        ],
        items: [
            { foodId: 'platano', qty: 0.5, unit: 'pza', label: 'plátano tabasco maduro', shortLabel: 'plátano', role: 'energia', step: 0.25, min: 0.5, max: 0.75 },
            { foodId: 'nuez', qty: 9, unit: 'mitad', label: 'nuez de Castilla', shortLabel: 'nueces', role: 'energia', step: 2, min: 5, max: 12 }
        ],
        steps: [
            'Rebana ½ plátano maduro (porción cuidada para SOP) y sírvelo con las 9 mitades de nuez troceadas.',
            'Combinar la fruta con la grasa saludable de la nuez mantiene estable tu energía toda la tarde.'
        ]
    },
    c2_23: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 manzana pelada en gajos',
            '1 pizca de canela molida',
            '6 mitades de nuez de Castilla picadas'
        ],
        items: [
            { foodId: 'manzana', qty: 1, unit: 'pza', label: 'manzana pelada asada', shortLabel: 'manzana', role: 'volumen', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'canela', qty: 1, unit: 'pizca', label: 'canela molida', role: 'fijo' },
            { foodId: 'nuez', qty: 6, unit: 'mitad', label: 'nuez de Castilla', shortLabel: 'nueces', role: 'energia', step: 2, min: 4, max: 10 }
        ],
        steps: [
            'Pela la manzana, córtala en gajos y ásala tapada en refractario (3 min en microondas o 8 min en olla con 3 cdas de agua y canela).',
            'Espolvorea las 6 mitades de nuez picadas por encima y disfruta tibia.'
        ],
        thermomix: {
            time: '8 min en TM6',
            summary: 'Manzana tibia con canela en el vaso y nuez troceada sin esfuerzo.',
            steps: [
                'Pica la nuez 2 seg / Vel 4 y reserva.',
                'Cuece los gajos de manzana con 3 cdas de agua y canela 7 min / 100 °C / ↺ Giro inverso / Vel cuchara.'
            ]
        }
    },
    c2_24: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pechuga de pavo natural baja en sodio',
            '2 cucharadas de queso cottage bajo en grasa',
            '2 cucharadas de aguacate maduro'
        ],
        items: [
            { foodId: 'jamon_pavo', qty: 2, unit: 'rebanada', label: 'pechuga de pavo natural baja en sodio', shortLabel: 'pavo', role: 'proteina', step: 1, min: 2, max: 4 },
            { foodId: 'queso_cottage', qty: 2, unit: 'cda', label: 'queso cottage bajo en grasa', shortLabel: 'cottage', role: 'proteina', step: 1, min: 2, max: 5 },
            { foodId: 'aguacate', qty: 2, unit: 'cda', label: 'aguacate maduro', shortLabel: 'aguacate', role: 'energia', step: 1, min: 1, max: 3 }
        ],
        steps: [
            'Extiende las 2 rebanadas de pechuga de pavo natural baja en sodio.',
            'Coloca 1 cda de queso cottage y 1 cda de aguacate en cada una, enrolla con cuidado y disfruta.'
        ]
    },
    n22: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de chayote pelado cocido en cubos',
            '3 cucharadas de queso cottage bajo en grasa',
            '⅓ de aguacate Hass maduro',
            '1 tortilla de maíz tibia y pizca mínima de sal'
        ],
        items: [
            { foodId: 'chayote', qty: 0.5, unit: 'taza', label: 'chayote pelado cocido', shortLabel: 'chayote', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'queso_cottage', qty: 3, unit: 'cda', label: 'queso cottage bajo en grasa', shortLabel: 'cottage', role: 'proteina', step: 1, min: 2, max: 6 },
            { foodId: 'aguacate', qty: 0.333, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', role: 'energia', step: 0.1667, min: 0.25, max: 0.5 },
            { foodId: 'tortilla', qty: 1, unit: 'pza', label: 'tortillas de maíz', labelSing: 'tortilla de maíz', shortLabel: 'tortilla', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cuece el chayote pelado en cubitos al vapor o en agua 8–10 minutos hasta que esté muy tierno.',
            'Sirve los chayotes tibios con el queso cottage, rebanadas de aguacate y 1 tortilla de maíz tibia.'
        ],
        thermomix: {
            time: '12 min en TM6',
            summary: 'Chayotes al vapor en Varoma súper tiernos para una cena ligera.',
            steps: [
                'Coloca 400 ml de agua en el vaso y los cubitos de chayote en el Varoma; programa 12 min / Varoma / Vel 1.',
                'Sirve tibios con queso cottage, aguacate y tortilla.'
            ]
        }
    },
    n23: {
        prepTime: '14 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '25 g de pechuga de pollo cocida y deshebrada',
            '1 tostada de maíz horneada (o tortilla tostada al comal)',
            '½ taza de setas frescas bien cocidas',
            '1 cucharada de aguacate maduro y pizca mínima de sal'
        ],
        items: [
            { foodId: 'pollo', qty: 25, unit: 'g', label: 'pechuga de pollo deshebrada', shortLabel: 'pollo', role: 'proteina', step: 20, min: 25, max: 90 },
            { foodId: 'tostadas_horneadas', qty: 1, unit: 'pza', label: 'tostadas horneadas', labelSing: 'tostada horneada', shortLabel: 'tostada', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'setas', qty: 0.5, unit: 'taza', label: 'setas frescas bien cocidas', shortLabel: 'setas', role: 'volumen', step: 0.25, min: 0.25, max: 1 },
            { foodId: 'aguacate', qty: 1, unit: 'cda', label: 'aguacate maduro', shortLabel: 'aguacate', role: 'energia', step: 1, min: 1, max: 3 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cocina las setas picadas 5 minutos en sartén antiadherente tapado con 2 cdas de agua (sin aceite) hasta ablandar.',
            'Unta la tostada horneada con el aguacate machacado, agrega el pollo deshebrado tibio y corona con las setas suaves.'
        ],
        thermomix: {
            time: '10 min en TM6',
            summary: 'Deshebra el pollo en 4 segundos y cuece las setas al vapor sin grasa.',
            steps: [
                'Si el pollo está en pieza cocida, deshebra 4 seg / ↺ Giro inverso / Vel 4 y reserva.',
                'Cuece las setas en Varoma 8 min / Varoma / Vel 1 con 300 ml de agua; arma tu tostada.'
            ]
        }
    },
    n24: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tostada de maíz horneada',
            '40 g de queso panela deslactosado',
            '⅓ de aguacate Hass maduro',
            '½ taza de chayote pelado cocido'
        ],
        items: [
            { foodId: 'tostadas_horneadas', qty: 1, unit: 'pza', label: 'tostadas horneadas', labelSing: 'tostada horneada', shortLabel: 'tostada', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'panela', qty: 40, unit: 'g', label: 'queso panela deslactosado', shortLabel: 'panela', role: 'proteina', step: 20, min: 40, max: 80 },
            { foodId: 'aguacate', qty: 0.333, unit: 'pza', label: 'aguacate Hass maduro', shortLabel: 'aguacate', role: 'energia', step: 0.1667, min: 0.25, max: 0.5 },
            { foodId: 'chayote', qty: 0.5, unit: 'taza', label: 'chayote pelado cocido', shortLabel: 'chayote', role: 'volumen', step: 0.25, min: 0.25, max: 1 }
        ],
        steps: [
            'Cuece el chayote pelado en cubitos 8–10 minutos hasta que quede tierno.',
            'Unta el aguacate sobre la tostada horneada, coloca láminas de queso panela y acompaña con el chayote tibio.'
        ],
        thermomix: {
            time: '10 min en TM6',
            summary: 'Chayote al vapor en Varoma mientras armas tu tostada.',
            steps: [
                'Pon 400 ml de agua en el vaso y el chayote pelado en el Varoma; programa 10 min / Varoma / Vel 1.',
                'Sirve el chayote tibio junto con tu tostada de aguacate y panela.'
            ]
        }
    },
    n25: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan integral suave tostado',
            '2 rebanadas de pechuga de pavo natural baja en sodio',
            '1 cucharada de aguacate maduro (o 1 cdita de mayonesa light)',
            '½ taza de calabacita pelada cocida en tiras (sin cebolla ni lechuga cruda)'
        ],
        items: [
            { foodId: 'pan_integral', qty: 1, unit: 'rebanada', label: 'pan integral suave tostado', shortLabel: 'pan integral', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'jamon_pavo', qty: 2, unit: 'rebanada', label: 'pechuga de pavo natural baja en sodio', shortLabel: 'pavo', role: 'proteina', step: 1, min: 2, max: 4 },
            { foodId: 'aguacate', qty: 1, unit: 'cda', label: 'aguacate maduro', shortLabel: 'aguacate', role: 'energia', step: 1, min: 1, max: 2 },
            { foodId: 'calabacita', qty: 0.5, unit: 'taza', label: 'calabacita pelada cocida en tiras', shortLabel: 'calabacita', role: 'volumen', step: 0.25, min: 0.25, max: 1 }
        ],
        steps: [
            'Tuesta ligeramente la rebanada de pan integral y pártela por la mitad para armar medio sándwich.',
            'Unta el aguacate maduro, coloca las 2 rebanadas de pechuga de pavo y acompaña con tiras de calabacita cocida al vapor.'
        ],
        thermomix: {
            time: '8 min en TM6',
            summary: 'Tiras tiernas de calabacita al vapor en Varoma para acompañar tu sándwich.',
            steps: [
                'Cuece la calabacita pelada en tiras en el Varoma 8 min / Varoma / Vel 1 con 300 ml de agua en el vaso.',
                'Arma el medio sándwich tostado con aguacate y pavo y sirve todo tibio.'
            ]
        }
    },
    n26: {
        prepTime: '16 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '⅓ taza de pasta blanca cocida (espagueti)',
            '20 g de carne molida magra de pavo (o pollo picado fino)',
            '20 g de queso panela rallado o en cubitos pequeños',
            '1 cucharadita de aceite de oliva y pizca mínima de sal'
        ],
        items: [
            { foodId: 'pasta', qty: 0.333, unit: 'taza_cocido', label: 'pasta cocida (espagueti)', shortLabel: 'pasta', role: 'energia', step: 0.25, min: 0.333, max: 1 },
            { foodId: 'carne_pavo', qty: 20, unit: 'g', label: 'pavo o pollo molido magro', shortLabel: 'pavo molido', role: 'proteina', step: 20, min: 20, max: 80 },
            { foodId: 'panela', qty: 20, unit: 'g', label: 'queso panela deslactosado', shortLabel: 'panela', role: 'proteina', step: 20, min: 20, max: 60 },
            { foodId: 'aceite_oliva', qty: 1, unit: 'cdita', label: 'aceite de oliva', role: 'energia', step: 0.5, min: 0.5, max: 1.5 },
            { foodId: 'sal', qty: 1, unit: 'pizca', label: 'sal mínima', role: 'fijo' }
        ],
        steps: [
            'Cuece el espagueti en agua con pizca mínima de sal hasta que quede suave y escúrrelo bien.',
            'Cocina aparte el pavo molido en sartén antiadherente con 2 cdas de agua hasta cocer completamente.',
            'Mezcla la pasta tibia con 1 cdita de aceite de oliva, el pavo molido y el queso panela desmenuzado.'
        ],
        thermomix: {
            time: '15 min en TM6',
            summary: 'Pasta suave en el vaso mientras el pavo molido se cuece al vapor en el cestillo.',
            steps: [
                'Hierve 700 ml de agua 6 min / 100 °C / Vel 1; añade la pasta y cuece 9 min / 100 °C / ↺ Giro inverso / Vel cuchara.',
                'Escurre la pasta y mezcla en caliente con el pavo cocido, 1 cdita de aceite de oliva y queso panela.'
            ]
        }
    }
};

window.RECETAS_DETALLE = RECETAS_DETALLE;
