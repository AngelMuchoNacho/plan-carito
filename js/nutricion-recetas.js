/**
 * Plan de Carito — Información Nutricional e Impacto Digestivo por Receta (nutricion-recetas.js)
 * APROXIMADO — orientativo, no sustituye la valoración de una nutrióloga.
 *
 * Valores estimados por porción completa según las cantidades de RECETAS_DETALLE (js/recetas.js).
 * Fuentes de referencia: SMAE (Sistema Mexicano de Alimentos Equivalentes, 5.ª ed.) y USDA FoodData Central.
 */

const NUTRICION_RECETAS = {
    // =========================================================================
    // DESAYUNOS (d1 – d12)
    // =========================================================================
    d1: {
        kcal: 260, proteinaG: 15, carbohidratosG: 25, grasaG: 11, fibraG: 2.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El huevo aporta proteína completa para reparar tejido y la manzana cocida da pectina, que ayuda a dar consistencia.',
            precaucion: 'Si el huevo queda dorado o con mucho aceite puede causar pesadez; cocínalo a fuego bajo y casi sin grasa.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d2: {
        kcal: 260, proteinaG: 16, carbohidratosG: 18, grasaG: 14, fibraG: 1.3, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El queso panela suma proteína y calcio suaves, mientras la calabacita pelada aporta hidratación sin irritar.',
            precaucion: 'Si notas diarrea o intolerancia a lácteos, usa panela deslactosado o cambia por una opción sin lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d3: {
        kcal: 200, proteinaG: 7, carbohidratosG: 34, grasaG: 4, fibraG: 2.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El yogur deslactosado aporta probióticos suaves y calcio; la manzana cocida entrega fibra soluble calmante.',
            precaucion: 'En días con evacuaciones muy líquidas conviene pausar el yogur y preferir opciones sin lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d4: {
        kcal: 200, proteinaG: 19, carbohidratosG: 15, grasaG: 7, fibraG: 0.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina huevo y pavo magro: proteína de digestión ligera con muy poca grasa para iniciar el día con energía.',
            precaucion: 'Elige pechuga de pavo natural baja en sodio y sin condimentos ni pimienta para evitar irritación.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d5: {
        kcal: 215, proteinaG: 6, carbohidratosG: 42, grasaG: 3, fibraG: 6.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La avena bien cocida aporta betaglucanos (fibra soluble) y el plátano maduro suma potasio de fácil asimilación.',
            precaucion: 'Usa plátano bien maduro (sin partes verdes) y cuece la avena hasta que quede muy suave para evitar gases.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d6: {
        kcal: 165, proteinaG: 19, carbohidratosG: 18, grasaG: 2, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Alta en proteína y muy baja en grasa gracias a las claras y el pavo; el chayote cocido hidrata sin inflamar.',
            precaucion: 'Asegúrate de pelar bien el chayote y cocinarlo hasta que esté muy tierno para evitar molestias.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d7: {
        kcal: 240, proteinaG: 11, carbohidratosG: 41, grasaG: 4, fibraG: 3.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El requesón deslactosado aporta proteína y calcio; la pera al vapor pelada da energía suave y pectina.',
            precaucion: 'Si tienes diarrea activa o sensibilidad a lácteos, opta por una alternativa sin lácteos por unos días.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d8: {
        kcal: 260, proteinaG: 26, carbohidratosG: 30, grasaG: 4, fibraG: 3.6, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Excelente aporte de proteína magra del pollo para apoyar la recuperación muscular y de la mucosa.',
            precaucion: 'Si la tortilla de maíz te genera pesadez o gases en un brote fuerte, reduce a 1 tortilla o cambia por pan tostado.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d9: {
        kcal: 290, proteinaG: 15, carbohidratosG: 31, grasaG: 13, fibraG: 3.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'La tortilla nixtamalizada y el queso panela aportan calcio y proteína; la flor de calabaza es tierna y ligera.',
            precaucion: 'Retira los tallos fibrosos de la flor y evita el panela si hoy presentas diarrea o gases con lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d10: {
        kcal: 190, proteinaG: 9, carbohidratosG: 27, grasaG: 6, fibraG: 2.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Aporta energía suave y proteína del huevo en una textura esponjosa que suele caer muy bien por la mañana.',
            precaucion: 'Cocínalo en sartén antiadherente sin mantequilla ni jarabes azucarados para no irritar el estómago.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d11: {
        kcal: 285, proteinaG: 9, carbohidratosG: 56, grasaG: 4, fibraG: 6.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La avena molida forma una papilla muy suave rica en fibra soluble y energía sostenida con potasio del plátano.',
            precaucion: 'Por ser rica en carbohidratos, mastica despacio y evita si notas que la avena te produce distensión hoy.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    d12: {
        kcal: 305, proteinaG: 16, carbohidratosG: 31, grasaG: 13, fibraG: 1.9, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Proteína y calcio del queso panela con pan tostado de digestión sencilla y flor de calabaza tierna.',
            precaucion: 'Si presentas diarrea o sensibilidad a lácteos, pausa el queso panela y elige una opción sin lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },

    // =========================================================================
    // COLACIÓN 1 (c1_1 – c1_12)
    // =========================================================================
    c1_1: {
        kcal: 80, proteinaG: 0, carbohidratosG: 21, grasaG: 0, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La manzana pelada y cocida concentra pectina, fibra soluble que ayuda a dar firmeza a las evacuaciones.',
            precaucion: 'Pélala siempre antes de cocerla y no agregues azúcar extra, pues el exceso de azúcar puede acelerar el tránsito.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_2: {
        kcal: 155, proteinaG: 3, carbohidratosG: 32, grasaG: 2, fibraG: 0.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La gelatina hidrata suavemente y las galletas María dan energía rápida con mínimo residuo intestinal.',
            precaucion: 'Evita gelatinas muy azucaradas o con edulcorantes tipo sorbitol si te provocan gases o diarrea.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_3: {
        kcal: 175, proteinaG: 10, carbohidratosG: 15, grasaG: 9, fibraG: 0.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Suma proteína y calcio a media mañana para acercarte a tu meta diaria sin sentir pesadez.',
            precaucion: 'Si hoy tienes diarrea o cólicos tras lácteos, cámbiala por una colación sin queso.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_4: {
        kcal: 60, proteinaG: 1, carbohidratosG: 14, grasaG: 0, fibraG: 3.9, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La zanahoria bien cocida aporta betacarotenos y fibra soluble suave, tradicionalmente bien tolerada en brotes.',
            precaucion: 'Cuécela hasta que se parta fácil con tenedor; cruda o al dente puede irritar el colon.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_5: {
        kcal: 115, proteinaG: 2, carbohidratosG: 25, grasaG: 2, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El plátano maduro repone potasio y magnesio de forma muy suave; las galletas aportan energía fácil de digerir.',
            precaucion: 'Evita plátanos verdes, ya que su almidón resistente puede fermentar y generar gases.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_6: {
        kcal: 95, proteinaG: 1, carbohidratosG: 25, grasaG: 0, fibraG: 4.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La pera pelada al vapor es hidratante y rica en pectina suave, ideal para calmar el apetito entre comidas.',
            precaucion: 'La pera contiene fructosa y sorbitol; si hoy tienes muchos gases o diarrea, prefiere manzana cocida.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    c1_7: {
        kcal: 45, proteinaG: 0, carbohidratosG: 11, grasaG: 0, fibraG: 0.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Bebida tibia y astringente sin grasa ni fibra insoluble, muy reconfortante en días de cólico o diarrea.',
            precaucion: 'Si agregas miel o azúcar, usa máximo media cucharadita para no estimular evacuaciones líquidas.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_8: {
        kcal: 30, proteinaG: 1, carbohidratosG: 6, grasaG: 0, fibraG: 2.3, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Muy ligero, hidratante y de fácil digestión; ideal cuando buscas algo tibio sin sensación de llenura.',
            precaucion: 'Aporta pocas calorías y proteína; si necesitas recuperar peso, acompáñalo o elige una colación más nutritiva.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_9: {
        kcal: 195, proteinaG: 3, carbohidratosG: 32, grasaG: 6, fibraG: 2.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La avena aporta fibra soluble suave y el té de manzanilla tibio ayuda a relajar la digestión.',
            precaucion: 'Revisa que no tengan semillas, pasas, nueces ni exceso de azúcar, ya que pueden irritar en brote.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_10: {
        kcal: 100, proteinaG: 1, carbohidratosG: 25, grasaG: 0, fibraG: 3.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El camote y la manzana cocidos suman fibra soluble, potasio y betacarotenos en una textura muy suave.',
            precaucion: 'Pela ambos ingredientes y sírvela tibia (no muy caliente) para evitar molestias gástricas.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_11: {
        kcal: 165, proteinaG: 9, carbohidratosG: 15, grasaG: 8, fibraG: 1.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Aporta proteína y calcio en una porción pequeña que sacia sin resultar pesada.',
            precaucion: 'Evítala en días de diarrea por el queso, o si la tortilla de maíz te genera gases.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_12: {
        kcal: 125, proteinaG: 3, carbohidratosG: 27, grasaG: 1, fibraG: 2.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El pan tostado se digiere con facilidad y el plátano maduro aporta energía y potasio sin grasa añadida.',
            precaucion: 'Elige plátano amarillo maduro y mastica despacio para aprovechar bien la fibra soluble.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },

    // =========================================================================
    // COMIDAS (m1 – m15)
    // =========================================================================
    m1: {
        kcal: 480, proteinaG: 46, carbohidratosG: 58, grasaG: 6, fibraG: 3.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Platillo estrella en recuperación: aporta mucha proteína magra, hidratación en caldo y arroz astringente.',
            precaucion: 'Desgrasa bien el caldo y cocina sin ajo ni cebolla para prevenir gases y acidez.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m2: {
        kcal: 305, proteinaG: 36, carbohidratosG: 31, grasaG: 4, fibraG: 4.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El pescado blanco es una de las proteínas de digestión más rápida; la papa y zanahoria aportan energía suave.',
            precaucion: 'Prepara el puré solo con agua o caldo claro (sin mantequilla ni leche entera) para evitar pesadez.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m3: {
        kcal: 495, proteinaG: 51, carbohidratosG: 53, grasaG: 8, fibraG: 2.3, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Alta en proteína magra del pollo con carbohidratos refinados suaves en caldo tibio que reconforta el abdomen.',
            precaucion: 'Prepara la sopa sin jitomate ni refrito de aceite; usa solo 2 gotas de oliva para la pechuga.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m4: {
        kcal: 600, proteinaG: 48, carbohidratosG: 81, grasaG: 9, fibraG: 2.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Comida completa con excelente proteína y arroz blanco bien cocido, ideal para dar firmeza y energía.',
            precaucion: 'Mantén el aceite de oliva en media cucharadita y retira las semillas de la calabacita si hay gases.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m5: {
        kcal: 415, proteinaG: 39, carbohidratosG: 50, grasaG: 7, fibraG: 3.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El pescado blanco cuida la digestión mientras la pasta blanca bien cocida aporta energía sin raspar la mucosa.',
            precaucion: 'Cuece bien la pasta (suave, no al dente) y evita salsas de jitomate o crema.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m6: {
        kcal: 335, proteinaG: 37, carbohidratosG: 28, grasaG: 8, fibraG: 3.9, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La carne molida magra de pavo en caldo claro ofrece proteína tierna, fácil de masticar y rica en zinc.',
            precaucion: 'Pide carne molida de pechuga sin piel ni grasa añadida y omite especias irritantes.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m7: {
        kcal: 330, proteinaG: 39, carbohidratosG: 30, grasaG: 5, fibraG: 4.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina alta proteína del pollo con camote pelado rico en potasio y fibra soluble muy gentil.',
            precaucion: 'No dores de más la pechuga; cocinarla tapada con un chorrito de agua la mantiene jugosa y ligera.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m8: {
        kcal: 525, proteinaG: 36, carbohidratosG: 83, grasaG: 5, fibraG: 3.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El atún en agua aporta proteína magra y vitamina B12; el arroz caldoso hidrata y calma el tránsito.',
            precaucion: 'Escurre muy bien el atún y evita versiones en aceite o con vegetales enlatados.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m9: {
        kcal: 430, proteinaG: 39, carbohidratosG: 56, grasaG: 6, fibraG: 7.0, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Plato muy completo con pollo deshebrado alto en proteína, papa suave y calcio de la tortilla de maíz.',
            precaucion: 'Calienta las tortillas sin aceite; si notas inflamación con maíz en brote, sustituye por arroz blanco.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m10: {
        kcal: 235, proteinaG: 35, carbohidratosG: 14, grasaG: 4, fibraG: 1.9, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cocción al vapor en su propio jugo: cero grasa añadida, proteína muy ligera y verduras tiernas.',
            precaucion: 'Corta la papa en láminas finas para que quede completamente blanda; si necesitas más energía, suma arroz.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m11: {
        kcal: 395, proteinaG: 33, carbohidratosG: 55, grasaG: 5, fibraG: 4.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Buena dosis de proteína del atún con carbohidratos suaves de papa y pan tostado, fácil de preparar.',
            precaucion: 'Usa máximo 1 cucharadita de mayonesa ligera; en días de diarrea o náuseas, cámbiala por un chorrito de caldo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['nauseas']
        }
    },
    m12: {
        kcal: 405, proteinaG: 38, carbohidratosG: 31, grasaG: 14, fibraG: 3.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Combina pollo y panela para un gran aporte de proteína y calcio, con flor de calabaza muy suave.',
            precaucion: 'Por el queso panela y la tortilla, resérvala para días sin diarrea o cambia a tacos sin queso si estás en brote.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    m13: {
        kcal: 305, proteinaG: 36, carbohidratosG: 30, grasaG: 4, fibraG: 4.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Pescado blanco de absorción rápida sobre papilla dulce de camote, rica en potasio y muy fácil de digerir.',
            precaucion: 'Asegúrate de pelar por completo el camote y retirar las semillas de la calabacita.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m14: {
        kcal: 460, proteinaG: 42, carbohidratosG: 57, grasaG: 6, fibraG: 3.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Sopa tibia que hidrata y aporta buena proteína del pollo junto a verduras suaves sin irritantes.',
            precaucion: 'Usa caldo claro sin jitomate ni grasa flotante para evitar acidez o reflujo.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m15: {
        kcal: 365, proteinaG: 31, carbohidratosG: 53, grasaG: 3, fibraG: 3.8, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Alta en proteína del atún y energía equilibrada entre tortilla y arroz blanco, con grasa mínima.',
            precaucion: 'En días de brote fuerte, si las tortillas te inflaman, sirve el atún y la flor directamente sobre el arroz.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },

    // =========================================================================
    // COLACIÓN 2 (c2_1 – c2_12)
    // =========================================================================
    c2_1: {
        kcal: 90, proteinaG: 2, carbohidratosG: 16, grasaG: 2, fibraG: 0.6, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Alivia la sensación de vacío estomacal y náuseas leves; el té de manzanilla relaja el abdomen.',
            precaucion: 'Elige galletas sencillas sin mantequilla ni exceso de sal, especialmente si cuidas tu presión.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_2: {
        kcal: 80, proteinaG: 0, carbohidratosG: 21, grasaG: 0, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La manzana asada sin cáscara libera pectina que ayuda a proteger la mucosa y calmar antojos dulces.',
            precaucion: 'No agregues azúcar ni mantequilla al hornearla; un toque de canela basta para darle sabor.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_3: {
        kcal: 135, proteinaG: 7, carbohidratosG: 20, grasaG: 4, fibraG: 0.3, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Aporta probióticos suaves, calcio y un toque de proteína para llegar sin hambre excesiva a la cena.',
            precaucion: 'Pausa el yogur en días con diarrea activa y verifica que sea natural sin azúcar añadida.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c2_4: {
        kcal: 105, proteinaG: 3, carbohidratosG: 24, grasaG: 0, fibraG: 2.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La papa pelada en puré con agua es muy suave, sin grasa y aporta potasio y energía tranquila.',
            precaucion: 'Sírvelo tibio y sin mantequilla ni leche; comerlo muy caliente puede desencadenar molestias.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_5: {
        kcal: 90, proteinaG: 2, carbohidratosG: 22, grasaG: 0, fibraG: 3.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El camote tibio aporta fibra soluble, vitamina A y un dulzor natural que reconforta por la tarde.',
            precaucion: 'Pélalo bien antes de cocerlo; la cáscara contiene fibra insoluble que puede irritar.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_6: {
        kcal: 130, proteinaG: 12, carbohidratosG: 14, grasaG: 3, fibraG: 0.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Colación salada con proteína magra que ayuda a alcanzar tu meta diaria y evita llegar con hambre a la cena.',
            precaucion: 'Prefiere pechuga de pavo natural baja en sodio y sin ahumados ni especias.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_7: {
        kcal: 125, proteinaG: 3, carbohidratosG: 27, grasaG: 1, fibraG: 2.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Energía sencilla del pan tostado más potasio del plátano maduro, sin grasa irritante.',
            precaucion: 'Asegúrate de que el plátano esté bien maduro para evitar gases por almidón verde.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_8: {
        kcal: 115, proteinaG: 2, carbohidratosG: 28, grasaG: 0, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Refrescante, hidratante y de muy fácil digestión cuando tienes poco apetito por la tarde.',
            precaucion: 'Si hoy tienes gases o diarrea, sustituye la pera por manzana cocida y evita gelatinas con sorbitol.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    c2_9: {
        kcal: 240, proteinaG: 4, carbohidratosG: 44, grasaG: 6, fibraG: 4.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina fibra soluble de avena y pera cocida para dar saciedad suave con el té tibio.',
            precaucion: 'Evita galletas con nueces o chocolate; si tienes gases hoy, prefiere compota de manzana.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases', 'diarrea']
        }
    },
    c2_10: {
        kcal: 135, proteinaG: 3, carbohidratosG: 28, grasaG: 1, fibraG: 3.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Buena energía para la tarde con fibra soluble del camote y almidón suave del pan tostado.',
            precaucion: 'Mastica con calma y acompaña con sorbos de té o agua tibia para facilitar la digestión.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_11: {
        kcal: 70, proteinaG: 2, carbohidratosG: 15, grasaG: 1, fibraG: 1.7, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Opción salada ligera, sin lácteos y con calcio de la tortilla de maíz, ideal para variar en la tarde.',
            precaucion: 'Si el maíz te genera pesadez en días de brote, cámbiala por pan tostado o puré de papa.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_12: {
        kcal: 175, proteinaG: 10, carbohidratosG: 15, grasaG: 9, fibraG: 0.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Aporta proteína y calcio en un bocado tibio que ayuda a neutralizar la sensación de estómago vacío.',
            precaucion: 'Usa panela deslactosado y omítelo temporalmente si hoy presentas diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },

    // =========================================================================
    // CENAS (n1 – n13)
    // =========================================================================
    n1: {
        kcal: 300, proteinaG: 19, carbohidratosG: 29, grasaG: 12, fibraG: 1.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cena equilibrada en proteína (panela y pavo) con pan tostado suave que evita pesadez nocturna.',
            precaucion: 'Si tienes diarrea hoy, quita el panela y agrega otra rebanada de pavo; cena al menos 2 horas antes de acostarte.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n2: {
        kcal: 390, proteinaG: 31, carbohidratosG: 54, grasaG: 5, fibraG: 1.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cena caldosa, tibia e hidratante con proteína magra y arroz blanco, excelente para descansar sin inflamación.',
            precaucion: 'Mantén el caldo bien desgrasado y evita cenarla justo antes de dormir si sueles tener reflujo.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n3: {
        kcal: 185, proteinaG: 10, carbohidratosG: 26, grasaG: 5, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Muy suave para la noche: huevo cocido de fácil absorción, papa sin grasa y calabacita tierna.',
            precaucion: 'Retira las semillas de la calabacita y come despacio para evitar gases al acostarte.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n4: {
        kcal: 230, proteinaG: 8, carbohidratosG: 46, grasaG: 2, fibraG: 5.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Crema sin lácteos ni grasa, rica en fibra soluble y textura aterciopelada que calma el abdomen antes de dormir.',
            precaucion: 'Aporta poca proteína; si te faltó proteína en el día, puedes agregarle un poco de pollo deshebrado.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n5: {
        kcal: 135, proteinaG: 7, carbohidratosG: 24, grasaG: 2, fibraG: 3.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Ultra ligera, hidratante y sin lácteos; ideal para noches en que te sientes inflamada o con poco apetito.',
            precaucion: 'Es baja en calorías y proteína; no la repitas muchos días seguidos si necesitas recuperar peso.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n6: {
        kcal: 255, proteinaG: 16, carbohidratosG: 33, grasaG: 7, fibraG: 1.9, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Reconfortante y tibia, con proteína suave del huevo en hilo y pasta fácil de digerir sin jitomate.',
            precaucion: 'Deja pasar al menos 2 horas antes de recostarte si has tenido reflujo con cenas caldosas.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: ['reflujo']
        }
    },
    n7: {
        kcal: 240, proteinaG: 24, carbohidratosG: 24, grasaG: 5, fibraG: 0.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Proteína de pescado blanco de digestión muy rápida con arroz caldoso suave, ideal para una noche tranquila.',
            precaucion: 'Usa solo media cucharadita de aceite de oliva para mantener la cena ligera.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n8: {
        kcal: 325, proteinaG: 24, carbohidratosG: 51, grasaG: 3, fibraG: 3.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Buena proteína magra del atún en agua con carbohidratos suaves que dan saciedad nocturna sin grasa pesada.',
            precaucion: 'Escurre bien el atún y tuesta el pan ligeramente para facilitar la digestión.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n9: {
        kcal: 290, proteinaG: 15, carbohidratosG: 31, grasaG: 13, fibraG: 3.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Aporta proteína y calcio en una cena cálida y reconfortante con flor de calabaza muy tierna.',
            precaucion: 'Si tienes diarrea o reflujo por la noche, cambia por una cena sin queso y con menos grasa.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'reflujo']
        }
    },
    n10: {
        kcal: 250, proteinaG: 24, carbohidratosG: 28, grasaG: 5, fibraG: 1.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cena rápida rica en proteína y vitamina B12; el toque mínimo de mayonesa ligera aporta humedad sin irritar.',
            precaucion: 'Limita la mayonesa a 1 cucharadita; si tienes náuseas o reflujo, cámbiala por caldo claro.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['nauseas', 'reflujo']
        }
    },
    n11: {
        kcal: 345, proteinaG: 30, carbohidratosG: 46, grasaG: 5, fibraG: 5.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Muy completa para recuperarte: alta en proteína del pollo y textura suave de papa y zanahoria.',
            precaucion: 'Tómala tibia y sin prisa para aprovechar su digestión gentil antes de dormir.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n12: {
        kcal: 175, proteinaG: 9, carbohidratosG: 24, grasaG: 5, fibraG: 4.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina proteína completa del huevo con camote dulce rico en fibra soluble y potasio.',
            precaucion: 'Pela bien el camote y quita las semillas de la calabacita para evitar gases nocturnos.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n13: {
        kcal: 290, proteinaG: 18, carbohidratosG: 30, grasaG: 11, fibraG: 3.4, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Suma proteína de pavo y panela con calcio de la tortilla en una cena sabrosa y suave.',
            precaucion: 'Evita el queso en días de diarrea y cena con tiempo suficiente antes de acostarte.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — DESAYUNOS (d13 – d18)
    // =========================================================================
    d13: {
        kcal: 250, proteinaG: 10, carbohidratosG: 17, grasaG: 16, fibraG: 4.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Reintroduce pan integral suave y aguacate con proteína completa del huevo y grasas buenas.',
            precaucion: 'Si notas pesadez o diarrea por la grasa del aguacate, reduce la porción a 2 cucharadas.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'nauseas']
        }
    },
    d14: {
        kcal: 350, proteinaG: 24, carbohidratosG: 18, grasaG: 21, fibraG: 2.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Alta en proteína y calcio; la espinaca y champiñones bien cocidos aportan hierro y folato.',
            precaucion: 'Cocina muy bien los champiñones y evita el panela si hoy presentas diarrea o gases.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'gases']
        }
    },
    d15: {
        kcal: 305, proteinaG: 13, carbohidratosG: 48, grasaG: 8, fibraG: 5.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Energía sostenida con fibra soluble de la avena y proteína del huevo en textura esponjosa.',
            precaucion: 'Usa plátano bien maduro y máximo 1 cdita de miel para evitar fermentación o dulzor excesivo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d16: {
        kcal: 315, proteinaG: 17, carbohidratosG: 32, grasaG: 14, fibraG: 4.1, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Devuelve el sabor tradicional mexicano con licopeno del jitomate cocido, proteína y calcio.',
            precaucion: 'Siempre pela y quita las semillas del jitomate; evítalo si hoy notas acidez o reflujo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo']
        }
    },
    d17: {
        kcal: 225, proteinaG: 9, carbohidratosG: 40, grasaG: 4, fibraG: 4.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La papaya fresca aporta enzimas digestivas naturales junto a probióticos del yogur deslactosado.',
            precaucion: 'Consume el yogur a temperatura templada y pausa esta opción si tienes evacuaciones líquidas.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d18: {
        kcal: 255, proteinaG: 14, carbohidratosG: 30, grasaG: 9, fibraG: 3.4, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Permite probar queso Oaxaca ligero fundido con champiñones tiernos y calcio de la tortilla.',
            precaucion: 'Al tener más lactosa/grasa que el panela, inicia con porción moderada y pausa en diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'gases']
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — COLACIÓN MATUTINA (c1_13 – c1_17)
    // =========================================================================
    c1_13: {
        kcal: 75, proteinaG: 1, carbohidratosG: 19, grasaG: 0, fibraG: 2.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Fruta cruda de arranque ideal: hidrata, aporta vitamina C y papaína que facilita la digestión.',
            precaucion: 'Elige papaya madura sin semillas y modera la porción si el tránsito está muy acelerado.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_14: {
        kcal: 55, proteinaG: 1, carbohidratosG: 13, grasaG: 0, fibraG: 1.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Refrescante, bajo en residuo insoluble y muy hidratante para media mañana.',
            precaucion: 'No lo comas recién salido del refrigerador; tómate unos minutos para masticar bien.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_15: {
        kcal: 160, proteinaG: 5, carbohidratosG: 28, grasaG: 4, fibraG: 3.8, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Combina energía, potasio del plátano y grasas saludables con proteína vegetal de cacahuate.',
            precaucion: 'Usa crema de cacahuate lisa (sin trocitos) y máximo 1 cdita rasa si apenas reintroduces grasas.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'nauseas']
        }
    },
    c1_16: {
        kcal: 110, proteinaG: 6, carbohidratosG: 16, grasaG: 3, fibraG: 1.4, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Antioxidantes de fresas maduras con probióticos suaves del yogur deslactosado.',
            precaucion: 'Por las semillitas de la fresa, conviene probarla en Semana 4 y pausarla si hay cólicos.',
            mejorEn: ['remision'],
            evitarSi: ['diarrea', 'reflujo']
        }
    },
    c1_17: {
        kcal: 180, proteinaG: 7, carbohidratosG: 15, grasaG: 11, fibraG: 3.2, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Aporta textura crujiente sin fritura, proteína del panela y grasa antiinflamatoria del aguacate.',
            precaucion: 'Usa tostada horneada (no frita) y mastica muy bien antes de tragar.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — COMIDAS (m16 – m23)
    // =========================================================================
    m16: {
        kcal: 555, proteinaG: 35, carbohidratosG: 55, grasaG: 21, fibraG: 3.4, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Rico en ácidos grasos omega-3 antiinflamatorios y vitamina D junto a ejotes suaves.',
            precaucion: 'Al ser un pescado más graso que la tilapia, cocínalo con poca grasa y evita si hay náuseas.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['nauseas']
        }
    },
    m17: {
        kcal: 465, proteinaG: 41, carbohidratosG: 62, grasaG: 6, fibraG: 4.2, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Excelente proteína magra en caldillo suave sin semillas que hidrata y reincorpora salsas caseras.',
            precaucion: 'Cuela el caldillo y evita agregar cebolla o ajo crudos si sueles tener reflujo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo']
        }
    },
    m18: {
        kcal: 495, proteinaG: 37, carbohidratosG: 68, grasaG: 9, fibraG: 10.2, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Reintroduce carne roja magra muy picada rica en hierro hemo y zinc junto a verduras cocidas.',
            precaucion: 'Elige res molida 95/5 sin grasa visible y mastica con calma; evita si hay náuseas o reflujo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo', 'nauseas']
        }
    },
    m19: {
        kcal: 465, proteinaG: 38, carbohidratosG: 60, grasaG: 7, fibraG: 4.3, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Plato completo con energía, proteína magra y hierro/folato de la espinaca bien cocida.',
            precaucion: 'Cuece la pasta hasta quedar blanda y prepara la salsa sin crema ni chile.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo']
        }
    },
    m20: {
        kcal: 410, proteinaG: 35, carbohidratosG: 42, grasaG: 11, fibraG: 7.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Satisface antojos mexicanos con alta proteína magra, tostadas horneadas y aguacate.',
            precaucion: 'Prepara la tinga sin chile chipotle y omite las tostadas si hay diarrea activa.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo', 'diarrea']
        }
    },
    m21: {
        kcal: 480, proteinaG: 35, carbohidratosG: 61, grasaG: 11, fibraG: 9.6, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina hierro de res magra en tiritas con mucílago soluble del nopal y potasio del camote.',
            precaucion: 'Corta el bistec en tiras delgadas y cuece bien los nopales; modera si notas gases.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    m22: {
        kcal: 375, proteinaG: 38, carbohidratosG: 47, grasaG: 4, fibraG: 9.4, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Introduce la primera leguminosa aportando proteína vegetal, hierro, folato y fibra prebiótica.',
            precaucion: 'Remoja las lentejas al menos 4 h y cuécelas muy suaves; ideal para Semana 4 sin gases.',
            mejorEn: ['remision'],
            evitarSi: ['gases', 'diarrea']
        }
    },
    m23: {
        kcal: 555, proteinaG: 33, carbohidratosG: 53, grasaG: 23, fibraG: 3.8, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Combina omega-3 del salmón con grasas monoinsaturadas del aguacate para nutrir el colon.',
            precaucion: 'Es una comida más densa en grasas buenas; usa solo unas gotas de limón si aún eres sensible.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'nauseas']
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — COLACIÓN VESPERTINA (c2_13 – c2_17)
    // =========================================================================
    c2_13: {
        kcal: 110, proteinaG: 2, carbohidratosG: 22, grasaG: 3, fibraG: 3.0, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Reintroduce manzana cruda pelada con grasa saludable y saciedad suave para la tarde.',
            precaucion: 'Retira siempre la cáscara y mastica bien; si notas gases, vuelve temporalmente a compota.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    c2_14: {
        kcal: 135, proteinaG: 6, carbohidratosG: 15, grasaG: 6, fibraG: 3.2, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Suma calcio, proteína ligera del requesón y aguacate en una merienda crujiente sin freír.',
            precaucion: 'Elige requesón deslactosado y evita si tienes evacuaciones líquidas hoy.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c2_15: {
        kcal: 145, proteinaG: 6, carbohidratosG: 25, grasaG: 3, fibraG: 2.6, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Licuado nutritivo con potasio, probióticos y antioxidantes de fresas maduras.',
            precaucion: 'Bébelo sin hielo y a sorbos lentos; resérvalo para días estables sin reflujo ni diarrea.',
            mejorEn: ['remision'],
            evitarSi: ['diarrea', 'reflujo']
        }
    },
    c2_16: {
        kcal: 245, proteinaG: 13, carbohidratosG: 25, grasaG: 11, fibraG: 4.3, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Aporta buena proteína magra y fibra soluble de la avena con grasas suaves del aguacate.',
            precaucion: 'Usa pechuga de pavo natural baja en sodio y sin pimienta.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c2_17: {
        kcal: 190, proteinaG: 3, carbohidratosG: 35, grasaG: 5, fibraG: 3.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Dúo hidratante y digestivo de frutas frescas suaves acompañado de avena.',
            precaucion: 'Sirve la fruta a temperatura ambiente y modera la porción si notas tránsito rápido.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },

    // =========================================================================
    // TRANSICIÓN A DIETA REGULAR — CENAS (n14 – n19)
    // =========================================================================
    n14: {
        kcal: 330, proteinaG: 30, carbohidratosG: 27, grasaG: 12, fibraG: 5.7, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Cena práctica rica en proteína de pollo, fibra integral suave y grasas benéficas del aguacate.',
            precaucion: 'Usa tortilla integral suave bien tibia y cocina la espinaca para digerirla mejor de noche.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n15: {
        kcal: 415, proteinaG: 38, carbohidratosG: 37, grasaG: 14, fibraG: 4.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Cena mexicana reconfortante sin frituras, con alta proteína del pollo y panela.',
            precaucion: 'Pela y retira semillas del jitomate; cena al menos 2 h antes de dormir si hay reflujo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo', 'diarrea']
        }
    },
    n16: {
        kcal: 295, proteinaG: 25, carbohidratosG: 31, grasaG: 9, fibraG: 6.8, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Sustituye mayonesa por aguacate cremoso junto a pan integral suave, atún y espinaca.',
            precaucion: 'Tuesta ligeramente el pan integral y escurre bien el atún para dormir ligera.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n17: {
        kcal: 250, proteinaG: 14, carbohidratosG: 31, grasaG: 9, fibraG: 3.7, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Une la flor de calabaza de tu dieta blanda con champiñones cocidos y queso Oaxaca ligero.',
            precaucion: 'Usa porción moderada de queso Oaxaca y evita si hoy tienes diarrea o distensión.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'gases']
        }
    },
    n18: {
        kcal: 270, proteinaG: 29, carbohidratosG: 22, grasaG: 7, fibraG: 3.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Crema casera sin lácteos ni crema pesada, con buena proteína del pollo y crutones integrales.',
            precaucion: 'Quita piel y semillas del jitomate asado y tómala tibia; evita si presentas acidez nocturna.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo']
        }
    },
    n19: {
        kcal: 320, proteinaG: 13, carbohidratosG: 34, grasaG: 16, fibraG: 7.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Aporta calcio de tortilla y panela junto a la fibra soluble protectora de los nopalitos.',
            precaucion: 'Cuece bien los nopales hasta suavizar y omite el queso en días de diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },

    // =========================================================================
    // HOT CAKES DE HARINA DE AVENA CON FRUTOS Y TOPPINGS (d19–d22, c1_18, c2_18)
    // =========================================================================
    d19: {
        kcal: 310, proteinaG: 13, carbohidratosG: 46, grasaG: 9, fibraG: 5.9, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Harina de avena con fibra soluble protectora, proteína del huevo y antioxidantes de moras tibias.',
            precaucion: 'Cuece las moras dentro del hot cake o en compota ligera y usa solo 1 cdita de maple pura.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d20: {
        kcal: 345, proteinaG: 16, carbohidratosG: 48, grasaG: 10, fibraG: 6.2, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Desayuno completo con betaglucanos de la avena, proteína y probióticos del yogur deslactosado.',
            precaucion: 'Usa yogur a temperatura ambiente y pausa fresas o lácteo si hoy tienes diarrea o reflujo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'reflujo']
        }
    },
    d21: {
        kcal: 350, proteinaG: 15, carbohidratosG: 49, grasaG: 11, fibraG: 6.6, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Energía sostenida y potasio del plátano maduro con grasas saludables de la crema de cacahuate.',
            precaucion: 'Limita la crema de cacahuate a 1 cdita rasa y usa crema lisa (sin trocitos) para no irritar.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'nauseas']
        }
    },
    d22: {
        kcal: 340, proteinaG: 17, carbohidratosG: 46, grasaG: 10, fibraG: 6.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Alta en proteína y calcio gracias al requesón ligero, junto a pectina calmante de manzana cocida.',
            precaucion: 'Pela bien la manzana para la compota y omite el requesón si hoy presentas diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_18: {
        kcal: 215, proteinaG: 9, carbohidratosG: 32, grasaG: 6, fibraG: 4.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Merienda medida de harina de avena con moras azules suaves y probióticos del yogur deslactosado.',
            precaucion: 'Pausa el yogur si presentas evacuaciones líquidas y mastica bien cada bocado.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c2_18: {
        kcal: 235, proteinaG: 8, carbohidratosG: 41, grasaG: 5, fibraG: 5.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Colación tibia sin lácteos rica en fibra soluble de avena y pera pelada cocida.',
            precaucion: 'La pera contiene sorbitol natural; si hoy tienes muchos gases, cámbiala por compota de manzana.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },

    // =========================================================================
    // ESPECIALES PARA THERMOMIX TM6 v 6-0 (d23–d24, c1_19–c1_20, m24–m25, c2_19–c2_20, n20–n21)
    // =========================================================================
    d23: {
        kcal: 330, proteinaG: 10, carbohidratosG: 55, grasaG: 8, fibraG: 7.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Rica en betaglucanos de la avena y antioxidantes de moras tibias, con grasas buenas suaves.',
            precaucion: 'Usa crema de cacahuate lisa (1 cdita rasa) y pausa si hoy tienes diarrea activa.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d24: {
        kcal: 385, proteinaG: 17, carbohidratosG: 57, grasaG: 11, fibraG: 6.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Textura ligera de crepa de avena con potasio del plátano y probióticos del yogur deslactosado.',
            precaucion: 'Sirve el yogur a temperatura ambiente y pausa el lácteo si hoy hay evacuaciones líquidas.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_19: {
        kcal: 205, proteinaG: 5, carbohidratosG: 39, grasaG: 3, fibraG: 4.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Emulsión fina sin piel dura gracias a la TM6, hidratante y rica en antocianinas calmantes.',
            precaucion: 'Tómalo a temperatura ambiente (sin hielo) y a sorbos lentos para no distender el estómago.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_20: {
        kcal: 140, proteinaG: 6, carbohidratosG: 25, grasaG: 2, fibraG: 2.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Suma proteína ligera y calcio del requesón con pectina protectora de la manzana cocida.',
            precaucion: 'Elige requesón deslactosado y omítelo en días de diarrea o sensibilidad a lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    m24: {
        kcal: 555, proteinaG: 41, carbohidratosG: 78, grasaG: 8, fibraG: 2.1, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Alta en proteína magra y hierro/folato de espinaca bien cocida, sin crema ni quesos pesados.',
            precaucion: 'Usa arroz bien cocido y champiñones tiernos; modera si notas gases con champiñones.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    m25: {
        kcal: 355, proteinaG: 38, carbohidratosG: 38, grasaG: 6, fibraG: 6.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Pescado blanco de fácil absorción al vapor con betacarotenos de zanahoria y ejotes suaves.',
            precaucion: 'Cocina los ejotes hasta que queden muy tiernos para evitar fibra dura.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_19: {
        kcal: 430, proteinaG: 8, carbohidratosG: 89, grasaG: 4, fibraG: 4.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Reconfortante y 100 % libre de lácteos; el arroz y la manzana cocida calman el intestino.',
            precaucion: 'Usa máximo 1 cdita de miel de maple para mantenerlo ligero por la tarde.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_20: {
        kcal: 205, proteinaG: 7, carbohidratosG: 27, grasaG: 8, fibraG: 4.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Combina grasas antiinflamatorias del aguacate con proteína del requesón en textura suave.',
            precaucion: 'Usa solo unas gotitas de limón y evita si hoy tienes diarrea o intolerancia láctea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n20: {
        kcal: 355, proteinaG: 32, carbohidratosG: 41, grasaG: 7, fibraG: 5.1, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Crema sin lácteos rica en proteína del pollo y textura aterciopelada fácil de digerir.',
            precaucion: 'Tritura muy bien los champiñones y evita si notas distensión o gases por la noche.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    n21: {
        kcal: 265, proteinaG: 12, carbohidratosG: 37, grasaG: 8, fibraG: 6.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Rica en fibra soluble y vitamina A del camote y zanahoria con proteína suave del huevo.',
            precaucion: 'Tómala tibia y mastica despacio para disfrutar una cena ligera antes de dormir.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },

    // =========================================================================
    // RECETAS PLAN ACTUAL DE LA NUTRIÓLOGA (23)
    // =========================================================================
    d25: {
        kcal: 195, proteinaG: 15, carbohidratosG: 19, grasaG: 6, fibraG: 2.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Excelente relación proteína/calorías con claras y cottage; ideal para recomposición y SOP.',
            precaucion: 'Cuece muy bien los ejotes y evita el cottage si hoy presentas diarrea activa.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d26: {
        kcal: 240, proteinaG: 16, carbohidratosG: 15, grasaG: 13, fibraG: 1.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Quesadilla ligera con proteína de claras y panela, sin irritantes ni picante para cuidar gastritis.',
            precaucion: 'Elige panela deslactosado y cambia por opción sin lácteos si hoy tienes diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d27: {
        kcal: 255, proteinaG: 18, carbohidratosG: 18, grasaG: 13, fibraG: 2.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Omelette suave con proteína magra de claras, panela y setas ricas en fibra ligera.',
            precaucion: 'Cocina muy bien las setas para evitar gases y omite lácteos si hay diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'gases']
        }
    },
    d28: {
        kcal: 265, proteinaG: 12, carbohidratosG: 28, grasaG: 12, fibraG: 8.6, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Combina pan integral, aguacate y betabel cocido: grasas buenas y folato ideales para SOP.',
            precaucion: 'El betabel puede teñir de rojo orina o heces sin ser sangre; evita requesón si hay diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d29: {
        kcal: 180, proteinaG: 13, carbohidratosG: 17, grasaG: 6, fibraG: 2.3, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Desayuno salado con proteína magra de pollo y salsa suave de jitomate cocido sin irritantes.',
            precaucion: 'Pausar durante gastritis aguda o dieta estricta si notas acidez con el jitomate.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['reflujo']
        }
    },
    c1_21: {
        kcal: 150, proteinaG: 3, carbohidratosG: 23, grasaG: 6, fibraG: 4.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Pectina calmante de manzana cocida junto con grasas saludables de almendra para controlar glucosa.',
            precaucion: 'En dieta estricta usa almendras fileteadas o picadas y mastica muy bien.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_22: {
        kcal: 195, proteinaG: 8, carbohidratosG: 15, grasaG: 13, fibraG: 2.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Antioxidantes de arándanos, proteína ligera del cottage y omega-3 de la nuez (ideal SOP).',
            precaucion: 'Evita el cottage si hoy tienes diarrea y trocea fina la nuez si tu estómago está sensible.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_23: {
        kcal: 140, proteinaG: 3, carbohidratosG: 13, grasaG: 10, fibraG: 1.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Porción medida de uvas acompañada de nuez para estabilizar la glucosa y sumar omega-3.',
            precaucion: 'Respeta la porción de uvas por SOP y mastica despacio la nuez.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_24: {
        kcal: 185, proteinaG: 5, carbohidratosG: 32, grasaG: 5, fibraG: 5.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Granola casera sin azúcar añadida: avena soluble y almendra ideales para SOP y colitis.',
            precaucion: 'Tuesta suave en sartén seco sin miel ni azúcar para evitar picos glucémicos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m26: {
        kcal: 335, proteinaG: 19, carbohidratosG: 43, grasaG: 11, fibraG: 9.7, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Comida completa con pechuga magra, verduras tiernas y aguacate; excelente perfil para SOP.',
            precaucion: 'Cuece muy bien los ejotes y zanahorias para facilitar la digestión.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m27: {
        kcal: 345, proteinaG: 20, carbohidratosG: 40, grasaG: 13, fibraG: 8.6, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Picadillo ligero de pavo en lugar de res: aporta proteína magra sin irritar gastritis ni colitis.',
            precaucion: 'Pela la calabacita y retira semillas para una digestión todavía más gentil.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m28: {
        kcal: 265, proteinaG: 18, carbohidratosG: 33, grasaG: 8, fibraG: 4.8, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Versión sin chile de rajas con pollo: muy suave para gastritis aguda y rica en proteína.',
            precaucion: 'Cocina tapado a fuego bajo sin dorar el aceite para mantenerla ligera.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m29: {
        kcal: 400, proteinaG: 21, carbohidratosG: 58, grasaG: 12, fibraG: 12.4, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Aporta hierro, proteína y antioxidantes del betabel con grasas saludables del aguacate.',
            precaucion: 'Usar máximo 1 vez/semana y pausar en dieta estricta por res y jitomate; betabel tiñe orina.',
            mejorEn: ['remision'],
            evitarSi: ['reflujo', 'diarrea']
        }
    },
    m30: {
        kcal: 275, proteinaG: 21, carbohidratosG: 33, grasaG: 7, fibraG: 2.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Pescado blanco de digestión rapidísima con betabel suave y aceite de oliva en crudo.',
            precaucion: 'El betabel puede dar color rojizo a la orina o heces; es normal y no indica sangrado.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_21: {
        kcal: 205, proteinaG: 5, carbohidratosG: 16, grasaG: 15, fibraG: 2.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Hidratación suave del melón acompañada de nueces ricas en omega-3 y saciedad.',
            precaucion: 'Consume el melón a temperatura ambiente y modera porción si notas gases.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c2_22: {
        kcal: 200, proteinaG: 4, carbohidratosG: 16, grasaG: 15, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: '½ plátano maduro con nuez: potasio y grasa saludable que evitan picos de glucosa en SOP.',
            precaucion: 'Respeta la porción de ½ plátano y mastica bien las nueces.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c2_23: {
        kcal: 175, proteinaG: 3, carbohidratosG: 23, grasaG: 10, fibraG: 3.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Merienda tibia y reconfortante con pectina de manzana cocida y grasas buenas de nuez.',
            precaucion: 'Pica finamente la nuez si estás en días sensibles de gastritis o colitis.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_24: {
        kcal: 130, proteinaG: 14, carbohidratosG: 5, grasaG: 6, fibraG: 2.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Colación alta en proteína y muy baja en carga glucémica: ideal para recomposición y SOP.',
            precaucion: 'Elige pechuga de pavo natural baja en sodio y omite cottage si hoy hay diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n22: {
        kcal: 200, proteinaG: 8, carbohidratosG: 24, grasaG: 9, fibraG: 5.9, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Cena muy ligera con chayote hidratante, proteína suave del cottage y aguacate.',
            precaucion: 'Si tienes diarrea activa, cambia por una cena sin lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n23: {
        kcal: 130, proteinaG: 10, carbohidratosG: 15, grasaG: 4, fibraG: 3.2, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Cena ligera y crujiente con pollo magro, setas cocidas sin grasa y toque de aguacate.',
            precaucion: 'Cuece muy bien las setas para evitar pesadez o gases nocturnos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    n24: {
        kcal: 255, proteinaG: 10, carbohidratosG: 20, grasaG: 16, fibraG: 5.7, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Tostada horneada con calcio y proteína del panela más fibra suave del chayote.',
            precaucion: 'Usa panela deslactosado y omite si presentas diarrea.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n25: {
        kcal: 165, proteinaG: 14, carbohidratosG: 18, grasaG: 5, fibraG: 3.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Medio sándwich ligero de pavo natural y aguacate, sin cebolla ni lechuga cruda.',
            precaucion: 'Tuesta suavemente el pan integral y cena 2–3 horas antes de acostarte.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n26: {
        kcal: 190, proteinaG: 11, carbohidratosG: 14, grasaG: 10, fibraG: 0.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Versión ligera del espagueti con pavo magro y aceite de oliva en lugar de mantequilla.',
            precaucion: 'Respeta la porción moderada de pasta por SOP y usa panela deslactosado.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    }
};

if (typeof window !== 'undefined' && window.Alimentos && window.RECETAS_DETALLE) {
    Object.keys(NUTRICION_RECETAS).forEach(id => {
        const calc = window.Alimentos.calcularReceta(id, window.RECETAS_DETALLE);
        if (calc) {
            NUTRICION_RECETAS[id].kcal = calc.kcal;
            NUTRICION_RECETAS[id].proteinaG = calc.proteinaG;
            NUTRICION_RECETAS[id].carbohidratosG = calc.carbohidratosG;
            NUTRICION_RECETAS[id].grasaG = calc.grasaG;
            NUTRICION_RECETAS[id].fibraG = calc.fibraG;
        }
    });
}

if (typeof window !== 'undefined') {
    window.NUTRICION_RECETAS = NUTRICION_RECETAS;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NUTRICION_RECETAS;
}
