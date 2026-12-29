/**
 * Plan de Carito — Módulo de Plan de Comidas (plan-comidas.js)
 * Contiene el menú rotativo en dos etapas:
 * - Dieta Blanda (Semanas 1–2: 14 días, 64 recetas suaves)
 * - Transición a Dieta Regular (Semanas 3–4: 14 días, +46 recetas progresivas incl. hot cakes y Thermomix TM6, 110 en total)
 * Incluye catálogo filtrable (con 88 recetas con guía Thermomix TM6), Mi Alacena, lista del súper (1 o 2 semanas) y utensilios.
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

    // Catálogo ampliado con los gustos y texturas favoritas de Carito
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
                fallbackId: 'd5'
            },
            {
                id: 'd4',
                title: 'Tostadas tibias de pechuga de pavo y huevo',
                desc: '1 huevo cocido (duro o tibio), 2 rebanadas de pechuga de pavo natural baja en sodio, 1 pan tostado y taza de té de manzanilla.',
                tip: 'Proteína magra de muy fácil digestión y cero grasa.',
                utensils: ['Olla pequeña', 'Tostador o comal', 'Pocillo para té'],
                hasDairy: false
            },
            {
                id: 'd5',
                title: 'Avena tibia en agua con plátano y canela',
                desc: '½ taza de avena bien cocida en agua con una rajita de canela, ½ plátano maduro machacado y té de manzanilla.',
                tip: 'La fibra soluble de la avena bien cocida forma una capa protectora en el intestino.',
                utensils: ['Olla pequeña', 'Machacador o tenedor', 'Pocillo para té'],
                hasDairy: false
            },
            {
                id: 'd6',
                title: 'Omelette suave de claras con chayote y pavo',
                desc: '3 claras (o 1 huevo + 2 claras) cuajadas en sartén antiadherente con cubitos de chayote cocido y 1 rebanada de pechuga de pavo + 1 pan tostado.',
                tip: 'El chayote es de las verduras más suaves y prácticamente no produce gases.',
                utensils: ['Sartén antiadherente', 'Olla pequeña', 'Pelador', 'Tostador o comal'],
                hasDairy: false
            },
            {
                id: 'd7',
                title: 'Pan tostado con requesón y pera al vapor',
                desc: '2 rebanadas de pan blanco tostado untadas con requesón o cottage deslactosado, ½ pera pelada cocida al vapor y té de tila.',
                tip: 'Desayuno suave con toque dulce natural y proteína ligera.',
                utensils: ['Tostador o comal', 'Vaporera o colador', 'Pelador'],
                hasDairy: true,
                fallbackId: 'd6'
            },
            {
                id: 'd8',
                title: 'Taquitos suaves de maíz con pollo y calabacita',
                desc: '2 tortillas de maíz tibias al comal rellenas de pollo deshebrado jugoso y tiritas de calabacita al vapor (sin grasa) + té de hierbabuena.',
                tip: 'Si extrañas los desayunos salados, la tortilla de maíz tibia se tolera muy bien.',
                utensils: ['Tostador o comal', 'Vaporera o colador', 'Olla mediana'],
                hasDairy: false
            },
            {
                id: 'd9',
                title: 'Quesadillas al comal de panela con flor de calabaza',
                desc: '2 tortillas de maíz tibias con rebanadas de queso panela suave y flor de calabaza limpia cocida al vapor (sin grasa ni aceite) + té de manzanilla.',
                tip: 'La flor de calabaza es súper tierna, digestiva y aporta sabor tradicional mexicano.',
                utensils: ['Tostador o comal', 'Vaporera o colador', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                fallbackId: 'd8'
            },
            {
                id: 'd10',
                title: 'Pan francés suave con canela y papilla de pera',
                desc: '1 rebanada de pan blanco remojada en huevo batido con canela, cocida en sartén antiadherente sin grasa, acompañada de papilla tibia de pera cocida.',
                tip: 'El huevo cocido en el pan aporta proteína en una textura ultra esponjosa.',
                utensils: ['Sartén antiadherente', 'Olla pequeña', 'Pelador', 'Machacador o tenedor'],
                hasDairy: false
            },
            {
                id: 'd11',
                title: 'Papilla reconfortante de avena con plátano y pan tostado',
                desc: 'Papilla suave y calientita de avena molida hervida en agua con canela y plátano maduro machacado, con 1 rebanada de pan blanco tostado crujiente.',
                tip: 'Textura aterciopelada de papilla que descansa el estómago por completo.',
                utensils: ['Olla pequeña', 'Tostador o comal', 'Machacador o tenedor'],
                hasDairy: false
            },
            {
                id: 'd12',
                title: 'Sándwich tibio de queso panela asado y flor de calabaza',
                desc: '2 rebanadas de pan blanco tostado con láminas de queso panela pasadas por el comal y flores de calabaza al vapor + té de hierbabuena.',
                tip: 'Sándwich calientito y crujiente sin embutidos ni grasa añadida.',
                utensils: ['Tostador o comal', 'Vaporera o colador'],
                hasDairy: true,
                fallbackId: 'd4'
            },
            {
                id: 'd13',
                title: 'Tostada integral con aguacate suave y huevo pochado',
                desc: '1 rebanada de pan integral suave bien tostado con ¼ de aguacate maduro machacado, 1 huevo pochado o tibio y té de manzanilla.',
                tip: 'Grasas buenas del aguacate y pan integral suave para iniciar la transición.',
                utensils: ['Tostador o comal', 'Olla pequeña', 'Machacador o tenedor'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Pan integral suave', 'Aguacate'],
                fallbackId: 'd1'
            },
            {
                id: 'd14',
                title: 'Omelette tierno de espinaca, champiñones y queso panela',
                desc: '2 huevos batidos cuajados a fuego bajo con espinaca baby cocida, champiñones salteados sin aceite y queso panela + 1 tortilla de maíz tibia.',
                tip: 'Cocinar bien los champiñones y la espinaca suaviza su fibra para digerirlos sin gases.',
                utensils: ['Sartén antiadherente', 'Tostador o comal', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Espinaca cocida', 'Champiñones'],
                fallbackId: 'd6'
            },
            {
                id: 'd15',
                title: 'Hot cakes caseros de avena, plátano y toque de miel',
                desc: '2 hot cakes esponjosos hechos con harina de avena, plátano maduro, 1 huevo y canela, dorados en sartén antiadherente con 1 cdita de miel natural.',
                tip: 'Desayuno reconfortante con dulzor natural y avena cocida en textura tierna.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente'],
                hasDairy: false,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Miel natural', 'Avena en plancha'],
                fallbackId: 'd5'
            },
            {
                id: 'd16',
                title: 'Huevos a la mexicana suaves (jitomate pelado sin semillas)',
                desc: '2 huevos revueltos con jitomate cocido pelado y sin semillas, pizca de cilantro tierno (sin chile ni cebolla cruda) y 2 tortillas de maíz.',
                tip: 'Retirar piel y semillas del jitomate evita la acidez y permite volver a sabores mexicanos.',
                utensils: ['Sartén antiadherente', 'Olla pequeña', 'Tostador o comal'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Jitomate cocido sin semillas', 'Cilantro'],
                fallbackId: 'd1'
            },
            {
                id: 'd17',
                title: 'Bowl de papaya fresca con yogur deslactosado y avena',
                desc: '1 taza de papaya madura en cubos suaves con ½ taza de yogur natural deslactosado, 2 cdas de avena cocida o remojada y ½ cdita de miel.',
                tip: 'La papaya aporta papaína, una enzima natural que facilita la digestión matutina.',
                utensils: ['Bowl y cuchara', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Papaya fresca'],
                fallbackId: 'd5'
            },
            {
                id: 'd18',
                title: 'Quesadillas de queso Oaxaca ligero con champiñones y epazote',
                desc: '2 tortillas de maíz tibias al comal con queso Oaxaca ligero deshebrado y champiñones bien cocidos aromatizados con hojitas suaves.',
                tip: 'Introduce el queso Oaxaca poco a poco y en porción moderada junto a verduras tiernas.',
                utensils: ['Tostador o comal', 'Sartén antiadherente', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Queso Oaxaca ligero', 'Champiñones', 'Epazote'],
                fallbackId: 'd8'
            },
            {
                id: 'd19',
                title: 'Hot cakes de harina de avena con moras azules y compota tibia',
                desc: '2 hot cakes esponjosos de harina de avena con bebida de avena y polvo para hornear, con moras azules suaves integradas y 1 cdita de miel de maple pura.',
                tip: 'Las moras azules cocidas dentro del hot cake quedan blanditas y ricas en antioxidantes sin irritar.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente'],
                hasDairy: false,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Harina de avena', 'Moras azules', 'Miel de maple pura'],
                fallbackId: 'd5'
            },
            {
                id: 'd20',
                title: 'Hot cakes de harina de avena con fresas, yogur deslactosado y maple',
                desc: '2 hot cakes tibios de harina de avena con vainilla, coronados con ¼ taza de yogur natural deslactosado, 4 fresas maduras picadas y 1 cdita de miel de maple.',
                tip: 'El yogur deslactosado a temperatura ambiente hace una crema suave ideal como topping.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente'],
                hasDairy: true,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Harina de avena', 'Fresas frescas', 'Miel de maple pura'],
                fallbackId: 'd5'
            },
            {
                id: 'd21',
                title: 'Hot cakes de harina de avena con plátano a la plancha y crema de cacahuate',
                desc: '2 hot cakes de harina de avena acompañados de rodajas de plátano maduro entibiadas en el sartén con canela y 1 cdita rasa de crema de cacahuate lisa.',
                tip: 'Energía sostenida y grasa saludable en porción suave que sustituye mantequilla y jarabes pesados.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente'],
                hasDairy: false,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Harina de avena', 'Crema de cacahuate', 'Plátano a la plancha'],
                fallbackId: 'd5'
            },
            {
                id: 'd22',
                title: 'Hot cakes de harina de avena con compota de manzana y requesón cremoso',
                desc: '2 hot cakes de harina de avena servidos con compota tibia de manzana pelada con canela y 2 cdas de requesón deslactosado batido.',
                tip: 'Combina la fibra soluble protectora de la manzana cocida con proteína ligera del requesón.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente', 'Pelador'],
                hasDairy: true,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Harina de avena', 'Topping cremoso de requesón'],
                fallbackId: 'd10'
            },
            {
                id: 'd23',
                title: 'Bowl tibio de avena cremosa con moras azules y crema de cacahuate',
                desc: '½ taza de avena cocida en bebida de avena hasta quedar cremosa, con moras azules tibias, canela y 1 cdita rasa de crema de cacahuate lisa.',
                tip: 'Desayuno de un solo vaso en Thermomix TM6: textura cremosa con fibra soluble y antioxidantes.',
                utensils: ['Thermomix TM6 (o olla pequeña)'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Moras azules', 'Crema de cacahuate', 'Bebida de avena'],
                fallbackId: 'd5'
            },
            {
                id: 'd24',
                title: 'Crepas suaves de harina de avena con plátano, yogur y maple',
                desc: '2 crepas delgadas de harina de avena con huevo y bebida de avena, rellenas de plátano tibio con ¼ taza de yogur deslactosado y ½ cdita de maple.',
                tip: 'La mezcla ligera de la TM6 deja crepas flexibles y fáciles de masticar y digerir.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente'],
                hasDairy: true,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Harina de avena', 'Miel de maple pura'],
                fallbackId: 'd10'
            },
            {
                id: 'd25',
                title: 'Claras revueltas con ejotes tiernos y queso cottage',
                desc: '2 claras suaves con ½ taza de ejotes cocidos en 1 cdita de aceite de oliva, acompañadas de 3 cdas de queso cottage bajo en grasa y 1 tortilla de maíz.',
                tip: 'Alta en proteína y muy baja en grasa; ideal para recomposición y sin irritantes de gastritis.',
                utensils: ['Thermomix TM6 (o vaporera)', 'Sartén antiadherente', 'Tostador o comal'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'd6'
            },
            {
                id: 'd26',
                title: 'Quesadilla de panela con claras al comal',
                desc: '1 tortilla de maíz tibia con 40 g de queso panela deslactosado y 2 claras suaves cuajadas en 1 cdita de aceite de oliva.',
                tip: 'Desayuno rápido de la nutrióloga, ligero y muy gentil con el estómago.',
                utensils: ['Tostador o comal', 'Sartén antiadherente'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'd8'
            },
            {
                id: 'd27',
                title: 'Omelette de claras con setas y queso panela',
                desc: '2 claras batidas con ½ taza de setas frescas bien cocidas y 40 g de queso panela deslactosado, con 1 tortilla de maíz tibia (sin pico de gallo).',
                tip: 'Cocinar bien las setas las vuelve tiernas y fáciles de digerir.',
                utensils: ['Thermomix TM6 (o vaporera)', 'Sartén antiadherente', 'Tostador o comal'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'd6'
            },
            {
                id: 'd28',
                title: 'Pan integral tostado con requesón, aguacate y ensalada tibia de chayote y betabel',
                desc: '1 rebanada de pan integral tostado con 3 cdas de requesón y ⅓ de aguacate, acompañada de ensalada tibia de chayote y betabel cocidos.',
                tip: 'Sin germen crudo; recuerda que el betabel puede teñir de rojo orina o heces sin ser sangre.',
                utensils: ['Thermomix TM6 (o vaporera)', 'Tostador o comal', 'Pelador'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'd6'
            },
            {
                id: 'd29',
                title: 'Pollo deshebrado en salsita tersa de jitomate cocido con tortilla',
                desc: '40 g de pechuga deshebrada en ½ taza de salsita colada de jitomate cocido pelado sin semillas (sin chile ni cebolla) con 1 tortilla de maíz.',
                tip: 'Versión suave y sin res del desayuno de la nutrióloga (pausada en dieta estricta).',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                strictFallbackId: 'd26',
                fallbackId: 'd8'
            }
        ],
        colacion1: [
            {
                id: 'c1_1',
                title: 'Compota casera de manzana tibia',
                desc: '1 manzana pelada y hervida en un poco de agua con canela hasta quedar suave (machacada con tenedor o en gajos blandos).',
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
                utensils: ['Tostador o comal', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                fallbackId: 'c1_1'
            },
            {
                id: 'c1_4',
                title: 'Bastones de zanahoria bien cocida',
                desc: '1 taza de zanahoria pelada cocida al vapor (muy suave) con una pizca mínima de sal y té de hierbabuena.',
                tip: 'La zanahoria cocida es excelente reguladora intestinal.',
                utensils: ['Vaporera o colador', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false
            },
            {
                id: 'c1_5',
                title: 'Plátano maduro machacado con galletas María',
                desc: '½ plátano tabasco maduro (amarillo, sin partes verdes) machacado con tenedor y 3 galletas María troceadas.',
                tip: 'Aporta potasio suave y energía rápida; ideal incluso en días sensibles.',
                utensils: ['Machacador o tenedor', 'Bowl y cuchara'],
                hasDairy: false
            },
            {
                id: 'c1_6',
                title: 'Pera pelada al vapor con toque de canela',
                desc: '1 pera madura sin cáscara ni centro, cocida 8 minutos en un poco de agua con una rajita de canela hasta ablandar.',
                tip: 'Varía el sabor frente a la manzana manteniendo una digestión muy amable.',
                utensils: ['Olla pequeña', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'c1_7',
                title: 'Atole ligero de maicena en agua',
                desc: '1 taza tibia preparada con 1 cucharada de fécula de maíz (maicena) disuelta en agua y hervida con canela (sin leche).',
                tip: 'Bebida reconfortante que calma retortijones y brinda saciedad sin inflamar.',
                utensils: ['Olla pequeña', 'Cuchara de madera o batidor'],
                hasDairy: false
            },
            {
                id: 'c1_8',
                title: 'Cubitos de chayote tibio con perejil',
                desc: '1 taza de chayote pelado sin corazón, cocido hasta quedar muy tierno, con pizca mínima de sal y hojitas de perejil fresco.',
                tip: 'Altísimo contenido de agua suave, refrescante y cero irritante.',
                utensils: ['Olla pequeña', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false
            },
            {
                id: 'c1_9',
                title: 'Galletas de avena con té de manzanilla',
                desc: '3 galletas suaves de avena sencillas (sin nueces ni chispas de chocolate) acompañadas de una taza tibia de té de manzanilla.',
                tip: 'La avena es rica en betaglucanos, fibra soluble que desinflama y calma el colon.',
                utensils: ['Pocillo o tetera'],
                hasDairy: false
            },
            {
                id: 'c1_10',
                title: 'Papilla dulce de camote y manzana al vapor',
                desc: 'Camote pelado y manzana cocidos al vapor y licuados/machacados finamente con canela hasta lograr una papilla sedosa.',
                tip: 'Sabor dulce natural y textura de papilla infantil que no requiere esfuerzo digestivo.',
                utensils: ['Olla pequeña', 'Pelador', 'Machacador o tenedor'],
                hasDairy: false
            },
            {
                id: 'c1_11',
                title: 'Quesadilla suavecita de maíz con queso panela',
                desc: '1 tortilla de maíz calientita doblada con 2 láminas de queso panela que se ablanda al calor del comal + agua tibia.',
                tip: 'Colación salada súper reconfortante y de rápida absorción.',
                utensils: ['Tostador o comal'],
                hasDairy: true,
                fallbackId: 'c1_9'
            },
            {
                id: 'c1_12',
                title: 'Pan tostado con papilla de plátano y canela',
                desc: '1 rebanada de pan blanco bien tostado untada con papilla suave de plátano maduro machacado con unas gotas de agua tibia.',
                tip: 'El contraste crujiente del pan y la cremosidad del plátano quita cualquier antojo.',
                utensils: ['Tostador o comal', 'Machacador o tenedor'],
                hasDairy: false
            },
            {
                id: 'c1_13',
                title: 'Taza de papaya fresca madura con toque de miel',
                desc: '1 taza de papaya madura fresca sin semillas en cubos tiernos con ½ cdita de miel natural.',
                tip: 'Primera fruta cruda ideal en transición: suave, hidratante y muy amable con el colon.',
                utensils: ['Tabla de picar y cuchillo', 'Bowl y cuchara'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Papaya fresca'],
                fallbackId: 'c1_1'
            },
            {
                id: 'c1_14',
                title: 'Cubitos de melón fresco suave',
                desc: '1 taza de melón maduro sin semillas ni cáscara cortado en cubitos frescos (a temperatura ambiente o fresco, no helado).',
                tip: 'Fruta suave con alto contenido de agua que refresca sin irritar ni fermentar de más.',
                utensils: ['Tabla de picar y cuchillo', 'Bowl y cuchara'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Melón fresco'],
                fallbackId: 'c1_6'
            },
            {
                id: 'c1_15',
                title: 'Pan integral tostado con crema de cacahuate suave y plátano',
                desc: '1 rebanada de pan integral suave tostado untado con 1 cdita rasa de crema de cacahuate lisa (sin trocitos) y rodajas de plátano maduro.',
                tip: 'Introduce grasa saludable y proteína vegetal en una porción pequeña y fácil de tolerar.',
                utensils: ['Tostador o comal', 'Tabla de picar y cuchillo'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Pan integral suave', 'Crema de cacahuate'],
                fallbackId: 'c1_12'
            },
            {
                id: 'c1_16',
                title: 'Yogur deslactosado con fresas maduras picadas',
                desc: '½ taza de yogur natural deslactosado con 4 fresas maduras bien lavadas y picadas en cuadritos pequeños y ½ cdita de miel.',
                tip: 'Ideal para Semana 4: introduce frutos rojos maduros en porción moderada.',
                utensils: ['Bowl y cuchara', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Fresas frescas'],
                fallbackId: 'c1_1'
            },
            {
                id: 'c1_17',
                title: 'Tostada horneada con aguacate machacado y panela',
                desc: '1 tostada horneada de maíz untada con 2 cdas de aguacate machacado y 1 lámina de queso panela fresco con pizca de sal.',
                tip: 'Alternativa crujiente horneada (sin aceite frito) para retomar texturas regulares.',
                utensils: ['Machacador o tenedor', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Tostada horneada', 'Aguacate'],
                fallbackId: 'c1_9'
            },
            {
                id: 'c1_18',
                title: 'Mini hot cakes de harina de avena con moras azules y yogur',
                desc: '3 mini hot cakes suaves de harina de avena con moras azules tibias y 2 cdas de yogur natural deslactosado como topping.',
                tip: 'Porción medida de media mañana rica en betaglucanos y antioxidantes.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente'],
                hasDairy: true,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Harina de avena', 'Moras azules'],
                fallbackId: 'c1_9'
            },
            {
                id: 'c1_19',
                title: 'Smoothie suave de moras azules, avena y bebida de avena',
                desc: '1 vaso (250 ml) licuado sedoso de ½ taza de moras azules, 2 cdas de avena, bebida de avena a temperatura ambiente y ½ cdita de miel.',
                tip: 'La potencia de la Thermomix TM6 tritura la piel de la mora por completo para digestión suave.',
                utensils: ['Thermomix TM6 (o licuadora)'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Moras azules', 'Bebida de avena'],
                fallbackId: 'c1_9'
            },
            {
                id: 'c1_20',
                title: 'Mousse cremoso de requesón, manzana cocida y canela',
                desc: 'Compota tibia de manzana pelada batida con 3 cdas de requesón deslactosado, canela y ½ cdita de miel hasta lograr textura aérea.',
                tip: 'Postre proteico sin azúcar refinada ni grasas pesadas, listo en 1 vaso.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Pelador'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Topping cremoso de requesón'],
                fallbackId: 'c1_1'
            },
            {
                id: 'c1_21',
                title: 'Manzana tibia en gajos con 10 almendras',
                desc: '1 manzana pelada cocida o asada con canela, acompañada de 10 almendras naturales (fileteadas o picadas en dieta estricta).',
                tip: 'Combinar fruta cocida con grasa saludable de almendra ayuda a estabilizar la glucosa en SOP.',
                utensils: ['Thermomix TM6 (o olla pequeña)', 'Pelador'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c1_1'
            },
            {
                id: 'c1_22',
                title: 'Arándanos frescos con queso cottage y nuez',
                desc: '½ taza de moras azules / arándanos frescos con 3 cdas de queso cottage bajo en grasa y 7 mitades de nuez troceadas.',
                tip: 'Colación antioxidante con proteína y omega-3 inspirada en tu plan de 1,300 kcal.',
                utensils: ['Bowl y cuchara'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c1_1'
            },
            {
                id: 'c1_23',
                title: 'Uvas medidas con nuez',
                desc: '12 uvas sin semilla lavadas acompañadas de 6 mitades de nuez de Castilla.',
                tip: 'Porción medida de fruta con grasa buena para mantener energía pareja (SOP).',
                utensils: ['Bowl y cuchara'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c1_6'
            },
            {
                id: 'c1_24',
                title: 'Granola casera sin azúcar con manzana cocida',
                desc: '3 cdas de avena tostada en sartén seco con canela y 5 almendras picadas sobre ½ manzana pelada cocida tibia.',
                tip: 'Alternativa casera sin miel ni azúcar añadida para cuidar SOP y gastritis.',
                utensils: ['Thermomix TM6 (o olla pequeña)', 'Sartén antiadherente', 'Pelador'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c1_1'
            }
        ],
        comida: [
            {
                id: 'm1',
                title: 'Caldo reconfortante de pollo y arroz blanco',
                desc: 'Caldo de pollo desgrasado (solo con sal y una ramita de perejil, sin cebolla ni ajo) con pechuga deshebrada, arroz blanco, zanahoria y calabacita bien cocidas.',
                tip: 'El platillo estrella para desinflamar y reponer líquidos.',
                utensils: ['Olla mediana con tapa', 'Colador / espumadera', 'Pelador', 'Tabla de picar y cuchillo'],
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
                utensils: ['Sartén antiadherente', 'Olla mediana', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false
            },
            {
                id: 'm4',
                title: 'Arroz suave con cubitos de pollo y verduras',
                desc: 'Arroz blanco bien cocido mezclado con pechuga hervida en cubitos, zanahoria y calabacita al vapor, terminado con ½ cdita de aceite de oliva en crudo.',
                tip: 'Saciante, astringente y muy amable con el colon.',
                utensils: ['Olla mediana con tapa', 'Vaporera o colador', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false
            },
            {
                id: 'm5',
                title: 'Pescado a la plancha con pasta blanca',
                desc: 'Filete de pescado blanco a la plancha, pasta blanca sencilla (espagueti o codito) con unas gotas de aceite de oliva y puré suave de zanahoria.',
                tip: 'Asegúrate de que la pasta quede bien cocida, no "al dente".',
                utensils: ['Sartén antiadherente', 'Olla mediana', 'Colador', 'Machacador de papas'],
                hasDairy: false
            },
            {
                id: 'm6',
                title: 'Albóndigas suaves de pavo en caldillo claro',
                desc: 'Bolitas de carne molida magra de pavo (o pollo) mezcladas con arroz cocido, cocidas en caldo claro con cubitos de zanahoria, chayote y ramita de perejil (sin jitomate).',
                tip: 'Comida casera con textura distinta que se deshace suave en el estómago.',
                utensils: ['Olla mediana con tapa', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false
            },
            {
                id: 'm7',
                title: 'Pechuga jugosa con puré suave de camote',
                desc: 'Medallón de pechuga de pollo a la plancha sin grasa, acompañado de puré de camote hervido (machacado con agua tibia) y calabacita pelada al vapor.',
                tip: 'El camote aporta un sabor dulce riquísimo y es excelente fuente de energía suave.',
                utensils: ['Sartén antiadherente', 'Olla mediana', 'Machacador de papas', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'm8',
                title: 'Arroz caldoso con atún en agua y zanahoria',
                desc: 'Arroz blanco caldosito bien cocido, mezclado con ½ lata de atún en agua bien escurrido, zanahoria en cuadritos y ½ cdita de aceite de oliva.',
                tip: 'Solución rápida de 15 minutos, muy rica en proteína y cero grasa pesada.',
                utensils: ['Olla mediana con tapa', 'Colador', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'm9',
                title: 'Tacos suaves de pollo deshebrado con papa y chayote',
                desc: '2 tortillas de maíz tibias rellenas de pechuga deshebrada húmeda con un poco de caldo, acompañadas de cubitos de papa y chayote al vapor.',
                tip: 'Rompe la monotonía de los caldos manteniendo exactamente los mismos ingredientes seguros.',
                utensils: ['Olla mediana', 'Vaporera o colador', 'Tostador o comal', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'm10',
                title: 'Pescado empapelado con calabacita, papa y perejil',
                desc: 'Filete de tilapia o basa envuelto en papel aluminio con rebanadas delgadas de papa, calabacita sin semillas, pizca de sal y perejil, cocido en sartén tapado.',
                tip: 'Se cocina en sus propios jugos sin una sola gota de aceite y queda súper aromático.',
                utensils: ['Sartén antiadherente', 'Papel aluminio', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false
            },
            {
                id: 'm11',
                title: 'Ensalada suave de atún cremoso con papa y pan tostado',
                desc: '1 lata de atún en agua bien escurrido, mezclado con papa y zanahoria cocidas en cubitos suaves y 1 cucharadita de mayonesa ligera (para dar cremosidad suave sin irritar), servido con pan blanco tostado.',
                tip: '1 cucharadita de mayonesa ligera añade sabor y textura cremosa sin recargar el colon de grasas pesadas.',
                utensils: ['Olla mediana', 'Pelador', 'Colador', 'Tostador o comal'],
                hasDairy: false
            },
            {
                id: 'm12',
                title: 'Quesadillas al comal con pollo, flor de calabaza y panela',
                desc: '2 tortillas de maíz al comal con pechuga de pollo deshebrada, flores de calabaza limpias al vapor y queso panela derretido suave + vasito de caldo desgrasado.',
                tip: 'Plato completo y delicioso que combina quesadilla, verdura tierna y proteína magra.',
                utensils: ['Tostador o comal', 'Vaporera o colador', 'Olla mediana'],
                hasDairy: true,
                fallbackId: 'm9'
            },
            {
                id: 'm13',
                title: 'Filete de pescado sobre papilla dulce de camote',
                desc: 'Filete de tilapia o basa al vapor, servido sobre una cama de papilla suave de camote machacado con un toque de caldo y calabacitas al vapor.',
                tip: 'La textura sedosa de la papilla de camote contrasta de maravilla con el pescado tierno.',
                utensils: ['Vaporera o papel aluminio', 'Olla mediana', 'Machacador de papas'],
                hasDairy: false
            },
            {
                id: 'm14',
                title: 'Sopa caldosa de fideo con flor de calabaza y pollo',
                desc: 'Sopa de fideo blanco en caldo de pollo ligero desgrasado con abundantes flores de calabaza picadas, tiritas de pechuga hervida y cubos de chayote.',
                tip: 'La flor de calabaza se deshace en el caldo dándole un color apetitoso y sabor casero.',
                utensils: ['Olla mediana con tapa', 'Pelador', 'Colador / espumadera'],
                hasDairy: false
            },
            {
                id: 'm15',
                title: 'Quesadillas al comal de atún suave y flor de calabaza',
                desc: '2 tortillas de maíz tibias rellenas de atún en agua bien escurrido y flor de calabaza salteada con 2 gotas de aceite de oliva en sartén seco + arroz blanco.',
                tip: 'Variante de quesadilla sin lácteos (apta incluso en días sensibles de diarrea).',
                utensils: ['Tostador o comal', 'Sartén antiadherente', 'Colador'],
                hasDairy: false
            },
            {
                id: 'm16',
                title: 'Salmón a la plancha con arroz blanco y ejotes tiernos',
                desc: 'Filete de salmón sellado a la plancha con ½ cdita de aceite de oliva y pizca de sal, servido con arroz blanco y ejotes sin puntas bien cocidos.',
                tip: 'El salmón aporta omega-3 naturalmente antiinflamatorio para la mucosa del colon.',
                utensils: ['Sartén antiadherente', 'Olla mediana con tapa', 'Vaporera o colador'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Salmón (Omega-3)', 'Ejotes cocidos'],
                fallbackId: 'm2'
            },
            {
                id: 'm17',
                title: 'Pechuga en caldillo casero de jitomate suave con arroz',
                desc: 'Pechuga de pollo cocida en caldillo licuado de jitomate cocido, pelado y sin semillas (sin chile), con cubitos de zanahoria, cilantro y arroz blanco.',
                tip: 'Retomar salsas caseras pelando y colando el jitomate te devuelve el sabor tradicional sin acidez.',
                utensils: ['Olla mediana con tapa', 'Licuadora', 'Colador / espumadera'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Caldillo de jitomate sin semillas', 'Cilantro'],
                fallbackId: 'm1'
            },
            {
                id: 'm18',
                title: 'Picadillo magro de res con papa, zanahoria y ejotes',
                desc: 'Carne molida magra de res (95/5) cocinada sin aceite extra con cubitos de papa, zanahoria, ejotes tiernos y caldillo ligero de jitomate sin semillas + 2 tortillas.',
                tip: 'Primera carne roja magra muy picada y cocida con verduras suaves para facilitar su digestión.',
                utensils: ['Sartén antiadherente', 'Licuadora', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Res magra', 'Jitomate cocido', 'Ejotes'],
                fallbackId: 'm6'
            },
            {
                id: 'm19',
                title: 'Pasta con salsa casera suave de jitomate, pollo y espinaca',
                desc: 'Pasta bien cocida bañada en salsa ligera de jitomate pelado sin semillas, tiras de pechuga de pollo a la plancha y hojas de espinaca cocida.',
                tip: 'Combina pasta con salsa casera suave sin crema ni ajo crudo; ideal para sentir comida regular.',
                utensils: ['Olla mediana con tapa', 'Sartén antiadherente', 'Licuadora'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Salsa suave de jitomate', 'Espinaca cocida'],
                fallbackId: 'm14'
            },
            {
                id: 'm20',
                title: 'Tostadas horneadas de tinga suave de pollo (sin chile) y aguacate',
                desc: '3 tostadas horneadas con pechuga de pollo deshebrada en caldillo suave de jitomate sin chipotle, coronadas con rebanaditas de aguacate maduro.',
                tip: 'Toda la satisfacción de la tinga casera pero sin chile, sin grasa frita y con aguacate fresco.',
                utensils: ['Olla mediana', 'Licuadora', 'Colador / espumadera'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Tostadas horneadas', 'Aguacate', 'Caldillo suave'],
                fallbackId: 'm9'
            },
            {
                id: 'm21',
                title: 'Bistec magro a la plancha con nopales tiernos y puré de camote',
                desc: 'Bistec de res magro cortado en tiritas suaves a la plancha, acompañado de nopalitos cocidos sin baba, puré de camote y 2 tortillas de maíz.',
                tip: 'Los nopales bien cocidos aportan fibra soluble y mucílago muy amigable para el tránsito intestinal.',
                utensils: ['Sartén antiadherente', 'Olla mediana', 'Machacador de papas'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Bistec magro de res', 'Nopales tiernos'],
                fallbackId: 'm7'
            },
            {
                id: 'm22',
                title: 'Sopa suave de lentejas bien cocidas con pollo y zanahoria',
                desc: '½ taza de lentejas remojadas y cocidas hasta quedar muy tiernas en caldo ligero con jitomate pelado, zanahoria, cilantro y pollo deshebrado.',
                tip: 'Las lentejas remojadas y bien cocidas son la leguminosa más gentil para reintroducir en Semana 4.',
                utensils: ['Olla mediana con tapa', 'Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Lentejas suaves (leguminosa inicial)'],
                fallbackId: 'm1'
            },
            {
                id: 'm23',
                title: 'Bowl tibio de salmón, arroz, aguacate y calabacita',
                desc: 'Cubitos de salmón a la plancha sobre arroz blanco tibio con calabacita al vapor, ¼ de aguacate en rebanadas y unas gotitas suaves de limón.',
                tip: 'Un toque ligero de limón en transición ayuda a realzar el sabor sin exceso de acidez.',
                utensils: ['Sartén antiadherente', 'Olla mediana', 'Vaporera o colador'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Salmón', 'Aguacate', 'Toque de limón'],
                fallbackId: 'm8'
            },
            {
                id: 'm24',
                title: 'Risotto cremoso de arroz con champiñones, espinaca y pollo',
                desc: 'Arroz cocido en caldo claro sin lácteos ni crema, con champiñones rebanados tiernos, espinaca cocida, tiritas de pollo y ½ cdita de aceite de oliva.',
                tip: 'En Thermomix TM6 queda cremoso sin revolver manualmente ni usar mantequilla o queso pesado.',
                utensils: ['Thermomix TM6 (o olla mediana)'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Champiñones', 'Espinaca cocida'],
                fallbackId: 'm4'
            },
            {
                id: 'm25',
                title: 'Pescado y ejotes al vapor en niveles con salsa dorada de zanahoria',
                desc: 'Filete de pescado blanco y ejotes cocidos al vapor en Varoma, acompañados de papa en puré ligero y salsa tersa de zanahoria cocida.',
                tip: 'Cocina completa en 1 solo ciclo de TM6 (base + cestillo + Varoma) sin gota de aceite quemado.',
                utensils: ['Thermomix TM6 (o vaporera + licuadora)', 'Pelador'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Ejotes cocidos'],
                fallbackId: 'm2'
            },
            {
                id: 'm26',
                title: 'Pollo asado con zanahorias, ejotes, tortilla y aguacate',
                desc: '50 g de pechuga asada o al vapor con zanahoria y ½ taza de ejotes cocidos, 2 tortillas de maíz y ⅓ de aguacate Hass.',
                tip: 'Plato equilibrado del menú de tu nutrióloga; suave y completo.',
                utensils: ['Thermomix TM6 (o vaporera)', 'Sartén antiadherente'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'm1'
            },
            {
                id: 'm27',
                title: 'Picadillo suave de pavo con zanahoria y calabacita',
                desc: '60 g de carne molida magra de pavo guisada en agua con ½ taza de zanahoria y ½ taza de calabacita en cubitos, 2 tortillas y ⅓ de aguacate.',
                tip: 'Adaptación ligera sin carne roja ni irritantes del picadillo de la nutrióloga.',
                utensils: ['Thermomix TM6 (o sartén antiadherente)', 'Pelador'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'm6'
            },
            {
                id: 'm28',
                title: '“Rajas” suaves de calabacita y chayote con pollo (sin chile)',
                desc: '50 g de pechuga de pollo en tiras salteada suave con tiritas tiernas de calabacita y chayote en 1 cdita de aceite de oliva y 2 tortillas.',
                tip: 'Versión 100% libre de chile para disfrutar la textura sin irritar gastritis ni colitis.',
                utensils: ['Thermomix TM6 (o sartén antiadherente)', 'Pelador'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'm1'
            },
            {
                id: 'm29',
                title: 'Bistec magro en salsa tersa de jitomate cocido con chayote y betabel',
                desc: '50 g de res magra en salsa colada de jitomate cocido (sin chile ni cebolla) con chayote y betabel cocidos, 2 tortillas y ⅓ de aguacate.',
                tip: 'Reservar para máximo 1 vez/semana y fuera de dieta estricta.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente', 'Pelador'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                strictFallbackId: 'm30',
                fallbackId: 'm1'
            },
            {
                id: 'm30',
                title: 'Pescado blanco al vapor con arroz y betabel tibio',
                desc: '80 g de filete de pescado blanco al vapor con ½ taza de arroz blanco cocido, ½ taza de betabel cocido y 1 cdita de aceite de oliva.',
                tip: 'Comida ultraligera de un solo ciclo en TM6; recuerda el aviso normal de color del betabel.',
                utensils: ['Thermomix TM6 (o vaporera + olla)', 'Pelador'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'm2'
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
                desc: '1 manzana pelada y sin corazón, cocida al horno o microondas (3 min con un chorrito de agua y canela) hasta que quede tierna.',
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
            },
            {
                id: 'c2_5',
                title: 'Puré tibio de camote con canela',
                desc: '½ taza de camote pelado hervido y machacado con un poco de agua tibia y una pizquita de canela.',
                tip: 'Merienda naturalmente dulce y reconfortante para la tarde.',
                utensils: ['Olla pequeña', 'Pelador', 'Machacador de papas'],
                hasDairy: false
            },
            {
                id: 'c2_6',
                title: 'Rollitos suaves de pechuga de pavo',
                desc: '2 rebanadas de pechuga de pavo natural enrolladas, acompañadas de 4 galletas saladas sencillas y té de tila tibio.',
                tip: 'Opción salada con proteína ligera que evita llegar con demasiada hambre a la cena.',
                utensils: ['Pocillo o tetera'],
                hasDairy: false
            },
            {
                id: 'c2_7',
                title: 'Pan tostado con plátano machacado',
                desc: '1 rebanada de pan blanco bien tostado untado con ½ plátano maduro hecho puré suave.',
                tip: 'Textura crujiente y dulce que ayuda a controlar antojos sin irritar.',
                utensils: ['Tostador o comal', 'Machacador o tenedor'],
                hasDairy: false
            },
            {
                id: 'c2_8',
                title: 'Gelatina de agua con pera cocida',
                desc: '1 porción de gelatina de agua (manzana o uva) servida con ½ pera pelada y cocida en cubitos suaves.',
                tip: 'Postre ligero, fresco y de muy fácil digestión.',
                utensils: ['Olla pequeña', 'Pelador', 'Recipientes con tapa'],
                hasDairy: false
            },
            {
                id: 'c2_9',
                title: 'Galletas de avena con papilla tibia de pera',
                desc: '3 galletitas suaves de avena acompañadas de papilla tibia de pera pelada machacada con tenedor y canela.',
                tip: 'Combinación reconfortante para la media tarde, saciante y antiinflamatoria.',
                utensils: ['Olla pequeña', 'Pelador', 'Machacador o tenedor'],
                hasDairy: false
            },
            {
                id: 'c2_10',
                title: 'Papilla tibia de camote con canela y pan tostado',
                desc: 'Papilla caliente de camote machacado muy fino con un chorrito de agua tibia y canela, acompañada de 1 pan blanco tostado.',
                tip: 'El camote calma la motilidad intestinal con dulzura natural.',
                utensils: ['Olla pequeña', 'Tostador o comal', 'Machacador de papas'],
                hasDairy: false
            },
            {
                id: 'c2_11',
                title: 'Quesadilla suavecita de maíz con flor de calabaza',
                desc: '1 tortilla de maíz calientita doblada con flor de calabaza al vapor y pizca de sal (sin grasa).',
                tip: 'Colación ligera y tradicional que sienta ligera antes de la cena.',
                utensils: ['Tostador o comal', 'Vaporera o colador'],
                hasDairy: false
            },
            {
                id: 'c2_12',
                title: 'Tostadita de pan blanco con queso panela y té',
                desc: '1 rebanada de pan blanco tostado con rebanadas de queso panela tierno y una taza de té de hierbabuena.',
                tip: 'Proteína suave que neutraliza jugos gástricos si sientes el estómago vacío.',
                utensils: ['Tostador o comal', 'Pocillo o tetera'],
                hasDairy: true,
                fallbackId: 'c2_9'
            },
            {
                id: 'c2_13',
                title: 'Manzana fresca en gajos con crema de cacahuate suave',
                desc: '1 manzana pelada en gajos frescos (sin cáscara) acompañada de 1 cdita rasa de crema de cacahuate natural.',
                tip: 'Paso intermedio perfecto para volver a la fruta cruda sin cáscara y con grasa saludable.',
                utensils: ['Pelador', 'Tabla de picar y cuchillo'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Manzana cruda pelada', 'Crema de cacahuate'],
                fallbackId: 'c2_2'
            },
            {
                id: 'c2_14',
                title: 'Tostada horneada con requesón, aguacate y pizca de sal',
                desc: '1 tostada horneada untada con 2 cdas de requesón deslactosado y rebanadas delgadas de aguacate fresco.',
                tip: 'Merienda salada con proteína y grasa suave que da saciedad hasta la cena.',
                utensils: ['Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Tostada horneada', 'Aguacate'],
                fallbackId: 'c2_1'
            },
            {
                id: 'c2_15',
                title: 'Licuado suave de plátano, fresas y yogur deslactosado',
                desc: '½ taza de yogur deslactosado licuado con ½ plátano maduro, 3 fresas maduras y chorrito de agua (fresco, sin hielo).',
                tip: 'Consistencia cremosa y refrescante ideal para las tardes cálidas en Semana 4.',
                utensils: ['Licuadora', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Fresas maduras'],
                fallbackId: 'c2_7'
            },
            {
                id: 'c2_16',
                title: 'Rollitos de pechuga de pavo con aguacate y galletas de avena',
                desc: '2 rebanadas de pechuga de pavo natural enrolladas con tiritas de aguacate y 2 galletas de avena sencillas.',
                tip: 'Colación práctica y nutritiva para recuperar energía a media tarde sin inflamación.',
                utensils: ['Tabla de picar y cuchillo'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Aguacate'],
                fallbackId: 'c2_6'
            },
            {
                id: 'c2_17',
                title: 'Taza de melón y papaya con galletas de avena',
                desc: '1 taza combinada de melón y papaya frescos en cubitos suaves acompañada de 2 galletas de avena sencillas.',
                tip: 'Combina frutas frescas suaves con fibra soluble de la avena en porción ligera.',
                utensils: ['Tabla de picar y cuchillo', 'Bowl y cuchara'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Melón fresco', 'Papaya fresca'],
                fallbackId: 'c2_9'
            },
            {
                id: 'c2_18',
                title: 'Mini hot cakes de avena con pera tibia, canela y maple',
                desc: '3 mini hot cakes de harina de avena cubiertos con ½ pera pelada cocida al vapor con canela y 1 cdita de miel de maple pura.',
                tip: 'Merienda tibia sin lácteos ideal para antojo dulce suave en la tarde.',
                utensils: ['Thermomix TM6 (o licuadora)', 'Sartén antiadherente', 'Pelador'],
                hasDairy: false,
                isHotcake: true,
                stage: 'transicion',
                reintroduces: ['Harina de avena', 'Miel de maple pura'],
                fallbackId: 'c2_9'
            },
            {
                id: 'c2_19',
                title: 'Arroz cremoso con bebida de avena, manzana tibia y canela',
                desc: 'Postre tibio estilo arroz con leche pero 100 % sin lácteos: arroz cocido lento en bebida de avena con canela, manzana en cubitos suaves y maple.',
                tip: 'En Thermomix TM6 se cocina sin pegarse ni vigilar; ultra reconfortante y digestivo.',
                utensils: ['Thermomix TM6 (o olla pequeña)', 'Pelador'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Bebida de avena', 'Miel de maple pura'],
                fallbackId: 'c2_9'
            },
            {
                id: 'c2_20',
                title: 'Dip suave de aguacate y requesón con tostadas horneadas',
                desc: 'Guacamole cremoso emulsionado con ¼ de aguacate, 2 cdas de requesón deslactosado y gotitas de limón, servido con 2 tostadas horneadas.',
                tip: 'Textura suave tipo mousse salada para disfrutar botana ligera sin chile ni frituras.',
                utensils: ['Thermomix TM6 (o machacador)'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Aguacate', 'Tostadas horneadas'],
                fallbackId: 'c2_1'
            },
            {
                id: 'c2_21',
                title: 'Melón en cubos con nuez',
                desc: '1 taza de melón maduro a temperatura ambiente acompañado de 9 mitades de nuez de Castilla.',
                tip: 'Merienda fresca del menú de la nutrióloga con grasas buenas para SOP.',
                utensils: ['Bowl y cuchara', 'Tabla de picar y cuchillo'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c2_2'
            },
            {
                id: 'c2_22',
                title: '½ plátano con nuez',
                desc: '½ plátano maduro en rodajas acompañado de 9 mitades de nuez troceadas.',
                tip: 'Porción controlada de plátano combinada con nuez para evitar picos glucémicos.',
                utensils: ['Bowl y cuchara'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c2_2'
            },
            {
                id: 'c2_23',
                title: 'Manzana asada con canela y nuez',
                desc: '1 manzana pelada asada o cocida con canela, coronada con 6 mitades de nuez picadas.',
                tip: 'Textura tibia que calma gastritis y aporta fibra soluble protectora.',
                utensils: ['Thermomix TM6 (o refractario)', 'Pelador'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c2_2'
            },
            {
                id: 'c2_24',
                title: 'Rollitos de pechuga de pavo con queso cottage y aguacate',
                desc: '2 rebanadas de pechuga de pavo natural baja en sodio rellenas con 2 cdas de queso cottage y 2 cdas de aguacate.',
                tip: 'Colación salada rica en proteína ideal para alcanzar tu meta diaria de recomposición.',
                utensils: ['Plato y cuchara'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'c2_5'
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
                utensils: ['Olla mediana con tapa', 'Pelador', 'Tabla de picar y cuchillo'],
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
            },
            {
                id: 'n5',
                title: 'Crema aterciopelada de calabacita y chayote',
                desc: 'Calabacita pelada sin semillas y chayote hervidos y licuados con caldo de pollo desgrasado (sin crema ni leche) + crutones de pan tostado.',
                tip: 'Cena verde ultra ligera que te ayuda a amanecer desinflamada.',
                utensils: ['Olla mediana', 'Licuadora', 'Pelador', 'Tostador o comal'],
                hasDairy: false
            },
            {
                id: 'n6',
                title: 'Sopa de letras o estrellitas con huevo en hilo',
                desc: 'Sopa caldosa de pasta pequeña en caldo ligero (sin jitomate), donde se deja caer 1 huevo batido al final para que cuaje suave + zanahoria cocida.',
                tip: 'Receta clásica de apapacho nocturno, muy nutritiva y lista en 12 minutos.',
                utensils: ['Olla mediana con tapa', 'Pelador'],
                hasDairy: false
            },
            {
                id: 'n7',
                title: 'Pescado blanco desmenuzado con arroz caldoso',
                desc: 'Porción pequeña de filete de tilapia o basa al vapor desmenuzado sobre arroz blanco caldoso con ½ cdita de aceite de oliva y té de tila.',
                tip: 'Proteína de digestión ultrarrápida para evitar pesadez nocturna.',
                utensils: ['Vaporera o colador', 'Olla pequeña'],
                hasDairy: false
            },
            {
                id: 'n8',
                title: 'Tostaditas de atún suave con puré de papa',
                desc: '½ lata de atún en agua bien escurrido servido sobre 2 rebanadas de pan blanco tostado, acompañado de puré ligero de papa y té de manzanilla.',
                tip: 'Sin necesidad de prender mucho la estufa; muy práctica cuando llegas cansada.',
                utensils: ['Tostador o comal', 'Olla pequeña', 'Machacador de papas'],
                hasDairy: false
            },
            {
                id: 'n9',
                title: 'Quesadillas al comal con flor de calabaza y queso panela',
                desc: '2 tortillas de maíz al comal con queso panela derretido y flores de calabaza limpias al vapor (sin aceite) + taza de té de tila.',
                tip: 'Cena reconfortante, tradicional y cero pesada para conciliar el sueño.',
                utensils: ['Tostador o comal', 'Vaporera o colador'],
                hasDairy: true,
                fallbackId: 'n2'
            },
            {
                id: 'n10',
                title: 'Sándwich tibio de atún con toque de mayonesa y pan tostado',
                desc: '2 rebanadas de pan blanco tostado crujiente con atún en agua bien escurrido y 1 cdita de mayonesa ligera + té de manzanilla tibio.',
                tip: 'La mayonesa ligera da humedad y suavidad al sándwich sin irritar el colon.',
                utensils: ['Tostador o comal', 'Pocillo para té'],
                hasDairy: false
            },
            {
                id: 'n11',
                title: 'Papilla aterciopelada de papa, zanahoria y pollo con crutones',
                desc: 'Papilla/sopa crema de papa y zanahoria cocidas y licuadas con pechuga deshebrada, servida con cuadritos de pan tostado crujiente.',
                tip: 'Consistencia de papilla cálida que requiere cero esfuerzo de masticación ni digestión.',
                utensils: ['Olla mediana', 'Licuadora', 'Tostador o comal'],
                hasDairy: false
            },
            {
                id: 'n12',
                title: 'Papilla dulce de camote con huevo cocido y calabacita',
                desc: 'Papilla tibia de camote machacado con un toque de canela, acompañada de 1 huevo cocido tibio y calabacita al vapor.',
                tip: 'Cena completa que combina dulce natural con proteína fácil de digerir.',
                utensils: ['Olla pequeña', 'Vaporera o colador', 'Machacador de papas'],
                hasDairy: false
            },
            {
                id: 'n13',
                title: 'Sincronizada suave de panela, pavo y flor de calabaza',
                desc: '2 tortillas de maíz al comal con queso panela, 1 rebanada de pechuga de pavo y flor de calabaza al vapor + té tibio de hierbabuena.',
                tip: 'Textura suavecita y fundida que llena sin causar cólicos ni distensión.',
                utensils: ['Tostador o comal', 'Vaporera o colador'],
                hasDairy: true,
                fallbackId: 'n10'
            },
            {
                id: 'n14',
                title: 'Wrap integral tibio de pollo, espinaca cocida y aguacate',
                desc: '1 tortilla de harina integral tibia al comal rellena de pollo deshebrado, espinaca cocida salteada sin grasa y ¼ de aguacate en rebanadas.',
                tip: 'Cena estilo wrap ligero con fibra suave de la espinaca cocida y proteína magra.',
                utensils: ['Tostador o comal', 'Sartén antiadherente', 'Tabla de picar y cuchillo'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Tortilla integral suave', 'Espinaca', 'Aguacate'],
                fallbackId: 'n2'
            },
            {
                id: 'n15',
                title: 'Entomatadas suaves de pollo con queso panela',
                desc: '2 tortillas de maíz pasadas por comal (sin freír), rellenas de pollo deshebrado y bañadas en salsa tibia de jitomate sin semillas + queso panela.',
                tip: 'Sabor tradicional de entomatadas caseras pero sin aceite frito ni picante.',
                utensils: ['Tostador o comal', 'Olla pequeña', 'Licuadora'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Salsa suave de jitomate cocido'],
                fallbackId: 'n2'
            },
            {
                id: 'n16',
                title: 'Sándwich integral de atún, aguacate y espinaca tierna',
                desc: '2 rebanadas de pan integral suave ligeramente tostado con ½ lata de atún en agua, ¼ de aguacate machacado (sustituyendo mayonesa) y espinaca cocida o tierna.',
                tip: 'El aguacate reemplaza aderezos pesados dando cremosidad y omega-9 al sándwich.',
                utensils: ['Tostador o comal', 'Machacador o tenedor', 'Colador'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Pan integral suave', 'Aguacate', 'Espinaca'],
                fallbackId: 'n10'
            },
            {
                id: 'n17',
                title: 'Sincronizadas de queso Oaxaca ligero con champiñones y flor de calabaza',
                desc: '2 tortillas de maíz al comal con queso Oaxaca ligero deshebrado, champiñones bien cocidos y flor de calabaza al vapor + té de tila.',
                tip: 'Combina ingredientes favoritos de tu dieta blanda con champiñones cocidos y Oaxaca ligero.',
                utensils: ['Tostador o comal', 'Sartén antiadherente', 'Vaporera o colador'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Queso Oaxaca ligero', 'Champiñones'],
                fallbackId: 'n2'
            },
            {
                id: 'n18',
                title: 'Crema casera de jitomate asado suave con pollo y crutones integrales',
                desc: 'Jitomates asados pelados y sin semillas licuados con caldo de pollo desgrasado, servidos con pollo deshebrado y cuadritos de pan integral tostado.',
                tip: 'Pelar y quitar las semillas al jitomate asado da sabor profundo sin causar reflujo nocturno.',
                utensils: ['Olla mediana', 'Licuadora', 'Colador / espumadera', 'Tostador o comal'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Jitomate sin piel/semillas', 'Pan integral'],
                fallbackId: 'n4'
            },
            {
                id: 'n19',
                title: 'Tacos de nopalitos tiernos con queso panela y aguacate',
                desc: '2 tortillas de maíz tibias rellenas de nopales cocidos en tiritas, queso panela asado, cubitos de aguacate y cilantro picado fino.',
                tip: 'Cena mexicana ligera, rica en calcio y fibra suave para cerrar el día sin pesadez.',
                utensils: ['Olla pequeña', 'Tostador o comal', 'Tabla de picar y cuchillo'],
                hasDairy: true,
                stage: 'transicion',
                reintroduces: ['Nopales tiernos', 'Aguacate'],
                fallbackId: 'n3'
            },
            {
                id: 'n20',
                title: 'Crema suave de champiñones y papa (sin lácteos) con pollo deshebrado',
                desc: 'Champiñones frescos y papa pelada cocidos en caldo de pollo y emulsionados con ½ cdita de aceite de oliva + pollo deshebrado y pan integral tostado.',
                tip: 'La papa emulsionada en TM6 da cremosidad de crema de champiñones sin lácteos ni mantequilla.',
                utensils: ['Thermomix TM6 (o olla mediana + licuadora)', 'Tostador o comal'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Champiñones', 'Pan integral suave'],
                fallbackId: 'n4'
            },
            {
                id: 'n21',
                title: 'Crema aterciopelada de camote y zanahoria con huevo cocido',
                desc: 'Crema tibia ligeramente dulce de camote y zanahoria cocidos en caldo claro con ½ cdita de aceite de oliva, servida con 1 huevo cocido tibio.',
                tip: 'Cena tibia de un vaso en TM6 mientras el huevo se cuece en el cestillo al mismo tiempo.',
                utensils: ['Thermomix TM6 (o olla mediana + licuadora)', 'Pelador'],
                hasDairy: false,
                stage: 'transicion',
                reintroduces: ['Aceite de oliva en crema'],
                fallbackId: 'n12'
            },
            {
                id: 'n22',
                title: 'Chayotes tibios con queso cottage y aguacate',
                desc: '½ taza de chayote pelado cocido con 3 cdas de queso cottage bajo en grasa, ⅓ de aguacate y 1 tortilla de maíz tibia.',
                tip: 'Cena ligera del plan de la nutrióloga, hidratante y muy fácil de digerir.',
                utensils: ['Thermomix TM6 (o vaporera)', 'Pelador', 'Tostador o comal'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'n5'
            },
            {
                id: 'n23',
                title: 'Tostada horneada de pollo deshebrado con setas y aguacate',
                desc: '1 tostada horneada untada con 1 cda de aguacate, 25 g de pechuga deshebrada tibia y ½ taza de setas bien cocidas sin grasa.',
                tip: 'Cena salada ligera y saciante sin frituras.',
                utensils: ['Thermomix TM6 (o sartén antiadherente)'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'n2'
            },
            {
                id: 'n24',
                title: 'Tostada de panela con chayote cocido y aguacate',
                desc: '1 tostada horneada con ⅓ de aguacate, 40 g de queso panela deslactosado y ½ taza de chayote cocido tibio.',
                tip: 'Cena rápida con calcio, proteína y grasa saludable.',
                utensils: ['Thermomix TM6 (o vaporera)', 'Pelador'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'n5'
            },
            {
                id: 'n25',
                title: 'Medio sándwich integral de pechuga de pavo con aguacate',
                desc: '1 rebanada de pan integral tostado con 2 rebanadas de pavo natural bajo en sodio, 1 cda de aguacate y calabacita cocida en tiras.',
                tip: 'Sin cebolla ni lechuga cruda para dormir tranquila y sin gases.',
                utensils: ['Thermomix TM6 (o vaporera)', 'Tostador o comal'],
                hasDairy: false,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'n2'
            },
            {
                id: 'n26',
                title: 'Espagueti ligero con pavo molido y queso panela',
                desc: '⅓ taza de espagueti cocido mezclado con 20 g de pavo molido magro, 20 g de queso panela y 1 cdita de aceite de oliva.',
                tip: 'Adaptación ligera sin res ni mantequilla del espagueti de la nutrióloga.',
                utensils: ['Thermomix TM6 (o olla mediana)', 'Sartén antiadherente'],
                hasDairy: true,
                stage: 'nutriologa',
                origen: 'nutriologa',
                fallbackId: 'n7'
            }
        ]
    },

    // Lista de compras inteligente con cantidades y precios realistas para 1 o 2 semanas (MXN)
    SHOPPING_LIST: [
        {
            category: 'Proteínas Suaves',
            icon: '🍗',
            items: [
                { id: 'pollo', shortName: 'Pechuga de pollo', name: 'Pechuga de pollo sin piel ni hueso', qty1: '1 kg', price1: 170, qty2: '2 kg', price2: 340, freshNote: '❄️ Congela la mitad para Semana 2' },
                { id: 'carne_pavo', shortName: 'Carne molida de pavo', name: 'Carne molida magra de pavo o pollo (albóndigas)', qty1: '400 g', price1: 75, qty2: '800 g', price2: 150, freshNote: '❄️ Congela la mitad para Semana 2' },
                { id: 'pescado', shortName: 'Pescado blanco', name: 'Filetes de pescado blanco (basa o tilapia)', qty1: '500 g', price1: 65, qty2: '1 kg', price2: 130, freshNote: '❄️ Mantener congelado' },
                { id: 'huevo', shortName: 'Huevo blanco', name: 'Huevo blanco', qty1: '12 piezas', price1: 36, qty2: '24 piezas', price2: 72 },
                { id: 'jamon_pavo', shortName: 'Pechuga de pavo', name: 'Pechuga de pavo natural baja en sodio', qty1: '250 g', price1: 65, qty2: '500 g', price2: 130, freshNote: '🛒 Mejor comprar en 2 tandas' },
                { id: 'atun', shortName: 'Atún en agua', name: 'Atún en agua (latas 140 g)', qty1: '3 latas', price1: 69, qty2: '6 latas', price2: 138 },
                { id: 'salmon', shortName: 'Salmón fresco', name: 'Filete de salmón fresco o congelado', qty1: '300 g', price1: 155, qty2: '600 g', price2: 310, freshNote: '❄️ Congela una porción para Sem. 4', stage: 'transicion' },
                { id: 'res_magra', shortName: 'Res magra', name: 'Res magra (molida 95/5 o bistec suave)', qty1: '350 g', price1: 95, qty2: '700 g', price2: 190, freshNote: '❄️ Congela la mitad para Sem. 4', stage: 'transicion' },
                { id: 'lentejas', shortName: 'Lentejas', name: 'Lentejas secas (para remojar y cocer suave)', qty1: '250 g', price1: 24, qty2: '500 g', price2: 42, stage: 'transicion' }
            ]
        },
        {
            category: 'Tus Frutas y Verduras',
            icon: '🥕',
            items: [
                { id: 'flor_calabaza', shortName: 'Flor de calabaza', name: 'Flor de calabaza limpia', qty1: '1 manojo fresco', price1: 22, qty2: '2 manojos', price2: 44, freshNote: '🛒 Comprar fresca por semana' },
                { id: 'camote', shortName: 'Camote', name: 'Camote amarillo o naranja (papillas y purés)', qty1: '750 g', price1: 36, qty2: '1.5 kg', price2: 72 },
                { id: 'manzana', shortName: 'Manzana', name: 'Manzanas (golden o gala)', qty1: '1 kg', price1: 48, qty2: '2 kg', price2: 96 },
                { id: 'pera', shortName: 'Pera', name: 'Peras maduras', qty1: '500 g (3-4 pzas)', price1: 32, qty2: '1 kg', price2: 64, freshNote: '🛒 Elige mitad firmes para Semana 2' },
                { id: 'platano', shortName: 'Plátano', name: 'Plátano tabasco', qty1: '750 g', price1: 24, qty2: '1.5 kg', price2: 48, freshNote: '🛒 Reponer fresco a mitad de quincena' },
                { id: 'papa', shortName: 'Papa blanca', name: 'Papas blancas', qty1: '1 kg', price1: 45, qty2: '2 kg', price2: 90 },
                { id: 'zanahoria', shortName: 'Zanahoria', name: 'Zanahorias', qty1: '1 kg', price1: 20, qty2: '1.5 kg', price2: 30 },
                { id: 'calabacita', shortName: 'Calabacita', name: 'Calabacitas tiernas', qty1: '1 kg', price1: 38, qty2: '1.5 kg', price2: 57, freshNote: '🛒 Reponer fresco a mitad de quincena' },
                { id: 'chayote', shortName: 'Chayote', name: 'Chayotes tiernos', qty1: '750 g (2-3 pzas)', price1: 26, qty2: '1.5 kg', price2: 52 },
                { id: 'perejil', shortName: 'Perejil fresco', name: 'Perejil fresco (para caldo y pescado)', qty1: '1 manojo', price1: 12, qty2: '2 manojos', price2: 24, freshNote: '🛒 Reponer fresco en Semana 2' },
                { id: 'aguacate', shortName: 'Aguacate', name: 'Aguacate Hass maduro', qty1: '3 piezas', price1: 58, qty2: '5 piezas', price2: 95, freshNote: '🛒 Compra mitad verde para Sem. 4', stage: 'transicion' },
                { id: 'espinaca', shortName: 'Espinaca baby', name: 'Espinaca baby o tierna limpia', qty1: '1 bolsa 150 g', price1: 32, qty2: '2 bolsas', price2: 64, freshNote: '🛒 Comprar fresca por semana', stage: 'transicion' },
                { id: 'jitomate', shortName: 'Jitomate', name: 'Jitomate saladet maduro (para pelar/colar)', qty1: '1 kg', price1: 36, qty2: '2 kg', price2: 70, freshNote: '🛒 Compra mitad firmes para Sem. 4', stage: 'transicion' },
                { id: 'champinones', shortName: 'Champiñones', name: 'Champiñones frescos rebanados', qty1: '225 g', price1: 38, qty2: '450 g', price2: 76, freshNote: '🛒 Comprar frescos por semana', stage: 'transicion' },
                { id: 'ejotes', shortName: 'Ejotes tiernos', name: 'Ejotes verdes tiernos', qty1: '300 g', price1: 22, qty2: '600 g', price2: 44, freshNote: '🛒 Reponer frescos en Semana 4', stage: 'transicion' },
                { id: 'nopales', shortName: 'Nopales tiernos', name: 'Nopalitos limpios en tiras', qty1: '400 g', price1: 24, qty2: '800 g', price2: 48, freshNote: '🛒 Comprar frescos por semana', stage: 'transicion' },
                { id: 'papaya', shortName: 'Papaya madura', name: 'Papaya maradol madura', qty1: '½ papaya (o 1 chica)', price1: 24, qty2: '1 mediana', price2: 42, freshNote: '🔪 Compra fresca cada semana: abierta dura ~3 días', stage: 'transicion' },
                { id: 'melon', shortName: 'Melón', name: 'Melón chino maduro', qty1: '½ pieza (o 1 chico)', price1: 22, qty2: '1 pieza', price2: 38, freshNote: '🔪 Compra ½ melón por semana: abierto dura ~3 días', stage: 'transicion' },
                { id: 'fresas', shortName: 'Fresas', name: 'Fresas frescas (para lavar y desinfectar)', qty1: '250 g', price1: 42, qty2: '500 g', price2: 84, freshNote: '🛒 Comprar frescas por semana', stage: 'transicion' },
                { id: 'cilantro', shortName: 'Cilantro fresco', name: 'Cilantro fresco (aroma suave)', qty1: '1 manojo', price1: 10, qty2: '2 manojos', price2: 20, freshNote: '🛒 Reponer fresco en Semana 4', stage: 'transicion' },
                { id: 'moras_azules', shortName: 'Moras azules / arándanos', name: 'Moras azules / arándanos frescos (para hot cakes, bowls y colaciones)', qty1: '1 cajita 170 g', price1: 48, qty2: '2 cajitas', price2: 96, freshNote: '🛒 Comprar frescas por semana', stage: 'transicion' },
                { id: 'betabel', shortName: 'Betabel', name: 'Betabel fresco (para cocer suave)', qty1: '2 piezas', price1: 18, qty2: '4 piezas', price2: 36, freshNote: '🛒 Comprar frescas por semana', stage: 'nutriologa' },
                { id: 'setas', shortName: 'Setas frescas', name: 'Setas frescas (para cocer muy bien)', qty1: '200 g', price1: 32, qty2: '400 g', price2: 64, freshNote: '🛒 Comprar frescas por semana', stage: 'nutriologa' },
                { id: 'uvas', shortName: 'Uvas sin semilla', name: 'Uvas sin semilla (porción medida)', qty1: '500 g', price1: 45, qty2: '1 kg', price2: 90, freshNote: '🛒 Comprar frescas por semana', stage: 'nutriologa' }
            ]
        },
        {
            category: 'Cereales y Carbohidratos',
            icon: '🍚',
            items: [
                { id: 'tortilla', shortName: 'Tortillas de maíz', name: 'Tortillas de maíz (tacos, entomatadas y quesadillas)', qty1: '750 g', price1: 20, qty2: '1.5 kg', price2: 40, freshNote: '❄️ Puedes refrigerar o congelar' },
                { id: 'pan_blanco', shortName: 'Pan blanco', name: 'Pan blanco de caja (para tostar y sándwiches)', qty1: '1 paq. 620 g', price1: 49, qty2: '2 paq. 620 g', price2: 98 },
                { id: 'galletas_avena', shortName: 'Galletas de avena', name: 'Galletas de avena sencillas (sin nueces ni chocolate)', qty1: '1 paq. 220 g', price1: 34, qty2: '2 paq.', price2: 68 },
                { id: 'avena', shortName: 'Avena', name: 'Avena en hojuelas (harina en TM6, hot cakes, crepas y bowls)', qty1: '500 g', price1: 26, qty2: '1 kg', price2: 48 },
                { id: 'arroz', shortName: 'Arroz blanco', name: 'Arroz blanco', qty1: '1 kg', price1: 32, qty2: '1.5 kg', price2: 48 },
                { id: 'pasta', shortName: 'Pasta blanca', name: 'Pasta blanca (fideo, letras/estrellitas y espagueti)', qty1: '2 paq. 200 g', price1: 24, qty2: '4 paq. 200 g', price2: 48 },
                { id: 'maicena', shortName: 'Maicena', name: 'Fécula de maíz (maicena natural)', qty1: '1 caja 160 g', price1: 22, qty2: '1 caja (rinde 2 sem.)', price2: 22 },
                { id: 'galletas_saladas', shortName: 'Galletas saladas', name: 'Galletas saladas sencillas (sin mantequilla)', qty1: '240 g', price1: 35, qty2: '480 g', price2: 70 },
                { id: 'galletas_maria', shortName: 'Galletas María', name: 'Galletas tipo María', qty1: '3 rollos', price1: 38, qty2: '5 rollos', price2: 63 },
                { id: 'pan_integral', shortName: 'Pan integral suave', name: 'Pan integral suave de caja (sin semillas enteras)', qty1: '1 paq. 620 g', price1: 54, qty2: '2 paq.', price2: 108, stage: 'transicion' },
                { id: 'tostadas_horneadas', shortName: 'Tostadas horneadas', name: 'Tostadas de maíz horneadas (sin aceite frito)', qty1: '1 paq. 200 g', price1: 32, qty2: '2 paq.', price2: 64, stage: 'transicion' },
                { id: 'tortilla_harina_integral', shortName: 'Tortillas integrales', name: 'Tortillas de harina integral suaves (wraps)', qty1: '1 paq. 10 pzas', price1: 34, qty2: '2 paq.', price2: 68, stage: 'transicion' }
            ]
        },
        {
            category: 'Lácteos Ligeros (Opcional)',
            icon: '🥛',
            items: [
                { id: 'panela', shortName: 'Queso panela', name: 'Queso panela deslactosado o bajo en grasa (tacos, omelette y quesadillas)', qty1: '500 g', price1: 98, qty2: '1 kg', price2: 196, freshNote: '🛒 Mejor comprar 1 por semana' },
                { id: 'requeson', shortName: 'Requesón / cottage', name: 'Requesón o queso cottage deslactosado', qty1: '250 g', price1: 52, qty2: '500 g', price2: 104, freshNote: '🛒 Mejor comprar 1 por semana' },
                { id: 'yogur', shortName: 'Yogur deslactosado', name: 'Yogur natural deslactosado sin azúcar', qty1: '900 g', price1: 58, qty2: '1.8 kg (2 botes)', price2: 116 },
                { id: 'queso_oaxaca', shortName: 'Queso Oaxaca ligero', name: 'Queso Oaxaca reducido en grasa', qty1: '250 g', price1: 62, qty2: '500 g', price2: 124, freshNote: '🛒 Mejor comprar 1 por semana', stage: 'transicion' },
                { id: 'bebida_avena', shortName: 'Bebida de avena', name: 'Bebida de avena sin azúcar (o leche deslactosada light)', qty1: '1.5 litros', price1: 54, qty2: '3 litros', price2: 108, freshNote: '❄️ Refrigerar solo el cartón abierto', stage: 'transicion' },
                { id: 'queso_cottage', shortName: 'Queso cottage', name: 'Queso cottage bajo en grasa (deslactosado si lo encuentras)', qty1: '1 bote 400 g', price1: 62, qty2: '2 botes', price2: 124, freshNote: '🛒 Mejor comprar 1 por semana', stage: 'nutriologa' }
            ]
        },
        {
            category: 'Líquidos, Aderezos y Extras',
            icon: '🍵',
            items: [
                { id: 'mayonesa', shortName: 'Mayonesa ligera', name: 'Mayonesa ligera o con aceite de oliva (toque suave)', qty1: '1 frasco 250 g', price1: 38, qty2: '1 frasco (rinde 2 sem.)', price2: 38 },
                { id: 'te_manzanilla', shortName: 'Té de manzanilla', name: 'Té de manzanilla', qty1: '25 sobres', price1: 26, qty2: '25 sobres (rinde 2 sem.)', price2: 26 },
                { id: 'te_hierbabuena', shortName: 'Té de hierbabuena', name: 'Té de hierbabuena', qty1: '25 sobres', price1: 26, qty2: '25 sobres (rinde 2 sem.)', price2: 26 },
                { id: 'te_tila', shortName: 'Té de tila', name: 'Té de tila o toronjil (relajante digestivo)', qty1: '25 sobres', price1: 32, qty2: '25 sobres (rinde 2 sem.)', price2: 32 },
                { id: 'canela', shortName: 'Canela en raja', name: 'Canela en raja o molida (hot cakes, compotas y atole)', qty1: '1 bolsita', price1: 18, qty2: '1 bolsita (rinde 2 sem.)', price2: 18 },
                { id: 'suero', shortName: 'Suero oral', name: 'Suero oral / electrolitos (días con diarrea)', qty1: '2 botellas', price1: 56, qty2: '4 botellas', price2: 112 },
                { id: 'gelatina', shortName: 'Gelatina de agua', name: 'Gelatina de agua (manzana o uva)', qty1: '2 sobres', price1: 30, qty2: '4 sobres', price2: 60 },
                { id: 'aceite_oliva', shortName: 'Aceite de oliva', name: 'Aceite de oliva (uso mínimo, rinde semanas)', qty1: '250 ml', price1: 95, qty2: '250 ml (rinde semanas)', price2: 95 },
                { id: 'crema_cacahuate', shortName: 'Crema de cacahuate', name: 'Crema de cacahuate natural lisa (sin trozos ni azúcar)', qty1: '1 frasco 250 g', price1: 65, qty2: '1 frasco (rinde 2 sem.)', price2: 65, stage: 'transicion' },
                { id: 'miel', shortName: 'Miel natural', name: 'Miel de abeja natural (toque suave)', qty1: '1 frasco 250 g', price1: 55, qty2: '1 frasco (rinde semanas)', price2: 55, stage: 'transicion' },
                { id: 'limon', shortName: 'Limón', name: 'Limones (uso muy suave en transición)', qty1: '4 piezas', price1: 12, qty2: '8 piezas', price2: 24, stage: 'transicion' },
                { id: 'polvo_hornear', shortName: 'Polvo p/ hornear y vainilla', name: 'Polvo para hornear y esencia de vainilla (hot cakes esponjosos)', qty1: '1 lata + esencia', price1: 42, qty2: 'Rinde meses', price2: 42, stage: 'transicion' },
                { id: 'miel_maple', shortName: 'Miel de maple pura', name: 'Miel de maple pura natural (topping para hot cakes y crepas)', qty1: '1 botella 250 ml', price1: 95, qty2: 'Rinde semanas', price2: 95, stage: 'transicion' },
                { id: 'gelatina_sin_azucar', shortName: 'Gelatina sin azúcar', name: 'Gelatina de agua sin azúcar (apta SOP)', qty1: '2 sobres', price1: 34, qty2: '4 sobres', price2: 68, stage: 'nutriologa' }
            ]
        },
        {
            category: 'Semillas y Grasas Buenas',
            icon: '🌰',
            items: [
                { id: 'nuez', shortName: 'Nuez de Castilla', name: 'Nuez de Castilla en mitades (omega-3 y SOP)', qty1: '100 g', price1: 45, qty2: '200 g', price2: 90, freshNote: '🫙 Guardar en frasco hermético; rinde 2 semanas', stage: 'nutriologa' },
                { id: 'almendra', shortName: 'Almendras naturales', name: 'Almendras naturales sin sal (grasas buenas y SOP)', qty1: '100 g', price1: 38, qty2: '200 g', price2: 76, freshNote: '🫙 Guardar en frasco hermético; rinde 2 semanas', stage: 'nutriologa' }
            ]
        }
    ],

    // Ingredientes clave de cada platillo (vinculados por id a SHOPPING_LIST para el cálculo de Alacena)
    MEAL_INGREDIENTS: {
        // Desayunos
        d1: ['huevo', 'pan_blanco', 'manzana'],
        d2: ['panela', 'calabacita', 'pan_blanco'],
        d3: ['yogur', 'manzana', 'galletas_maria'],
        d4: ['huevo', 'jamon_pavo', 'pan_blanco'],
        d5: ['avena', 'platano'],
        d6: ['huevo', 'chayote', 'jamon_pavo', 'pan_blanco'],
        d7: ['pan_blanco', 'requeson', 'pera'],
        d8: ['tortilla', 'pollo', 'calabacita'],
        d9: ['tortilla', 'panela', 'flor_calabaza'],
        d10: ['pan_blanco', 'huevo', 'pera'],
        d11: ['avena', 'platano', 'pan_blanco'],
        d12: ['pan_blanco', 'panela', 'flor_calabaza'],
        d13: ['pan_integral', 'aguacate', 'huevo'],
        d14: ['huevo', 'espinaca', 'champinones', 'panela', 'tortilla'],
        d15: ['avena', 'platano', 'huevo', 'miel'],
        d16: ['huevo', 'jitomate', 'cilantro', 'tortilla'],
        d17: ['papaya', 'yogur', 'avena', 'miel'],
        d18: ['tortilla', 'queso_oaxaca', 'champinones', 'cilantro'],
        d19: ['avena', 'huevo', 'bebida_avena', 'polvo_hornear', 'moras_azules', 'miel_maple'],
        d20: ['avena', 'huevo', 'bebida_avena', 'polvo_hornear', 'yogur', 'fresas', 'miel_maple'],
        d21: ['avena', 'huevo', 'bebida_avena', 'polvo_hornear', 'platano', 'crema_cacahuate', 'canela'],
        d22: ['avena', 'huevo', 'bebida_avena', 'polvo_hornear', 'manzana', 'requeson', 'canela'],
        d23: ['avena', 'bebida_avena', 'moras_azules', 'crema_cacahuate', 'canela'],
        d24: ['avena', 'huevo', 'bebida_avena', 'platano', 'yogur', 'miel_maple'],
        d25: ['ejotes', 'huevo', 'queso_cottage', 'tortilla', 'aceite_oliva'],
        d26: ['tortilla', 'panela', 'huevo', 'aceite_oliva'],
        d27: ['huevo', 'setas', 'panela', 'tortilla', 'aceite_oliva'],
        d28: ['pan_integral', 'requeson', 'aguacate', 'chayote', 'betabel'],
        d29: ['pollo', 'jitomate', 'tortilla', 'aceite_oliva'],
        // Colación matutina
        c1_1: ['manzana'],
        c1_2: ['gelatina', 'galletas_maria'],
        c1_3: ['pan_blanco', 'panela'],
        c1_4: ['zanahoria'],
        c1_5: ['platano', 'galletas_maria'],
        c1_6: ['pera'],
        c1_7: ['maicena'],
        c1_8: ['chayote'],
        c1_9: ['galletas_avena', 'te_manzanilla'],
        c1_10: ['camote', 'manzana'],
        c1_11: ['tortilla', 'panela'],
        c1_12: ['pan_blanco', 'platano'],
        c1_13: ['papaya', 'miel'],
        c1_14: ['melon'],
        c1_15: ['pan_integral', 'crema_cacahuate', 'platano'],
        c1_16: ['yogur', 'fresas', 'miel'],
        c1_17: ['tostadas_horneadas', 'aguacate', 'panela'],
        c1_18: ['avena', 'huevo', 'bebida_avena', 'moras_azules', 'yogur'],
        c1_19: ['moras_azules', 'avena', 'bebida_avena', 'miel'],
        c1_20: ['manzana', 'requeson', 'canela', 'miel'],
        c1_21: ['manzana', 'almendra', 'canela'],
        c1_22: ['moras_azules', 'queso_cottage', 'nuez'],
        c1_23: ['uvas', 'nuez'],
        c1_24: ['avena', 'almendra', 'manzana', 'canela'],
        // Comidas
        m1: ['pollo', 'arroz', 'zanahoria', 'calabacita'],
        m2: ['pescado', 'papa', 'zanahoria'],
        m3: ['pollo', 'pasta', 'calabacita'],
        m4: ['arroz', 'pollo', 'zanahoria', 'calabacita'],
        m5: ['pescado', 'pasta', 'zanahoria'],
        m6: ['carne_pavo', 'arroz', 'zanahoria', 'chayote'],
        m7: ['pollo', 'camote', 'calabacita'],
        m8: ['arroz', 'atun', 'zanahoria'],
        m9: ['tortilla', 'pollo', 'papa', 'chayote'],
        m10: ['pescado', 'papa', 'calabacita'],
        m11: ['atun', 'papa', 'zanahoria', 'mayonesa', 'pan_blanco'],
        m12: ['tortilla', 'pollo', 'flor_calabaza', 'panela'],
        m13: ['pescado', 'camote', 'calabacita'],
        m14: ['pasta', 'pollo', 'flor_calabaza', 'chayote'],
        m15: ['tortilla', 'atun', 'flor_calabaza', 'arroz'],
        m16: ['salmon', 'arroz', 'ejotes', 'aceite_oliva'],
        m17: ['pollo', 'jitomate', 'arroz', 'zanahoria', 'cilantro'],
        m18: ['res_magra', 'papa', 'zanahoria', 'ejotes', 'jitomate', 'tortilla'],
        m19: ['pasta', 'pollo', 'jitomate', 'espinaca', 'aceite_oliva'],
        m20: ['tostadas_horneadas', 'pollo', 'jitomate', 'aguacate'],
        m21: ['res_magra', 'nopales', 'camote', 'tortilla'],
        m22: ['lentejas', 'pollo', 'zanahoria', 'jitomate', 'cilantro'],
        m23: ['salmon', 'arroz', 'aguacate', 'calabacita', 'limon'],
        m24: ['arroz', 'pollo', 'champinones', 'espinaca', 'aceite_oliva'],
        m25: ['pescado', 'zanahoria', 'papa', 'ejotes', 'aceite_oliva'],
        m26: ['pollo', 'zanahoria', 'ejotes', 'tortilla', 'aguacate'],
        m27: ['carne_pavo', 'zanahoria', 'calabacita', 'tortilla', 'aguacate'],
        m28: ['pollo', 'calabacita', 'chayote', 'aceite_oliva', 'tortilla'],
        m29: ['res_magra', 'jitomate', 'chayote', 'betabel', 'tortilla', 'aguacate'],
        m30: ['pescado', 'arroz', 'betabel', 'aceite_oliva'],
        // Colación vespertina
        c2_1: ['galletas_saladas', 'te_manzanilla'],
        c2_2: ['manzana'],
        c2_3: ['yogur', 'galletas_maria'],
        c2_4: ['papa'],
        c2_5: ['camote'],
        c2_6: ['jamon_pavo', 'galletas_saladas'],
        c2_7: ['pan_blanco', 'platano'],
        c2_8: ['gelatina', 'pera'],
        c2_9: ['galletas_avena', 'pera'],
        c2_10: ['camote', 'pan_blanco'],
        c2_11: ['tortilla', 'flor_calabaza'],
        c2_12: ['pan_blanco', 'panela'],
        c2_13: ['manzana', 'crema_cacahuate'],
        c2_14: ['tostadas_horneadas', 'requeson', 'aguacate'],
        c2_15: ['platano', 'fresas', 'yogur'],
        c2_16: ['jamon_pavo', 'aguacate', 'galletas_avena'],
        c2_17: ['melon', 'papaya', 'galletas_avena'],
        c2_18: ['avena', 'huevo', 'bebida_avena', 'pera', 'canela', 'miel_maple'],
        c2_19: ['arroz', 'bebida_avena', 'manzana', 'canela', 'miel_maple'],
        c2_20: ['aguacate', 'requeson', 'tostadas_horneadas', 'limon'],
        c2_21: ['melon', 'nuez'],
        c2_22: ['platano', 'nuez'],
        c2_23: ['manzana', 'canela', 'nuez'],
        c2_24: ['jamon_pavo', 'queso_cottage', 'aguacate'],
        // Cenas
        n1: ['pan_blanco', 'panela', 'jamon_pavo'],
        n2: ['arroz', 'pollo', 'zanahoria'],
        n3: ['papa', 'huevo', 'calabacita'],
        n4: ['zanahoria', 'papa', 'pan_blanco'],
        n5: ['calabacita', 'chayote', 'pan_blanco'],
        n6: ['pasta', 'huevo', 'zanahoria'],
        n7: ['pescado', 'arroz'],
        n8: ['atun', 'pan_blanco', 'papa'],
        n9: ['tortilla', 'panela', 'flor_calabaza'],
        n10: ['pan_blanco', 'atun', 'mayonesa'],
        n11: ['papa', 'zanahoria', 'pollo', 'pan_blanco'],
        n12: ['camote', 'huevo', 'calabacita'],
        n13: ['tortilla', 'panela', 'jamon_pavo', 'flor_calabaza'],
        n14: ['tortilla_harina_integral', 'pollo', 'espinaca', 'aguacate'],
        n15: ['tortilla', 'pollo', 'jitomate', 'panela'],
        n16: ['pan_integral', 'atun', 'aguacate', 'espinaca'],
        n17: ['tortilla', 'queso_oaxaca', 'champinones', 'flor_calabaza'],
        n18: ['jitomate', 'pollo', 'pan_integral', 'aceite_oliva'],
        n19: ['tortilla', 'nopales', 'panela', 'aguacate', 'cilantro'],
        n20: ['champinones', 'papa', 'pollo', 'aceite_oliva', 'pan_integral'],
        n21: ['camote', 'zanahoria', 'huevo', 'aceite_oliva'],
        n22: ['chayote', 'queso_cottage', 'aguacate', 'tortilla'],
        n23: ['pollo', 'tostadas_horneadas', 'setas', 'aguacate'],
        n24: ['tostadas_horneadas', 'panela', 'aguacate', 'chayote'],
        n25: ['pan_integral', 'jamon_pavo', 'aguacate', 'calabacita'],
        n26: ['pasta', 'carne_pavo', 'panela', 'aceite_oliva']
    },

    UTENSILS_DATA: [
        {
            name: 'Thermomix TM6 (v 6-0 · Todo en uno)',
            icon: '🤖',
            priceRange: '✅ Ya la tienes',
            owned: true,
            usedIn: 'Moler harina de avena en 10 seg, mezclar masa de hot cakes, cocinar al vapor en Varoma, cremas, compotas, caldillos, deshebrar pollo en 4 seg, licuados y huevos al punto.',
            whyHelps: 'Sustituye olla, vaporera, licuadora, batidora y procesador en un solo vaso con control exacto de temperatura para no quemar grasas ni sobrecocer verduras.',
            alternative: 'Se complementa perfecto con un sartén antiadherente o comal para dorar los hot cakes y las quesadillas.'
        },
        {
            name: 'Sartén antiadherente',
            icon: '🍳',
            priceRange: '$220 – $450 MXN',
            usedIn: 'Huevos revueltos, omelette de claras, queso panela asado, pan francés y pescado a la plancha.',
            whyHelps: 'Permite cocinar sin aceite o con apenas 2 gotas, evitando grasas quemadas que irritan el colon.',
            alternative: 'Comal de teflón o usar papel encerado/aluminio sobre un sartén común.'
        },
        {
            name: 'Olla mediana y olla pequeña con tapa',
            icon: '🍲',
            priceRange: '$250 – $550 MXN',
            usedIn: 'Caldo de pollo, albóndigas en caldillo, arroz blanco, avena, papillas, atole de maicena, sopas y compotas.',
            whyHelps: 'La cocción hervida ablanda las fibras vegetales y hace que los alimentos sean mucho más fáciles de digerir.',
            alternative: 'Con una sola olla mediana con tapa puedes preparar casi todo en tandas.'
        },
        {
            name: 'Vaporera (o cesta plegable)',
            icon: '♨️',
            priceRange: '$120 – $280 MXN',
            usedIn: 'Flor de calabaza, pescado al vapor, peras, calabacitas, chayotes, zanahorias y verduras suaves.',
            whyHelps: 'Cocina sin grasa y conserva mejor el sabor y nutrientes sin dejar los alimentos aguados.',
            alternative: 'Coloca un colador metálico sobre una olla con 2 dedos de agua hirviendo y tápalo.'
        },
        {
            name: 'Pelador de verduras',
            icon: '🔪',
            priceRange: '$35 – $90 MXN',
            usedIn: 'Manzanas, peras, papas, camotes, chayotes, zanahorias y calabacitas en casi todas las comidas.',
            whyHelps: 'Retira rápido la cáscara (fibra insoluble) que suele raspar, generar gases o empeorar la diarrea.',
            alternative: 'Cuchillo pequeño bien afilado (mondador).'
        },
        {
            name: 'Colador metálico y espumadera',
            icon: '🥣',
            priceRange: '$60 – $140 MXN',
            usedIn: 'Desgrasar caldo, escurrir latas de atún en agua, pasta blanca y lavar flor de calabaza.',
            whyHelps: 'Quitar la capa de grasa del caldo de pollo evita cólicos y pesadez estomacal.',
            alternative: 'Dejar enfriar un poco el caldo y retirar la grasa superficial con una cuchara grande o servilleta.'
        },
        {
            name: 'Machacador de papas',
            icon: '🥔',
            priceRange: '$70 – $150 MXN',
            usedIn: 'Papilla de camote dulce, puré de papa, compota de manzana, plátano machacado y papillas sedosas.',
            whyHelps: 'Logra texturas de papilla suave que reducen el esfuerzo digestivo cuando hay inflamación o dolor.',
            alternative: 'Un tenedor resistente presionando mientras la verdura o fruta sigue caliente.'
        },
        {
            name: 'Licuadora',
            icon: '🌪️',
            priceRange: '$550 – $1,200 MXN',
            usedIn: 'Papillas y cremas aterciopeladas de zanahoria, papa, calabacita y chayote sin lácteos.',
            whyHelps: 'Tritura completamente los vegetales para cenas suaves que no generan gases.',
            alternative: 'Licuadora de inmersión (de mano) o machacar muy bien y pasar por un colador.'
        },
        {
            name: 'Tostador de pan o comal',
            icon: '🍞',
            priceRange: '$280 – $500 MXN (tostador) / $120 MXN (comal)',
            usedIn: 'Quesadillas al comal, pan blanco tostado, tortillas de maíz tibias, sincronizadas y crutones caseros.',
            whyHelps: 'Tostar el pan descompone parcialmente los almidones y elimina humedad, evitando inflamación.',
            alternative: 'Tostar el pan a fuego muy bajo directamente en un sartén seco.'
        },
        {
            name: 'Refractario apto para microondas/horno y papel aluminio',
            icon: '🥡',
            priceRange: '$90 – $200 MXN',
            usedIn: 'Manzana asada suave, pescado empapelado con verduras y guardar porciones para la semana.',
            whyHelps: 'Permite preparar colaciones calientes en 3 minutos y conservar porciones higiénicas para el día siguiente.',
            alternative: 'Cocer la manzana tapada en olla pequeña con 3 cucharadas de agua.'
        },
        {
            name: 'Tabla de picar y cuchillo de cocina',
            icon: '🪵',
            priceRange: '$120 – $260 MXN',
            usedIn: 'Limpiar flor de calabaza, picar camote, dessemillar calabacita y trocear pechuga y queso panela.',
            whyHelps: 'Cortar en trozos pequeños ayuda a cocinar parejo y a masticar mejor cada bocado.',
            alternative: 'Usa una tabla distinta para carnes crudas y verduras.'
        }
    ],

    THERMOMIX_SHORTCUTS: [
        {
            title: 'Harina de avena casera',
            setting: '10–15 seg / Vel 10',
            detail: 'Coloca hojuelas de avena en el vaso seco para lograr harina fina lista para hot cakes y papillas.'
        },
        {
            title: 'Masa de hot cakes sin grumos',
            setting: '15 seg / Vel 5',
            detail: 'Agrega harina de avena, huevo, bebida de avena, polvo para hornear y fruta; baja restos con espátula.'
        },
        {
            title: 'Deshebrar pechuga cocida',
            setting: '4 seg / ↺ Giro inverso / Vel 4',
            detail: 'Deshebra pechuga tibia en segundos sin esfuerzo; repite 2 seg si la prefieres más fina.'
        },
        {
            title: 'Compotas y papillas sedosas',
            setting: '10–12 min / 100 °C / Vel 1 + 15 seg / Vel 7–9',
            detail: 'Cuece fruta o camote sin quemarse y tritura al punto exacto para estómago sensible.'
        },
        {
            title: 'Vapor en recipiente Varoma',
            setting: '15–20 min / Varoma / Vel 1',
            detail: 'Pescado blanco, salmón, chayote, ejotes y flor de calabaza al vapor sin una gota de aceite.'
        },
        {
            title: 'Cremas y caldillos sin colar',
            setting: '15 min / 100 °C / Vel 1 + 40 seg / Vel 5→10',
            detail: 'Cocina y tritura jitomate pelado o verduras a máxima suavidad en un solo vaso.'
        }
    ],

    DAYS: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],

    // Plan rotativo de 14 días con las preferencias favoritas integradas
    DEFAULT_TWO_WEEK_PLAN: [
        // Semana 1
        { desayuno: 'd9', colacion1: 'c1_9', comida: 'm11', colacion2: 'c2_9', cena: 'n9' },
        { desayuno: 'd1', colacion1: 'c1_10', comida: 'm2', colacion2: 'c2_10', cena: 'n5' },
        { desayuno: 'd10', colacion1: 'c1_5', comida: 'm12', colacion2: 'c2_2', cena: 'n10' },
        { desayuno: 'd5', colacion1: 'c1_6', comida: 'm13', colacion2: 'c2_6', cena: 'n6' },
        { desayuno: 'd2', colacion1: 'c1_4', comida: 'm3', colacion2: 'c2_9', cena: 'n11' },
        { desayuno: 'd11', colacion1: 'c1_7', comida: 'm14', colacion2: 'c2_11', cena: 'n4' },
        { desayuno: 'd8', colacion1: 'c1_8', comida: 'm10', colacion2: 'c2_3', cena: 'n13' },
        // Semana 2 · requesón agrupado Lun y Mié (días 8 y 10)
        { desayuno: 'd7', colacion1: 'c1_9', comida: 'm4', colacion2: 'c2_8', cena: 'n8' },
        { desayuno: 'd9', colacion1: 'c1_5', comida: 'm11', colacion2: 'c2_1', cena: 'n9' },
        { desayuno: 'd7', colacion1: 'c1_10', comida: 'm5', colacion2: 'c2_5', cena: 'n2' },
        { desayuno: 'd10', colacion1: 'c1_6', comida: 'm6', colacion2: 'c2_10', cena: 'n12' },
        { desayuno: 'd12', colacion1: 'c1_11', comida: 'm7', colacion2: 'c2_9', cena: 'n3' },
        { desayuno: 'd8', colacion1: 'c1_4', comida: 'm15', colacion2: 'c2_7', cena: 'n1' },
        { desayuno: 'd11', colacion1: 'c1_9', comida: 'm12', colacion2: 'c2_4', cena: 'n11' }
    ],

    // Plan progresivo de 14 días para transición a dieta regular (Semanas 3 y 4)
    DEFAULT_TRANSITION_PLAN: [
        // Semana 3 (Transición suave: 1 a 3 novedades por día combinadas con dieta blanda)
        // Perecederos agrupados: papaya Lun–Mié, melón Mié–Vie, champiñones Mié/Vie, flor Vie–Sáb
        { desayuno: 'd13', colacion1: 'c1_13', comida: 'm17', colacion2: 'c2_9', cena: 'n18' },
        { desayuno: 'd17', colacion1: 'c1_17', comida: 'm16', colacion2: 'c2_16', cena: 'n5' },
        { desayuno: 'd14', colacion1: 'c1_5', comida: 'm25', colacion2: 'c2_17', cena: 'n15' },
        { desayuno: 'd19', colacion1: 'c1_14', comida: 'm19', colacion2: 'c2_18', cena: 'n14' },
        { desayuno: 'd18', colacion1: 'c1_14', comida: 'm20', colacion2: 'c2_14', cena: 'n9' },
        { desayuno: 'd22', colacion1: 'c1_15', comida: 'm12', colacion2: 'c2_13', cena: 'n16' },
        { desayuno: 'd23', colacion1: 'c1_19', comida: 'm23', colacion2: 'c2_19', cena: 'n21' },
        // Semana 4 (Hacia dieta regular: res magra, nopales, fresas, lentejas bien cocidas)
        // Perecederos agrupados: melón Mar–Jue, papaya Mié–Vie, fresas Vie–Dom, flor Vie–Sáb
        { desayuno: 'd13', colacion1: 'c1_20', comida: 'm18', colacion2: 'c2_20', cena: 'n14' },
        { desayuno: 'd21', colacion1: 'c1_14', comida: 'm21', colacion2: 'c2_13', cena: 'n18' },
        { desayuno: 'd16', colacion1: 'c1_15', comida: 'm24', colacion2: 'c2_17', cena: 'n19' },
        { desayuno: 'd17', colacion1: 'c1_14', comida: 'm22', colacion2: 'c2_1', cena: 'n20' },
        { desayuno: 'd15', colacion1: 'c1_13', comida: 'm20', colacion2: 'c2_15', cena: 'n9' },
        { desayuno: 'd24', colacion1: 'c1_16', comida: 'm19', colacion2: 'c2_16', cena: 'n17' },
        { desayuno: 'd20', colacion1: 'c1_17', comida: 'm23', colacion2: 'c2_13', cena: 'n16' }
    ],

    // Plan actual de 14 días basado en la consulta nutricional (1,300 kcal · gastritis + colitis + SOP)
    DEFAULT_NUTRIOLOGA_PLAN: [
        // Semana A (Días 1–7) · melón Mar–Jue, moras Mar/Jue, setas Mar–Mié, requesón Jue–Vie, flor Dom 2x
        { desayuno: 'd25', colacion1: 'c1_21', comida: 'm26', colacion2: 'c2_24', cena: 'n22' },
        { desayuno: 'd26', colacion1: 'c1_22', comida: 'm30', colacion2: 'c2_21', cena: 'n23' },
        { desayuno: 'd27', colacion1: 'c1_23', comida: 'm27', colacion2: 'c2_21', cena: 'n24' },
        { desayuno: 'd28', colacion1: 'c1_22', comida: 'm28', colacion2: 'c2_21', cena: 'n25' },
        { desayuno: 'd6',  colacion1: 'c1_21', comida: 'm29', colacion2: 'c2_14', cena: 'n26' },
        { desayuno: 'd13', colacion1: 'c1_8',  comida: 'm16', colacion2: 'c2_23', cena: 'n12' },
        { desayuno: 'd9',  colacion1: 'c1_24', comida: 'm24', colacion2: 'c2_13', cena: 'n9'  },
        // Semana B (Días 8–14) · melón Lun–Mié, champiñones/espinaca Dom–Lun, setas Mar–Mié, requesón Vie–Sáb, moras Vie/Dom
        { desayuno: 'd14', colacion1: 'c1_23', comida: 'm1',  colacion2: 'c2_21', cena: 'n22' },
        { desayuno: 'd27', colacion1: 'c1_6',  comida: 'm26', colacion2: 'c2_21', cena: 'n16' },
        { desayuno: 'd26', colacion1: 'c1_24', comida: 'm2',  colacion2: 'c2_21', cena: 'n23' },
        { desayuno: 'd25', colacion1: 'c1_21', comida: 'm28', colacion2: 'c2_22', cena: 'n24' },
        { desayuno: 'd28', colacion1: 'c1_22', comida: 'm6',  colacion2: 'c2_24', cena: 'n2'  },
        { desayuno: 'd8',  colacion1: 'c1_17', comida: 'm30', colacion2: 'c2_14', cena: 'n26' },
        { desayuno: 'd1',  colacion1: 'c1_22', comida: 'm27', colacion2: 'c2_23', cena: 'n21' }
    ],

    // Alimentos perecederos que vienen en pieza grande, manojo, charola o bote y conviene
    // terminar en pocos días una vez abiertos para evitar desperdicio.
    FRUTAS_GRANDES: {
        melon: {
            nombre: 'Melón',
            emoji: '🍈',
            articulo: 'el',
            abiertoTxt: 'abierto',
            unidad: 'taza',
            unidadPlural: 'tazas',
            tazasPorPieza: 5,
            envase: 'una pieza (~5 tazas)',
            vidaAbiertaDias: 3,
            minUsos: 2,
            maxRepartir: 2,
            slots: ['colacion1', 'colacion2'],
            compra: 'Para 2–3 tazas basta con ½ melón chino (en el súper lo venden partido y con plástico).',
            conservacion: 'Pártelo en cubos, guárdalo en recipiente hermético en el refrigerador y sácalo 15 min antes de comerlo (no helado).'
        },
        papaya: {
            nombre: 'Papaya',
            emoji: '🧡',
            articulo: 'la',
            abiertoTxt: 'abierta',
            unidad: 'taza',
            unidadPlural: 'tazas',
            tazasPorPieza: 6,
            envase: 'una pieza (~6 tazas)',
            vidaAbiertaDias: 3,
            minUsos: 2,
            maxRepartir: 2,
            slots: ['colacion1', 'desayuno', 'colacion2'],
            compra: 'Para 2–3 tazas pide ½ papaya o un trozo; la maradol mediana entera rinde ~6 tazas.',
            conservacion: 'Retira semillas, córtala en cubos y guárdala tapada en refrigerador; se ablanda rápido después del 3er día.'
        },
        fresas: {
            nombre: 'Fresas',
            emoji: '🍓',
            articulo: 'las',
            abiertoTxt: 'abiertas',
            unidad: 'porción',
            unidadPlural: 'porciones',
            envase: '1 charola (250 g)',
            vidaAbiertaDias: 3,
            minUsos: 2,
            maxRepartir: 2,
            slots: ['colacion1', 'colacion2', 'desayuno'],
            compra: 'Una charola de 250 g rinde 2–3 porciones.',
            conservacion: 'Lava y desinfecta solo las que vas a comer ese día; el resto guárdalas secas en refrigerador.'
        },
        flor_calabaza: {
            nombre: 'Flor de calabaza',
            emoji: '🌼',
            articulo: 'la',
            abiertoTxt: 'fresca',
            unidad: 'porción',
            unidadPlural: 'porciones',
            envase: '1 manojo fresco',
            vidaAbiertaDias: 3,
            minUsos: 2,
            maxRepartir: 1,
            slots: ['desayuno', 'comida', 'cena', 'colacion2'],
            compra: 'Un manojo rinde 2 porciones generosas y se marchita muy rápido.',
            conservacion: 'Envuélvela en servilleta de papel apenas húmeda dentro de bolsa abierta en el refrigerador (dura 2–3 días).'
        },
        champinones: {
            nombre: 'Champiñones',
            emoji: '🍄',
            articulo: 'los',
            abiertoTxt: 'abiertos',
            unidad: 'porción',
            unidadPlural: 'porciones',
            envase: '1 charola (225 g)',
            vidaAbiertaDias: 4,
            minUsos: 2,
            maxRepartir: 1,
            slots: ['desayuno', 'comida', 'cena'],
            compra: 'Una charola de 225 g rinde 2–3 platillos.',
            conservacion: 'Guárdalos en bolsa de papel o envueltos en servilleta (el plástico cerrado los humedece rápido).'
        },
        setas: {
            nombre: 'Setas',
            emoji: '🍄',
            articulo: 'las',
            abiertoTxt: 'abiertas',
            unidad: 'porción',
            unidadPlural: 'porciones',
            envase: '1 charola (200 g)',
            vidaAbiertaDias: 4,
            minUsos: 2,
            maxRepartir: 1,
            slots: ['desayuno', 'cena'],
            compra: 'Una charola de 200 g rinde 2–3 porciones.',
            conservacion: 'Guárdalas secas en bolsa de papel en el refrigerador; úsalas en 3–4 días.'
        },
        requeson: {
            nombre: 'Requesón',
            emoji: '🧀',
            articulo: 'el',
            abiertoTxt: 'abierto',
            unidad: 'porción',
            unidadPlural: 'porciones',
            envase: '1 bote (250 g)',
            vidaAbiertaDias: 4,
            minUsos: 2,
            maxRepartir: 1,
            slots: ['desayuno', 'colacion2', 'colacion1'],
            compra: 'Un bote de 250 g rinde ~3 porciones.',
            conservacion: 'Manténlo bien tapado en la parte más fría del refrigerador; una vez abierto dura 3–4 días.'
        },
        espinaca: {
            nombre: 'Espinaca baby',
            emoji: '🥬',
            articulo: 'la',
            abiertoTxt: 'abierta',
            unidad: 'porción',
            unidadPlural: 'porciones',
            envase: '1 bolsa (150 g)',
            vidaAbiertaDias: 4,
            minUsos: 2,
            maxRepartir: 1,
            slots: ['desayuno', 'comida', 'cena'],
            compra: 'Una bolsa de 150 g rinde 3–4 porciones cocidas.',
            conservacion: 'Pon una servilleta seca dentro de la bolsa para absorber humedad y alargar su frescura.'
        },
        moras_azules: {
            nombre: 'Moras azules',
            emoji: '🫐',
            articulo: 'las',
            abiertoTxt: 'abiertas',
            unidad: 'porción',
            unidadPlural: 'porciones',
            envase: '1 cajita (170 g)',
            vidaAbiertaDias: 4,
            minUsos: 2,
            maxRepartir: 1,
            slots: ['colacion1', 'desayuno'],
            compra: 'Una cajita de 170 g rinde ~2–3 porciones.',
            conservacion: 'Lávalas justo antes de comerlas; si sobran, se pueden congelar directo para licuados o hot cakes.'
        }
    },

    // Porción (en tazas) de fruta grande por receta cuando no es 1 unidad completa
    BIG_FRUIT_PORTIONS: {
        c2_17: { melon: 0.5, papaya: 0.5 }
    },

    // Reacomodo de planes guardados para agrupar perecederos (solo cambia casillas que sigan igual al plan original)
    BIG_FRUIT_PLAN_MIGRATION: {
        key: 'dieta_frutas_grandes_migr_v1',
        transitionPlan: [
            [1, 'desayuno', 'd19', 'd17'], [1, 'colacion1', 'c1_14', 'c1_17'],
            [2, 'colacion2', 'c2_13', 'c2_17'],
            [3, 'desayuno', 'd17', 'd19'], [3, 'colacion1', 'c1_17', 'c1_14'],
            [4, 'colacion1', 'c1_19', 'c1_14'],
            [5, 'colacion2', 'c2_17', 'c2_13'],
            [6, 'colacion1', 'c1_13', 'c1_19'],
            [10, 'desayuno', 'd15', 'd17'], [10, 'colacion1', 'c1_17', 'c1_14'],
            [11, 'desayuno', 'd17', 'd15'], [11, 'colacion1', 'c1_18', 'c1_13'],
            [13, 'colacion1', 'c1_14', 'c1_17']
        ],
        nutriologaPlan: [
            [2, 'colacion2', 'c2_22', 'c2_21'],
            [3, 'colacion2', 'c2_23', 'c2_21'],
            [4, 'colacion2', 'c2_14', 'c2_22'],
            [5, 'colacion2', 'c2_24', 'c2_23'],
            [8, 'colacion2', 'c2_16', 'c2_21'],
            [9, 'colacion2', 'c2_23', 'c2_21'],
            [13, 'colacion2', 'c2_21', 'c2_23']
        ]
    },

    PERISHABLE_PLAN_MIGRATION: {
        key: 'dieta_perecederos_migr_v2',
        weeklyPlan: [
            [9, 'desayuno', 'd5', 'd7']
        ],
        transitionPlan: [
            [0, 'cena', 'n9', 'n18'],
            [4, 'desayuno', 'd16', 'd18'], [4, 'cena', 'n18', 'n9'],
            [7, 'colacion1', 'c1_16', 'c1_20'],
            [11, 'cena', 'n15', 'n9'],
            [12, 'colacion1', 'c1_20', 'c1_16'],
            [13, 'cena', 'n19', 'n16']
        ],
        nutriologaPlan: [
            [3, 'colacion1', 'c1_24', 'c1_22'],
            [4, 'colacion2', 'c2_22', 'c2_14'],
            [6, 'colacion1', 'c1_22', 'c1_24'], [6, 'cena', 'n5', 'n9'],
            [7, 'desayuno', 'd25', 'd14'],
            [10, 'desayuno', 'd14', 'd25'],
            [13, 'colacion1', 'c1_23', 'c1_22']
        ]
    },

    // Registro central de etapas del plan
    STAGES: {
        nutriologa: {
            key: 'nutriologa',
            icon: '🩺',
            label: 'Mi plan actual',
            weekLabels: ['🩺 Semana A (Días 1–7)', '🩺 Semana B (Días 8–14)'],
            planStorageKey: 'dieta_nutriologa_plan_v1',
            shoppingCheckedKey: 'dieta_blanda_shopping_nutriologa_v1'
        },
        transicion: {
            key: 'transicion',
            icon: '🌱',
            label: 'Transición a Regular',
            weekLabels: ['🌱 Semana 3 · Transición Suave', '🥗 Semana 4 · Hacia Regular'],
            planStorageKey: 'dieta_blanda_transition_plan_v1',
            shoppingCheckedKey: 'dieta_blanda_shopping_transicion_v1'
        },
        blanda: {
            key: 'blanda',
            icon: '🥣',
            label: 'Dieta Blanda Base',
            weekLabels: ['📅 Semana 1 (Días 1–7)', '📅 Semana 2 (Días 8–14)'],
            planStorageKey: 'dieta_blanda_plan_v3',
            shoppingCheckedKey: 'dieta_blanda_shopping_v3'
        }
    },

    // Estado interno
    currentSubTab: 'semanal',
    planStage: 'transicion', // 'nutriologa' | 'transicion' | 'blanda'
    selectedWeek: 0, // 0 = Primera semana de la etapa, 1 = Segunda semana de la etapa
    selectedDayIndex: 0,
    selectedCatalogFilter: 'all',
    selectedCatalogStage: 'all', // 'all' | 'nutriologa' | 'transicion' | 'blanda' | 'hotcakes'
    catalogOnlyPantry: false,
    catalogOnlyThermomix: false,
    catalogOnlySafe: false,
    diarrheaMode: false,
    pantryMode: false,
    planControlsOpen: false,
    pantryFilter: 'all', // 'all' | 'plan' | 'shared' | 'transicion' | 'blanda' | 'hotcakes'
    pantrySearch: '',
    shoppingStage: 'transicion', // 'nutriologa' | 'transicion' | 'blanda'
    shoppingScope: 'week', // 'week' | 'stage'
    shoppingGroupBy: 'freshness', // 'freshness' | 'category'
    shoppingWeeks: 1, // 1 = Súper 1 semana, 2 = Súper 2 semanas
    shoppingStageFilter: 'all', // 'all' | 'missing_pantry' | 'new_only' | 'reused' | 'plan' | 'hotcakes'
    shoppingSearch: '',
    weeklyPlan: [],
    transitionPlan: [],
    nutriologaPlan: [],
    checkedShoppingItems: {},
    checkedShoppingItemsTransition: {},
    checkedShoppingItemsNutriologa: {},
    pantryItems: {},
    autoAdjustPortions: true,
    dayBoosters: {},
    portionOverrides: {},
    _ingredientIndexCache: null,

    init() {
        this.selectedDayIndex = this.getTodayDayIndex();
        this.loadState();
        this.updatePlanStageUI();
        this.updateStrictDietUI();
        this.renderWeekSelector();
        this.renderDaySelector();
        this.renderDailyMeals();
        this.updateDiarrheaUI();
        this.updatePantryModeUI();
    },

    getTodayDayIndex() {
        const day = new Date().getDay();
        return day === 0 ? 6 : day - 1;
    },

    getActivePlanIndex() {
        return (this.selectedWeek * 7) + this.selectedDayIndex;
    },

    getActivePlan() {
        if (this.planStage === 'nutriologa') return this.nutriologaPlan;
        if (this.planStage === 'transicion') return this.transitionPlan;
        return this.weeklyPlan;
    },

    getConditionsContext() {
        const perfil = window.Perfil ? Perfil.get() : null;
        if (window.Condiciones && typeof Condiciones.condicionesActivas === 'function') {
            return Condiciones.condicionesActivas(perfil, { diarrheaMode: this.diarrheaMode });
        }
        return { lista: ['colitis'], colitis: true, gastritis: false, sop: false, estricta: false, diarrea: this.diarrheaMode, brote: this.diarrheaMode };
    },

    isMealAllowedInCurrentMode(opt) {
        if (!opt) return false;
        const condCtx = this.getConditionsContext();
        if (this.diarrheaMode) {
            if (opt.hasDairy || opt.stage === 'transicion' || opt.stage === 'nutriologa') return false;
            if (window.Condiciones && !Condiciones.esPermitidaEnModo(opt.id, condCtx)) return false;
            return true;
        }
        if (this.planStage === 'blanda') {
            return opt.stage !== 'transicion' && opt.stage !== 'nutriologa';
        }
        if (this.planStage === 'nutriologa') {
            return window.Condiciones ? Condiciones.esPermitidaEnModo(opt.id, condCtx) : true;
        }
        // transicion
        if (condCtx.estricta && window.Condiciones && !Condiciones.esPermitidaEnModo(opt.id, condCtx)) {
            return false;
        }
        return true;
    },

    loadState() {
        const savedPlan = Storage.get('dieta_blanda_plan_v3', null);
        if (savedPlan && Array.isArray(savedPlan) && savedPlan.length === 14) {
            this.weeklyPlan = savedPlan;
        } else {
            this.weeklyPlan = JSON.parse(JSON.stringify(this.DEFAULT_TWO_WEEK_PLAN));
        }

        const savedTransitionPlan = Storage.get('dieta_blanda_transition_plan_v1', null);
        if (savedTransitionPlan && Array.isArray(savedTransitionPlan) && savedTransitionPlan.length === 14) {
            this.transitionPlan = savedTransitionPlan;
        } else {
            this.transitionPlan = JSON.parse(JSON.stringify(this.DEFAULT_TRANSITION_PLAN));
        }

        const savedNutriPlan = Storage.get('dieta_nutriologa_plan_v1', null);
        if (savedNutriPlan && Array.isArray(savedNutriPlan) && savedNutriPlan.length === 14) {
            this.nutriologaPlan = savedNutriPlan;
        } else {
            this.nutriologaPlan = JSON.parse(JSON.stringify(this.DEFAULT_NUTRIOLOGA_PLAN));
        }

        const savedStage = Storage.get('dieta_blanda_plan_stage_v1', 'transicion');
        this.planStage = ['blanda', 'transicion', 'nutriologa'].includes(savedStage) ? savedStage : 'transicion';

        this.checkedShoppingItems = Storage.get('dieta_blanda_shopping_v3', {});
        this.checkedShoppingItemsTransition = Storage.get('dieta_blanda_shopping_transicion_v1', {});
        this.checkedShoppingItemsNutriologa = Storage.get('dieta_blanda_shopping_nutriologa_v1', {});
        const savedShoppingStage = Storage.get('dieta_blanda_shopping_stage_v1', null);
        this.shoppingStage = ['blanda', 'transicion', 'nutriologa'].includes(savedShoppingStage)
            ? savedShoppingStage
            : this.planStage;
        const savedShoppingScope = Storage.get('dieta_blanda_shopping_scope_v1', 'week');
        this.shoppingScope = savedShoppingScope === 'stage' ? 'stage' : 'week';
        const savedShoppingGroupBy = Storage.get('dieta_blanda_shopping_group_v1', 'freshness');
        this.shoppingGroupBy = savedShoppingGroupBy === 'category' ? 'category' : 'freshness';
        this.pantryItems = Storage.get('dieta_blanda_pantry_v1', {});
        this.pantryMode = Storage.get('dieta_blanda_pantry_mode_v1', false);
        this.diarrheaMode = Storage.get('dieta_blanda_diarrhea_v1', false);
        this.shoppingWeeks = Storage.get('dieta_blanda_shopping_weeks_v1', 1);
        this.autoAdjustPortions = Storage.get('dieta_blanda_auto_portions_v1', true);
        this.dayBoosters = Storage.get('dieta_blanda_day_boosters_v1', {}) || {};
        this.portionOverrides = Storage.get('dieta_blanda_portion_overrides_v1', {}) || {};
        this.applyBigFruitPlanMigration();
    },

    applyBigFruitPlanMigration() {
        const storageKeys = {
            weeklyPlan: 'dieta_blanda_plan_v3',
            transitionPlan: 'dieta_blanda_transition_plan_v1',
            nutriologaPlan: 'dieta_nutriologa_plan_v1'
        };
        [this.BIG_FRUIT_PLAN_MIGRATION, this.PERISHABLE_PLAN_MIGRATION].forEach(m => {
            if (!m || Storage.get(m.key, false)) return;
            const touched = new Set();
            Object.keys(storageKeys).forEach(planKey => {
                const plan = this[planKey];
                if (!Array.isArray(plan) || !Array.isArray(m[planKey])) return;
                m[planKey].forEach(([idx, slot, oldId, newId]) => {
                    if (plan[idx] && plan[idx][slot] === oldId) {
                        plan[idx][slot] = newId;
                        touched.add(planKey);
                    }
                });
            });
            Storage.set(m.key, true);
            touched.forEach(planKey => Storage.set(storageKeys[planKey], this[planKey]));
        });
    },

    saveState() {
        Storage.set('dieta_blanda_plan_v3', this.weeklyPlan);
        Storage.set('dieta_blanda_transition_plan_v1', this.transitionPlan);
        Storage.set('dieta_nutriologa_plan_v1', this.nutriologaPlan);
        Storage.set('dieta_blanda_plan_stage_v1', this.planStage);
        Storage.set('dieta_blanda_shopping_v3', this.checkedShoppingItems);
        Storage.set('dieta_blanda_shopping_transicion_v1', this.checkedShoppingItemsTransition);
        Storage.set('dieta_blanda_shopping_nutriologa_v1', this.checkedShoppingItemsNutriologa);
        Storage.set('dieta_blanda_shopping_stage_v1', this.shoppingStage);
        Storage.set('dieta_blanda_shopping_scope_v1', this.shoppingScope);
        Storage.set('dieta_blanda_shopping_group_v1', this.shoppingGroupBy);
        Storage.set('dieta_blanda_pantry_v1', this.pantryItems);
        Storage.set('dieta_blanda_pantry_mode_v1', this.pantryMode);
        Storage.set('dieta_blanda_diarrhea_v1', this.diarrheaMode);
        Storage.set('dieta_blanda_shopping_weeks_v1', this.shoppingWeeks);
        Storage.set('dieta_blanda_auto_portions_v1', this.autoAdjustPortions);
        Storage.set('dieta_blanda_day_boosters_v1', this.dayBoosters);
        Storage.set('dieta_blanda_portion_overrides_v1', this.portionOverrides);
    },

    SUBTAB_META: {
        semanal: { icon: '📅', label: 'Rotación Semanal', desc: 'Plan actual, transición y blanda' },
        metas: { icon: '✨', label: 'Mis Metas y Salud', desc: 'Requerimientos, InBody y consejos' },
        opciones: { icon: '🍽️', label: 'Catálogo', desc: '133 recetas (nutrióloga + blanda + transición)' },
        alacena: { icon: '🗄️', label: 'Mi Alacena', desc: 'Lo que tienes en casa' },
        compras: { icon: '🛒', label: 'Lista del Súper', desc: 'Presupuesto y faltantes' },
        registro: { icon: '🧾', label: 'Registro de Compras', desc: 'Gastos reales y caducidad' },
        utensilios: { icon: '🍳', label: 'Utensilios', desc: 'Thermomix TM6 y cocina suave' },
        guia: { icon: '📋', label: 'Consejos', desc: 'Guía colitis, gastritis y SOP' }
    },

    togglePlanMenu(forceState) {
        const panel = document.getElementById('plan-menu-panel');
        const trigger = document.getElementById('plan-menu-trigger');
        const chevron = document.getElementById('plan-menu-chevron');
        if (!panel || !trigger) return;

        const isHidden = panel.classList.contains('hidden');
        const shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;

        panel.classList.toggle('hidden', !shouldOpen);
        trigger.setAttribute('aria-expanded', String(shouldOpen));
        if (chevron) {
            chevron.classList.toggle('rotate-180', shouldOpen);
        }
    },

    closePlanMenu() {
        this.togglePlanMenu(false);
    },

    switchSubTab(subTabName) {
        this.currentSubTab = subTabName;
        const subTabs = ['semanal', 'metas', 'opciones', 'alacena', 'compras', 'registro', 'utensilios', 'guia'];

        const meta = this.SUBTAB_META[subTabName] || this.SUBTAB_META.semanal;
        const iconEl = document.getElementById('plan-menu-current-icon');
        const labelEl = document.getElementById('plan-menu-current-label');
        const descEl = document.getElementById('plan-menu-current-desc');
        if (iconEl) iconEl.textContent = meta.icon;
        if (labelEl) labelEl.textContent = meta.label;
        if (descEl) descEl.textContent = `· ${meta.desc}`;

        subTabs.forEach(st => {
            const el = document.getElementById(`plan-view-${st}`);
            const btn = document.getElementById(`plan-subtab-${st}`);
            const check = document.getElementById(`plan-subtab-check-${st}`);
            const desc = btn ? btn.querySelector('.plan-subtab-desc') : null;
            const iconBox = btn ? btn.querySelector('span') : null;

            if (el) {
                el.classList.toggle('hidden', st !== subTabName);
            }
            if (btn) {
                if (st === subTabName) {
                    btn.className = 'plan-subtab-btn w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl text-left transition bg-sage-600 text-white shadow-sm';
                    if (desc) desc.className = 'plan-subtab-desc text-xs text-sage-100 block truncate';
                    if (iconBox) iconBox.className = 'w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-lg shrink-0';
                } else {
                    btn.className = 'plan-subtab-btn w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl text-left transition hover:bg-sage-50 text-slate-800';
                    if (desc) desc.className = 'plan-subtab-desc text-xs text-slate-500 block truncate';
                    if (iconBox) iconBox.className = 'w-9 h-9 rounded-xl bg-sage-100/80 flex items-center justify-center text-lg shrink-0';
                }
            }
            if (check) {
                check.classList.toggle('hidden', st !== subTabName);
            }
        });

        this.closePlanMenu();

        if (subTabName === 'metas') {
            if (window.Recomendaciones) Recomendaciones.render();
            if (window.Perfil) Perfil.renderCompositionCard();
        }
        if (subTabName === 'opciones') this.renderOptionsCatalog();
        if (subTabName === 'alacena') this.renderPantry();
        if (subTabName === 'compras') {
            this.renderShoppingList();
            if (window.PlaneadorSemanal) PlaneadorSemanal.renderSundayBanner();
        }
        if (subTabName === 'semanal' && window.PlaneadorSemanal) PlaneadorSemanal.renderSundayBanner();
        if (subTabName === 'registro' && window.RegistroCompras) RegistroCompras.render();
        if (subTabName === 'utensilios') this.renderUtensils();
    },

    toggleDiarrheaMode() {
        this.diarrheaMode = !this.diarrheaMode;
        this.updateDiarrheaUI();
        this.saveState();
        this.renderDailyMeals();
        if (this.currentSubTab === 'opciones') this.renderOptionsCatalog();
        if (this.currentSubTab === 'alacena') this.renderPantry();
        if (window.Temas) Temas.renderHero();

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

    toggleStrictDiet() {
        if (window.Perfil && typeof Perfil.toggleDietaEstricta === 'function') {
            Perfil.toggleDietaEstricta();
        }
    },

    updateStrictDietUI() {
        const btn = document.getElementById('strict-diet-toggle');
        const knob = document.getElementById('strict-diet-knob');
        const banner = document.getElementById('strict-diet-banner');
        const bannerText = document.getElementById('strict-diet-banner-text');
        const perfil = window.Perfil ? Perfil.get() : null;
        const activa = Boolean(perfil && perfil.dietaEstricta && perfil.dietaEstricta.activa);
        const revisarEl = (perfil && perfil.dietaEstricta && perfil.dietaEstricta.revisarEl) || '';

        if (btn && knob) {
            btn.setAttribute('aria-checked', String(activa));
            btn.classList.toggle('bg-rose-500', activa);
            btn.classList.toggle('bg-rose-200', !activa);
            knob.classList.toggle('translate-x-5', activa);
            knob.classList.toggle('translate-x-0', !activa);
        }
        if (banner) {
            banner.classList.toggle('hidden', !activa);
        }
        if (bannerText && activa) {
            bannerText.innerHTML = `<strong>Dieta estricta activa</strong> (indicación médica por gastritis). Pausamos limón, jitomate, res, lentejas y otros irritantes; comidas pequeñas cada 3 h.${revisarEl ? ` Revisa con tu médico cuándo terminarla (sugerido: <strong>${revisarEl}</strong>).` : ''}`;
        }
        this.updatePlanControlsSummary();
    },

    togglePlanControls(forceState) {
        const drawer = document.getElementById('plan-controls-drawer');
        const btn = document.getElementById('plan-controls-toggle-btn');
        const label = document.getElementById('plan-controls-toggle-label');
        const shouldOpen = typeof forceState === 'boolean' ? forceState : !this.planControlsOpen;
        this.planControlsOpen = shouldOpen;
        if (drawer) drawer.classList.toggle('hidden', !shouldOpen);
        if (btn) {
            btn.setAttribute('aria-expanded', String(shouldOpen));
            btn.className = shouldOpen
                ? 'px-3 py-2 min-h-[40px] rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-bold shadow-sm transition flex items-center gap-1'
                : 'px-3 py-2 min-h-[40px] rounded-xl bg-sage-50 hover:bg-sage-100 text-sage-900 border border-sage-200 text-xs font-semibold transition flex items-center gap-1';
        }
        if (label) label.textContent = shouldOpen ? 'Cerrar' : 'Opciones';
    },

    updatePlanControlsSummary() {
        const container = document.getElementById('plan-controls-status-chips');
        if (!container) return;
        const stageChip = this.planStage === 'nutriologa'
            ? { text: '🩺 Plan actual', cls: 'bg-teal-50 text-teal-800 border-teal-200/80' }
            : (this.planStage === 'transicion'
                ? { text: '🌱 Transición', cls: 'bg-teal-50 text-teal-800 border-teal-200/80' }
                : { text: '🥣 Dieta blanda', cls: 'bg-sage-50 text-sage-800 border-sage-200/80' });
        const chips = [stageChip];
        if (this.pantryMode) {
            chips.push({ text: '🗄️ Alacena', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200/80' });
        }
        const perfil = window.Perfil ? Perfil.get() : null;
        if (perfil && perfil.dietaEstricta && perfil.dietaEstricta.activa) {
            chips.push({ text: '🩺 Estricta', cls: 'bg-rose-50 text-rose-800 border-rose-200/80' });
        }
        container.innerHTML = chips.map(c =>
            `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border ${c.cls}">${c.text}</span>`
        ).join('');
    },

    setPlanStage(stage) {
        this.planStage = ['blanda', 'transicion', 'nutriologa'].includes(stage) ? stage : 'nutriologa';
        this.shoppingStage = this.planStage;
        this.shoppingStageFilter = this.normalizeShoppingStageFilter(this.shoppingStageFilter, this.shoppingStage);
        this.saveState();
        this.updatePlanStageUI();
        this.renderWeekSelector();
        this.renderDailyMeals();
        if (this.currentSubTab === 'opciones') this.renderOptionsCatalog();
        if (this.currentSubTab === 'alacena') this.renderPantry();
        if (this.currentSubTab === 'compras') this.renderShoppingList();
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.Temas) Temas.renderHero();
        if (window.PlaneadorSemanal) PlaneadorSemanal.renderSundayBanner();

        const msgs = {
            nutriologa: ['Etapa activa: Mi plan actual (gastritis · colitis · SOP)', '🩺'],
            transicion: ['Etapa activa: Transición a dieta regular (Semanas 3–4)', '🌱'],
            blanda: ['Etapa activa: Dieta blanda suave (Semanas 1–2)', '🥣']
        };
        const [msg, icon] = msgs[this.planStage];
        App.showToast(msg, icon);
    },

    updatePlanStageUI() {
        const btnNutri = document.getElementById('stage-btn-nutriologa');
        const btnTrans = document.getElementById('stage-btn-transicion');
        const btnBlanda = document.getElementById('stage-btn-blanda');
        const banner = document.getElementById('transition-stage-banner');
        const titleEl = document.getElementById('plan-stage-title');
        const subtitleEl = document.getElementById('plan-stage-subtitle');
        const headerSub = document.getElementById('header-stage-subtitle');

        const activeCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition bg-teal-700 text-white shadow-sm text-center';
        const inactiveCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition text-slate-700 hover:bg-white/70 text-center';

        if (btnNutri) btnNutri.className = this.planStage === 'nutriologa' ? activeCls : inactiveCls;
        if (btnTrans) btnTrans.className = this.planStage === 'transicion' ? activeCls : inactiveCls;
        if (btnBlanda) btnBlanda.className = this.planStage === 'blanda' ? activeCls : inactiveCls;

        if (banner) {
            banner.classList.toggle('hidden', this.planStage !== 'transicion');
        }
        if (titleEl) {
            titleEl.textContent = this.planStage === 'nutriologa'
                ? 'Mi Plan Actual (Gastritis · Colitis · SOP · 14 Días)'
                : (this.planStage === 'transicion'
                    ? 'Menú de Transición a Dieta Regular (14 Días)'
                    : 'Menú de Dieta Blanda (14 Días)');
        }
        if (subtitleEl) {
            subtitleEl.textContent = this.planStage === 'nutriologa'
                ? 'Indicado por tu nutrióloga (1,300 kcal) · 23 recetas nuevas adaptadas + tu catálogo completo (133 en total).'
                : (this.planStage === 'transicion'
                    ? '46 recetas de reintroducción gradual combinadas con tu base suave (133 en total).'
                    : '64 recetas suaves sin monotonía. Puedes rotar cualquier plato o ajustarlos a tu alacena.');
        }
        if (headerSub) {
            headerSub.textContent = this.planStage === 'nutriologa'
                ? 'Plan actual • 1,300 kcal • Gastritis · Colitis · SOP'
                : (this.planStage === 'transicion'
                    ? 'Transición a dieta regular • 5 comidas • Cuidado digestivo'
                    : 'Dieta blanda suave • 5 comidas • Cuidado digestivo');
        }
        this.updatePlanControlsSummary();
    },

    selectWeek(weekIdx) {
        this.selectedWeek = weekIdx === 1 ? 1 : 0;
        this.renderWeekSelector();
        this.renderDailyMeals();
        if (this.currentSubTab === 'opciones') this.renderOptionsCatalog();
        if (this.currentSubTab === 'compras') this.renderShoppingList();
        if (window.PlaneadorSemanal) PlaneadorSemanal.renderSundayBanner();
    },

    renderWeekSelector() {
        const w1Btn = document.getElementById('week-btn-0');
        const w2Btn = document.getElementById('week-btn-1');
        if (!w1Btn || !w2Btn) return;

        const activeCls = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition bg-sage-600 text-white shadow-sm';
        const inactiveCls = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition text-sage-800 hover:bg-sage-100';

        const meta = this.STAGES[this.planStage] || this.STAGES.blanda;
        w1Btn.textContent = meta.weekLabels[0];
        w2Btn.textContent = meta.weekLabels[1];

        w1Btn.className = this.selectedWeek === 0 ? activeCls : inactiveCls;
        w2Btn.className = this.selectedWeek === 1 ? activeCls : inactiveCls;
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
        const planIdx = this.getActivePlanIndex();
        const activePlan = this.getActivePlan();
        const baseOptions = this.MEAL_OPTIONS[slotKey].filter(opt => this.isMealAllowedInCurrentMode(opt));
        let options = baseOptions;

        if (this.pantryMode && this.getPantryCount() > 0) {
            const readyOptions = baseOptions.filter(opt => this.getMealPantryStatus(opt.id).isReady);
            if (readyOptions.length > 0) {
                options = readyOptions;
            } else {
                // Ordenar por menos ingredientes faltantes
                options = [...baseOptions].sort((a, b) => {
                    const sa = this.getMealPantryStatus(a.id);
                    const sb = this.getMealPantryStatus(b.id);
                    return sa.missingIds.length - sb.missingIds.length || sb.coverage - sa.coverage;
                });
            }
        }

        const currentId = activePlan[planIdx][slotKey];
        const currentIdx = options.findIndex(o => o.id === currentId);
        const nextOption = options[(currentIdx + 1) % options.length];

        activePlan[planIdx][slotKey] = nextOption.id;
        this.saveState();
        this.renderDailyMeals();
        App.showToast(`Plato rotado: ${nextOption.title}`, '🔄');
    },

    randomizeCurrentDay() {
        const planIdx = this.getActivePlanIndex();
        const activePlan = this.getActivePlan();
        const usePantry = this.pantryMode && this.getPantryCount() > 0;
        const weekDisplay = this.planStage === 'transicion' ? this.selectedWeek + 3 : this.selectedWeek + 1;

        // Frutas grandes: no abrir una pieza nueva al azar si no se volverá a usar,
        // y aprovechar la que quedó abierta de días anteriores.
        const fruitCtx = this.getBigFruitContextForDay(planIdx);
        const fruitOk = (opt) => this.getBigFruitsInMeal(opt.id).every(f => fruitCtx.open.has(f) || fruitCtx.future.has(f));

        this.MEAL_SLOTS.forEach(slot => {
            const allowedPool = this.MEAL_OPTIONS[slot.key].filter(opt => this.isMealAllowedInCurrentMode(opt));
            const fruitSafePool = allowedPool.filter(fruitOk);
            const basePool = fruitSafePool.length > 0 ? fruitSafePool : allowedPool;
            let pool = basePool;

            if (usePantry) {
                const readyPool = basePool.filter(opt => this.getMealPantryStatus(opt.id).isReady);
                if (readyPool.length > 0) {
                    pool = readyPool;
                } else {
                    const minMissing = Math.min(...basePool.map(opt => this.getMealPantryStatus(opt.id).missingIds.length));
                    pool = basePool.filter(opt => this.getMealPantryStatus(opt.id).missingIds.length === minMissing);
                }
            }

            const randomOpt = pool[Math.floor(Math.random() * pool.length)];
            activePlan[planIdx][slot.key] = randomOpt.id;
        });

        fruitCtx.open.forEach(fid => {
            const alreadyToday = this.MEAL_SLOTS.some(s => this.getBigFruitsInMeal(activePlan[planIdx][s.key]).includes(fid));
            if (!alreadyToday) {
                const cfg = this.FRUTAS_GRANDES[fid];
                this.placeBigFruitOnDay(fid, planIdx, (cfg && cfg.slots) || ['colacion1', 'colacion2']);
            }
        });
        this.saveState();
        this.renderDailyMeals();
        App.showToast(
            usePantry
                ? `Menú combinado con tu alacena para ${this.DAYS[this.selectedDayIndex]}`
                : `Menú combinado para ${this.DAYS[this.selectedDayIndex]} (Sem. ${weekDisplay})`,
            usePantry ? '🗄️' : '🎲'
        );
    },

    getMealNutrition(mealId) {
        return (window.NUTRICION_RECETAS && window.NUTRICION_RECETAS[mealId]) || null;
    },

    getDayStorageKey() {
        return `${this.planStage}_${this.getActivePlanIndex()}`;
    },

    getOverrideKey(slotKey, mealId) {
        return `${this.getDayStorageKey()}_${slotKey}_${mealId}`;
    },

    toggleAutoAdjustPortions() {
        this.autoAdjustPortions = !this.autoAdjustPortions;
        this.saveState();
        this.renderDailyMeals();
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.App) {
            App.showToast(
                this.autoAdjustPortions ? 'Porciones ajustadas a tus metas' : 'Mostrando porciones base del recetario',
                this.autoAdjustPortions ? '⚖️' : '📏'
            );
        }
    },

    toggleDayBooster(boosterId) {
        const dayKey = this.getDayStorageKey();
        const current = Array.isArray(this.dayBoosters[dayKey]) ? [...this.dayBoosters[dayKey]] : [];
        const idx = current.indexOf(boosterId);
        let added = false;
        if (idx >= 0) {
            current.splice(idx, 1);
        } else {
            current.push(boosterId);
            added = true;
        }
        this.dayBoosters[dayKey] = current;
        this.saveState();
        this.renderDailyMeals();
        if (window.App && window.Alimentos) {
            const b = Alimentos.getBooster(boosterId);
            if (b) {
                App.showToast(added ? `Refuerzo agregado: ${b.label}` : `Refuerzo quitado: ${b.label}`, added ? '➕' : '✓');
            }
        }
    },

    stepIngredientQty(slotKey, mealId, itemIdx, delta) {
        if (!window.Alimentos) return;
        const dayCtx = this.getDayNutritionContext();
        const mealEntry = dayCtx.meals.find(m => m.slot.key === slotKey && m.meal.id === mealId);
        if (!mealEntry || !mealEntry.adjustedItems || !mealEntry.adjustedItems[itemIdx]) return;

        const adjItem = mealEntry.adjustedItems[itemIdx];
        if (adjItem.role === 'fijo') return;

        const minLimit = adjItem.minQty;
        const maxLimit = Math.max(adjItem.maxQty * 1.5, adjItem.baseQty * 3, adjItem.step * 2);
        const rawNext = Alimentos.roundStep(adjItem.effectiveQty + delta * adjItem.step, adjItem.step);
        const nextQty = Math.max(minLimit, Math.min(maxLimit, rawNext));
        if (Math.abs(nextQty - adjItem.effectiveQty) < 0.001) return;

        const key = this.getOverrideKey(slotKey, mealId);
        if (!this.portionOverrides[key]) this.portionOverrides[key] = {};
        this.portionOverrides[key][itemIdx] = nextQty;
        this.saveState();
        this.renderDailyMeals();

        const modal = document.getElementById('recipe-modal');
        const bodyEl = document.getElementById('recipe-modal-body');
        if (modal && !modal.classList.contains('hidden')) {
            const prevScroll = bodyEl ? bodyEl.scrollTop : 0;
            this.openRecipeModal(slotKey, mealId, { fromDay: true });
            if (bodyEl) bodyEl.scrollTop = prevScroll;
        }
    },

    resetMealPortions(slotKey, mealId) {
        const key = this.getOverrideKey(slotKey, mealId);
        if (this.portionOverrides[key]) {
            delete this.portionOverrides[key];
            this.saveState();
            this.renderDailyMeals();
        }
        const modal = document.getElementById('recipe-modal');
        const bodyEl = document.getElementById('recipe-modal-body');
        if (modal && !modal.classList.contains('hidden')) {
            const prevScroll = bodyEl ? bodyEl.scrollTop : 0;
            this.openRecipeModal(slotKey, mealId, { fromDay: true });
            if (bodyEl) bodyEl.scrollTop = prevScroll;
        }
        if (window.App) App.showToast('Porciones restauradas', '↺');
    },

    getBestAllowedOption(slotKey, excludeId = null) {
        const condCtx = this.getConditionsContext();
        const opts = (this.MEAL_OPTIONS[slotKey] || []).filter(o => o.id !== excludeId && this.isMealAllowedInCurrentMode(o));
        if (opts.length === 0) return this.MEAL_OPTIONS[slotKey][0];
        const rank = (o) => {
            let score = o.origen === 'nutriologa' ? 0 : 10;
            if (window.Condiciones) {
                const ev = Condiciones.evaluarReceta(o.id, condCtx);
                const stateOrder = { apta: 0, adaptada: 1, precaucion: 2, no_recomendada: 3 };
                score += (stateOrder[ev.estado] ?? 2);
            }
            return score;
        };
        return [...opts].sort((a, b) => rank(a) - rank(b))[0];
    },

    // ── Frutas grandes (melón, papaya): evitar abrir una pieza y no volver a usarla ──

    getBigFruitsInMeal(mealId) {
        return (this.MEAL_INGREDIENTS[mealId] || []).filter(id => this.FRUTAS_GRANDES[id]);
    },

    getBigFruitPortion(mealId, fruitId) {
        const map = this.BIG_FRUIT_PORTIONS[mealId];
        return (map && typeof map[fruitId] === 'number') ? map[fruitId] : 1;
    },

    getPlanLength() {
        const plan = this.getActivePlan();
        return (Array.isArray(plan) && plan.length) ? plan.length : 14;
    },

    normalizePlanIdx(idx) {
        const n = this.getPlanLength();
        return ((idx % n) + n) % n;
    },

    getWeekShortLabel(weekIdx) {
        if (this.planStage === 'nutriologa') return weekIdx === 0 ? 'Sem. A' : 'Sem. B';
        if (this.planStage === 'transicion') return `Sem. ${weekIdx + 3}`;
        return `Sem. ${weekIdx + 1}`;
    },

    bigFruitDayLabel(idx, todayIdx = this.getActivePlanIndex()) {
        const k = this.normalizePlanIdx(idx);
        if (k === this.normalizePlanIdx(todayIdx)) return 'hoy';
        const week = Math.floor(k / 7);
        const name = this.DAYS[k % 7];
        return week === this.selectedWeek ? name : `${name} (${this.getWeekShortLabel(week)})`;
    },

    // Usos de frutas grandes en un día (con las sustituciones efectivas del modo actual)
    getDayBigFruitUses(planIdx) {
        const uses = {};
        this.getBaseTodayMeals(this.normalizePlanIdx(planIdx)).forEach(({ slot, meal }) => {
            this.getBigFruitsInMeal(meal.id).forEach(fid => {
                if (!uses[fid]) uses[fid] = [];
                uses[fid].push({ slotKey: slot.key, mealId: meal.id, tazas: this.getBigFruitPortion(meal.id, fid) });
            });
        });
        return uses;
    },

    // Devuelve la "apertura" vigente de una fruta para un día: cuándo se abrió la pieza,
    // qué días se usa dentro de su vida útil y cuántas tazas se aprovechan.
    getBigFruitOpening(fruitId, planIdx, cache = {}) {
        const cfg = this.FRUTAS_GRANDES[fruitId];
        if (!cfg) return null;
        const n = this.getPlanLength();
        const vida = cfg.vidaAbiertaDias;
        const usesAt = (i) => {
            const k = this.normalizePlanIdx(i);
            if (!cache[k]) cache[k] = this.getDayBigFruitUses(k);
            return cache[k][fruitId] || null;
        };

        // Retroceder hasta un uso que con seguridad abre pieza (precedido de vida-1 días sin la fruta)
        let scanFrom = planIdx;
        let gap = 0;
        for (let i = planIdx - 1; i > planIdx - n; i--) {
            if (usesAt(i)) {
                scanFrom = i;
                gap = 0;
            } else if (++gap >= vida - 1) {
                break;
            }
        }

        let opening = null;
        for (let i = scanFrom; i <= planIdx + vida - 1; i++) {
            if (opening && (i > opening.openIdx + vida - 1 || i >= opening.openIdx + n)) {
                if (opening.openIdx <= planIdx && planIdx <= opening.openIdx + vida - 1) break;
                opening = null;
            }
            const u = usesAt(i);
            if (!u) continue;
            if (!opening) {
                if (i > planIdx) break;
                opening = { fruitId, openIdx: i, days: [] };
            }
            opening.days.push({ idx: i, uses: u });
        }
        if (!opening || planIdx > opening.openIdx + vida - 1) return null;

        opening.expiresIdx = opening.openIdx + vida - 1;
        opening.tazas = opening.days.reduce((s, d) => s + d.uses.reduce((a, x) => a + x.tazas, 0), 0);
        opening.totalUses = opening.days.reduce((s, d) => s + d.uses.length, 0);
        opening.usedToday = opening.days.some(d => d.idx === planIdx);
        opening.opensToday = opening.openIdx === planIdx;
        opening.futureDays = opening.days.filter(d => d.idx > planIdx);
        return opening;
    },

    // Perecederos abiertos en días previos que aún necesitan aprovecharse hoy, y los que se usarán en los próximos días
    getBigFruitContextForDay(planIdx) {
        const open = new Set();
        const future = new Set();
        const cache = {};
        Object.keys(this.FRUTAS_GRANDES).forEach(fid => {
            const cfg = this.FRUTAS_GRANDES[fid];
            const vida = cfg.vidaAbiertaDias;
            const prev = this.getBigFruitOpening(fid, planIdx - 1, cache);
            if (prev && prev.openIdx <= planIdx - 1 && prev.expiresIdx >= planIdx && prev.totalUses < (cfg.minUsos || 2)) {
                open.add(fid);
            }
            for (let k = 1; k < vida; k++) {
                const key = this.normalizePlanIdx(planIdx + k);
                if (!cache[key]) cache[key] = this.getDayBigFruitUses(key);
                if (cache[key][fid]) future.add(fid);
            }
        });
        return { open, future };
    },

    rankMealOption(o, condCtx) {
        let score = o.origen === 'nutriologa' ? 0 : 10;
        if (window.Condiciones) {
            const ev = Condiciones.evaluarReceta(o.id, condCtx);
            const stateOrder = { apta: 0, adaptada: 1, precaucion: 2, no_recomendada: 3 };
            score += (stateOrder[ev.estado] ?? 2);
        }
        return score;
    },

    // Mejor receta permitida de un tiempo que use el perecedero (evitando abrir otro perecedero nuevo)
    pickBigFruitOption(slotKey, fruitId) {
        const condCtx = this.getConditionsContext();
        const opts = (this.MEAL_OPTIONS[slotKey] || []).filter(o =>
            this.isMealAllowedInCurrentMode(o) && this.getBigFruitsInMeal(o.id).includes(fruitId));
        if (opts.length === 0) return null;
        const score = (o) => (this.getBigFruitsInMeal(o.id).length - 1) * 100 + this.rankMealOption(o, condCtx);
        return [...opts].sort((a, b) => score(a) - score(b))[0];
    },

    // Coloca el perecedero en un día, prefiriendo tiempos que no tengan ya otro perecedero
    placeBigFruitOnDay(fruitId, planIdx, preferredSlots = []) {
        const activePlan = this.getActivePlan();
        const k = this.normalizePlanIdx(planIdx);
        if (!activePlan[k]) return null;
        const cfg = this.FRUTAS_GRANDES[fruitId];
        const slots = [...new Set([...preferredSlots, ...((cfg && cfg.slots) || []), 'colacion1', 'colacion2', 'desayuno', 'comida', 'cena'])];
        const hasOtherBigFruit = (slotKey) => this.getBigFruitsInMeal(activePlan[k][slotKey]).some(f => f !== fruitId);
        const ordered = [...slots.filter(s => !hasOtherBigFruit(s)), ...slots.filter(s => hasOtherBigFruit(s))];
        for (const slotKey of ordered) {
            const opt = this.pickBigFruitOption(slotKey, fruitId);
            if (opt) {
                activePlan[k][slotKey] = opt.id;
                return { idx: k, slotKey, opt };
            }
        }
        return null;
    },

    getBigFruitAlerts(planIdx = this.getActivePlanIndex()) {
        const cache = {};
        const alerts = [];
        Object.keys(this.FRUTAS_GRANDES).forEach(fid => {
            const cfg = this.FRUTAS_GRANDES[fid];
            const op = this.getBigFruitOpening(fid, planIdx, cache);
            if (!op) return;
            const minUsos = cfg.minUsos || 2;
            let type;
            if (op.usedToday && op.opensToday) {
                type = op.totalUses < minUsos ? 'solo' : 'abre';
            } else if (op.usedToday) {
                type = 'sigue';
            } else if (op.futureDays.length === 0 && op.totalUses < minUsos) {
                type = 'pendiente';
            } else {
                return;
            }
            alerts.push({ fruitId: fid, type, opening: op });
        });
        return alerts;
    },

    renderBigFruitBanner(planIdx = this.getActivePlanIndex()) {
        const alerts = this.getBigFruitAlerts(planIdx);
        if (alerts.length === 0) return '';
        const fmtQty = (t) => (Math.round(t * 2) / 2).toString().replace('.5', '½').replace(/^0½/, '½');
        const fmtUnit = (cfg, n) => `${fmtQty(n)} ${n <= 1 ? (cfg.unidad || 'porción') : (cfg.unidadPlural || 'porciones')}`;

        const actionable = alerts.filter(a => a.type === 'solo' || a.type === 'pendiente');
        const informational = alerts.filter(a => a.type === 'abre' || a.type === 'sigue');

        const btn = (onclick, label, primary) => `
            <button type="button" onclick="${onclick}"
                class="no-print px-3 py-2 rounded-xl text-xs font-bold transition ${primary
                    ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm'
                    : 'bg-white hover:bg-amber-50 text-amber-900 border border-amber-300'}">${label}</button>`;

        const actionableHtml = actionable.map(({ fruitId, type, opening: op }) => {
            const cfg = this.FRUTAS_GRANDES[fruitId];
            const nombre = cfg.nombre.toLowerCase();
            const vencimiento = this.bigFruitDayLabel(op.expiresIdx, planIdx);
            const maxRepartir = cfg.maxRepartir || 2;
            const pending = [];
            for (let i = op.openIdx + 1; i <= op.expiresIdx && pending.length < maxRepartir; i++) {
                if (!op.days.some(d => d.idx === i)) pending.push(this.bigFruitDayLabel(i, planIdx));
            }
            const allSlots = [...new Set([...(cfg.slots || []), 'colacion1', 'colacion2', 'desayuno', 'comida', 'cena'])];
            const canUse = allSlots.some(s => this.pickBigFruitOption(s, fruitId));

            if (type === 'solo') {
                return `
                <div class="rounded-3xl border border-amber-300 bg-amber-50 p-4 space-y-2">
                    <p class="text-sm font-bold text-amber-900">${cfg.emoji} Hoy abres ${nombre} y el plan no vuelve a usar ${cfg.articulo} restante</p>
                    <p class="text-xs text-amber-900/90 leading-relaxed">Solo usarías ${fmtUnit(cfg, op.tazas)} de ${cfg.envase}, y ${cfg.abiertoTxt} dura ~${cfg.vidaAbiertaDias} días. Repártelo en los días siguientes o cámbialo para evitar desperdicio.</p>
                    <div class="flex flex-wrap gap-2 pt-1">
                        ${pending.length && canUse ? btn(`PlanComidas.spreadBigFruit('${fruitId}')`, `${cfg.emoji} Repartir en ${pending.join(' y ')}`, true) : ''}
                        ${btn(`PlanComidas.swapOutBigFruitToday('${fruitId}')`, '🔄 Cambiar por otra opción', false)}
                    </div>
                </div>`;
            }
            // pendiente
            return `
                <div class="rounded-3xl border border-amber-300 bg-amber-50 p-4 space-y-2">
                    <p class="text-sm font-bold text-amber-900">${cfg.emoji} Tienes ${nombre} ${cfg.abiertoTxt} desde el ${this.bigFruitDayLabel(op.openIdx, planIdx)}</p>
                    <p class="text-xs text-amber-900/90 leading-relaxed">Llevas ${fmtUnit(cfg, op.tazas)} y se mantiene bien hasta ${vencimiento === 'hoy' ? 'hoy' : 'el ' + vencimiento}. ${cfg.conservacion}</p>
                    ${canUse ? `<div class="flex flex-wrap gap-2 pt-1">${btn(`PlanComidas.useOpenFruitToday('${fruitId}')`, `${cfg.emoji} Aprovechar hoy`, true)}</div>` : ''}
                </div>`;
        }).join('');

        let infoHtml = '';
        if (informational.length > 0) {
            const hasAbre = informational.some(a => a.type === 'abre');
            const rows = informational.map(({ fruitId, type, opening: op }) => {
                const cfg = this.FRUTAS_GRANDES[fruitId];
                const nombre = cfg.nombre.toLowerCase();
                const vencimiento = this.bigFruitDayLabel(op.expiresIdx, planIdx);
                const otherDays = op.days.filter(d => d.idx !== planIdx).map(d => this.bigFruitDayLabel(d.idx, planIdx));
                if (type === 'abre') {
                    const cuando = otherDays.length > 0
                        ? `se vuelve a usar ${otherDays.join(' y ')}`
                        : `se aprovecha ${op.totalUses} veces hoy`;
                    return `
                        <div class="space-y-0.5">
                            <p class="text-xs sm:text-sm font-semibold text-emerald-900">${cfg.emoji} <strong>Hoy abres ${nombre}</strong> · ${cuando} (~${fmtUnit(cfg, op.tazas)} en total)</p>
                            <p class="text-xs text-emerald-900/80 leading-relaxed">🛒 ${cfg.compra} ${cfg.conservacion}</p>
                        </div>`;
                }
                return `
                    <p class="text-xs sm:text-sm font-medium text-sky-900">
                        ${cfg.emoji} Aprovecha ${cfg.articulo} <strong>${nombre}</strong> del ${this.bigFruitDayLabel(op.openIdx, planIdx)} · aguanta hasta ${vencimiento === 'hoy' ? 'hoy' : 'el ' + vencimiento}.
                    </p>`;
            }).join('');

            const boxCls = hasAbre
                ? 'border-emerald-200 bg-emerald-50/80'
                : 'border-sky-200 bg-sky-50/80';
            infoHtml = `<div class="rounded-3xl border ${boxCls} p-3.5 space-y-2">${rows}</div>`;
        }

        return actionableHtml + infoHtml;
    },

    spreadBigFruit(fruitId) {
        const cfg = this.FRUTAS_GRANDES[fruitId];
        const planIdx = this.getActivePlanIndex();
        const op = this.getBigFruitOpening(fruitId, planIdx);
        if (!cfg || !op) return;
        const preferred = op.days[0].uses.map(u => u.slotKey);
        const maxRepartir = cfg.maxRepartir || 2;
        const placed = [];
        for (let i = op.openIdx + 1; i <= op.expiresIdx && placed.length < maxRepartir; i++) {
            if (op.days.some(d => d.idx === i)) continue;
            const r = this.placeBigFruitOnDay(fruitId, i, preferred);
            if (r) placed.push(r);
        }
        if (placed.length === 0) {
            App.showToast(`No hay recetas con ${cfg.nombre.toLowerCase()} permitidas en este modo`, 'ℹ️');
            return;
        }
        this.saveState();
        this.renderDailyMeals();
        App.showToast(`${cfg.nombre} repartido: ${placed.map(p => this.bigFruitDayLabel(p.idx)).join(' y ')}`, cfg.emoji);
    },

    useOpenFruitToday(fruitId) {
        const cfg = this.FRUTAS_GRANDES[fruitId];
        const planIdx = this.getActivePlanIndex();
        const op = this.getBigFruitOpening(fruitId, planIdx);
        const preferred = op ? op.days[0].uses.map(u => u.slotKey) : [];
        const r = this.placeBigFruitOnDay(fruitId, planIdx, preferred);
        if (!r) {
            App.showToast(`No hay recetas con ${cfg.nombre.toLowerCase()} permitidas en este modo`, 'ℹ️');
            return;
        }
        this.saveState();
        this.renderDailyMeals();
        App.showToast(`${cfg.nombre} aprovechado hoy: ${r.opt.title}`, cfg.emoji);
    },

    swapOutBigFruitToday(fruitId) {
        const cfg = this.FRUTAS_GRANDES[fruitId];
        const planIdx = this.getActivePlanIndex();
        const activePlan = this.getActivePlan();
        const condCtx = this.getConditionsContext();
        let swapped = 0;
        this.MEAL_SLOTS.forEach(slot => {
            const currentId = activePlan[planIdx][slot.key];
            if (!this.getBigFruitsInMeal(currentId).includes(fruitId)) return;
            const opts = (this.MEAL_OPTIONS[slot.key] || []).filter(o =>
                o.id !== currentId && this.isMealAllowedInCurrentMode(o) && this.getBigFruitsInMeal(o.id).length === 0);
            if (opts.length === 0) return;
            const bestScore = Math.min(...opts.map(o => this.rankMealOption(o, condCtx)));
            const top = opts.filter(o => this.rankMealOption(o, condCtx) === bestScore);
            activePlan[planIdx][slot.key] = top[Math.floor(Math.random() * top.length)].id;
            swapped++;
        });
        if (swapped === 0) {
            App.showToast('No encontré otra opción permitida para cambiarla', 'ℹ️');
            return;
        }
        this.saveState();
        this.renderDailyMeals();
        App.showToast(`Cambiado: hoy sin ${cfg.nombre.toLowerCase()}`, '🔄');
    },

    getBaseTodayMeals(planIdx = this.getActivePlanIndex()) {
        const activePlan = this.getActivePlan();
        const defaultPlan = this.planStage === 'nutriologa'
            ? this.DEFAULT_NUTRIOLOGA_PLAN
            : (this.planStage === 'transicion' ? this.DEFAULT_TRANSITION_PLAN : this.DEFAULT_TWO_WEEK_PLAN);
        const dayPlan = activePlan[planIdx] || defaultPlan[0];
        const condCtx = this.getConditionsContext();

        return this.MEAL_SLOTS.map(slot => {
            let meal = this.MEAL_OPTIONS[slot.key].find(m => m.id === dayPlan[slot.key]) || this.MEAL_OPTIONS[slot.key][0];
            let swappedByDiarrhea = false;
            let swappedByCondicion = false;

            if (this.diarrheaMode && (meal.hasDairy || meal.stage === 'transicion' || meal.stage === 'nutriologa') && meal.fallbackId) {
                const fallback = this.MEAL_OPTIONS[slot.key].find(m => m.id === meal.fallbackId);
                if (fallback) {
                    meal = fallback;
                    swappedByDiarrhea = true;
                }
            } else if (condCtx.estricta && window.Condiciones && !Condiciones.esPermitidaEnModo(meal.id, condCtx)) {
                const strictFb = meal.strictFallbackId
                    ? this.MEAL_OPTIONS[slot.key].find(m => m.id === meal.strictFallbackId)
                    : null;
                if (strictFb && Condiciones.esPermitidaEnModo(strictFb.id, condCtx)) {
                    meal = strictFb;
                    swappedByCondicion = true;
                } else {
                    const best = this.getBestAllowedOption(slot.key, meal.id);
                    if (best) {
                        meal = best;
                        swappedByCondicion = true;
                    }
                }
            }

            const detail = (window.RECETAS_DETALLE && window.RECETAS_DETALLE[meal.id]) || null;
            return {
                slot,
                meal,
                detail,
                swappedByDiarrhea,
                swappedByCondicion,
                baseNutrition: this.getMealNutrition(meal.id)
            };
        });
    },

    getDayNutritionContext() {
        const baseMeals = this.getBaseTodayMeals();
        const perfil = window.Perfil ? Perfil.get() : null;
        const calculo = window.Perfil ? Perfil.getCalculo() : null;
        const condCtx = this.getConditionsContext();
        const dayKey = this.getDayStorageKey();
        const activeBoosters = Array.isArray(this.dayBoosters[dayKey]) ? this.dayBoosters[dayKey] : [];
        const overridesBySlot = {};
        baseMeals.forEach(entry => {
            const ov = this.portionOverrides[this.getOverrideKey(entry.slot.key, entry.meal.id)];
            if (ov && typeof ov === 'object') {
                overridesBySlot[entry.slot.key] = ov;
            }
        });

        if (window.Alimentos && typeof Alimentos.ajustarDia === 'function') {
            const ctx = Alimentos.ajustarDia(baseMeals, calculo, perfil, {
                enabled: this.autoAdjustPortions,
                diarrheaMode: this.diarrheaMode,
                stage: this.planStage,
                activeBoosters,
                overridesBySlot,
                condiciones: condCtx
            });
            ctx.meals.forEach((m, idx) => {
                m.swappedByDiarrhea = baseMeals[idx].swappedByDiarrhea;
                m.swappedByCondicion = baseMeals[idx].swappedByCondicion;
            });
            return ctx;
        }

        // Respaldo si Alimentos no está cargado
        const fallbackTotals = baseMeals.reduce((acc, item) => ({
            kcal: acc.kcal + ((item.baseNutrition && item.baseNutrition.kcal) || 0),
            proteinaG: acc.proteinaG + ((item.baseNutrition && item.baseNutrition.proteinaG) || 0),
            carbohidratosG: acc.carbohidratosG + ((item.baseNutrition && item.baseNutrition.carbohidratosG) || 0),
            grasaG: acc.grasaG + ((item.baseNutrition && item.baseNutrition.grasaG) || 0),
            fibraG: Math.round((acc.fibraG + ((item.baseNutrition && item.baseNutrition.fibraG) || 0)) * 10) / 10
        }), { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 });

        return {
            enabled: false,
            meals: baseMeals.map(m => ({
                ...m,
                nutrition: m.baseNutrition,
                adjustedItems: [],
                changesSummary: [],
                hasManualOverride: false,
                hasAutoAdjustment: false
            })),
            baseTotals: fallbackTotals,
            adjustedTotals: fallbackTotals,
            boosterTotals: { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 },
            finalTotals: fallbackTotals,
            activeBoosters: [],
            suggestedBoosters: [],
            remainingKcal: 0,
            remainingProt: 0,
            phaseLimited: false
        };
    },

    getTodayActiveMeals() {
        return this.getDayNutritionContext().meals;
    },

    renderDailyNutritionSummary(dayCtxOrMeals) {
        const container = document.getElementById('daily-nutrition-summary');
        if (!container) return;

        const dayCtx = Array.isArray(dayCtxOrMeals)
            ? this.getDayNutritionContext()
            : (dayCtxOrMeals || this.getDayNutritionContext());

        const activeMeals = dayCtx.meals || [];
        const totalKcal = dayCtx.finalTotals.kcal || 0;
        const totalProt = dayCtx.finalTotals.proteinaG || 0;
        if (activeMeals.length === 0) {
            container.innerHTML = '';
            return;
        }

        const perfil = window.Perfil ? Perfil.get() : null;
        const calculo = window.Perfil ? Perfil.getCalculo() : null;
        const tieneMetas = Boolean(calculo && calculo.valido && (calculo.energia || calculo.proteina));

        if (!tieneMetas) {
            container.innerHTML = `
                <div class="bg-white rounded-2xl px-4 py-3 shadow-sm border border-sage-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="font-bold text-slate-800">Total del día (aprox.):</span>
                        <span class="bg-amber-50 text-amber-800 border border-amber-200/70 px-2.5 py-0.5 rounded-full font-semibold">🔥 ${totalKcal.toLocaleString('es-MX')} kcal</span>
                        <span class="bg-teal-50 text-teal-800 border border-teal-200/70 px-2.5 py-0.5 rounded-full font-semibold">💪 ${totalProt} g proteína</span>
                    </div>
                    <button type="button" onclick="Perfil.goToProfile()" class="text-[11px] font-semibold text-sage-700 hover:underline">
                        Configurar metas para ajustar porciones →
                    </button>
                </div>
            `;
            return;
        }

        const kcalMetaMin = calculo.energia ? calculo.energia.rango[0] : null;
        const kcalMetaMax = calculo.energia ? calculo.energia.rango[1] : null;
        const kcalMetaLabel = kcalMetaMin
            ? (kcalMetaMin === kcalMetaMax ? `${kcalMetaMin.toLocaleString('es-MX')} kcal` : `${kcalMetaMin.toLocaleString('es-MX')}–${kcalMetaMax.toLocaleString('es-MX')} kcal`)
            : null;
        const kcalPct = kcalMetaMin ? Math.min(100, Math.round((totalKcal / kcalMetaMin) * 100)) : 0;
        const kcalOk = kcalMetaMin ? (totalKcal >= kcalMetaMin * 0.85 && (!kcalMetaMax || totalKcal <= kcalMetaMax * 1.15)) : false;

        const protMetaMin = calculo.proteina ? calculo.proteina.gramos[0] : null;
        const protMetaMax = calculo.proteina ? calculo.proteina.gramos[1] : null;
        const protMetaLabel = protMetaMin
            ? (protMetaMin === protMetaMax ? `${protMetaMin} g` : `${protMetaMin}–${protMetaMax} g`)
            : null;
        const protPct = protMetaMin ? Math.min(100, Math.round((totalProt / protMetaMin) * 100)) : 0;
        const protOk = protMetaMin ? totalProt >= protMetaMin * 0.85 : false;

        // Línea comparativa entre menú base y porciones ajustadas / refuerzos
        const deltaTotal = totalKcal - (dayCtx.baseTotals.kcal || 0);
        let diffLineHtml = '';
        if (Math.abs(deltaTotal) >= 10 || dayCtx.boosterTotals.kcal > 0) {
            const sign = deltaTotal >= 0 ? '+' : '';
            const boosterNote = dayCtx.boosterTotals.kcal > 0 ? ` · incluye +${dayCtx.boosterTotals.kcal} kcal en refuerzos` : '';
            diffLineHtml = `
                <p class="text-[11px] text-slate-600 flex flex-wrap items-center gap-1.5">
                    <span>📐 <strong>Porciones base:</strong> ${dayCtx.baseTotals.kcal.toLocaleString('es-MX')} kcal</span>
                    <span>→</span>
                    <span class="font-semibold text-emerald-800">Hoy: ${totalKcal.toLocaleString('es-MX')} kcal (${sign}${deltaTotal.toLocaleString('es-MX')} kcal${boosterNote})</span>
                </p>
            `;
        }

        // Chips de refuerzos activos hoy
        const activeBoostersHtml = dayCtx.activeBoosters && dayCtx.activeBoosters.length > 0 ? `
            <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span class="text-[11px] font-semibold text-slate-600">✨ Refuerzos activos hoy:</span>
                ${dayCtx.activeBoosters.map(b => `
                    <button type="button" onclick="PlanComidas.toggleDayBooster('${b.id}')"
                        class="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 hover:bg-rose-50 text-emerald-800 hover:text-rose-800 border border-emerald-200 hover:border-rose-200 px-2.5 py-1 rounded-full transition"
                        title="Quitar refuerzo">
                        <span>${b.icon} ${b.label} (+${b.kcal} kcal)</span>
                        <span aria-hidden="true">✕</span>
                    </button>
                `).join('')}
            </div>
        ` : '';

        // Sugerencia unificada (cambio de colación + refuerzos suaves de 1 toque) cuando falta energía o proteína
        const faltanKcal = kcalMetaMin ? (kcalMetaMin - totalKcal) : 0;
        const faltanProt = protMetaMin ? (protMetaMin - totalProt) : 0;
        let sugerenciaHtml = '';

        if (faltanKcal > 100 || faltanProt > 4) {
            const fase = perfil ? perfil.fase : 'recuperacion';
            const currentIds = activeMeals.map(a => a.meal.id);
            const snackSlots = ['colacion1', 'colacion2'];
            const needEnergyFocus = faltanKcal > 150 && faltanProt <= 4;
            let bestSnack = null;

            snackSlots.forEach(sKey => {
                const currentEntry = activeMeals.find(a => a.slot.key === sKey);
                const curKcal = (currentEntry && currentEntry.nutrition && currentEntry.nutrition.kcal) || 0;
                const curProt = (currentEntry && currentEntry.nutrition && currentEntry.nutrition.proteinaG) || 0;

                (this.MEAL_OPTIONS[sKey] || []).forEach(opt => {
                    if (currentIds.includes(opt.id)) return;
                    if (!this.isMealAllowedInCurrentMode(opt)) return;
                    const nut = this.getMealNutrition(opt.id);
                    if (!nut || !nut.impacto || !nut.impacto.mejorEn.includes(fase)) return;

                    const gainKcal = (nut.kcal || 0) - curKcal;
                    const gainProt = (nut.proteinaG || 0) - curProt;
                    const score = needEnergyFocus
                        ? gainKcal
                        : (faltanKcal > 150 ? (gainKcal + gainProt * 14) : gainProt * 20 + gainKcal * 0.1);

                    if (score > 25 && (!bestSnack || score > bestSnack.score)) {
                        bestSnack = { slotKey: sKey, opt, nut, gainKcal, gainProt, score };
                    }
                });
            });

            const snackRecHtml = bestSnack ? (() => {
                const slotLabel = bestSnack.slotKey === 'colacion1' ? 'Colación Matutina' : 'Colación Vespertina';
                const objetivoTxt = (faltanKcal > 150 && faltanProt > 4)
                    ? '⚡ Para acercarte a tus metas de energía y proteína:'
                    : (needEnergyFocus ? '🔥 Para sumar energía suave:' : '💪 Para acercarte a tu meta de proteína:');
                const parts = [];
                if (bestSnack.gainKcal > 0) parts.push(`+${bestSnack.gainKcal} kcal`);
                if (bestSnack.gainProt > 0) parts.push(`+${bestSnack.gainProt} g prot`);
                const deltaText = parts.length > 0 ? parts.join(' · ') : `${bestSnack.nut.kcal} kcal · ${bestSnack.nut.proteinaG} g prot`;

                return `
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span>
                            <strong>${objetivoTxt}</strong> prueba cambiar tu ${slotLabel} por <strong>${bestSnack.opt.title}</strong> (${deltaText}).
                        </span>
                        <button type="button" onclick="PlanComidas.assignOptionToDay('${bestSnack.slotKey}', '${bestSnack.opt.id}')"
                            class="shrink-0 px-3 py-1.5 min-h-[36px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs transition">
                            Usar hoy
                        </button>
                    </div>
                `;
            })() : '';

            const boostersBtnsHtml = dayCtx.suggestedBoosters && dayCtx.suggestedBoosters.length > 0 ? `
                <div class="space-y-1.5 ${snackRecHtml ? 'pt-2 border-t border-teal-200/70' : ''}">
                    <p class="text-[11px] font-semibold text-teal-900">
                        ➕ Refuerzos suaves sin llenar el estómago (toca para sumar hoy):
                    </p>
                    <div class="flex flex-wrap gap-1.5">
                        ${dayCtx.suggestedBoosters.map(b => `
                            <button type="button" onclick="PlanComidas.toggleDayBooster('${b.id}')"
                                class="inline-flex items-center gap-1 text-[11px] font-semibold bg-white hover:bg-emerald-50 text-teal-900 border border-teal-200/90 px-2.5 py-1.5 rounded-xl shadow-sm transition"
                                title="${b.desc}">
                                <span>${b.icon} ${b.label}</span>
                                <span class="text-amber-700 font-bold">+${b.kcal}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            ` : '';

            const phaseNoteHtml = dayCtx.phaseLimited ? `
                <p class="text-[11px] text-amber-900 bg-amber-50/90 border border-amber-200/80 rounded-xl px-2.5 py-1.5">
                    🩹 En días de brote o diarrea cuidamos el volumen de cada plato; sube las calorías poco a poco según tu tolerancia.
                </p>
            ` : '';

            if (snackRecHtml || boostersBtnsHtml || phaseNoteHtml) {
                sugerenciaHtml = `
                    <div class="bg-teal-50/80 border border-teal-200/80 rounded-2xl p-3 space-y-2 text-xs text-teal-950">
                        ${snackRecHtml}
                        ${boostersBtnsHtml}
                        ${phaseNoteHtml}
                    </div>
                `;
            }
        }

        const toggleBtnClass = this.autoAdjustPortions
            ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-300'
            : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300';

        container.innerHTML = `
            <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-sage-200/80 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h4 class="text-xs sm:text-sm font-bold text-slate-900">📊 Aporte aproximado de este día frente a tus metas</h4>
                        <span class="text-[11px] text-slate-500">Valores aproximados según ingredientes</span>
                    </div>
                    <button type="button" onclick="PlanComidas.toggleAutoAdjustPortions()"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-xl border text-xs font-bold transition ${toggleBtnClass}"
                        title="${this.autoAdjustPortions ? 'Toca para ver porciones base del recetario' : 'Toca para ajustar porciones automáticamente a tus metas'}">
                        <span>${this.autoAdjustPortions ? '⚖️ Ajustado a tus metas' : '📏 Porciones base'}</span>
                    </button>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${calculo.energia ? `
                        <div class="bg-amber-50/60 border border-amber-200/70 rounded-2xl p-3 space-y-1.5">
                            <div class="flex items-center justify-between text-xs">
                                <span class="font-bold text-amber-950">🔥 Energía</span>
                                <span class="font-semibold text-amber-900">≈ ${totalKcal.toLocaleString('es-MX')} / ${kcalMetaLabel}</span>
                            </div>
                            <div class="w-full bg-amber-100 rounded-full h-2 overflow-hidden">
                                <div class="${kcalOk ? 'bg-emerald-500' : 'bg-amber-500'} h-2 rounded-full transition-all" style="width: ${kcalPct}%"></div>
                            </div>
                        </div>
                    ` : ''}
                    ${calculo.proteina ? `
                        <div class="bg-teal-50/60 border border-teal-200/70 rounded-2xl p-3 space-y-1.5">
                            <div class="flex items-center justify-between text-xs">
                                <span class="font-bold text-teal-950">💪 Proteína</span>
                                <span class="font-semibold text-teal-900">≈ ${totalProt} g / ${protMetaLabel}</span>
                            </div>
                            <div class="w-full bg-teal-100 rounded-full h-2 overflow-hidden">
                                <div class="${protOk ? 'bg-emerald-500' : 'bg-teal-600'} h-2 rounded-full transition-all" style="width: ${protPct}%"></div>
                            </div>
                        </div>
                    ` : ''}
                </div>
                ${diffLineHtml}
                ${activeBoostersHtml}
                ${sugerenciaHtml}
            </div>
        `;
    },

    renderDailyMeals() {
        const titleEl = document.getElementById('selected-day-title');
        if (titleEl) {
            const weekNum = this.planStage === 'transicion' ? this.selectedWeek + 3 : this.selectedWeek + 1;
            const stageTag = this.planStage === 'transicion' ? 'Transición' : 'Dieta Blanda';
            titleEl.textContent = `${this.DAYS[this.selectedDayIndex]} · Semana ${weekNum} (${stageTag})`;
        }

        const container = document.getElementById('daily-meals-container');
        if (!container) return;

        const dayCtx = this.getDayNutritionContext();
        const hasPantryItems = this.getPantryCount() > 0;
        const perfil = window.Perfil ? Perfil.get() : null;
        const calculo = window.Perfil ? Perfil.getCalculo() : null;
        const condCtx = this.getConditionsContext();

        const waterChip = document.getElementById('selected-day-water-chip');
        if (waterChip && calculo && calculo.valido && calculo.agua) {
            const litros = (calculo.agua.ml / 1000).toFixed(2).replace(/0$/, '');
            waterChip.textContent = `💧 ${litros} L (${calculo.agua.vasos} vasos)`;
        }
        if (window.Medicamentos && typeof Medicamentos.renderTodayCard === 'function') {
            Medicamentos.renderTodayCard();
        }
        const trimebutinaActiva = Boolean(window.Medicamentos && typeof Medicamentos.isMedActive === 'function' && Medicamentos.isMedActive('trimebutina'));

        const bigFruitBanner = this.renderBigFruitBanner();
        container.innerHTML = bigFruitBanner + dayCtx.meals.map((mealEntry, index) => {
            const { slot, meal, detail, nutrition: nut, swappedByDiarrhea, swappedByCondicion, changesSummary, hasManualOverride } = mealEntry;
            const swappedNotice = swappedByDiarrhea
                ? `<span class="inline-flex items-center gap-1 text-xs font-medium bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">🩹 Adaptado a dieta blanda sin lácteos</span>`
                : (swappedByCondicion
                    ? `<span class="inline-flex items-center gap-1 text-xs font-medium bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded-full">🔄 Cambiado por dieta estricta</span>`
                    : '');

            const baseOpts = this.MEAL_OPTIONS[slot.key].filter(o => this.isMealAllowedInCurrentMode(o));
            let totalOpts = baseOpts.length;
            if (this.pantryMode && hasPantryItems) {
                const readyCount = baseOpts.filter(o => this.getMealPantryStatus(o.id).isReady).length;
                if (readyCount > 0) totalOpts = readyCount;
            }

            const safeTitle = meal.title.replace(/'/g, "\\'");

            const transitionBadge = meal.stage === 'nutriologa'
                ? '<span class="inline-flex items-center gap-1 text-xs font-semibold bg-teal-100 text-teal-900 border border-teal-200/80 px-2.5 py-0.5 rounded-full">🩺 Nutrióloga</span>'
                : (meal.stage === 'transicion'
                    ? '<span class="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">🌱 Transición</span>'
                    : '');

            const condChips = (window.Condiciones && (condCtx.gastritis || condCtx.sop || condCtx.estricta))
                ? Condiciones.resumenEtiquetas(meal.id, condCtx).map(ch => {
                    const cls = ch.tipo === 'ok'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : (ch.tipo === 'adaptada'
                            ? 'bg-sky-50 text-sky-800 border-sky-200'
                            : (ch.tipo === 'moderar'
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-rose-50 text-rose-800 border-rose-200'));
                    return `<span class="inline-flex items-center gap-1 text-xs font-medium border px-2 py-0.5 rounded-full ${cls}">${ch.texto}</span>`;
                }).join('')
                : '';

            const medSlotChip = (trimebutinaActiva && ['desayuno', 'comida', 'cena'].includes(slot.key))
                ? '<span class="inline-flex items-center gap-1 text-xs font-semibold bg-violet-50 text-violet-800 border border-violet-200 px-2.5 py-0.5 rounded-full">💊 Trimebutina 20 min antes</span>'
                : '';

            const tm6Badge = detail && detail.thermomix
                ? '<span class="inline-flex items-center gap-1 text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/80 px-2 py-0.5 rounded-full">🤖 TM6</span>'
                : '';

            const reintroducesHtml = meal.stage === 'transicion' && Array.isArray(meal.reintroduces) && meal.reintroduces.length > 0
                ? `<p class="text-xs font-medium text-teal-800 bg-teal-50/80 border border-teal-200/70 inline-flex flex-wrap items-center gap-1 px-2.5 py-1 rounded-xl">
                        <span>✨ <strong>Reintroduce:</strong> ${meal.reintroduces.join(' · ')}</span>
                   </p>`
                : '';

            const phaseCautionChip = (perfil && perfil.fase && nut && nut.impacto && !nut.impacto.mejorEn.includes(perfil.fase))
                ? `<span class="inline-flex items-center gap-1 text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200/80 px-2 py-0.5 rounded-full">🌿 Mejor para cuando te sientas mejor</span>`
                : '';

            const portionAdjustChip = (changesSummary && changesSummary.length > 0)
                ? `<span class="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">${hasManualOverride ? '✏️' : '⚖️'} ${hasManualOverride ? 'Personalizada' : 'Ajustado'}: ${changesSummary.join(' · ')}</span>`
                : (hasManualOverride
                    ? `<span class="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">✏️ Porción personalizada</span>`
                    : '');

            const nutritionChipsHtml = nut ? `
                <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span class="text-xs font-semibold bg-amber-50/90 text-amber-800 border border-amber-200/70 px-2 py-0.5 rounded-full">🔥 ${nut.kcal} kcal</span>
                    <span class="text-xs font-semibold bg-teal-50/90 text-teal-800 border border-teal-200/70 px-2 py-0.5 rounded-full">💪 ${nut.proteinaG} g proteína</span>
                    ${portionAdjustChip}
                    ${phaseCautionChip}
                </div>
            ` : '';

            const pantryStatus = hasPantryItems ? this.getMealPantryStatus(meal.id) : null;
            let pantryBadgeHtml = '';
            if (pantryStatus) {
                if (pantryStatus.isReady) {
                    pantryBadgeHtml = `<span class="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">✅ Tienes todo</span>`;
                } else {
                    const missingPreview = pantryStatus.missingNames.slice(0, 2).join(', ') + (pantryStatus.missingNames.length > 2 ? ` +${pantryStatus.missingNames.length - 2}` : '');
                    pantryBadgeHtml = `<span class="inline-flex items-center gap-1 text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200/80 px-2.5 py-0.5 rounded-full">🗄️ Falta: ${missingPreview}</span>`;
                }
            }

            return `
                <article class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border ${pantryStatus && pantryStatus.isReady && this.pantryMode ? 'border-emerald-300/90' : 'border-sage-200/80'} hover:border-sage-300 transition print-break">
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div class="flex items-start gap-3 sm:gap-3.5">
                            <button type="button" onclick="PlanComidas.openRecipeModal('${slot.key}', '${meal.id}', { fromDay: true })"
                                class="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-sage-50 hover:bg-sage-100 border border-sage-200/70 flex items-center justify-center text-xl sm:text-2xl shrink-0 transition cursor-pointer"
                                title="Ver receta paso a paso">
                                ${slot.icon}
                            </button>
                            <div class="space-y-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="text-xs font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${slot.badgeColor}">
                                        ${index + 1}. ${slot.label}
                                    </span>
                                    <span class="text-xs text-slate-500 font-medium">⏰ ${slot.time}</span>
                                    ${detail ? `<span class="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">⏱️ ${detail.prepTime}</span>` : ''}
                                    ${transitionBadge}
                                    ${tm6Badge}
                                    ${meal.hasDairy ? '<span class="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">🥛 Con Lácteo ligero</span>' : ''}
                                    ${condChips}
                                    ${medSlotChip}
                                    ${swappedNotice}
                                    ${pantryBadgeHtml}
                                </div>
                                <h4 onclick="PlanComidas.openRecipeModal('${slot.key}', '${meal.id}', { fromDay: true })"
                                    class="text-base sm:text-lg font-bold text-slate-900 hover:text-sage-700 pt-0.5 cursor-pointer transition">
                                    ${meal.title}
                                </h4>
                                ${nutritionChipsHtml}
                                ${reintroducesHtml}
                                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    ${meal.desc}
                                </p>
                                <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                    <span class="text-xs font-semibold text-slate-500">🍳 Utensilios:</span>
                                    ${(meal.utensils || []).map(u => `<span class="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg">${u}</span>`).join('')}
                                </div>
                                <p class="text-xs text-sage-700 bg-sage-50 inline-block px-3 py-1.5 rounded-xl mt-2">
                                    💡 <strong>Tip:</strong> ${meal.tip}
                                </p>
                            </div>
                        </div>

                        <div class="grid grid-cols-3 sm:flex sm:flex-col items-stretch gap-2 mt-2 sm:mt-0 shrink-0">
                            <button onclick="PlanComidas.openRecipeModal('${slot.key}', '${meal.id}', { fromDay: true })"
                                class="no-print px-3.5 py-2.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-1.5">
                                <span>📖</span> Ver receta
                            </button>
                            <button onclick="PlanComidas.rotateMeal('${slot.key}')"
                                class="no-print px-3.5 py-2.5 rounded-xl bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200 text-xs font-semibold transition flex items-center justify-center gap-1.5">
                                <span>🔄</span> Rotar (${totalOpts})
                            </button>
                            <button onclick="Diario.registrarComidaDirecta('${slot.label}', '${safeTitle}', '${meal.id}')"
                                class="no-print px-3.5 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-semibold transition flex items-center justify-center gap-1.5"
                                title="Registrar cómo te cayó esta comida en el Diario">
                                <span>✍️</span> En Diario
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        this.renderDailyNutritionSummary(dayCtx);
    },

    setCatalogStageFilter(stage) {
        this.selectedCatalogStage = ['nutriologa', 'transicion', 'blanda', 'hotcakes'].includes(stage) ? stage : 'all';
        this.renderOptionsCatalog();
    },

    toggleCatalogSafeFilter() {
        this.catalogOnlySafe = !this.catalogOnlySafe;
        this.renderOptionsCatalog();
    },

    toggleCatalogThermomixFilter() {
        this.catalogOnlyThermomix = !this.catalogOnlyThermomix;
        this.renderOptionsCatalog();
    },

    openThermomixCatalog() {
        this.selectedCatalogStage = 'all';
        this.selectedCatalogFilter = 'all';
        this.catalogOnlyPantry = false;
        this.catalogOnlyThermomix = true;
        this.switchSubTab('opciones');
        App.showToast('Mostrando todas las recetas con guía Thermomix TM6', '🤖');
    },

    renderOptionsCatalog() {
        const stageContainer = document.getElementById('catalog-stage-filters');
        const filterContainer = document.getElementById('meal-filter-buttons');
        if (!filterContainer) return;

        const allOpts = Object.values(this.MEAL_OPTIONS).flat();
        const totalAll = allOpts.length;
        const totalNutriologa = allOpts.filter(o => o.stage === 'nutriologa').length;
        const totalTransicion = allOpts.filter(o => o.stage === 'transicion').length;
        const totalBlanda = totalAll - totalTransicion - totalNutriologa;
        const totalHotcakes = allOpts.filter(o => Boolean(o.isHotcake)).length;
        const condCtx = this.getConditionsContext();
        const hasThermomixGuide = (optId) => Boolean(window.RECETAS_DETALLE && window.RECETAS_DETALLE[optId] && window.RECETAS_DETALLE[optId].thermomix);

        if (stageContainer) {
            const stageFilters = [
                { key: 'all', label: `Todas (${totalAll})` },
                { key: 'nutriologa', label: `🩺 De mi nutrióloga (${totalNutriologa})` },
                { key: 'transicion', label: `🌱 Transición (${totalTransicion})` },
                { key: 'blanda', label: `🥣 Dieta Blanda (${totalBlanda})` },
                { key: 'hotcakes', label: `🥞 Hot cakes (${totalHotcakes})` }
            ];
            stageContainer.innerHTML = stageFilters.map(sf => {
                const active = this.selectedCatalogStage === sf.key;
                return `
                    <button type="button" onclick="PlanComidas.setCatalogStageFilter('${sf.key}')"
                        class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${active
                        ? 'bg-teal-700 text-white shadow-sm'
                        : 'bg-teal-50/80 text-teal-900 hover:bg-teal-100 border border-teal-200/70'
                    }">
                        ${sf.label}
                    </button>
                `;
            }).join('');
        }

        const matchesStage = (opt) => {
            if (this.selectedCatalogStage === 'nutriologa') return opt.stage === 'nutriologa';
            if (this.selectedCatalogStage === 'transicion') return opt.stage === 'transicion';
            if (this.selectedCatalogStage === 'blanda') return opt.stage !== 'transicion' && opt.stage !== 'nutriologa';
            if (this.selectedCatalogStage === 'hotcakes') return Boolean(opt.isHotcake);
            return true;
        };
        const matchesStageAndTm6 = (opt) =>
            matchesStage(opt)
            && (!this.catalogOnlyThermomix || hasThermomixGuide(opt.id))
            && (!this.catalogOnlySafe || !window.Condiciones || Condiciones.esPermitidaEnModo(opt.id, condCtx));

        const hasPantryItems = this.getPantryCount() > 0;
        const stats = this.getPantrySummaryStats();
        const stageTotal = allOpts.filter(matchesStageAndTm6).length;
        const tm6Count = allOpts.filter(o => matchesStage(o) && hasThermomixGuide(o.id)).length;
        const safeCount = allOpts.filter(o => matchesStage(o) && (!window.Condiciones || Condiciones.esPermitidaEnModo(o.id, condCtx))).length;
        const filters = [
            { key: 'all', label: `Todos los tiempos (${stageTotal})` },
            ...this.MEAL_SLOTS.map(s => ({
                key: s.key,
                label: `${s.icon} ${s.label} (${this.MEAL_OPTIONS[s.key].filter(matchesStageAndTm6).length})`
            }))
        ];

        const safeFilterChip = `
            <button type="button" onclick="PlanComidas.toggleCatalogSafeFilter()"
                class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${this.catalogOnlySafe
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200/80'
            }">
                <span>🩺</span> Aptas para mí (${safeCount})
            </button>
        `;

        const tm6FilterChip = `
            <button type="button" onclick="PlanComidas.toggleCatalogThermomixFilter()"
                class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${this.catalogOnlyThermomix
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200/80'
            }">
                <span>🤖</span> Thermomix TM6 (${tm6Count})
            </button>
        `;

        const pantryFilterChip = `
            <button onclick="PlanComidas.toggleCatalogPantryFilter()"
                class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${this.catalogOnlyPantry
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80'
            }">
                <span>🗄️</span> Con mi alacena (${stats.readyCount})
            </button>
        `;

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
        }).join('') + safeFilterChip + tm6FilterChip + pantryFilterChip;

        const catalog = document.getElementById('options-catalog-container');
        if (!catalog) return;

        const slotsToShow = this.selectedCatalogFilter === 'all'
            ? this.MEAL_SLOTS
            : this.MEAL_SLOTS.filter(s => s.key === this.selectedCatalogFilter);

        const planIdx = this.getActivePlanIndex();
        const activePlan = this.getActivePlan();

        let cards = [];
        slotsToShow.forEach(slot => {
            this.MEAL_OPTIONS[slot.key].forEach(opt => {
                if (!matchesStageAndTm6(opt)) return;
                const pantryStatus = hasPantryItems ? this.getMealPantryStatus(opt.id) : null;
                if (this.catalogOnlyPantry && (!pantryStatus || !pantryStatus.isReady)) {
                    return;
                }
                cards.push({ slot, opt, pantryStatus });
            });
        });

        // Si hay ingredientes en alacena y no está filtrado solo a listos, ordenar primero los que puedes preparar
        if (hasPantryItems && !this.catalogOnlyPantry) {
            cards.sort((a, b) => a.pantryStatus.missingIds.length - b.pantryStatus.missingIds.length);
        }

        if (cards.length === 0) {
            catalog.innerHTML = `
                <div class="md:col-span-2 bg-white rounded-3xl p-8 text-center border border-sage-200/80 space-y-3">
                    <span class="text-3xl block">🗄️</span>
                    <p class="text-sm font-bold text-slate-800">
                        ${hasPantryItems ? 'No hay platillos 100% completos en esta categoría con tu alacena actual' : 'Aún no has marcado ingredientes en tu Alacena'}
                    </p>
                    <p class="text-xs text-slate-500">
                        Marca los ingredientes que tienes en casa para descubrir al instante qué puedes cocinar.
                    </p>
                    <div class="flex flex-wrap justify-center gap-2 pt-1">
                        <button onclick="PlanComidas.switchSubTab('alacena')"
                            class="px-4 py-2 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-bold shadow-sm transition">
                            🗄️ Ir a Mi Alacena
                        </button>
                        <button onclick="PlanComidas.toggleCatalogPantryFilter()"
                            class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">
                            Ver todos los platillos
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        let html = '';
        cards.forEach(({ slot, opt, pantryStatus }) => {
            const isPaused = this.diarrheaMode && (opt.hasDairy || opt.stage === 'transicion');
            const isAssigned = (activePlan[planIdx] || {})[slot.key] === opt.id;
            const detail = (window.RECETAS_DETALLE && window.RECETAS_DETALLE[opt.id]) || null;

            let pantryBadge = '';
            if (pantryStatus) {
                if (pantryStatus.isReady) {
                    pantryBadge = `<span class="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">✅ Tienes todo</span>`;
                } else {
                    const missingPreview = pantryStatus.missingNames.slice(0, 2).join(', ') + (pantryStatus.missingNames.length > 2 ? ` +${pantryStatus.missingNames.length - 2}` : '');
                    pantryBadge = `<span class="text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200/70 px-2 py-0.5 rounded-full">🗄️ Falta: ${missingPreview}</span>`;
                }
            }

            const stageBadge = opt.stage === 'transicion'
                ? '<span class="text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200/80 px-2 py-0.5 rounded-full">🌱 Transición</span>'
                : '<span class="text-xs font-medium bg-sage-100 text-sage-800 px-2 py-0.5 rounded-full">🥣 Blanda</span>';
            const tm6CardBadge = detail && detail.thermomix
                ? '<span class="text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/80 px-2 py-0.5 rounded-full">🤖 TM6</span>'
                : '';

            const reintroText = opt.stage === 'transicion' && Array.isArray(opt.reintroduces) && opt.reintroduces.length > 0
                ? `<p class="text-xs font-medium text-teal-800 bg-teal-50/80 border border-teal-200/70 px-2.5 py-1 rounded-xl">✨ <strong>Reintroduce:</strong> ${opt.reintroduces.join(' · ')}</p>`
                : '';

            html += `
                <div class="bg-white rounded-3xl p-5 shadow-sm border ${isPaused ? 'border-amber-200 opacity-70' : pantryStatus && pantryStatus.isReady ? 'border-emerald-300/80' : 'border-sage-200/80'} flex flex-col justify-between gap-4">
                    <div class="space-y-2">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${slot.badgeColor}">
                                    ${slot.icon} ${slot.label}
                                </span>
                                ${stageBadge}
                                ${tm6CardBadge}
                                ${detail ? `<span class="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">⏱️ ${detail.prepTime}</span>` : ''}
                                ${pantryBadge}
                            </div>
                            ${opt.hasDairy
                    ? `<span class="text-xs font-medium px-2 py-0.5 rounded-full ${isPaused ? 'bg-amber-100 text-amber-800' : 'bg-blue-50 text-blue-700'}">
                                    ${isPaused ? '⏸️ Pausado hoy (diarrea)' : '🥛 Con Lácteo ligero'}
                                   </span>`
                    : (isPaused
                        ? '<span class="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">⏸️ Pausado hoy (diarrea)</span>'
                        : '<span class="text-xs font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">🌿 Sin lácteos</span>')
                }
                        </div>
                        <h3 onclick="PlanComidas.openRecipeModal('${slot.key}', '${opt.id}')"
                            class="text-base font-bold text-slate-900 hover:text-sage-700 cursor-pointer transition">${opt.title}</h3>
                        ${(() => {
                            const nut = this.getMealNutrition(opt.id);
                            return nut ? `<div class="flex flex-wrap items-center gap-1.5"><span class="text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/70 px-2 py-0.5 rounded-full">🔥 ${nut.kcal} kcal</span><span class="text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/70 px-2 py-0.5 rounded-full">💪 ${nut.proteinaG} g proteína</span></div>` : '';
                        })()}
                        ${reintroText}
                        <p class="text-sm text-slate-600 leading-relaxed">${opt.desc}</p>
                        <div class="flex flex-wrap items-center gap-1 pt-0.5">
                            <span class="text-xs font-semibold text-slate-500">🍳</span>
                            ${(opt.utensils || []).map(u => `<span class="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">${u}</span>`).join('')}
                        </div>
                        <p class="text-xs text-sage-700">💡 ${opt.tip}</p>
                    </div>

                    <div class="flex gap-2">
                        <button onclick="PlanComidas.openRecipeModal('${slot.key}', '${opt.id}')"
                            class="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200 transition">
                            📖 Ver receta
                        </button>
                        <button onclick="PlanComidas.assignOptionToDay('${slot.key}', '${opt.id}')"
                            ${isPaused ? 'disabled' : ''}
                            class="flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition ${isPaused
                    ? 'bg-slate-100 text-slate-500 cursor-not-allowed'
                    : isAssigned
                        ? 'bg-sage-100 text-sage-800 border border-sage-300'
                        : 'bg-sage-600 hover:bg-sage-700 text-white shadow-sm'
                }">
                            ${isAssigned
                    ? `✓ En ${this.DAYS[this.selectedDayIndex].slice(0, 3)}.`
                    : `Poner en ${this.DAYS[this.selectedDayIndex].slice(0, 3)}.`}
                        </button>
                    </div>
                </div>
            `;
        });

        catalog.innerHTML = html;
    },

    toggleCatalogPantryFilter() {
        this.catalogOnlyPantry = !this.catalogOnlyPantry;
        this.renderOptionsCatalog();
    },

    setCatalogFilter(filterKey) {
        this.selectedCatalogFilter = filterKey;
        this.renderOptionsCatalog();
    },

    assignOptionToDay(slotKey, optionId) {
        const planIdx = this.getActivePlanIndex();
        const activePlan = this.getActivePlan();
        const opt = (this.MEAL_OPTIONS[slotKey] || []).find(o => o.id === optionId);
        // Si asignan una receta de transición mientras está en etapa blanda, cambiamos a transición para que sea coherente
        if (opt && opt.stage === 'transicion' && this.planStage === 'blanda') {
            this.planStage = 'transicion';
            this.updatePlanStageUI();
            this.renderWeekSelector();
        }
        this.getActivePlan()[planIdx][slotKey] = optionId;
        this.saveState();
        this.renderDailyMeals();
        this.renderOptionsCatalog();
        const weekNum = this.planStage === 'transicion' ? this.selectedWeek + 3 : this.selectedWeek + 1;
        App.showToast(`Agregado al ${this.DAYS[this.selectedDayIndex]} (Sem. ${weekNum})`, '🍽️');
    },

    // =========================================================================
    // MI ALACENA Y AJUSTE INTELIGENTE DE PLATILLOS
    // =========================================================================

    getIngredientIndex() {
        if (!this._ingredientIndexCache) {
            const map = {};
            this.SHOPPING_LIST.forEach((group, gIdx) => {
                group.items.forEach((item, iIdx) => {
                    map[item.id] = {
                        ...item,
                        category: group.category,
                        categoryIcon: group.icon,
                        shoppingKey: `${gIdx}-${iIdx}`
                    };
                });
            });
            this._ingredientIndexCache = map;
        }
        return this._ingredientIndexCache;
    },

    getIngredientMeta(id) {
        return this.getIngredientIndex()[id] || null;
    },

    getTotalIngredientCount() {
        return Object.keys(this.getIngredientIndex()).length;
    },

    SHOPPING_FILTER_LABELS: {
        all: 'Lista completa',
        missing_pantry: 'Falta en alacena',
        new_only: 'Solo nuevos transición',
        reused: 'Reutilizados de blanda',
        plan: 'Mi menú de la etapa',
        hotcakes: 'Kit Hot Cakes'
    },

    /** Devuelve un Set con los IDs de ingredientes usados en los 14 días del plan de una etapa. */
    getPlanIngredientIdsForStage(stage) {
        const ids = new Set();
        const targetStage = ['blanda', 'transicion', 'nutriologa'].includes(stage) ? stage : 'transicion';
        const stored = targetStage === 'nutriologa'
            ? this.nutriologaPlan
            : (targetStage === 'transicion' ? this.transitionPlan : this.weeklyPlan);
        const fallback = targetStage === 'nutriologa'
            ? this.DEFAULT_NUTRIOLOGA_PLAN
            : (targetStage === 'transicion' ? this.DEFAULT_TRANSITION_PLAN : this.DEFAULT_TWO_WEEK_PLAN);
        const plan = (Array.isArray(stored) && stored.length > 0) ? stored : fallback;
        if (!Array.isArray(plan)) return ids;
        plan.forEach(day => {
            this.MEAL_SLOTS.forEach(slot => {
                const mealId = day[slot.key];
                (this.MEAL_INGREDIENTS[mealId] || []).forEach(id => ids.add(id));
            });
        });
        return ids;
    },

    /** Devuelve un Set con los IDs de ingredientes usados en los 14 días del plan activo según planStage. */
    getActivePlanIngredientIds() {
        return this.getPlanIngredientIdsForStage(this.planStage);
    },

    /** Devuelve los IDs de ingredientes necesarios únicamente para la etapa indicada ('blanda', 'transicion' o 'nutriologa'). */
    getShoppingStageItemIds(stage = this.shoppingStage) {
        const targetStage = ['blanda', 'transicion', 'nutriologa'].includes(stage) ? stage : 'transicion';
        const ids = new Set();

        if (targetStage === 'blanda') {
            this.SHOPPING_LIST.forEach(group => {
                group.items.forEach(item => {
                    if (item.stage !== 'transicion' && item.stage !== 'nutriologa') ids.add(item.id);
                });
            });
            return ids;
        }

        if (targetStage === 'nutriologa') {
            this.SHOPPING_LIST.forEach(group => {
                group.items.forEach(item => {
                    if (item.stage === 'nutriologa') ids.add(item.id);
                });
            });
            Object.values(this.MEAL_OPTIONS).forEach(opts => {
                opts.forEach(opt => {
                    if (opt.stage !== 'nutriologa') return;
                    (this.MEAL_INGREDIENTS[opt.id] || []).forEach(id => ids.add(id));
                });
            });
            this.getPlanIngredientIdsForStage('nutriologa').forEach(id => ids.add(id));
            return ids;
        }

        // Transición: nuevos de transición + ingredientes base usados en recetas/menú de transición
        this.SHOPPING_LIST.forEach(group => {
            group.items.forEach(item => {
                if (item.stage === 'transicion') ids.add(item.id);
            });
        });
        Object.values(this.MEAL_OPTIONS).forEach(opts => {
            opts.forEach(opt => {
                if (opt.stage !== 'transicion') return;
                (this.MEAL_INGREDIENTS[opt.id] || []).forEach(id => ids.add(id));
            });
        });
        this.getPlanIngredientIdsForStage('transicion').forEach(id => ids.add(id));
        return ids;
    },

    /** Devuelve un Set con los ingredientes base de Dieta Blanda que también se reutilizan en Transición. */
    getSharedStageIngredientIds() {
        const transIds = this.getShoppingStageItemIds('transicion');
        const shared = new Set();
        this.SHOPPING_LIST.forEach(group => {
            group.items.forEach(item => {
                if (item.stage !== 'transicion' && item.stage !== 'nutriologa' && transIds.has(item.id)) {
                    shared.add(item.id);
                }
            });
        });
        return shared;
    },

    /** Devuelve el mapa de artículos comprados (checked) para la etapa de compras indicada. */
    getActiveShoppingCheckedMap(stage = this.shoppingStage) {
        if (stage === 'nutriologa') return this.checkedShoppingItemsNutriologa;
        if (stage === 'blanda') return this.checkedShoppingItems;
        return this.checkedShoppingItemsTransition;
    },

    normalizeShoppingStageFilter(filter, stage = this.shoppingStage) {
        if (stage === 'blanda') {
            return ['all', 'missing_pantry', 'plan', 'reused'].includes(filter) ? filter : 'all';
        }
        if (stage === 'nutriologa') {
            return ['all', 'missing_pantry', 'new_only', 'plan'].includes(filter) ? filter : 'all';
        }
        return ['all', 'missing_pantry', 'new_only', 'reused', 'plan', 'hotcakes'].includes(filter) ? filter : 'all';
    },

    /** Devuelve un Set con los IDs de ingredientes usados en recetas de hot cakes y crepas de avena. */
    getHotcakeIngredientIds() {
        const ids = new Set();
        Object.values(this.MEAL_OPTIONS).forEach(opts => {
            opts.forEach(opt => {
                if (!opt.isHotcake) return;
                (this.MEAL_INGREDIENTS[opt.id] || []).forEach(id => ids.add(id));
            });
        });
        return ids;
    },

    /** Cuenta cuántos platillos permitidos en el modo actual utilizan cada ingrediente. */
    getIngredientRecipeCounts() {
        const counts = {};
        this.MEAL_SLOTS.forEach(slot => {
            this.MEAL_OPTIONS[slot.key].forEach(opt => {
                if (!this.isMealAllowedInCurrentMode(opt)) return;
                (this.MEAL_INGREDIENTS[opt.id] || []).forEach(id => {
                    counts[id] = (counts[id] || 0) + 1;
                });
            });
        });
        return counts;
    },

    matchesCollectionFilter(filter, item, query, activePlanIds, hotcakeIds, groupCategory = '', sharedIds = null) {
        if (filter === 'plan' && !activePlanIds.has(item.id)) return false;
        if (filter === 'missing_pantry' && this.pantryItems[item.id]) return false;
        if ((filter === 'shared' || filter === 'reused') && sharedIds && !sharedIds.has(item.id)) return false;
        if ((filter === 'transicion' || filter === 'new_only') && item.stage !== (this.shoppingStage === 'nutriologa' ? 'nutriologa' : 'transicion')) return false;
        if (filter === 'blanda' && (item.stage === 'transicion' || item.stage === 'nutriologa')) return false;
        if (filter === 'hotcakes' && !hotcakeIds.has(item.id)) return false;
        if (query) {
            const haystack = `${item.name} ${item.shortName} ${groupCategory}`.toLowerCase();
            if (!haystack.includes(query)) return false;
        }
        return true;
    },

    matchesShoppingFilter(item, stageItemIds, stagePlanIds, hotcakeIds, sharedIds, groupCategory = '') {
        if (stageItemIds && !stageItemIds.has(item.id)) return false;
        return this.matchesCollectionFilter(
            this.shoppingStageFilter,
            item,
            this.shoppingSearch,
            stagePlanIds,
            hotcakeIds,
            groupCategory,
            sharedIds
        );
    },

    getPantryCount() {
        return Object.values(this.pantryItems).filter(Boolean).length;
    },

    getMealPantryStatus(mealId) {
        const reqIds = this.MEAL_INGREDIENTS[mealId] || [];
        const missingIds = reqIds.filter(id => !this.pantryItems[id]);
        const missingNames = missingIds.map(id => {
            const meta = this.getIngredientMeta(id);
            return meta ? meta.shortName : id;
        });
        const total = reqIds.length;
        const available = total - missingIds.length;
        const coverage = total > 0 ? available / total : 1;

        return {
            total,
            available,
            missingIds,
            missingNames,
            isReady: missingIds.length === 0,
            isAlmostReady: missingIds.length === 1,
            coverage
        };
    },

    getPantrySummaryStats() {
        let readyCount = 0;
        let almostCount = 0;
        let totalMeals = 0;

        this.MEAL_SLOTS.forEach(slot => {
            this.MEAL_OPTIONS[slot.key].forEach(opt => {
                if (!this.isMealAllowedInCurrentMode(opt)) return;
                totalMeals++;
                const status = this.getMealPantryStatus(opt.id);
                if (status.isReady) readyCount++;
                else if (status.isAlmostReady) almostCount++;
            });
        });

        return {
            pantryCount: this.getPantryCount(),
            totalIngredients: this.getTotalIngredientCount(),
            readyCount,
            almostCount,
            totalMeals
        };
    },

    getBestPantryOption(slotKey, excludeIds = []) {
        const pool = this.MEAL_OPTIONS[slotKey].filter(opt => this.isMealAllowedInCurrentMode(opt));
        if (pool.length === 0) return this.MEAL_OPTIONS[slotKey][0];

        const scored = pool.map(opt => ({
            opt,
            status: this.getMealPantryStatus(opt.id),
            isExcluded: excludeIds.includes(opt.id)
        }));

        scored.sort((a, b) => {
            // 1. Priorizar menos ingredientes faltantes
            if (a.status.missingIds.length !== b.status.missingIds.length) {
                return a.status.missingIds.length - b.status.missingIds.length;
            }
            // 2. Priorizar mayor porcentaje de cobertura
            if (b.status.coverage !== a.status.coverage) {
                return b.status.coverage - a.status.coverage;
            }
            // 3. Evitar repetir platillos recientes cuando empatan
            if (a.isExcluded !== b.isExcluded) {
                return a.isExcluded ? 1 : -1;
            }
            return 0;
        });

        // Entre los empatados en el primer nivel, elegir de forma variada
        const best = scored[0];
        const topTier = scored.filter(s =>
            s.status.missingIds.length === best.status.missingIds.length &&
            s.status.coverage === best.status.coverage &&
            s.isExcluded === best.isExcluded
        );

        return topTier[Math.floor(Math.random() * topTier.length)].opt;
    },

    togglePantryMode() {
        if (!this.pantryMode && this.getPantryCount() === 0) {
            App.showToast('Primero marca qué tienes en Mi Alacena', '🗄️');
            this.switchSubTab('alacena');
            return;
        }
        this.pantryMode = !this.pantryMode;
        this.saveState();
        this.updatePantryModeUI();
        this.renderDailyMeals();
        if (this.currentSubTab === 'alacena') this.renderPantry();
        App.showToast(
            this.pantryMode ? 'Modo Alacena activo: rotaciones priorizan tus ingredientes' : 'Modo Alacena desactivado',
            this.pantryMode ? '🗄️' : '🌿'
        );
    },

    updatePantryModeUI() {
        const btn = document.getElementById('pantry-mode-toggle');
        const knob = document.getElementById('pantry-mode-knob');
        const banner = document.getElementById('pantry-mode-banner');
        const countEl = document.getElementById('pantry-banner-count');
        const readyEl = document.getElementById('pantry-banner-ready');

        const stats = this.getPantrySummaryStats();
        if (countEl) countEl.textContent = String(stats.pantryCount);
        if (readyEl) readyEl.textContent = String(stats.readyCount);

        const menuBadge = document.getElementById('plan-menu-alacena-badge');
        if (menuBadge) {
            menuBadge.textContent = `${stats.pantryCount} en casa`;
            menuBadge.classList.toggle('hidden', stats.pantryCount === 0);
        }

        if (btn && knob) {
            btn.setAttribute('aria-checked', String(this.pantryMode));
            if (this.pantryMode) {
                btn.classList.remove('bg-emerald-200');
                btn.classList.add('bg-emerald-600');
                knob.classList.remove('translate-x-0');
                knob.classList.add('translate-x-5');
            } else {
                btn.classList.add('bg-emerald-200');
                btn.classList.remove('bg-emerald-600');
                knob.classList.add('translate-x-0');
                knob.classList.remove('translate-x-5');
            }
        }

        if (banner) {
            banner.classList.toggle('hidden', !this.pantryMode);
        }
        this.updatePlanControlsSummary();
    },

    togglePantryItem(itemId) {
        this.pantryItems[itemId] = !this.pantryItems[itemId];
        if (!this.pantryItems[itemId]) delete this.pantryItems[itemId];
        this.saveState();
        this.updatePantryModeUI();
        if (this.currentSubTab === 'alacena') this.renderPantry();
        this.renderDailyMeals();
    },

    setPantrySearch(query) {
        this.pantrySearch = (query || '').trim().toLowerCase();
        this.renderPantry();
    },

    setPantryFilter(filter) {
        this.pantryFilter = ['all', 'plan', 'shared', 'transicion', 'blanda', 'hotcakes'].includes(filter) ? filter : 'all';
        this.renderPantry();
    },

    updatePantryFilterUI(
        activePlanIds = this.getActivePlanIngredientIds(),
        hotcakeIds = this.getHotcakeIngredientIds(),
        sharedIds = this.getSharedStageIngredientIds()
    ) {
        const filterContainer = document.getElementById('pantry-filters');
        if (!filterContainer) return;

        const allItems = this.SHOPPING_LIST.flatMap(g => g.items);
        const transCount = allItems.filter(i => i.stage === 'transicion').length;
        const blandaCount = allItems.length - transCount;
        const sharedCount = allItems.filter(i => sharedIds.has(i.id)).length;
        const planCount = allItems.filter(i => activePlanIds.has(i.id)).length;
        const hotcakeCount = allItems.filter(i => hotcakeIds.has(i.id)).length;

        const buttons = [
            { key: 'all', label: `🗄️ Todos (${allItems.length})` },
            { key: 'plan', label: `📅 De mi plan activo (${planCount})` },
            { key: 'shared', label: `♻️ Ambas etapas (${sharedCount})` },
            { key: 'transicion', label: `🌱 Solo transición (${transCount})` },
            { key: 'blanda', label: `🥣 Base blanda (${blandaCount})` },
            { key: 'hotcakes', label: `🥞 Kit Hot Cakes (${hotcakeCount})` }
        ];

        filterContainer.innerHTML = buttons.map(b => {
            const active = this.pantryFilter === b.key;
            return `
                <button type="button" onclick="PlanComidas.setPantryFilter('${b.key}')"
                    class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${active
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/70'
                }">
                    ${b.label}
                </button>
            `;
        }).join('');
    },

    openMissingInShopping() {
        this.shoppingStage = this.planStage;
        this.shoppingStageFilter = 'missing_pantry';
        this.shoppingSearch = '';
        const searchInput = document.getElementById('shopping-search-input');
        if (searchInput) searchInput.value = '';
        this.saveState();
        this.switchSubTab('compras');
        App.showToast(
            this.shoppingStage === 'transicion'
                ? 'Mostrando faltantes de Transición en el Súper'
                : 'Mostrando faltantes de Dieta Blanda en el Súper',
            '🛒'
        );
    },

    selectAllPantry() {
        Object.keys(this.getIngredientIndex()).forEach(id => {
            this.pantryItems[id] = true;
        });
        this.saveState();
        this.updatePantryModeUI();
        this.renderPantry();
        this.renderDailyMeals();
        App.showToast('Todos los ingredientes marcados en tu alacena', '✅');
    },

    clearPantry() {
        this.pantryItems = {};
        this.pantryMode = false;
        this.saveState();
        this.updatePantryModeUI();
        this.renderPantry();
        this.renderDailyMeals();
        App.showToast('Alacena vaciada', '↺');
    },

    importFromShoppingList() {
        let added = 0;
        this.SHOPPING_LIST.forEach((group, gIdx) => {
            group.items.forEach((item, iIdx) => {
                const key = `${gIdx}-${iIdx}`;
                const isCheckedAnywhere = Boolean(this.checkedShoppingItems[key] || this.checkedShoppingItemsTransition[key]);
                if (isCheckedAnywhere && !this.pantryItems[item.id]) {
                    this.pantryItems[item.id] = true;
                    added++;
                }
            });
        });

        if (added === 0) {
            App.showToast('No hay artículos nuevos marcados en las Listas del Súper', 'ℹ️');
            return;
        }

        this.saveState();
        this.updatePantryModeUI();
        this.renderPantry();
        this.renderDailyMeals();
        App.showToast(`Se agregaron ${added} ingrediente(s) a tu Alacena compartida`, '📥');
    },

    syncCheckedShoppingToPantry() {
        const targetStage = this.shoppingScope === 'week' ? this.planStage : this.shoppingStage;
        const checkedMap = this.getActiveShoppingCheckedMap(targetStage);
        const stageIds = this.getShoppingStageItemIds(targetStage);
        let added = 0;
        let totalChecked = 0;
        this.SHOPPING_LIST.forEach((group, gIdx) => {
            group.items.forEach((item, iIdx) => {
                if (!stageIds.has(item.id)) return;
                const key = `${gIdx}-${iIdx}`;
                if (checkedMap[key]) {
                    totalChecked++;
                    if (!this.pantryItems[item.id]) {
                        this.pantryItems[item.id] = true;
                        added++;
                    }
                }
            });
        });

        if (totalChecked === 0) {
            App.showToast('Marca primero lo que ya compraste en la lista', '🛒');
            return;
        }

        this.saveState();
        this.updatePantryModeUI();
        this.renderShoppingList();
        this.renderDailyMeals();
        App.showToast(
            added > 0
                ? `${added} ingrediente(s) guardados en tu Alacena compartida`
                : 'Todos los marcados ya estaban en tu Alacena compartida',
            '🗄️'
        );
    },

    adjustCurrentDayToPantry(goToWeekly = false) {
        if (this.getPantryCount() === 0) {
            App.showToast('Primero marca los ingredientes que tienes en Mi Alacena', '🗄️');
            this.switchSubTab('alacena');
            return;
        }

        const planIdx = this.getActivePlanIndex();
        const activePlan = this.getActivePlan();
        let readyMeals = 0;

        this.MEAL_SLOTS.forEach(slot => {
            const currentId = activePlan[planIdx][slot.key];
            const best = this.getBestPantryOption(slot.key, [currentId]);
            activePlan[planIdx][slot.key] = best.id;
            if (this.getMealPantryStatus(best.id).isReady) readyMeals++;
        });

        this.pantryMode = true;
        this.saveState();
        this.updatePantryModeUI();
        this.renderDailyMeals();
        if (goToWeekly) this.switchSubTab('semanal');

        App.showToast(
            `${this.DAYS[this.selectedDayIndex]} ajustado: ${readyMeals} de 5 comidas 100% con tu alacena`,
            readyMeals === 5 ? '✨' : '🗄️'
        );
    },

    adjustWeekToPantry(goToWeekly = false) {
        if (this.getPantryCount() === 0) {
            App.showToast('Primero marca los ingredientes que tienes en Mi Alacena', '🗄️');
            this.switchSubTab('alacena');
            return;
        }

        const startIdx = this.selectedWeek * 7;
        const activePlan = this.getActivePlan();
        const recentBySlot = { desayuno: [], colacion1: [], comida: [], colacion2: [], cena: [] };
        let readyTotal = 0;

        for (let d = 0; d < 7; d++) {
            const planIdx = startIdx + d;
            this.MEAL_SLOTS.forEach(slot => {
                const exclude = recentBySlot[slot.key].slice(-2);
                const best = this.getBestPantryOption(slot.key, exclude);
                activePlan[planIdx][slot.key] = best.id;
                recentBySlot[slot.key].push(best.id);
                if (this.getMealPantryStatus(best.id).isReady) readyTotal++;
            });
        }

        this.pantryMode = true;
        this.saveState();
        this.updatePantryModeUI();
        this.renderDailyMeals();
        if (goToWeekly) this.switchSubTab('semanal');

        const weekNum = this.planStage === 'transicion' ? this.selectedWeek + 3 : this.selectedWeek + 1;
        App.showToast(
            `Semana ${weekNum} ajustada: ${readyTotal} de 35 platillos 100% con tu alacena`,
            '✨'
        );
    },

    renderPantry() {
        const stats = this.getPantrySummaryStats();

        const countEl = document.getElementById('pantry-stat-items');
        const readyEl = document.getElementById('pantry-stat-ready');
        const almostEl = document.getElementById('pantry-stat-almost');
        const progressBar = document.getElementById('pantry-progress-bar');
        const progressPct = document.getElementById('pantry-progress-pct');

        const pct = stats.totalIngredients > 0
            ? Math.round((stats.pantryCount / stats.totalIngredients) * 100)
            : 0;

        if (countEl) countEl.textContent = `${stats.pantryCount} / ${stats.totalIngredients}`;
        if (readyEl) readyEl.textContent = `${stats.readyCount} de ${stats.totalMeals}`;
        if (almostEl) almostEl.textContent = `${stats.almostCount} recetas`;
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (progressPct) progressPct.textContent = `${pct}%`;

        this.updatePantryModeUI();

        const activePlanIds = this.getActivePlanIngredientIds();
        const hotcakeIds = this.getHotcakeIngredientIds();
        const sharedIds = this.getSharedStageIngredientIds();
        const recipeCounts = this.getIngredientRecipeCounts();
        this.updatePantryFilterUI(activePlanIds, hotcakeIds, sharedIds);

        const sharedBanner = document.getElementById('pantry-shared-banner');
        if (sharedBanner) {
            const allItems = this.SHOPPING_LIST.flatMap(g => g.items);
            const reusedHave = allItems.filter(i => sharedIds.has(i.id) && this.pantryItems[i.id]).length;
            const transHave = allItems.filter(i => i.stage === 'transicion' && this.pantryItems[i.id]).length;
            sharedBanner.innerHTML = stats.pantryCount > 0
                ? `<span class="text-base shrink-0">♻️</span>
                   <p class="leading-relaxed">
                       <strong>Alacena compartida entre Dieta Blanda y Transición:</strong>
                       tienes <strong>${stats.pantryCount}</strong> ingrediente(s) en casa
                       (<strong>${reusedHave}</strong> reutilizable(s) en ambas etapas y <strong>${transHave}</strong> nuevo(s) de transición).
                       Todo lo que ya compraste en Dieta Blanda sigue contando en Transición.
                   </p>`
                : `<span class="text-base shrink-0">♻️</span>
                   <p class="leading-relaxed">
                       <strong>Alacena compartida:</strong> guarda lo que ya tienes en casa una sola vez. Los ingredientes base de Dieta Blanda marcados con <strong>♻️ Ambas etapas</strong> se descuentan automáticamente cuando pasas a la Lista de Transición.
                   </p>`;
        }

        const container = document.getElementById('pantry-categories-container');
        if (!container) return;

        const query = this.pantrySearch;
        let renderedGroups = 0;

        const html = this.SHOPPING_LIST.map(group => {
            const filteredItems = group.items.filter(item =>
                this.matchesCollectionFilter(this.pantryFilter, item, query, activePlanIds, hotcakeIds, group.category, sharedIds)
            );

            if (filteredItems.length === 0) return '';
            renderedGroups++;

            const visibleHaveCount = filteredItems.filter(item => Boolean(this.pantryItems[item.id])).length;

            const itemsHtml = filteredItems.map(item => {
                const inPantry = Boolean(this.pantryItems[item.id]);
                const inActivePlan = activePlanIds.has(item.id);
                const isShared = sharedIds.has(item.id);
                const recipeCount = recipeCounts[item.id] || 0;
                const purchaseInfo = window.RegistroCompras ? RegistroCompras.getActiveInfoForItem(item.id) : null;

                let purchaseBadgeHtml = '';
                if (purchaseInfo) {
                    const { entry, expiry } = purchaseInfo;
                    if (expiry.status === 'expired') {
                        purchaseBadgeHtml = `<span class="text-xs font-bold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded-md">🔴 ${expiry.label}</span>`;
                    } else if (expiry.status === 'soon') {
                        purchaseBadgeHtml = `<span class="text-xs font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded-md">🟠 ${expiry.label}</span>`;
                    } else if (expiry.status === 'ok') {
                        purchaseBadgeHtml = `<span class="text-xs font-medium bg-teal-50 text-teal-800 px-1.5 py-0.5 rounded-md">📅 Cad. ${RegistroCompras.formatMiniDate(entry.expiryDate)}</span>`;
                    } else if (entry.quantity) {
                        purchaseBadgeHtml = `<span class="text-xs font-medium bg-sage-100 text-sage-800 px-1.5 py-0.5 rounded-md">📦 ${entry.quantity}</span>`;
                    }
                }

                const stageBadgeHtml = item.stage === 'transicion'
                    ? '<span class="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md">🌱 Transición</span>'
                    : (isShared
                        ? '<span class="text-[11px] font-semibold bg-teal-50 text-teal-800 border border-teal-200/70 px-1.5 py-0.5 rounded-md">♻️ Ambas etapas</span>'
                        : '<span class="text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200/70 px-1.5 py-0.5 rounded-md">🥣 Solo blanda</span>');

                return `
                    <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border transition ${inPantry
                        ? 'bg-emerald-50/80 border-emerald-200/90'
                        : 'bg-white border-transparent hover:bg-sage-50'
                    }">
                        <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer select-none">
                            <input type="checkbox" ${inPantry ? 'checked' : ''}
                                onchange="PlanComidas.togglePantryItem('${item.id}')"
                                class="w-5 h-5 shrink-0 rounded-lg border-sage-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-emerald-600">
                            <div class="min-w-0">
                                <span class="text-sm block leading-snug ${inPantry ? 'text-emerald-950 font-semibold' : 'text-slate-700 font-medium'}">
                                    ${item.shortName}
                                </span>
                                <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                                    <span class="text-xs text-slate-500 truncate max-w-[180px]">
                                        ${item.name}
                                    </span>
                                    ${stageBadgeHtml}
                                    ${inActivePlan
                        ? '<span class="text-[11px] font-semibold bg-sky-50 text-sky-800 border border-sky-200/70 px-1.5 py-0.5 rounded-md">📅 En tu plan</span>'
                        : ''}
                                    ${recipeCount > 0
                        ? `<span class="text-[11px] font-medium bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md">${recipeCount} rec.</span>`
                        : ''}
                                    ${purchaseBadgeHtml}
                                </div>
                            </div>
                        </label>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" onclick="RegistroCompras.openWithIngredient('${item.id}')"
                                title="Registrar compra, costo y caducidad de ${item.shortName}"
                                class="px-2 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200/70 text-xs font-semibold transition">
                                🧾
                            </button>
                            <span class="text-xs font-semibold px-2 py-0.5 rounded-lg ${inPantry
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-500'
                            }">
                                ${inPantry ? '✓ En casa' : 'Sin stock'}
                            </span>
                        </div>
                    </div>
                `;
            }).join('');

            return `
                <div class="bg-white rounded-3xl p-5 shadow-sm border border-sage-200/80">
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
                            <span>${group.icon}</span> ${group.category}
                        </h3>
                        <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full ${visibleHaveCount > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}">
                            ${visibleHaveCount} / ${filteredItems.length}
                        </span>
                    </div>
                    <div class="space-y-1.5">
                        ${itemsHtml}
                    </div>
                </div>
            `;
        }).join('');

        if (renderedGroups === 0) {
            const emptyTitle = this.pantrySearch
                ? `No se encontró "${this.pantrySearch}"`
                : 'No hay ingredientes en este filtro';
            container.innerHTML = `
                <div class="md:col-span-2 bg-white rounded-3xl p-8 text-center border border-sage-200/80 space-y-2">
                    <span class="text-2xl block">🔍</span>
                    <p class="text-sm font-bold text-slate-800">${emptyTitle}</p>
                    <p class="text-xs text-slate-500">Prueba buscando otro ingrediente o cambia el filtro de Mi Alacena.</p>
                </div>
            `;
        } else {
            container.innerHTML = html;
        }
    },

    // =========================================================================
    // LISTA DEL SÚPER (1 SEMANA O 2 SEMANAS A ELECCIÓN)
    // =========================================================================

    setShoppingWeeks(weeks) {
        this.shoppingWeeks = weeks === 2 ? 2 : 1;
        this.saveState();
        this.renderShoppingList();
        App.showToast(
            this.shoppingWeeks === 2 ? 'Lista ajustada para 2 semanas (14 días)' : 'Lista ajustada para 1 semana (7 días)',
            '🛒'
        );
    },

    setShoppingStage(stage) {
        this.shoppingStage = ['blanda', 'transicion', 'nutriologa'].includes(stage) ? stage : 'nutriologa';
        this.shoppingStageFilter = this.normalizeShoppingStageFilter(this.shoppingStageFilter, this.shoppingStage);
        this.saveState();
        this.renderShoppingList();
        const labels = {
            nutriologa: ['Lista del Súper: Plan Actual (Nutrióloga)', '🩺'],
            transicion: ['Lista del Súper: Transición a Regular', '🌱'],
            blanda: ['Lista del Súper: Dieta Blanda', '🥣']
        };
        App.showToast(labels[this.shoppingStage][0], labels[this.shoppingStage][1]);
    },

    setShoppingScope(scope) {
        this.shoppingScope = scope === 'stage' ? 'stage' : 'week';
        this.saveState();
        this.renderShoppingList();
        App.showToast(
            this.shoppingScope === 'week'
                ? 'Lista ajustada a tu semana actual (anti-desperdicio)'
                : 'Mostrando catálogo completo de la etapa',
            this.shoppingScope === 'week' ? '📅' : '📦'
        );
    },

    setShoppingGroupBy(mode) {
        this.shoppingGroupBy = mode === 'category' ? 'category' : 'freshness';
        this.saveState();
        this.renderShoppingList();
    },

    updateShoppingScopeUI() {
        const isWeek = this.shoppingScope === 'week';
        const scopeWeekBtn = document.getElementById('shopping-scope-btn-week');
        const scopeStageBtn = document.getElementById('shopping-scope-btn-stage');
        const weekControls = document.getElementById('shopping-week-controls');
        const stageSelectorWrap = document.getElementById('shopping-stage-selector-wrap');
        const weeksSelectorWrap = document.getElementById('shopping-weeks-selector-wrap');
        const stageFiltersWrap = document.getElementById('shopping-stage-filters');
        const sharedBanner = document.getElementById('shopping-shared-pantry-banner');
        const tip2w = document.getElementById('shopping-2weeks-tip');
        const grpFreshBtn = document.getElementById('shopping-group-btn-freshness');
        const grpCatBtn = document.getElementById('shopping-group-btn-category');

        const activeCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition bg-sage-600 text-white shadow-sm text-center';
        const inactiveCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition text-sage-800 hover:bg-sage-100 text-center';

        if (scopeWeekBtn) scopeWeekBtn.className = isWeek ? activeCls : inactiveCls;
        if (scopeStageBtn) scopeStageBtn.className = !isWeek ? activeCls : inactiveCls;
        if (weekControls) weekControls.classList.toggle('hidden', !isWeek);
        if (stageSelectorWrap) stageSelectorWrap.classList.toggle('hidden', isWeek);
        if (weeksSelectorWrap) weeksSelectorWrap.classList.toggle('hidden', isWeek);
        if (stageFiltersWrap) stageFiltersWrap.classList.toggle('hidden', isWeek);
        if (sharedBanner) sharedBanner.classList.toggle('hidden', isWeek);
        if (isWeek && tip2w) tip2w.classList.add('hidden');

        if (grpFreshBtn && grpCatBtn) {
            const gAct = 'px-3 py-1.5 rounded-lg text-xs font-bold transition bg-teal-700 text-white shadow-sm';
            const gIna = 'px-3 py-1.5 rounded-lg text-xs font-semibold transition text-slate-700 hover:bg-white';
            grpFreshBtn.className = this.shoppingGroupBy === 'freshness' ? gAct : gIna;
            grpCatBtn.className = this.shoppingGroupBy === 'category' ? gAct : gIna;
        }
    },

    getPlanForShoppingStage(stage = this.shoppingStage) {
        if (stage === 'nutriologa') return this.nutriologaPlan;
        if (stage === 'blanda') return this.weeklyPlan;
        return this.transitionPlan;
    },

    getShoppingStageDisplayName(stage = this.shoppingStage) {
        if (stage === 'nutriologa') return 'Plan Actual';
        if (stage === 'blanda') return 'Dieta Blanda';
        return 'Transición a Regular';
    },

    updateShoppingWeeksUI() {
        const stNutriBtn = document.getElementById('shopping-stage-btn-nutriologa');
        const stTransBtn = document.getElementById('shopping-stage-btn-transicion');
        const stBlandaBtn = document.getElementById('shopping-stage-btn-blanda');
        const btn1 = document.getElementById('shopping-weeks-btn-1');
        const btn2 = document.getElementById('shopping-weeks-btn-2');
        const tipBanner = document.getElementById('shopping-2weeks-tip');
        const tipText = document.getElementById('shopping-2weeks-tip-text');
        const budgetLabel = document.getElementById('budget-total-label');

        const stageActiveCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition bg-teal-700 text-white shadow-sm text-center';
        const stageInactiveCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition text-slate-700 hover:bg-white/70 text-center';
        if (stNutriBtn) stNutriBtn.className = this.shoppingStage === 'nutriologa' ? stageActiveCls : stageInactiveCls;
        if (stTransBtn) stTransBtn.className = this.shoppingStage === 'transicion' ? stageActiveCls : stageInactiveCls;
        if (stBlandaBtn) stBlandaBtn.className = this.shoppingStage === 'blanda' ? stageActiveCls : stageInactiveCls;

        const activeCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition bg-sage-600 text-white shadow-sm';
        const inactiveCls = 'flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition text-sage-800 hover:bg-sage-100';

        if (btn1 && btn2) {
            btn1.className = this.shoppingWeeks === 1 ? activeCls : inactiveCls;
            btn2.className = this.shoppingWeeks === 2 ? activeCls : inactiveCls;
        }
        if (tipBanner) {
            tipBanner.classList.toggle('hidden', this.shoppingScope === 'week' || this.shoppingWeeks !== 2);
        }
        if (tipText) {
            if (this.shoppingStage === 'nutriologa') {
                tipText.innerHTML = '<strong>Tip de quincena (Plan Actual):</strong> Congela la mitad del pollo, pavo y pescado en porciones. Frutas y verduras delicadas (setas, espinaca, uvas, moras, betabel) conviene comprarlas por tanda semanal.';
            } else if (this.shoppingStage === 'transicion') {
                tipText.innerHTML = '<strong>Tip de quincena (Transición):</strong> Congela la mitad del pollo, res magra, salmón y pescado en porciones para la segunda semana. Los productos delicados (aguacate, fresas, moras azules, espinaca, champiñones, plátano, calabacita y cilantro) llevan etiqueta para comprarlos frescos por tanda. La avena, bebida de avena sin abrir, miel de maple y polvo para hornear rinden toda la quincena.';
            } else {
                tipText.innerHTML = '<strong>Tip de quincena (Dieta Blanda):</strong> Congela la mitad del pollo, pavo y pescado en porciones para la Semana 2. Frutas y verduras delicadas (plátano, calabacita, perejil) llevan etiqueta para reponerlas frescas a mitad de quincena. Los básicos duraderos (avena, arroz, pasta, canela, aceite) se reutilizan también cuando pases a Transición.';
            }
        }
        if (budgetLabel) {
            const stageShort = this.getShoppingStageDisplayName(this.shoppingStage);
            if (this.shoppingScope === 'week') {
                budgetLabel.textContent = `${stageShort} · Semana ${this.selectedWeek + 1} (exacta)`;
            } else {
                const filterLabel = this.SHOPPING_FILTER_LABELS[this.shoppingStageFilter] || 'Lista completa';
                const periodShort = this.shoppingWeeks === 2 ? '2 sem.' : '1 sem.';
                budgetLabel.textContent = `${stageShort} · ${filterLabel} (${periodShort})`;
            }
        }
    },

    setShoppingStageFilter(filter) {
        this.shoppingStageFilter = this.normalizeShoppingStageFilter(filter, this.shoppingStage);
        this.renderShoppingList();
    },

    setShoppingSearch(query) {
        this.shoppingSearch = (query || '').trim().toLowerCase();
        this.renderShoppingList();
    },

    markPantryItemsInShoppingList() {
        if (this.getPantryCount() === 0) {
            App.showToast('Primero marca qué tienes en Mi Alacena', '🗄️');
            return;
        }
        const targetStage = this.shoppingScope === 'week' ? this.planStage : this.shoppingStage;
        const checkedMap = this.getActiveShoppingCheckedMap(targetStage);
        const stageIds = this.getShoppingStageItemIds(targetStage);
        let marked = 0;
        this.SHOPPING_LIST.forEach((group, gIdx) => {
            group.items.forEach((item, iIdx) => {
                if (!stageIds.has(item.id)) return;
                const key = `${gIdx}-${iIdx}`;
                if (this.pantryItems[item.id] && !checkedMap[key]) {
                    checkedMap[key] = true;
                    marked++;
                }
            });
        });

        if (marked === 0) {
            App.showToast('Lo que tienes en Alacena de esta lista ya estaba marcado', '✓');
            return;
        }

        this.saveState();
        this.renderShoppingList();
        App.showToast(`${marked} artículo(s) de tu Alacena marcados en esta lista`, '✓');
    },

    updateShoppingStageUI(
        stageItemIds = this.getShoppingStageItemIds(this.shoppingStage),
        stagePlanIds = this.getPlanIngredientIdsForStage(this.shoppingStage),
        hotcakeIds = this.getHotcakeIngredientIds(),
        sharedIds = this.getSharedStageIngredientIds()
    ) {
        const filterContainer = document.getElementById('shopping-stage-filters');
        if (!filterContainer) return;

        const stageItems = this.SHOPPING_LIST.flatMap(g => g.items).filter(i => stageItemIds.has(i.id));
        const missingPantryCount = stageItems.filter(i => !this.pantryItems[i.id]).length;
        const planCount = stageItems.filter(i => stagePlanIds.has(i.id)).length;
        const reusedCount = stageItems.filter(i => sharedIds.has(i.id)).length;

        let buttons;
        if (this.shoppingStage === 'nutriologa') {
            const newCount = stageItems.filter(i => i.stage === 'nutriologa').length;
            buttons = [
                { key: 'all', label: `🩺 Todo Plan Actual (${stageItems.length})` },
                { key: 'missing_pantry', label: `🗄️ Falta en Alacena (${missingPantryCount})` },
                { key: 'new_only', label: `✨ Nuevos nutrióloga (${newCount})` },
                { key: 'plan', label: `📅 Mi menú actual (${planCount})` }
            ];
        } else if (this.shoppingStage === 'blanda') {
            buttons = [
                { key: 'all', label: `🥣 Toda Dieta Blanda (${stageItems.length})` },
                { key: 'missing_pantry', label: `🗄️ Falta en Alacena (${missingPantryCount})` },
                { key: 'plan', label: `📅 Mi menú blanda (${planCount})` },
                { key: 'reused', label: `♻️ También en transición (${reusedCount})` }
            ];
        } else {
            const newCount = stageItems.filter(i => i.stage === 'transicion').length;
            const hotcakeCount = stageItems.filter(i => hotcakeIds.has(i.id)).length;
            buttons = [
                { key: 'all', label: `🌱 Toda Transición (${stageItems.length})` },
                { key: 'missing_pantry', label: `🗄️ Falta en Alacena (${missingPantryCount})` },
                { key: 'new_only', label: `✨ Solo nuevos transición (${newCount})` },
                { key: 'reused', label: `♻️ Reutilizados de blanda (${reusedCount})` },
                { key: 'plan', label: `📅 Mi menú transición (${planCount})` },
                { key: 'hotcakes', label: `🥞 Kit Hot Cakes (${hotcakeCount})` }
            ];
        }

        filterContainer.innerHTML = buttons.map(b => {
            const active = this.shoppingStageFilter === b.key;
            return `
                <button type="button" onclick="PlanComidas.setShoppingStageFilter('${b.key}')"
                    class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${active
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-teal-50/80 text-teal-900 hover:bg-teal-100 border border-teal-200/70'
                }">
                    ${b.label}
                </button>
            `;
        }).join('');
    },

    renderWeeklySmartShoppingList() {
        const container = document.getElementById('shopping-categories-container');
        const summaryEl = document.getElementById('shopping-freshness-summary');
        if (!container) return;

        const targetStage = this.planStage;
        const plan = this.getActivePlan();
        const start = this.selectedWeek * 7;
        const weekDays = Array.isArray(plan) ? plan.slice(start, start + 7) : [];
        const checkedMap = this.getActiveShoppingCheckedMap(targetStage);

        const result = PlaneadorSemanal.buildSmartWeeklyShoppingList(weekDays, {
            stage: targetStage,
            diarrheaMode: this.diarrheaMode,
            condCtx: this.getConditionsContext(),
            pantryItems: this.pantryItems,
            mealOptions: this.MEAL_OPTIONS,
            mealIngredients: this.MEAL_INGREDIENTS,
            shoppingList: this.SHOPPING_LIST
        });

        const query = this.shoppingSearch || '';
        const filterItem = (it) => !query || `${it.name} ${it.shortName} ${it.category} ${it.daysLabel}`.toLowerCase().includes(query);

        let total = 0;
        let completed = 0;
        let totalCost = 0;
        let remainingCost = 0;
        let savedByPantry = 0;

        result.items.filter(filterItem).forEach(it => {
            total++;
            totalCost += it.estimatedPrice;
            if (it.inPantry) savedByPantry += it.estimatedPrice;
            if (checkedMap[it.shoppingKey]) completed++;
            else remainingCost += it.estimatedPrice;
        });

        if (summaryEl) {
            const st = result.stats;
            const stageLabel = this.getShoppingStageDisplayName(targetStage);
            summaryEl.innerHTML = `
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div class="bg-amber-50/90 border border-amber-200/80 rounded-2xl p-2.5">
                        <span class="text-amber-800 font-semibold block">⚡ Tanda 1 (Lun–Mié)</span>
                        <span class="text-sm font-bold text-amber-950">${st.tanda1Count} fresco(s)</span>
                    </div>
                    <div class="bg-emerald-50/90 border border-emerald-200/80 rounded-2xl p-2.5">
                        <span class="text-emerald-800 font-semibold block">🌿 Tanda 2 (Jue–Dom)</span>
                        <span class="text-sm font-bold text-emerald-950">${st.tanda2Count} fresco(s)</span>
                    </div>
                    <div class="bg-sky-50/90 border border-sky-200/80 rounded-2xl p-2.5">
                        <span class="text-sky-800 font-semibold block">❄️ Congelables</span>
                        <span class="text-sm font-bold text-sky-950">${st.congelableCount} proteína(s)</span>
                    </div>
                    <div class="${st.singleUseWarnings > 0 ? 'bg-rose-50/90 border-rose-200/80' : 'bg-teal-50/90 border-teal-200/80'} border rounded-2xl p-2.5">
                        <span class="${st.singleUseWarnings > 0 ? 'text-rose-800' : 'text-teal-800'} font-semibold block">Control frescura</span>
                        <span class="text-sm font-bold ${st.singleUseWarnings > 0 ? 'text-rose-950' : 'text-teal-950'}">${st.singleUseWarnings > 0 ? `⚠️ ${st.singleUseWarnings} de 1 uso` : '✅ Sin sobrantes'}</span>
                    </div>
                </div>
                <p class="text-[11px] text-slate-500 mt-2">
                    Mostrando solo los <strong>${st.totalItems}</strong> ingredientes reales de <strong>${stageLabel} · ${this.getWeekShortLabel(this.selectedWeek)}</strong>${savedByPantry > 0 ? ` · ya tienes ~$${savedByPantry.toLocaleString('es-MX')} MXN en Mi Alacena` : ''}.
                </p>
            `;
        }

        const renderRow = (it) => {
            const isChecked = Boolean(checkedMap[it.shoppingKey]);
            const badge = PlaneadorSemanal.getTierBadge(it.id);
            const expiryInfo = (!it.isRefill && window.RegistroCompras && typeof RegistroCompras.getActiveInfoForItem === 'function')
                ? RegistroCompras.getActiveInfoForItem(it.id)
                : null;
            const hasExpiryAlert = expiryInfo && expiryInfo.expiry && (expiryInfo.expiry.status === 'soon' || expiryInfo.expiry.status === 'expired');

            return `
                <label class="flex items-start justify-between gap-3 p-2.5 rounded-xl hover:bg-sage-50 cursor-pointer transition select-none">
                    <div class="flex items-start gap-3 min-w-0">
                        <input type="checkbox" ${isChecked ? 'checked' : ''}
                            onchange="PlanComidas.toggleShoppingItem('${it.shoppingKey}')"
                            class="w-5 h-5 mt-0.5 shrink-0 rounded-lg border-sage-300 text-sage-600 focus:ring-sage-500 cursor-pointer accent-sage-600">
                        <div class="min-w-0">
                            <span class="text-sm block ${isChecked ? 'line-through text-slate-500' : 'text-slate-800 font-medium'}">
                                ${it.shortName}
                                <span class="text-xs font-semibold text-teal-800 ml-1">${it.qtyLabel}</span>
                            </span>
                            <div class="flex flex-wrap items-center gap-1 mt-1">
                                <span class="text-[11px] font-semibold px-1.5 py-0.5 rounded-md border ${badge.cls}">${badge.label}</span>
                                <span class="text-[11px] bg-slate-100 text-slate-700 font-medium px-1.5 py-0.5 rounded-md">📅 ${it.daysLabel}</span>
                                ${it.isRefill ? '<span class="text-[11px] bg-emerald-100 text-emerald-900 font-semibold px-1.5 py-0.5 rounded-md">🔁 Reponer fresco</span>' : ''}
                                ${it.splitHalf && !it.isRefill ? '<span class="text-[11px] bg-sky-50 text-sky-800 px-1.5 py-0.5 rounded-md border border-sky-200/70">✂️ Compra en 2 tandas</span>' : ''}
                                ${it.wasteRisk ? '<span class="text-[11px] bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded-md border border-amber-200">⚠️ 1 solo uso</span>' : ''}
                                ${it.inPantry ? '<span class="text-[11px] bg-emerald-50 text-emerald-700 font-semibold px-1.5 py-0.5 rounded-md border border-emerald-200/80">🗄️ En alacena</span>' : ''}
                                ${hasExpiryAlert ? `<span class="text-[11px] bg-rose-100 text-rose-800 font-semibold px-1.5 py-0.5 rounded-md">⏳ ${expiryInfo.expiry.label}</span>` : ''}
                            </div>
                        </div>
                    </div>
                    <span class="text-xs font-semibold shrink-0 px-2.5 py-1 rounded-lg ${isChecked ? 'bg-slate-100 text-slate-500 line-through' : 'bg-sage-100/80 text-sage-800'}">
                        ${it.isRefill ? 'Tanda 2' : `~$${it.estimatedPrice}`}
                    </span>
                </label>
            `;
        };

        let groups = [];
        if (this.shoppingGroupBy === 'freshness') {
            groups = ['tanda1', 'tanda2', 'congelable', 'despensa'].map(wk => {
                const wm = PlaneadorSemanal.WAVE_META[wk];
                const list = (result.waves[wk] || []).filter(filterItem);
                const subtotal = list.reduce((s, it) => s + (it.isRefill ? 0 : it.estimatedPrice), 0);
                return {
                    icon: wm.icon,
                    title: wm.title,
                    subtitle: wm.subtitle,
                    subtotal,
                    list
                };
            }).filter(g => g.list.length > 0);
        } else {
            const byCat = {};
            result.items.filter(filterItem).forEach(it => {
                if (!byCat[it.category]) {
                    byCat[it.category] = { icon: it.categoryIcon, title: it.category, subtitle: '', subtotal: 0, list: [] };
                }
                byCat[it.category].list.push(it);
                byCat[it.category].subtotal += it.estimatedPrice;
            });
            groups = Object.values(byCat);
        }

        if (groups.length === 0) {
            container.innerHTML = `
                <div class="md:col-span-2 bg-white rounded-3xl p-8 text-center border border-sage-200/80 space-y-2">
                    <span class="text-2xl block">🔍</span>
                    <p class="text-sm font-bold text-slate-800">No hay ingredientes que coincidan con tu búsqueda</p>
                    <p class="text-xs text-slate-500">Prueba limpiando el buscador o cambia al catálogo completo.</p>
                </div>
            `;
        } else {
            container.innerHTML = groups.map(g => `
                <div class="bg-white rounded-3xl p-5 shadow-sm border border-sage-200/80">
                    <div class="flex items-start justify-between gap-2 mb-3">
                        <div>
                            <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
                                <span>${g.icon}</span> ${g.title}
                            </h3>
                            ${g.subtitle ? `<p class="text-xs text-slate-500 mt-0.5">${g.subtitle}</p>` : ''}
                        </div>
                        <span class="text-xs font-semibold text-slate-500 shrink-0">${g.subtotal > 0 ? `~$${g.subtotal.toLocaleString('es-MX')} MXN` : `${g.list.length} ítems`}</span>
                    </div>
                    <div class="space-y-1">
                        ${g.list.map(renderRow).join('')}
                    </div>
                </div>
            `).join('');
        }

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

    renderShoppingList() {
        this.updateShoppingScopeUI();
        this.updateShoppingWeeksUI();
        if (window.PlaneadorSemanal) PlaneadorSemanal.renderSundayBanner();

        if (this.shoppingScope === 'week' && window.PlaneadorSemanal) {
            this.renderWeeklySmartShoppingList();
            return;
        }

        const stageItemIds = this.getShoppingStageItemIds(this.shoppingStage);
        const stagePlanIds = this.getPlanIngredientIdsForStage(this.shoppingStage);
        const hotcakeIds = this.getHotcakeIngredientIds();
        const sharedIds = this.getSharedStageIngredientIds();
        const checkedMap = this.getActiveShoppingCheckedMap();

        this.updateShoppingStageUI(stageItemIds, stagePlanIds, hotcakeIds, sharedIds);

        const isTwoWeeks = this.shoppingWeeks === 2;

        // Resumen de Alacena compartida para la etapa seleccionada
        const sharedBanner = document.getElementById('shopping-shared-pantry-banner');
        if (sharedBanner) {
            let inPantryCount = 0;
            let reusedInPantryCount = 0;
            let savedByPantry = 0;
            this.SHOPPING_LIST.forEach(group => {
                group.items.forEach(item => {
                    if (!stageItemIds.has(item.id)) return;
                    if (this.pantryItems[item.id]) {
                        inPantryCount++;
                        savedByPantry += isTwoWeeks ? item.price2 : item.price1;
                        if (sharedIds.has(item.id)) reusedInPantryCount++;
                    }
                });
            });

            if (this.shoppingStage === 'transicion') {
                sharedBanner.innerHTML = inPantryCount > 0
                    ? `<span class="text-base shrink-0">🗄️</span>
                       <p class="leading-relaxed">
                           <strong>Alacena compartida aplicada:</strong> ya tienes <strong>${inPantryCount} de ${stageItemIds.size}</strong> artículos de Transición en casa
                           ${reusedInPantryCount > 0 ? `(incluyendo <strong>${reusedInPantryCount}</strong> que ya compraste en Dieta Blanda)` : ''},
                           ahorrando <strong>~$${savedByPantry.toLocaleString('es-MX')} MXN</strong>. Usa <strong>Falta en Alacena</strong> o <strong>✓ Marcar lo de Alacena</strong> para comprar solo lo nuevo.
                       </p>`
                    : `<span class="text-base shrink-0">🌱</span>
                       <p class="leading-relaxed">
                           <strong>Lista exclusiva de Transición (${stageItemIds.size} artículos):</strong> solo incluye lo necesario para esta etapa (sin artículos exclusivos de dieta blanda). Lo que ya compraste y marcaste en <strong>Mi Alacena</strong> se reutiliza automáticamente aquí.
                       </p>`;
            } else {
                sharedBanner.innerHTML = inPantryCount > 0
                    ? `<span class="text-base shrink-0">🗄️</span>
                       <p class="leading-relaxed">
                           <strong>Lista de Dieta Blanda (${stageItemIds.size} básicos):</strong> tienes <strong>${inPantryCount}</strong> en tu Alacena compartida (<strong>~$${savedByPantry.toLocaleString('es-MX')} MXN</strong> cubiertos). Los marcados con <strong>♻️ Sirve en transición</strong> seguirán aprovechándose en Semanas 3–4.
                       </p>`
                    : `<span class="text-base shrink-0">🥣</span>
                       <p class="leading-relaxed">
                           <strong>Lista exclusiva de Dieta Blanda (${stageItemIds.size} artículos):</strong> solo básicos suaves sin ingredientes de transición. <strong>${sharedIds.size}</strong> de estos artículos llevan sello <strong>♻️ Sirve en transición</strong> porque también se usan después.
                       </p>`;
            }
        }

        const container = document.getElementById('shopping-categories-container');
        if (!container) return;

        let total = 0;
        let completed = 0;
        let totalCost = 0;
        let remainingCost = 0;
        let renderedGroups = 0;

        const groupsHtml = this.SHOPPING_LIST.map((group, gIdx) => {
            let categorySubtotal = 0;
            const visibleEntries = group.items
                .map((item, iIdx) => ({ item, iIdx }))
                .filter(({ item }) => this.matchesShoppingFilter(item, stageItemIds, stagePlanIds, hotcakeIds, sharedIds, group.category));

            if (visibleEntries.length === 0) return '';
            renderedGroups++;

            const itemsHtml = visibleEntries.map(({ item, iIdx }) => {
                // Conservar siempre el índice original ${gIdx}-${iIdx} para no romper checkboxes en localStorage
                const key = `${gIdx}-${iIdx}`;
                const isChecked = Boolean(checkedMap[key]);
                const inPantry = Boolean(this.pantryItems[item.id]);
                const inStagePlan = stagePlanIds.has(item.id);
                const isShared = sharedIds.has(item.id);
                const unit = isTwoWeeks ? item.qty2 : item.qty1;
                const price = isTwoWeeks ? item.price2 : item.price1;

                total++;
                totalCost += price;
                categorySubtotal += price;
                if (isChecked) {
                    completed++;
                } else {
                    remainingCost += price;
                }

                let stageTagHtml = '';
                if (this.shoppingStage === 'transicion') {
                    stageTagHtml = item.stage === 'transicion'
                        ? '<span class="text-xs bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded-md">🌱 Nuevo transición</span>'
                        : '<span class="text-xs bg-teal-50 text-teal-800 font-semibold px-1.5 py-0.5 rounded-md border border-teal-200/70">♻️ De Dieta Blanda</span>';
                } else if (isShared) {
                    stageTagHtml = '<span class="text-xs bg-teal-50 text-teal-800 font-semibold px-1.5 py-0.5 rounded-md border border-teal-200/70">♻️ Sirve en transición</span>';
                }

                return `
                    <label class="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-sage-50 cursor-pointer transition select-none">
                        <div class="flex items-start gap-3 min-w-0">
                            <input type="checkbox" ${isChecked ? 'checked' : ''}
                                onchange="PlanComidas.toggleShoppingItem('${key}')"
                                class="w-5 h-5 mt-0.5 shrink-0 rounded-lg border-sage-300 text-sage-600 focus:ring-sage-500 cursor-pointer accent-sage-600">
                            <div class="min-w-0">
                                <span class="text-sm block ${isChecked ? 'line-through text-slate-500' : 'text-slate-700 font-medium'}">
                                    ${item.name}
                                </span>
                                <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                                    <span class="text-xs font-semibold text-slate-500">${unit}</span>
                                    ${stageTagHtml}
                                    ${inStagePlan
                        ? '<span class="text-xs bg-sky-50 text-sky-800 font-semibold px-1.5 py-0.5 rounded-md border border-sky-200/70">📅 En tu menú</span>'
                        : ''}
                                    ${inPantry
                        ? '<span class="text-xs bg-emerald-50 text-emerald-700 font-semibold px-1.5 py-0.5 rounded-md border border-emerald-200/80">🗄️ En alacena</span>'
                        : ''}
                                    ${isTwoWeeks && item.freshNote && !isChecked
                        ? `<span class="text-xs bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded-md border border-sky-100">${item.freshNote}</span>`
                        : ''}
                                </div>
                            </div>
                        </div>
                        <span class="text-xs font-semibold shrink-0 px-2.5 py-1 rounded-lg ${isChecked ? 'bg-slate-100 text-slate-500 line-through' : 'bg-sage-100/80 text-sage-800'}">
                            ~$${price}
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
                        <span class="text-xs font-semibold text-slate-500">~$${categorySubtotal.toLocaleString('es-MX')} MXN</span>
                    </div>
                    <div class="space-y-1">
                        ${itemsHtml}
                    </div>
                </div>
            `;
        }).join('');

        if (renderedGroups === 0) {
            const allInPantry = this.shoppingStageFilter === 'missing_pantry' && !this.shoppingSearch;
            const stageLabel = this.shoppingStage === 'transicion' ? 'Transición' : 'Dieta Blanda';
            container.innerHTML = `
                <div class="md:col-span-2 bg-white rounded-3xl p-8 text-center border border-sage-200/80 space-y-2">
                    <span class="text-2xl block">${allInPantry ? '🎉' : '🔍'}</span>
                    <p class="text-sm font-bold text-slate-800">
                        ${allInPantry ? `¡Ya tienes en tu Alacena todo lo de ${stageLabel}!` : 'No hay artículos que coincidan con este filtro'}
                    </p>
                    <p class="text-xs text-slate-500">
                        ${allInPantry ? 'Puedes revisar la lista completa en el filtro "Toda ' + stageLabel + '".' : 'Prueba limpiando el buscador o seleccionando otro filtro.'}
                    </p>
                </div>
            `;
        } else {
            container.innerHTML = groupsHtml;
        }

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
        const targetStage = this.shoppingScope === 'week' ? this.planStage : this.shoppingStage;
        const checkedMap = this.getActiveShoppingCheckedMap(targetStage);
        checkedMap[key] = !checkedMap[key];
        this.saveState();
        this.renderShoppingList();
    },

    resetShoppingList() {
        const targetStage = this.shoppingScope === 'week' ? this.planStage : this.shoppingStage;
        if (targetStage === 'blanda') {
            this.checkedShoppingItems = {};
        } else if (targetStage === 'nutriologa') {
            this.checkedShoppingItemsNutriologa = {};
        } else {
            this.checkedShoppingItemsTransition = {};
        }
        this.saveState();
        this.renderShoppingList();
        const label = this.getShoppingStageDisplayName(targetStage);
        App.showToast(`Lista de ${label} reiniciada`, '↺');
    },

    copyShoppingList() {
        if (this.shoppingScope === 'week' && window.PlaneadorSemanal) {
            const targetStage = this.planStage;
            const plan = this.getActivePlan();
            const start = this.selectedWeek * 7;
            const weekDays = Array.isArray(plan) ? plan.slice(start, start + 7) : [];
            const checkedMap = this.getActiveShoppingCheckedMap(targetStage);
            const result = PlaneadorSemanal.buildSmartWeeklyShoppingList(weekDays, {
                stage: targetStage,
                diarrheaMode: this.diarrheaMode,
                condCtx: this.getConditionsContext(),
                pantryItems: this.pantryItems,
                mealOptions: this.MEAL_OPTIONS,
                mealIngredients: this.MEAL_INGREDIENTS,
                shoppingList: this.SHOPPING_LIST
            });

            const blocks = [];
            let missingTotal = 0;
            ['tanda1', 'tanda2', 'congelable', 'despensa'].forEach(wk => {
                const wm = PlaneadorSemanal.WAVE_META[wk];
                const pending = (result.waves[wk] || []).filter(it => !checkedMap[it.shoppingKey] || it.isRefill);
                if (pending.length === 0) return;
                const lines = pending.map(it => {
                    if (!it.isRefill) missingTotal += it.estimatedPrice;
                    const priceTxt = it.isRefill ? '(reponer fresco)' : `~$${it.estimatedPrice} MXN`;
                    const warnTxt = it.wasteRisk ? ' ⚠️ 1 solo uso' : '';
                    return `- ${it.shortName}: ${it.qtyLabel} [${it.daysLabel}] — ${priceTxt}${warnTxt}`;
                });
                blocks.push(`${wm.icon} ${wm.title}:\n${lines.join('\n')}`);
            });

            if (blocks.length === 0) {
                App.showToast('¡Ya tienes todos los artículos de esta semana marcados!', '🎉');
                return;
            }

            const stageName = this.getShoppingStageDisplayName(targetStage);
            const weekLabel = this.getWeekShortLabel(this.selectedWeek);
            const textToCopy = `🛒 Lista del Súper Anti-Desperdicio (${stageName} · ${weekLabel})\nEstimado por comprar: ~$${missingTotal.toLocaleString('es-MX')} MXN\n\n${blocks.join('\n\n')}`;
            Storage.copyToClipboard(textToCopy)
                .then(() => App.showToast(`Lista por tandas (${weekLabel}) copiada`, '📋'))
                .catch(() => App.showToast('No se pudo copiar automáticamente', '⚠️'));
            return;
        }

        const isTwoWeeks = this.shoppingWeeks === 2;
        const periodLabel = isTwoWeeks ? '2 Semanas (14 días)' : '1 Semana (7 días)';
        const stageName = this.getShoppingStageDisplayName(this.shoppingStage);
        const stageItemIds = this.getShoppingStageItemIds(this.shoppingStage);
        const stagePlanIds = this.getPlanIngredientIdsForStage(this.shoppingStage);
        const hotcakeIds = this.getHotcakeIngredientIds();
        const sharedIds = this.getSharedStageIngredientIds();
        const checkedMap = this.getActiveShoppingCheckedMap();
        const missing = [];
        let missingTotal = 0;

        this.SHOPPING_LIST.forEach((group, gIdx) => {
            const groupMissing = group.items.filter((item, iIdx) => {
                if (!this.matchesShoppingFilter(item, stageItemIds, stagePlanIds, hotcakeIds, sharedIds, group.category)) return false;
                return !checkedMap[`${gIdx}-${iIdx}`];
            });
            if (groupMissing.length > 0) {
                const lines = groupMissing.map(item => {
                    const unit = isTwoWeeks ? item.qty2 : item.qty1;
                    const price = isTwoWeeks ? item.price2 : item.price1;
                    missingTotal += price;
                    const note = isTwoWeeks && item.freshNote ? ` [${item.freshNote}]` : '';
                    return `- ${item.name} (${unit}) — ~$${price} MXN${note}`;
                });
                missing.push(`${group.icon} ${group.category}:\n${lines.join('\n')}`);
            }
        });

        if (missing.length === 0) {
            App.showToast('¡Ya tienes todos los artículos marcados!', '🎉');
            return;
        }

        const filterLabel = this.SHOPPING_FILTER_LABELS[this.shoppingStageFilter] || 'Lista completa';
        const filterNote = this.shoppingStageFilter !== 'all' ? ` [${filterLabel}]` : '';
        const textToCopy = `🛒 Lista del Súper (${stageName})${filterNote} — ${periodLabel} (Plan de Carito)\nEstimado por comprar: ~$${missingTotal.toLocaleString('es-MX')} MXN\n\n${missing.join('\n\n')}`;

        Storage.copyToClipboard(textToCopy)
            .then(() => App.showToast(`Lista de ${stageName} (${periodLabel}) copiada`, '📋'))
            .catch(() => App.showToast('No se pudo copiar automáticamente', '⚠️'));
    },

    renderUtensils() {
        const tm6Container = document.getElementById('thermomix-quick-guide');
        if (tm6Container) {
            const tm6Total = Object.values(window.RECETAS_DETALLE || {}).filter(d => d && d.thermomix).length;
            tm6Container.innerHTML = `
                <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-5 shadow-sm border border-emerald-200/90 space-y-3.5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div class="flex items-center gap-3">
                            <span class="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xl shrink-0">🤖</span>
                            <div>
                                <h3 class="text-base font-bold text-slate-900">Tu Thermomix TM6 (v 6-0) en 1 solo instrumento</h3>
                                <p class="text-xs text-emerald-900">Atajos rápidos para harina de avena, hot cakes, cremas, vapor en Varoma y deshebrado.</p>
                            </div>
                        </div>
                        <div class="flex flex-wrap items-center gap-2 self-start sm:self-center">
                            <span class="text-xs font-bold bg-white text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-full">
                                ${tm6Total} recetas con guía TM6
                            </span>
                            <button type="button" onclick="PlanComidas.openThermomixCatalog()"
                                class="text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-full shadow-sm transition">
                                🤖 Explorar las ${tm6Total} recetas TM6 →
                            </button>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        ${this.THERMOMIX_SHORTCUTS.map(s => `
                            <div class="bg-white/90 rounded-2xl p-3 border border-emerald-200/70 space-y-1">
                                <p class="text-xs font-bold text-slate-900">${s.title}</p>
                                <span class="inline-block text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200/70 px-2 py-0.5 rounded-lg">${s.setting}</span>
                                <p class="text-[11px] text-slate-600 leading-relaxed">${s.detail}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        const container = document.getElementById('utensils-container');
        if (!container) return;

        container.innerHTML = this.UTENSILS_DATA.map(u => `
            <article class="bg-white rounded-3xl p-5 shadow-sm border ${u.owned ? 'border-emerald-300 ring-1 ring-emerald-200/70 md:col-span-2' : 'border-sage-200/80'} flex flex-col justify-between gap-3">
                <div class="space-y-2.5">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <span class="w-11 h-11 rounded-2xl ${u.owned ? 'bg-emerald-100 border-emerald-200' : 'bg-sage-50 border-sage-200/70'} border flex items-center justify-center text-2xl shrink-0">
                                ${u.icon}
                            </span>
                            <h3 class="text-base font-bold text-slate-900 leading-snug">${u.name}</h3>
                        </div>
                        <span class="text-xs font-semibold ${u.owned ? 'bg-emerald-100 text-emerald-800' : 'bg-sage-100 text-sage-800'} px-2.5 py-1 rounded-xl shrink-0">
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
                    <strong>💡 ${u.owned ? 'Complemento ideal:' : 'Si no tienes uno:'}</strong> ${u.alternative}
                </p>
            </article>
        `).join('');
    },

    // =========================================================================
    // MODAL INTERACTIVO DE RECETA PASO A PASO
    // =========================================================================

    openRecipeModal(slotKey, mealId, opts = {}) {
        const slot = this.MEAL_SLOTS.find(s => s.key === slotKey);
        const meal = (this.MEAL_OPTIONS[slotKey] || []).find(m => m.id === mealId);
        if (!slot || !meal) return;

        const fromDay = Boolean(opts && opts.fromDay);
        const detail = (window.RECETAS_DETALLE && window.RECETAS_DETALLE[mealId]) || null;
        const modal = document.getElementById('recipe-modal');
        const iconEl = document.getElementById('recipe-modal-icon');
        const slotEl = document.getElementById('recipe-modal-slot');
        const bodyEl = document.getElementById('recipe-modal-body');
        const footerEl = document.getElementById('recipe-modal-footer');
        if (!modal || !bodyEl || !footerEl) return;

        if (iconEl) iconEl.textContent = slot.icon;
        if (slotEl) slotEl.textContent = `${slot.label} · ${slot.time}`;

        let dayEntry = null;
        if (fromDay) {
            const dayCtx = this.getDayNutritionContext();
            dayEntry = dayCtx.meals.find(m => m.slot.key === slotKey && m.meal.id === mealId) || null;
        }

        const effectiveNut = (dayEntry && dayEntry.nutrition) || this.getMealNutrition(meal.id);
        const hasAdjusted = Boolean(dayEntry && ((dayEntry.changesSummary && dayEntry.changesSummary.length > 0) || dayEntry.hasManualOverride));
        const hasManualOverride = Boolean(dayEntry && dayEntry.hasManualOverride);

        let ingredientsHtml = `<p class="text-xs sm:text-sm text-slate-600">${meal.desc}</p>`;
        const condCtx = this.getConditionsContext();
        const condEval = (window.Condiciones && typeof Condiciones.evaluarReceta === 'function')
            ? Condiciones.evaluarReceta(meal.id, condCtx)
            : null;
        if (detail && Array.isArray(detail.items) && detail.items.length > 0 && window.Alimentos) {
            const transformedItems = (window.Condiciones && condCtx)
                ? Condiciones.transformarItems(detail.items, condCtx)
                : detail.items;
            const rows = transformedItems.map((item, i) => {
                const adj = dayEntry && dayEntry.adjustedItems && dayEntry.adjustedItems[i] ? dayEntry.adjustedItems[i] : null;
                const effectiveItem = adj && adj.item ? adj.item : item;
                if (effectiveItem.omitido) {
                    return `
                        <div class="flex items-center justify-between gap-2 py-1.5 opacity-75">
                            <span class="text-xs sm:text-sm text-slate-500 line-through">${effectiveItem.labelOriginal || effectiveItem.foodIdOriginal}</span>
                            <span class="text-[11px] font-semibold bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded-full">🔄 ${effectiveItem.motivo}</span>
                        </div>
                    `;
                }
                const effQty = adj ? adj.effectiveQty : effectiveItem.qty;
                const changed = Boolean(adj && adj.changed);
                const role = adj ? adj.role : (effectiveItem.role || (Alimentos.CATALOGO[effectiveItem.foodId] && Alimentos.CATALOGO[effectiveItem.foodId].rolDefault) || 'fijo');
                const macros = adj ? adj.macros : Alimentos.calcularItem(effectiveItem, effQty);
                const text = Alimentos.formatearItem(effectiveItem, effQty);
                const baseText = changed ? Alimentos.formatearCantidad(effectiveItem.qty, effectiveItem.unit) : '';
                const itemKcal = Math.round(macros.kcal || 0);
                const itemProt = Math.round((macros.proteinaG || 0) * 10) / 10;
                const macroHint = itemKcal > 0
                    ? `<span class="text-[11px] text-slate-500 font-medium">${itemKcal} kcal${itemProt >= 0.5 ? ` · ${itemProt} g prot` : ''}</span>`
                    : '';
                const subChip = effectiveItem.sustituido
                    ? `<span class="inline-block ml-1 text-[11px] font-semibold bg-sky-100 text-sky-800 px-1.5 py-0.2 rounded-md">🔄 ${effectiveItem.motivo}</span>`
                    : '';
                const stepControls = (fromDay && role !== 'fijo') ? `
                    <div class="inline-flex items-center gap-1 shrink-0">
                        <button type="button" onclick="event.stopPropagation(); PlanComidas.stepIngredientQty('${slotKey}', '${mealId}', ${i}, -1)"
                            class="w-7 h-7 rounded-lg bg-white hover:bg-slate-100 border border-sage-300 text-slate-700 font-bold text-sm flex items-center justify-center transition"
                            aria-label="Reducir cantidad">−</button>
                        <button type="button" onclick="event.stopPropagation(); PlanComidas.stepIngredientQty('${slotKey}', '${mealId}', ${i}, 1)"
                            class="w-7 h-7 rounded-lg bg-white hover:bg-emerald-50 border border-sage-300 text-emerald-800 font-bold text-sm flex items-center justify-center transition"
                            aria-label="Aumentar cantidad">+</button>
                    </div>
                ` : '';

                return `
                    <div class="flex items-center justify-between gap-2 py-1.5">
                        <label class="flex items-start gap-2.5 text-xs sm:text-sm ${changed ? 'text-emerald-950 font-semibold' : 'text-slate-700'} cursor-pointer select-none flex-1 min-w-0">
                            <input type="checkbox" id="recipe-ing-${i}"
                                class="mt-0.5 w-4 h-4 rounded border-sage-300 text-sage-600 focus:ring-sage-500 accent-sage-600 shrink-0">
                            <span class="leading-snug">
                                ${text}
                                ${subChip}
                                ${changed ? `<span class="inline-block ml-1 text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-md">base: ${baseText}</span>` : ''}
                                ${macroHint ? `<span class="block mt-0.5">${macroHint}</span>` : ''}
                            </span>
                        </label>
                        ${stepControls}
                    </div>
                `;
            });
            ingredientsHtml = rows.join('');
        } else if (detail && detail.ingredients) {
            ingredientsHtml = detail.ingredients.map((ing, i) => `
                <label class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer select-none py-1">
                    <input type="checkbox" id="recipe-ing-${i}"
                        class="mt-0.5 w-4 h-4 rounded border-sage-300 text-sage-600 focus:ring-sage-500 accent-sage-600 shrink-0">
                    <span>${ing}</span>
                </label>
            `).join('');
        }

        const condModalBox = (condEval && (condEval.sustituciones.length > 0 || condEval.notas.length > 0)) ? `
            <div class="bg-sky-50/80 border border-sky-200/80 rounded-2xl p-3.5 space-y-1.5 text-xs text-sky-950">
                <p class="font-bold">🩺 Adaptaciones para tu perfil</p>
                ${condEval.sustituciones.map(s => `<p>• <strong>Sustitución (${s.condicion}):</strong> ${s.label}</p>`).join('')}
                ${condEval.notas.map(n => `<p>• ${n}</p>`).join('')}
            </div>
        ` : '';
        if (condModalBox) {
            ingredientsHtml = condModalBox + '<div class="mt-2">' + ingredientsHtml + '</div>';
        }

        const ingredientsHeaderNote = hasAdjusted ? `
            <div class="flex flex-wrap items-center justify-between gap-2 bg-emerald-50/90 border border-emerald-200/80 rounded-xl px-3 py-2 text-[11px] text-emerald-900">
                <span>⚖️ <strong>Cantidades ${hasManualOverride ? 'personalizadas' : 'ajustadas a tus metas'}:</strong> los pasos de preparación usan la misma técnica (ajusta el agua de cocción si aumentaste arroz/avena).</span>
                ${hasManualOverride ? `
                    <button type="button" onclick="PlanComidas.resetMealPortions('${slotKey}', '${mealId}')"
                        class="shrink-0 px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold transition">
                        ↺ Restaurar base
                    </button>
                ` : ''}
            </div>
        ` : '';

        const stepsHtml = detail && detail.steps
            ? detail.steps.map((step, i) => `
                <li class="flex items-start gap-3">
                    <span class="w-6 h-6 rounded-full bg-sage-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        ${i + 1}
                    </span>
                    <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${step}</p>
                </li>
            `).join('')
            : `<li class="text-xs sm:text-sm text-slate-600">${meal.desc}</li>`;

        const hasPantryItems = this.getPantryCount() > 0;
        const pantryStatus = hasPantryItems ? this.getMealPantryStatus(meal.id) : null;
        const pantryModalBanner = pantryStatus
            ? (pantryStatus.isReady
                ? `<div class="bg-emerald-50 border border-emerald-200/80 rounded-2xl px-3.5 py-2.5 text-xs text-emerald-900 font-medium flex items-center gap-2">
                    <span>✅</span> <span>Tienes todos los ingredientes clave en tu Alacena para preparar este platillo.</span>
                   </div>`
                : `<div class="bg-amber-50 border border-amber-200/80 rounded-2xl px-3.5 py-2.5 text-xs text-amber-900 flex items-start gap-2">
                    <span>🗄️</span> <span><strong>Según tu Alacena te falta:</strong> ${pantryStatus.missingNames.join(', ')}.</span>
                   </div>`)
            : '';

        const modalTransitionBadge = meal.stage === 'transicion'
            ? '<span class="text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">🌱 Transición a regular</span>'
            : '<span class="text-xs font-semibold bg-sage-100 text-sage-800 px-2.5 py-0.5 rounded-full">🥣 Dieta blanda</span>';

        const modalReintroBanner = meal.stage === 'transicion' && Array.isArray(meal.reintroduces) && meal.reintroduces.length > 0
            ? `<div class="bg-teal-50/90 border border-teal-200/80 rounded-2xl px-3.5 py-2.5 text-xs text-teal-950 flex items-start gap-2">
                <span>✨</span> <span><strong>Alimentos nuevos que reintroduce:</strong> ${meal.reintroduces.join(', ')}. Anota en tu Diario cómo te sienta.</span>
               </div>`
            : '';

        const tm6ModalHtml = detail && detail.thermomix ? `
            <div class="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/90 rounded-2xl p-4 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h4 class="text-xs sm:text-sm font-bold text-emerald-950 flex items-center gap-1.5">
                        <span>🤖</span> Cómo hacerlo en tu Thermomix TM6
                    </h4>
                    ${detail.thermomix.time ? `<span class="text-[11px] font-bold bg-white text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">⏱️ ${detail.thermomix.time}</span>` : ''}
                </div>
                ${detail.thermomix.summary ? `<p class="text-xs text-emerald-900 font-medium leading-relaxed">${detail.thermomix.summary}</p>` : ''}
                <ol class="space-y-2">
                    ${detail.thermomix.steps.map((st, idx) => `
                        <li class="flex items-start gap-2.5">
                            <span class="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                            <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${st}</p>
                        </li>
                    `).join('')}
                </ol>
            </div>
        ` : '';

        bodyEl.innerHTML = `
            <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                    ${modalTransitionBadge}
                    ${detail && detail.thermomix ? '<span class="text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/80 px-2.5 py-0.5 rounded-full">🤖 Guía TM6</span>' : ''}
                    ${detail ? `<span class="text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/70 px-2.5 py-0.5 rounded-full">⏱️ ${detail.prepTime}</span>` : ''}
                    ${detail ? `<span class="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">⭐ ${detail.difficulty}</span>` : ''}
                    ${meal.hasDairy
                        ? '<span class="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">🥛 Con Lácteo ligero</span>'
                        : '<span class="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">🌿 Sin lácteos · Apto siempre</span>'}
                </div>
                <h3 class="text-lg sm:text-xl font-bold text-slate-900 leading-snug">${meal.title}</h3>
                <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">${meal.desc}</p>
            </div>

            ${modalReintroBanner}
            ${pantryModalBanner}

            <div class="bg-sage-50/80 border border-sage-200/70 rounded-2xl p-4 space-y-2">
                <h4 class="text-xs sm:text-sm font-bold text-sage-900 flex items-center gap-1.5">
                    <span>🛒</span> Ingredientes <span class="text-xs font-normal text-sage-600">(puedes ir marcando${fromDay ? ' o ajustar con − / +' : ''})</span>
                </h4>
                ${ingredientsHeaderNote}
                <div class="divide-y divide-sage-100/80">
                    ${ingredientsHtml}
                </div>
            </div>

            <div class="space-y-3">
                <h4 class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>👩‍🍳</span> Procedimiento paso a paso
                </h4>
                <ol class="space-y-3">
                    ${stepsHtml}
                </ol>
            </div>

            ${tm6ModalHtml}

            <div class="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2">
                <h4 class="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <span>🍳</span> Utensilios que vas a usar
                </h4>
                <div class="flex flex-wrap gap-1.5">
                    ${(meal.utensils || []).map(u => `<span class="text-xs bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-xl font-medium">${u}</span>`).join('')}
                </div>
            </div>

            ${(() => {
                const nut = effectiveNut;
                if (!nut || !nut.impacto) return '';
                return `
                    <div class="bg-teal-50/70 border border-teal-200/80 rounded-2xl p-4 space-y-2.5">
                        <div class="flex items-center justify-between gap-2">
                            <h4 class="text-xs sm:text-sm font-bold text-teal-950 flex items-center gap-1.5">
                                <span>🩺</span> ¿Cómo te ayuda esta receta?
                            </h4>
                            <span class="text-[11px] text-slate-500">Valores aproximados</span>
                        </div>
                        <p class="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                            ✅ <strong>Te ayuda:</strong> ${nut.impacto.positivo}
                        </p>
                        <p class="text-xs sm:text-sm text-amber-950 bg-amber-50/80 border border-amber-200/70 rounded-xl p-2.5 leading-relaxed">
                            ⚠️ <strong>Ten en cuenta:</strong> ${nut.impacto.precaucion}
                        </p>
                        <div class="flex flex-wrap gap-1.5 pt-1 text-[11px] font-semibold text-slate-700">
                            <span class="bg-white border border-slate-200 px-2 py-0.5 rounded-lg">🔥 ${nut.kcal} kcal</span>
                            <span class="bg-white border border-slate-200 px-2 py-0.5 rounded-lg">💪 ${nut.proteinaG} g prot</span>
                            <span class="bg-white border border-slate-200 px-2 py-0.5 rounded-lg">🌾 ${nut.carbohidratosG} g carbos</span>
                            <span class="bg-white border border-slate-200 px-2 py-0.5 rounded-lg">🫒 ${nut.grasaG} g grasa</span>
                            <span class="bg-white border border-slate-200 px-2 py-0.5 rounded-lg">🌿 ${nut.fibraG} g fibra (${nut.fibraTipo})</span>
                        </div>
                    </div>
                `;
            })()}

            <div class="bg-emerald-50 border border-emerald-200/70 rounded-2xl p-3.5 text-xs sm:text-sm text-emerald-900">
                💡 <strong>Consejo digestivo:</strong> ${meal.tip}
            </div>
        `;

        const safeTitle = meal.title.replace(/'/g, "\\'");
        footerEl.innerHTML = `
            <button type="button" onclick="PlanComidas.closeRecipeModal(); Diario.registrarComidaDirecta('${slot.label}', '${safeTitle}', '${meal.id}')"
                class="px-3.5 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-bold transition flex items-center gap-1.5">
                <span>✍️</span> Registrar en Diario
            </button>
            <button type="button" onclick="PlanComidas.closeRecipeModal()"
                class="px-5 py-2.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-bold shadow-sm transition">
                Listo, cerrar
            </button>
        `;

        bodyEl.scrollTop = 0;
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
    },

    closeRecipeModal() {
        const modal = document.getElementById('recipe-modal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }
};

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.PlanComidas) {
        PlanComidas.closeRecipeModal();
        PlanComidas.closePlanMenu();
    }
});

document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('plan-menu-dropdown');
    if (dropdown && !dropdown.contains(e.target) && window.PlanComidas) {
        PlanComidas.closePlanMenu();
    }
});

window.PlanComidas = PlanComidas;
