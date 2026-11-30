/**
 * Plan de Carito — Recetario Detallado Paso a Paso (recetas.js)
 * Contiene ingredientes exactos, tiempo de preparación, dificultad y procedimiento paso a paso
 * para las 64 recetas de dieta blanda segura para colitis.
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
        steps: [
            'Pela la media manzana, retira el corazón y córtala en gajos pequeños. Hiérvela en una olla pequeña con 3 cucharadas de agua a fuego medio-bajo por 6–8 minutos hasta que esté muy suave.',
            'Mientras tanto, calienta agua en un pocillo para preparar tu té de manzanilla y deja reposar el sobre 3 minutos.',
            'Tuesta la rebanada de pan blanco en el tostador o comal seco hasta que quede doradita y crujiente.',
            'Bate los huevos en un tazón con una pizca mínima de sal. Viértelos en un sartén antiadherente a fuego bajo y mueve constantemente con espátula hasta que cuajen suaves y húmedos (sin dorarlos).',
            'Sirve todo tibio y mastica despacio.'
        ]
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
        steps: [
            'Pela la calabacita, pártela a lo largo, retira las semillas del centro con una cucharita y córtala en medias lunas.',
            'Cuece la calabacita al vapor (en vaporera o colador tapado sobre agua hirviendo) durante 6–8 minutos hasta que entre un tenedor con facilidad.',
            'Tuesta el pan blanco en tostador o comal seco y prepara tu té de hierbabuena tibio.',
            'En un sartén antiadherente seco a fuego medio-bajo, asa las rebanadas de queso panela 1–2 minutos por lado hasta que estén tibias y ligeramente doradas.',
            'Sirve el queso junto con la calabacita tibia (pizca mínima de sal) y el pan tostado.'
        ]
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
        steps: [
            'Saca el yogur del refrigerador 10 minutos antes para que no esté helado al comerlo.',
            'Pela la media manzana, quita el centro y córtala en cuadritos. Cuécela en olla pequeña con 3 cucharadas de agua y la rajita de canela por 7 minutos.',
            'Retira la canela y machaca la manzana con tenedor hasta formar una compota tibia y suave.',
            'Sirve el yogur en un bowl, agrega encima la compota tibia y acompaña con las galletas María enteras o troceadas.'
        ]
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
        steps: [
            'Coloca el huevo en una olla pequeña cubierto con agua. Al romper hervor, baja el fuego y cuece 8 minutos (huevo tibio-firme) o 10 minutos (duro).',
            'Pasa el huevo por agua templada para pelarlo fácilmente y córtalo en rodajas.',
            'Tuesta el pan blanco hasta que quede bien seco y crujiente. Si deseas, entibia 20 segundos la pechuga de pavo en el comal seco.',
            'Prepara el té de manzanilla y disfruta el desayuno tibio.'
        ]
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
        steps: [
            'Pon a hervir el agua en una olla pequeña junto con la rajita de canela.',
            'Agrega la avena, baja a fuego lento y cocina removiendo frecuentemente durante 6–8 minutos hasta que la avena esté muy blanda y cremosa (agrega un chorrito extra de agua si espesa demasiado).',
            'Mientras se cocina, machaca el medio plátano con un tenedor hasta hacerlo puré suave.',
            'Retira la canela, mezcla el puré de plátano con la avena tibia y sirve acompañado de té de manzanilla.'
        ]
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
        steps: [
            'Cuece los cubitos de chayote en agua hirviendo durante 8 minutos hasta que estén muy blandos; escúrrelos bien.',
            'Bate las claras (o huevo + claras) con una pizca mínima de sal y mezcla dentro el chayote cocido y la pechuga de pavo picada.',
            'Calienta el sartén antiadherente a fuego bajo, vierte la mezcla, tapa y deja cuajar suavemente 3–4 minutos. Dobla por la mitad sin dorar de más.',
            'Tuesta la rebanada de pan blanco y sirve todo tibio.'
        ]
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
        steps: [
            'Pela la media pera, retira semillas y corazón, y córtala en gajos. Cuécela al vapor o en olla con 3 cucharadas de agua durante 6–7 minutos hasta que quede tierna.',
            'Tuesta el pan blanco hasta que esté crujiente y tibio.',
            'Unta el requesón (a temperatura ambiente) sobre el pan tostado.',
            'Acompaña con la pera tibia y una taza de té de tila.'
        ]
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
        steps: [
            'Pela la calabacita, retira las semillas y córtala en tiritas finas. Cuécela al vapor 6 minutos hasta que quede suave.',
            'Calienta el pollo deshebrado en un sartén pequeño con 2 cucharadas de su propio caldo para que quede jugoso sin usar aceite.',
            'Calienta las tortillas de maíz en el comal hasta que estén flexibles y tibias.',
            'Rellena cada tortilla con el pollo jugoso y las tiritas de calabacita. Acompaña con té de hierbabuena.'
        ]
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
        steps: [
            'Limpia la flor de calabaza retirando el tallo, los sépalos verdes de la base y el pistilo del centro; enjuágala suavemente en un colador.',
            'Cuece la flor de calabaza al vapor (o en sartén tapado con 1 cucharada de agua) por 2–3 minutos hasta que se suavice.',
            'Calienta las tortillas en un comal seco a fuego bajo. Coloca el queso panela y la flor de calabaza en cada tortilla y dóblalas.',
            'Calienta 1–2 minutos por lado hasta que el queso panela se entibie y ablande. Sirve con té de manzanilla.'
        ]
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
        steps: [
            'Pela la pera, retira el centro y cuécela con 3 cucharadas de agua durante 7 minutos. Machácala con tenedor hasta obtener una papilla tibia.',
            'En un plato hondo, bate el huevo con la cucharada de agua tibia y una pizca suave de canela.',
            'Sumerge rápidamente la rebanada de pan blanco por ambos lados (que absorba sin deshacerse).',
            'Cocina en sartén antiadherente seco a fuego muy bajo, tapado, 2–3 minutos por lado hasta que cuaje bien y tome un dorado suave.',
            'Sirve el pan francés tibio cubierto con la papilla de pera.'
        ]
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
        steps: [
            'Si usas hojuelas, licúalas 10 segundos en seco para hacerla fina tipo papilla.',
            'Hierve el agua con la canela, añade la avena molida y cocina a fuego lento removiendo sin parar durante 5–6 minutos hasta obtener textura de papilla sedosa.',
            'Retira la canela e incorpora el plátano machacado muy fino mezclando hasta integrar.',
            'Tuesta el pan blanco hasta que quede crujiente y sírvelo aparte para alternar texturas.'
        ]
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
        steps: [
            'Pela completamente la manzana, quita el corazón y las semillas, y córtala en cubos pequeños.',
            'Colócala en una olla pequeña con el agua y la rajita de canela; tapa y cocina a fuego medio-bajo por 8–10 minutos hasta que esté muy blanda.',
            'Retira la canela y machaca con un tenedor (o deja en gajos muy tiernos si prefieres).',
            'Deja entibiar un par de minutos y consume despacio.'
        ]
    },
    c1_2: {
        prepTime: '5 min (+ refrigeración)',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 porción (½ taza) de gelatina de agua preparada (manzana o uva)',
            '4 galletas tipo María sencillas sin relleno'
        ],
        steps: [
            'Si preparas la gelatina desde sobre, disuélvela en agua caliente según instrucciones y refrigera con anticipación en recipientes individuales.',
            'Saca tu porción 10 minutos antes de comerla para que no esté demasiado fría al entrar al estómago.',
            'Acompaña la gelatina con las 4 galletas María masticando bien cada bocado.'
        ]
    },
    c1_3: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan blanco de caja',
            '2 láminas delgadas de queso panela (40 g)',
            '1 vaso de agua natural tibia'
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
        steps: [
            'Pela las zanahorias, corta los extremos y pártelas en bastones delgados.',
            'Cuécelas al vapor en vaporera o colador tapado durante 10–12 minutos hasta que queden muy suaves (deben partirse fácil con tenedor).',
            'Espolvorea una pizca mínima de sal y acompaña con una taza de té de hierbabuena tibio.'
        ]
    },
    c1_5: {
        prepTime: '3 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ plátano tabasco maduro (amarillo sin puntas verdes)',
            '3 galletas tipo María sencillas'
        ],
        steps: [
            'Pela el medio plátano, colócalo en un bowl pequeño y machácalo con un tenedor hasta que quede una pasta cremosa y sin grumos.',
            'Trocea las 3 galletas María encima o úsalas para tomar porciones pequeñas del puré.',
            'Come despacio a temperatura ambiente.'
        ]
    },
    c1_6: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 pera madura',
            '½ taza de agua',
            '1 trocito de canela en raja'
        ],
        steps: [
            'Pela la pera, pártela en cuartos y retira con cuidado el centro y las semillas.',
            'Colócala en una olla pequeña con el agua y la canela. Tapa y cuece a fuego medio-bajo por 8 minutos hasta que esté muy tierna.',
            'Retira la canela, sirve en un plato hondo con 1 cucharada de su agüita tibia y disfruta.'
        ]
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
        steps: [
            'Separa 3 cucharadas de agua fría en un vasito y disuelve ahí la maicena hasta que no queden grumos.',
            'Pon a hervir el resto del agua en una olla pequeña junto con la canela.',
            'Al hervir, baja el fuego y agrega la maicena disuelta en hilo fino sin dejar de mover con cuchara.',
            'Cocina 2–3 minutos moviendo suavemente hasta que espese ligero. Retira la canela y bebe tibio a sorbos lentos.'
        ]
    },
    c1_8: {
        prepTime: '12 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ chayote tierno (1 taza en cubitos)',
            '1 pizca mínima de sal',
            '3 hojitas de perejil fresco finamente picadas'
        ],
        steps: [
            'Pela el chayote bajo el chorro de agua, pártelo por la mitad y retira el corazón/semilla central.',
            'Córtalo en cubitos pequeños y hiérvelo (o cuece al vapor) durante 10–12 minutos hasta que quede completamente tierno.',
            'Escurre bien, agrega una pizca mínima de sal y las hojitas de perejil. Sirve tibio.'
        ]
    },
    c1_9: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '3 galletas suaves de avena sencillas (sin nueces, semillas ni chocolate)',
            '1 sobre de té de manzanilla',
            '1 taza de agua caliente'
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
        steps: [
            'Pela el camote y la manzana (sin semillas), y córtalos en cubitos del mismo tamaño para que se cuezan parejo.',
            'Cuécelos en una olla pequeña con el agua tapada durante 12–14 minutos hasta que ambos se deshagan al presionar con tenedor.',
            'Escurre reservando 2 cucharadas del agua de cocción y machaca (o licúa) hasta lograr una papilla sedosa y tibia.',
            'Agrega una pizquita de canela y sirve.'
        ]
    },
    c1_11: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tortilla de maíz',
            '2 láminas delgadas de queso panela (40 g)',
            '1 vaso de agua tibia'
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
        steps: [
            'Tuesta la rebanada de pan blanco hasta que esté bien dorada y crujiente.',
            'Machaca el medio plátano con la cucharadita de agua tibia hasta lograr textura de papilla untable.',
            'Unta sobre el pan tostado, agrega una pizquita de canela y disfruta despacio.'
        ]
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
        steps: [
            'Coloca la pechuga de pollo en una olla mediana con el agua, el perejil y un poco de sal. Lleva a hervor y retira toda la espuma/grasa superficial con espumadera.',
            'Baja a fuego medio-bajo y cocina 15 minutos. Saca la pechuga para deshebrarla en tiritas delgadas.',
            'Al mismo caldo desgrasado agrega el arroz enjuagado y la zanahoria; cocina tapado 10 minutos.',
            'Añade la calabacita y el pollo deshebrado; cocina 6–8 minutos más hasta que el arroz y verduras estén muy tiernos.',
            'Sirve en plato hondo tibio (no hirviendo).'
        ]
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
        steps: [
            'Corta la papa en cubos y hiérvela en una olla mediana con agua y una pizca de sal durante 15 minutos hasta que esté muy blanda.',
            'Mientras tanto, coloca el filete de pescado con sal mínima y perejil en una vaporera (o envuelto en papel aluminio en sartén tapado) junto con la zanahoria. Cuece al vapor 10–12 minutos hasta que el pescado esté blanco opaco.',
            'Escurre la papa guardando 3–4 cucharadas de su agua de cocción y machácala hasta obtener un puré cremoso sin leche ni mantequilla.',
            'Sirve el pescado al vapor con el puré tibio y las zanahorias.'
        ]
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
        steps: [
            'Pon a hervir el caldo desgrasado en una olla mediana. Agrega el fideo directo sin freír ni dorar en aceite y cuece 8 minutos hasta que esté muy blando.',
            'En los últimos 5 minutos añade los cubitos de calabacita a la sopa para que se ablanden.',
            'Aparte, calienta el sartén antiadherente a fuego medio-bajo con 2 gotas de aceite y asa las tiras de pechuga 3 minutos por lado hasta cocer por completo sin quemar.',
            'Sirve la sopa de fideo tibia acompañada de las tiras de pollo.'
        ]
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
        steps: [
            'Enjuaga el arroz hasta que el agua salga clara. Ponlo en una olla con el agua/caldo, pizca de sal y los cubitos de zanahoria.',
            'Cuando hierva, tapa y cocina a fuego mínimo 12 minutos. Agrega la calabacita encima, vuelve a tapar y cocina 5 minutos más hasta absorber el líquido.',
            'Retira del fuego y deja reposar tapado 3 minutos para que quede esponjoso y suave.',
            'Mezcla con los cubitos de pechuga tibia y rocía la media cucharadita de aceite de oliva en crudo al servir.'
        ]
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
        steps: [
            'Cuece la pasta en agua hirviendo con sal 2 minutos más de lo que indica el paquete para que quede muy blanda (no al dente); escúrrela bien y mézclala con unas gotas de aceite de oliva.',
            'Cuece la zanahoria en rodajas durante 12 minutos hasta que esté muy tierna y machácala con 2 cucharadas de agua tibia para hacer un puré suave.',
            'Cocina el filete de pescado en sartén antiadherente a fuego medio-bajo 3–4 minutos por lado con pizca de sal.',
            'Sirve el pescado con la pasta blanca y el puré tibio de zanahoria.'
        ]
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
        steps: [
            'Mezcla en un bowl la carne molida con el arroz cocido y una pizca de sal; forma 5 o 6 bolitas pequeñas y suaves.',
            'Pon a hervir el agua o caldo claro en una olla mediana con la zanahoria, el chayote y la ramita de perejil.',
            'Cuando el agua esté hirviendo suavemente, introduce con cuidado las albóndigas una por una.',
            'Tapa y cocina a fuego medio-bajo durante 18–20 minutos retirando cualquier espuma superior, hasta que las albóndigas y verduras estén completamente cocidas y tiernas.',
            'Sirve en plato hondo con su caldito claro.'
        ]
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
        steps: [
            'Corta el camote pelado en cubos y hiérvelo en olla mediana con agua por 15 minutos hasta que esté muy suave.',
            'Escurre el camote guardando 3 cucharadas de su agua de cocción y machácalo hasta lograr un puré cremoso y aterciopelado.',
            'Cuece la calabacita en medias lunas al vapor durante 6 minutos.',
            'Asa la pechuga en sartén antiadherente tapado a fuego medio-bajo (con 1 cucharada de agua si necesita humedad) 4 minutos por lado.',
            'Sirve la pechuga jugosa junto al puré de camote y calabacita.'
        ]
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
        steps: [
            'Cuece el arroz enjuagado con el agua/caldo, la zanahoria en cuadritos y pizca de sal durante 15 minutos a fuego bajo hasta que quede ligeramente caldoso y muy suave.',
            'Escurre perfectamente el atún en agua usando un colador y desmenúzalo con tenedor.',
            'Incorpora el atún al arroz caliente, mezcla suavemente y deja reposar tapado 2 minutos para que se entibie parejo.',
            'Termina con ½ cucharadita de aceite de oliva en crudo y sirve.'
        ]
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
        steps: [
            'Cuece los cubitos de papa y chayote al vapor (o hervidos) durante 12–14 minutos hasta que estén muy suaves; escurre y agrega pizca mínima de sal.',
            'Calienta la pechuga deshebrada en una olla pequeña con las 3 cucharadas de caldo para que esté tibia y jugosa.',
            'Calienta las tortillas de maíz en el comal seco hasta que queden suaves.',
            'Forma dos tacos generosos con el pollo y acompáñalos con los cubitos de papa y chayote.'
        ]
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
        steps: [
            'Extiende el papel aluminio y coloca al centro una cama con las láminas delgadas de papa (cortarlas muy finas asegura que se cuezan rápido).',
            'Acomoda encima el filete de pescado, las rodajas de calabacita, la ramita de perejil, una pizca mínima de sal y 1 cucharada de agua.',
            'Cierra el aluminio doblando bien las orillas como un sobrecito sellado.',
            'Colócalo en un sartén tapado a fuego medio-bajo durante 14–16 minutos hasta que el sobre se infle y la papa esté blanda.',
            'Abre con cuidado por el vapor y sirve tibio.'
        ]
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
        steps: [
            'Cuece la papa y la zanahoria en cubitos en agua hirviendo con pizca de sal durante 12–14 minutos hasta que estén muy suaves; escúrrelas y deja entibiar.',
            'Escurre perfectamente el atún en agua con un colador.',
            'En un bowl mezcla con delicadeza el atún, la papa, la zanahoria y la cucharadita de mayonesa ligera solo para humectar y dar cremosidad.',
            'Tuesta las rebanadas de pan blanco y sirve la ensalada suave sobre el pan o a un lado.'
        ]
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
        steps: [
            'Limpia la flor de calabaza (sin tallos ni pistilo) y cuécela al vapor 2–3 minutos hasta suavizar.',
            'Entibia el pollo deshebrado con 1 cucharada de caldo para que no esté seco.',
            'Calienta las tortillas en comal seco a fuego bajo; coloca queso panela, pollo deshebrado y la flor de calabaza, y dobla cada tortilla.',
            'Deja 1–2 minutos por lado hasta que el queso se ablande y sirve calientitas junto con una tacita de caldo ligero.'
        ]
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
        steps: [
            'Hierve los cubos de camote en agua durante 15 minutos hasta que estén completamente tiernos.',
            'Licúa o machaca el camote con las 3 cucharadas de caldo claro hasta lograr una papilla dulce, lisa y aterciopelada.',
            'Cuece al vapor el filete de pescado (con sal mínima y perejil) y la calabacita durante 10–12 minutos.',
            'Sirve la cama de papilla de camote en un plato extendido y coloca encima el pescado tierno.'
        ]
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
        steps: [
            'Pon a hervir el caldo desgrasado en una olla mediana junto con los cubitos de chayote durante 6 minutos.',
            'Añade el fideo directo (sin freír en aceite) y cuece 8 minutos a fuego medio hasta que quede muy blando.',
            'En los últimos 3 minutos agrega las tiritas de pollo y la flor de calabaza limpia.',
            'Verifica la sal suave y sirve la sopa caldosita y tibia.'
        ]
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
        steps: [
            'Limpia la flor de calabaza y saltea suavemente en sartén antiadherente con 2 gotas de aceite y 1 cucharada de agua durante 2 minutos hasta que se ablande.',
            'Agrega el atún bien escurrido al sartén solo 1 minuto para que tome calor y se mezcle con la flor.',
            'Calienta las tortillas de maíz en el comal seco, rellénalas con el atún y flor de calabaza, y dóblalas como quesadillas.',
            'Sirve tibias acompañadas de ½ taza de arroz blanco.'
        ]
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
        steps: [
            'Pela la manzana, córtala por la mitad y retira el corazón y semillas con una cucharita.',
            'Colócala en un refractario pequeño apto para microondas con las 2 cucharadas de agua y la canela. Tapa con un plato o papel encerado.',
            'Cocina en microondas 3 minutos (o en olla tapada 8 minutos) hasta que quede muy blanda al pincharla.',
            'Deja entibiar 2 minutos y disfruta a cucharadas.'
        ]
    },
    c2_3: {
        prepTime: '3 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ taza de yogur natural deslactosado sin azúcar',
            '3 galletas tipo María sencillas'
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
        steps: [
            'Pela la papa, córtala en cubos pequeños y hiérvela en agua durante 12–14 minutos hasta que esté completamente suave.',
            'Escurre reservando un poco del agua de cocción.',
            'Machaca con tenedor o machacador agregando el agua tibia poco a poco hasta dejar un puré ligero y suave con pizca mínima de sal.'
        ]
    },
    c2_5: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ camote mediano pelado',
            '2 cucharadas de agua tibia de cocción',
            '1 pizca suave de canela'
        ],
        steps: [
            'Pela el camote, pártelo en cubitos y hiérvelo 12–14 minutos hasta que esté muy blando.',
            'Escurre y machaca finamente con 2 cucharadas de su agua tibia hasta lograr un puré cremoso.',
            'Agrega una pizca suave de canela y disfruta tibio.'
        ]
    },
    c2_6: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '2 rebanadas de pechuga de pavo natural baja en sodio',
            '4 galletas saladas sencillas sin mantequilla',
            '1 sobre de té de tila y 1 taza de agua'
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
        steps: [
            'Pela la media pera, quita semillas y córtala en cubitos pequeños. Cuécela 6 minutos con 3 cucharadas de agua hasta que quede tierna y deja enfriar a temperatura ambiente.',
            'Saca la gelatina unos minutos antes para que no esté helada y sirve encima los cubitos suaves de pera.'
        ]
    },
    c2_9: {
        prepTime: '10 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '3 galletas suaves de avena sencillas',
            '½ pera madura pelada',
            '1 sobre de té de manzanilla y pizca de canela'
        ],
        steps: [
            'Pela la media pera, quita el centro y cuécela en olla pequeña con 3 cucharadas de agua por 7 minutos.',
            'Machaca la pera con un tenedor hasta lograr una papilla tibia con un toque de canela.',
            'Sirve junto con las 3 galletas de avena y una taza de té de manzanilla.'
        ]
    },
    c2_10: {
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '½ camote pelado en cubos',
            '1 rebanada de pan blanco de caja',
            '2 cucharadas de agua tibia y pizca de canela'
        ],
        steps: [
            'Hierve el camote en cubitos durante 12–14 minutos hasta que se deshaga con facilidad.',
            'Machaca muy fino (o licúa) con 2 cucharadas de su agua de cocción y una pizca de canela hasta lograr textura de papilla caliente.',
            'Tuesta la rebanada de pan blanco hasta que esté crujiente y acompaña la papilla.'
        ]
    },
    c2_11: {
        prepTime: '8 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 tortilla de maíz',
            '½ taza de flor de calabaza limpia',
            '1 pizca mínima de sal'
        ],
        steps: [
            'Limpia la flor de calabaza (sin tallo ni pistilo) y cuécela al vapor 2–3 minutos con una pizca mínima de sal.',
            'Calienta la tortilla de maíz en un comal seco a fuego bajo.',
            'Coloca la flor de calabaza tibia al centro, dobla la tortilla y calienta 30 segundos más.'
        ]
    },
    c2_12: {
        prepTime: '5 min',
        difficulty: 'Muy fácil',
        ingredients: [
            '1 rebanada de pan blanco de caja',
            '2 rebanadas delgadas de queso panela (40 g)',
            '1 sobre de té de hierbabuena y 1 taza de agua'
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
        steps: [
            'Pon a hervir el caldo desgrasado con la zanahoria en cubitos y el arroz blanco enjuagado.',
            'Tapa y cocina a fuego bajo durante 15–17 minutos hasta que el arroz esté muy blando y la sopa quede caldosa.',
            'Incorpora el pollo deshebrado en los últimos 3 minutos para que tome calor.',
            'Sirve tibia en tazón hondo.'
        ]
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
        steps: [
            'Hierve la papa en cubos durante 13–14 minutos hasta que quede muy blanda; machácala con 2 cucharadas de su agua de cocción y una pizca de sal.',
            'En otra olla pequeña, cuece el huevo en agua hirviendo durante 9 minutos, pélalo bajo agua tibia y córtalo en cuartos.',
            'Cuece la calabacita en medias lunas al vapor durante 6 minutos.',
            'Sirve todo tibio para una cena ligera y completa.'
        ]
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
        steps: [
            'Hierve la zanahoria y la papa en el caldo de pollo desgrasado durante 15 minutos hasta que estén completamente suaves.',
            'Deja entibiar 2 minutos y licúa todo perfectamente hasta obtener una crema lisa y aterciopelada (sin crema ni leche).',
            'Regresa a la olla 2 minutos para calentar suave y rectifica con pizca mínima de sal.',
            'Tuesta el pan blanco, córtalo en cuadritos (crutones caseros) y agrégalos justo al servir.'
        ]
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
        steps: [
            'Corta la calabacita y el chayote en cubos y hiérvelos en el caldo desgrasado durante 12–14 minutos hasta que estén muy blandos.',
            'Licúa todo hasta obtener una crema verde suave y uniforme (si queda espesa, añade un chorrito de agua tibia).',
            'Calienta 2 minutos a fuego bajo y sirve en plato hondo con los cuadritos de pan tostado encima.'
        ]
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
        steps: [
            'Pon a hervir el caldo desgrasado con los cuadritos de zanahoria durante 5 minutos.',
            'Agrega la pasta pequeña (sin freír) y cuece 8 minutos hasta que quede muy tierna.',
            'Bate ligeramente el huevo en un vaso. Con la sopa en hervor muy suave, vierte el huevo en hilo fino mientras mueves en círculos con tenedor para que cuaje en hilos suaves.',
            'Cocina 1 minuto más, apaga y sirve tibia.'
        ]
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
        steps: [
            'Cuece el filete de pescado al vapor durante 8–10 minutos con una pizca mínima de sal hasta que se desmenuce con facilidad.',
            'Calienta el arroz blanco con un chorrito de agua o caldo claro para que quede caldosito y suave.',
            'Desmenuza el pescado sobre el arroz tibio, rocía ½ cucharadita de aceite de oliva y acompaña con té de tila.'
        ]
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
        steps: [
            'Hierve la papa en cubitos durante 13 minutos y machácala con 2 cucharadas de agua tibia de cocción y pizca mínima de sal.',
            'Tuesta las 2 rebanadas de pan blanco hasta que estén crujientes.',
            'Escurre muy bien el atún y repártelo sobre las tostaditas de pan.',
            'Sirve acompañado del puré tibio y té de manzanilla.'
        ]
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
        steps: [
            'Limpia la flor de calabaza retirando tallos y pistilo; cuécela al vapor 2–3 minutos con una pizca mínima de sal.',
            'Calienta las tortillas de maíz en un comal seco a fuego bajo.',
            'Coloca las láminas de queso panela y la flor de calabaza tibia dentro de cada tortilla, dóblalas y calienta 1–2 minutos por lado hasta que el queso ablande.',
            'Sirve calientitas con una taza de té de tila.'
        ]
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
        steps: [
            'Hierve la papa y la zanahoria en el caldo de pollo desgrasado durante 15 minutos hasta que estén completamente suaves.',
            'Licúa las verduras con el caldo (y si deseas textura de papilla 100% lisa, licúa también la mitad del pollo) hasta lograr una consistencia espesa y aterciopelada.',
            'Regresa a la olla 2 minutos, mezcla el resto del pollo deshebrado fino y sirve en plato hondo con cuadritos de pan tostado encima.'
        ]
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
        steps: [
            'Hierve el camote en cubitos durante 14 minutos y machácalo con 2 cucharadas de su agua de cocción y una pizca de canela hasta hacer papilla tibia.',
            'Cuece el huevo en agua hirviendo 9 minutos, pélalo y pártelo por la mitad.',
            'Cuece la calabacita en medias lunas al vapor durante 6 minutos.',
            'Sirve la papilla dulce de camote junto con el huevo cocido y la calabacita.'
        ]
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
        steps: [
            'Limpia y cuece al vapor la flor de calabaza durante 2–3 minutos con una pizca mínima de sal.',
            'Coloca una tortilla en el comal seco a fuego bajo; pon encima el queso panela, la pechuga de pavo y la flor de calabaza tibia, y cubre con la segunda tortilla.',
            'Calienta 1–2 minutos por lado presionando suavemente con espátula hasta que el queso se suavice.',
            'Corta en cuartos y disfruta tibia con té de hierbabuena.'
        ]
    }
};

window.RECETAS_DETALLE = RECETAS_DETALLE;
