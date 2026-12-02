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
        kcal: 270, proteinaG: 15, carbohidratosG: 26, grasaG: 11, fibraG: 2.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El huevo aporta proteína completa para reparar tejido y la manzana cocida da pectina, que ayuda a dar consistencia.',
            precaucion: 'Si el huevo queda dorado o con mucho aceite puede causar pesadez; cocínalo a fuego bajo y casi sin grasa.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d2: {
        kcal: 250, proteinaG: 16, carbohidratosG: 19, grasaG: 12, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El queso panela suma proteína y calcio suaves, mientras la calabacita pelada aporta hidratación sin irritar.',
            precaucion: 'Si notas diarrea o intolerancia a lácteos, usa panela deslactosado o cambia por una opción sin lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d3: {
        kcal: 220, proteinaG: 7, carbohidratosG: 40, grasaG: 4, fibraG: 2.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El yogur deslactosado aporta probióticos suaves y calcio; la manzana cocida entrega fibra soluble calmante.',
            precaucion: 'En días con evacuaciones muy líquidas conviene pausar el yogur y preferir opciones sin lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d4: {
        kcal: 180, proteinaG: 16, carbohidratosG: 15, grasaG: 6, fibraG: 0.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina huevo y pavo magro: proteína de digestión ligera con muy poca grasa para iniciar el día con energía.',
            precaucion: 'Elige pechuga de pavo natural baja en sodio y sin condimentos ni pimienta para evitar irritación.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d5: {
        kcal: 210, proteinaG: 6, carbohidratosG: 40, grasaG: 3, fibraG: 5.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La avena bien cocida aporta betaglucanos (fibra soluble) y el plátano maduro suma potasio de fácil asimilación.',
            precaucion: 'Usa plátano bien maduro (sin partes verdes) y cuece la avena hasta que quede muy suave para evitar gases.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d6: {
        kcal: 190, proteinaG: 19, carbohidratosG: 19, grasaG: 4, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Alta en proteína y muy baja en grasa gracias a las claras y el pavo; el chayote cocido hidrata sin inflamar.',
            precaucion: 'Asegúrate de pelar bien el chayote y cocinarlo hasta que esté muy tierno para evitar molestias.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d7: {
        kcal: 260, proteinaG: 12, carbohidratosG: 40, grasaG: 6, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El requesón deslactosado aporta proteína y calcio; la pera al vapor pelada da energía suave y pectina.',
            precaucion: 'Si tienes diarrea activa o sensibilidad a lácteos, opta por una alternativa sin lácteos por unos días.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d8: {
        kcal: 280, proteinaG: 28, carbohidratosG: 30, grasaG: 5, fibraG: 3.8, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Excelente aporte de proteína magra del pollo para apoyar la recuperación muscular y de la mucosa.',
            precaucion: 'Si la tortilla de maíz te genera pesadez o gases en un brote fuerte, reduce a 1 tortilla o cambia por pan tostado.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d9: {
        kcal: 290, proteinaG: 16, carbohidratosG: 30, grasaG: 12, fibraG: 3.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'La tortilla nixtamalizada y el queso panela aportan calcio y proteína; la flor de calabaza es tierna y ligera.',
            precaucion: 'Retira los tallos fibrosos de la flor y evita el panela si hoy presentas diarrea o gases con lácteos.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    d10: {
        kcal: 190, proteinaG: 9, carbohidratosG: 27, grasaG: 5, fibraG: 2.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Aporta energía suave y proteína del huevo en una textura esponjosa que suele caer muy bien por la mañana.',
            precaucion: 'Cocínalo en sartén antiadherente sin mantequilla ni jarabes azucarados para no irritar el estómago.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    d11: {
        kcal: 270, proteinaG: 8, carbohidratosG: 53, grasaG: 3, fibraG: 6.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La avena molida forma una papilla muy suave rica en fibra soluble y energía sostenida con potasio del plátano.',
            precaucion: 'Por ser rica en carbohidratos, mastica despacio y evita si notas que la avena te produce distensión hoy.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    d12: {
        kcal: 300, proteinaG: 17, carbohidratosG: 31, grasaG: 12, fibraG: 2.2, fibraTipo: 'soluble',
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
        kcal: 80, proteinaG: 0, carbohidratosG: 21, grasaG: 0, fibraG: 2.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La manzana pelada y cocida concentra pectina, fibra soluble que ayuda a dar firmeza a las evacuaciones.',
            precaucion: 'Pélala siempre antes de cocerla y no agregues azúcar extra, pues el exceso de azúcar puede acelerar el tránsito.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_2: {
        kcal: 150, proteinaG: 3, carbohidratosG: 30, grasaG: 2, fibraG: 0.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La gelatina hidrata suavemente y las galletas María dan energía rápida con mínimo residuo intestinal.',
            precaucion: 'Evita gelatinas muy azucaradas o con edulcorantes tipo sorbitol si te provocan gases o diarrea.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_3: {
        kcal: 160, proteinaG: 10, carbohidratosG: 15, grasaG: 7, fibraG: 0.7, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Suma proteína y calcio a media mañana para acercarte a tu meta diaria sin sentir pesadez.',
            precaucion: 'Si hoy tienes diarrea o cólicos tras lácteos, cámbiala por una colación sin queso.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_4: {
        kcal: 60, proteinaG: 1, carbohidratosG: 13, grasaG: 0, fibraG: 3.6, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La zanahoria bien cocida aporta betacarotenos y fibra soluble suave, tradicionalmente bien tolerada en brotes.',
            precaucion: 'Cuécela hasta que se parta fácil con tenedor; cruda o al dente puede irritar el colon.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_5: {
        kcal: 130, proteinaG: 2, carbohidratosG: 28, grasaG: 2, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El plátano maduro repone potasio y magnesio de forma muy suave; las galletas aportan energía fácil de digerir.',
            precaucion: 'Evita plátanos verdes, ya que su almidón resistente puede fermentar y generar gases.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_6: {
        kcal: 100, proteinaG: 1, carbohidratosG: 25, grasaG: 0, fibraG: 3.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La pera pelada al vapor es hidratante y rica en pectina suave, ideal para calmar el apetito entre comidas.',
            precaucion: 'La pera contiene fructosa y sorbitol; si hoy tienes muchos gases o diarrea, prefiere manzana cocida.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    c1_7: {
        kcal: 50, proteinaG: 0, carbohidratosG: 12, grasaG: 0, fibraG: 0.1, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Bebida tibia y astringente sin grasa ni fibra insoluble, muy reconfortante en días de cólico o diarrea.',
            precaucion: 'Si agregas miel o azúcar, usa máximo media cucharadita para no estimular evacuaciones líquidas.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_8: {
        kcal: 30, proteinaG: 1, carbohidratosG: 7, grasaG: 0, fibraG: 2.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Muy ligero, hidratante y de fácil digestión; ideal cuando buscas algo tibio sin sensación de llenura.',
            precaucion: 'Aporta pocas calorías y proteína; si necesitas recuperar peso, acompáñalo o elige una colación más nutritiva.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_9: {
        kcal: 140, proteinaG: 3, carbohidratosG: 22, grasaG: 4, fibraG: 2.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La avena aporta fibra soluble suave y el té de manzanilla tibio ayuda a relajar la digestión.',
            precaucion: 'Revisa que no tengan semillas, pasas, nueces ni exceso de azúcar, ya que pueden irritar en brote.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_10: {
        kcal: 110, proteinaG: 1, carbohidratosG: 26, grasaG: 0, fibraG: 3.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El camote y la manzana cocidos suman fibra soluble, potasio y betacarotenos en una textura muy suave.',
            precaucion: 'Pela ambos ingredientes y sírvela tibia (no muy caliente) para evitar molestias gástricas.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c1_11: {
        kcal: 160, proteinaG: 9, carbohidratosG: 15, grasaG: 7, fibraG: 1.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Aporta proteína y calcio en una porción pequeña que sacia sin resultar pesada.',
            precaucion: 'Evítala en días de diarrea por el queso, o si la tortilla de maíz te genera gases.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c1_12: {
        kcal: 120, proteinaG: 3, carbohidratosG: 27, grasaG: 1, fibraG: 2.0, fibraTipo: 'soluble',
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
        kcal: 380, proteinaG: 43, carbohidratosG: 43, grasaG: 4, fibraG: 2.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Platillo estrella en recuperación: aporta mucha proteína magra, hidratación en caldo y arroz astringente.',
            precaucion: 'Desgrasa bien el caldo y cocina sin ajo ni cebolla para prevenir gases y acidez.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m2: {
        kcal: 310, proteinaG: 34, carbohidratosG: 34, grasaG: 4, fibraG: 3.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El pescado blanco es una de las proteínas de digestión más rápida; la papa y zanahoria aportan energía suave.',
            precaucion: 'Prepara el puré solo con agua o caldo claro (sin mantequilla ni leche entera) para evitar pesadez.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m3: {
        kcal: 420, proteinaG: 43, carbohidratosG: 46, grasaG: 6, fibraG: 2.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Alta en proteína magra del pollo con carbohidratos refinados suaves en caldo tibio que reconforta el abdomen.',
            precaucion: 'Prepara la sopa sin jitomate ni refrito de aceite; usa solo 2 gotas de oliva para la pechuga.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m4: {
        kcal: 450, proteinaG: 42, carbohidratosG: 54, grasaG: 6, fibraG: 2.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Comida completa con excelente proteína y arroz blanco bien cocido, ideal para dar firmeza y energía.',
            precaucion: 'Mantén el aceite de oliva en media cucharadita y retira las semillas de la calabacita si hay gases.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m5: {
        kcal: 380, proteinaG: 36, carbohidratosG: 46, grasaG: 6, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El pescado blanco cuida la digestión mientras la pasta blanca bien cocida aporta energía sin raspar la mucosa.',
            precaucion: 'Cuece bien la pasta (suave, no al dente) y evita salsas de jitomate o crema.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m6: {
        kcal: 270, proteinaG: 33, carbohidratosG: 18, grasaG: 7, fibraG: 2.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La carne molida magra de pavo en caldo claro ofrece proteína tierna, fácil de masticar y rica en zinc.',
            precaucion: 'Pide carne molida de pechuga sin piel ni grasa añadida y omite especias irritantes.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m7: {
        kcal: 330, proteinaG: 40, carbohidratosG: 33, grasaG: 4, fibraG: 4.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina alta proteína del pollo con camote pelado rico en potasio y fibra soluble muy gentil.',
            precaucion: 'No dores de más la pechuga; cocinarla tapada con un chorrito de agua la mantiene jugosa y ligera.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m8: {
        kcal: 360, proteinaG: 29, carbohidratosG: 51, grasaG: 4, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El atún en agua aporta proteína magra y vitamina B12; el arroz caldoso hidrata y calma el tránsito.',
            precaucion: 'Escurre muy bien el atún y evita versiones en aceite o con vegetales enlatados.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m9: {
        kcal: 410, proteinaG: 39, carbohidratosG: 50, grasaG: 5, fibraG: 5.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Plato muy completo con pollo deshebrado alto en proteína, papa suave y calcio de la tortilla de maíz.',
            precaucion: 'Calienta las tortillas sin aceite; si notas inflamación con maíz en brote, sustituye por arroz blanco.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m10: {
        kcal: 230, proteinaG: 32, carbohidratosG: 17, grasaG: 3, fibraG: 2.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cocción al vapor en su propio jugo: cero grasa añadida, proteína muy ligera y verduras tiernas.',
            precaucion: 'Corta la papa en láminas finas para que quede completamente blanda; si necesitas más energía, suma arroz.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m11: {
        kcal: 390, proteinaG: 34, carbohidratosG: 46, grasaG: 6, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Buena dosis de proteína del atún con carbohidratos suaves de papa y pan tostado, fácil de preparar.',
            precaucion: 'Usa máximo 1 cucharadita de mayonesa ligera; en días de diarrea o náuseas, cámbiala por un chorrito de caldo.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['nauseas']
        }
    },
    m12: {
        kcal: 420, proteinaG: 39, carbohidratosG: 32, grasaG: 14, fibraG: 3.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Combina pollo y panela para un gran aporte de proteína y calcio, con flor de calabaza muy suave.',
            precaucion: 'Por el queso panela y la tortilla, resérvala para días sin diarrea o cambia a tacos sin queso si estás en brote.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    m13: {
        kcal: 310, proteinaG: 33, carbohidratosG: 35, grasaG: 3, fibraG: 4.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Pescado blanco de absorción rápida sobre papilla dulce de camote, rica en potasio y muy fácil de digerir.',
            precaucion: 'Asegúrate de pelar por completo el camote y retirar las semillas de la calabacita.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m14: {
        kcal: 340, proteinaG: 32, carbohidratosG: 44, grasaG: 4, fibraG: 2.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Sopa tibia que hidrata y aporta buena proteína del pollo junto a verduras suaves sin irritantes.',
            precaucion: 'Usa caldo claro sin jitomate ni grasa flotante para evitar acidez o reflujo.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    m15: {
        kcal: 420, proteinaG: 35, carbohidratosG: 56, grasaG: 5, fibraG: 3.8, fibraTipo: 'mixta',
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
        kcal: 90, proteinaG: 2, carbohidratosG: 15, grasaG: 2, fibraG: 0.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Alivia la sensación de vacío estomacal y náuseas leves; el té de manzanilla relaja el abdomen.',
            precaucion: 'Elige galletas sencillas sin mantequilla ni exceso de sal, especialmente si cuidas tu presión.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_2: {
        kcal: 80, proteinaG: 0, carbohidratosG: 21, grasaG: 0, fibraG: 2.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La manzana asada sin cáscara libera pectina que ayuda a proteger la mucosa y calmar antojos dulces.',
            precaucion: 'No agregues azúcar ni mantequilla al hornearla; un toque de canela basta para darle sabor.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_3: {
        kcal: 150, proteinaG: 6, carbohidratosG: 25, grasaG: 3, fibraG: 0.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Aporta probióticos suaves, calcio y un toque de proteína para llegar sin hambre excesiva a la cena.',
            precaucion: 'Pausa el yogur en días con diarrea activa y verifica que sea natural sin azúcar añadida.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    c2_4: {
        kcal: 100, proteinaG: 2, carbohidratosG: 22, grasaG: 0, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'La papa pelada en puré con agua es muy suave, sin grasa y aporta potasio y energía tranquila.',
            precaucion: 'Sírvelo tibio y sin mantequilla ni leche; comerlo muy caliente puede desencadenar molestias.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_5: {
        kcal: 90, proteinaG: 2, carbohidratosG: 21, grasaG: 0, fibraG: 2.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'El camote tibio aporta fibra soluble, vitamina A y un dulzor natural que reconforta por la tarde.',
            precaucion: 'Pélalo bien antes de cocerlo; la cáscara contiene fibra insoluble que puede irritar.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_6: {
        kcal: 120, proteinaG: 9, carbohidratosG: 14, grasaG: 3, fibraG: 0.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Colación salada con proteína magra que ayuda a alcanzar tu meta diaria y evita llegar con hambre a la cena.',
            precaucion: 'Prefiere pechuga de pavo natural baja en sodio y sin ahumados ni especias.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_7: {
        kcal: 120, proteinaG: 3, carbohidratosG: 27, grasaG: 1, fibraG: 2.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Energía sencilla del pan tostado más potasio del plátano maduro, sin grasa irritante.',
            precaucion: 'Asegúrate de que el plátano esté bien maduro para evitar gases por almidón verde.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_8: {
        kcal: 100, proteinaG: 2, carbohidratosG: 23, grasaG: 0, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Refrescante, hidratante y de muy fácil digestión cuando tienes poco apetito por la tarde.',
            precaucion: 'Si hoy tienes gases o diarrea, sustituye la pera por manzana cocida y evita gelatinas con sorbitol.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases']
        }
    },
    c2_9: {
        kcal: 190, proteinaG: 3, carbohidratosG: 34, grasaG: 4, fibraG: 3.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina fibra soluble de avena y pera cocida para dar saciedad suave con el té tibio.',
            precaucion: 'Evita galletas con nueces o chocolate; si tienes gases hoy, prefiere compota de manzana.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['gases', 'diarrea']
        }
    },
    c2_10: {
        kcal: 160, proteinaG: 4, carbohidratosG: 35, grasaG: 1, fibraG: 3.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Buena energía para la tarde con fibra soluble del camote y almidón suave del pan tostado.',
            precaucion: 'Mastica con calma y acompaña con sorbos de té o agua tibia para facilitar la digestión.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_11: {
        kcal: 80, proteinaG: 2, carbohidratosG: 15, grasaG: 1, fibraG: 2.0, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Opción salada ligera, sin lácteos y con calcio de la tortilla de maíz, ideal para variar en la tarde.',
            precaucion: 'Si el maíz te genera pesadez en días de brote, cámbiala por pan tostado o puré de papa.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    c2_12: {
        kcal: 160, proteinaG: 10, carbohidratosG: 15, grasaG: 7, fibraG: 0.7, fibraTipo: 'soluble',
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
        kcal: 280, proteinaG: 17, carbohidratosG: 30, grasaG: 10, fibraG: 1.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cena equilibrada en proteína (panela y pavo) con pan tostado suave que evita pesadez nocturna.',
            precaucion: 'Si tienes diarrea hoy, quita el panela y agrega otra rebanada de pavo; cena al menos 2 horas antes de acostarte.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    },
    n2: {
        kcal: 300, proteinaG: 27, carbohidratosG: 41, grasaG: 3, fibraG: 1.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cena caldosa, tibia e hidratante con proteína magra y arroz blanco, excelente para descansar sin inflamación.',
            precaucion: 'Mantén el caldo bien desgrasado y evita cenarla justo antes de dormir si sueles tener reflujo.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n3: {
        kcal: 190, proteinaG: 9, carbohidratosG: 26, grasaG: 5, fibraG: 2.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Muy suave para la noche: huevo cocido de fácil absorción, papa sin grasa y calabacita tierna.',
            precaucion: 'Retira las semillas de la calabacita y come despacio para evitar gases al acostarte.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n4: {
        kcal: 200, proteinaG: 6, carbohidratosG: 40, grasaG: 1, fibraG: 3.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Crema sin lácteos ni grasa, rica en fibra soluble y textura aterciopelada que calma el abdomen antes de dormir.',
            precaucion: 'Aporta poca proteína; si te faltó proteína en el día, puedes agregarle un poco de pollo deshebrado.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n5: {
        kcal: 120, proteinaG: 5, carbohidratosG: 23, grasaG: 1, fibraG: 3.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Ultra ligera, hidratante y sin lácteos; ideal para noches en que te sientes inflamada o con poco apetito.',
            precaucion: 'Es baja en calorías y proteína; no la repitas muchos días seguidos si necesitas recuperar peso.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n6: {
        kcal: 230, proteinaG: 11, carbohidratosG: 34, grasaG: 5, fibraG: 1.8, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Reconfortante y tibia, con proteína suave del huevo en hilo y pasta fácil de digerir sin jitomate.',
            precaucion: 'Deja pasar al menos 2 horas antes de recostarte si has tenido reflujo con cenas caldosas.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: ['reflujo']
        }
    },
    n7: {
        kcal: 240, proteinaG: 23, carbohidratosG: 24, grasaG: 5, fibraG: 0.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Proteína de pescado blanco de digestión muy rápida con arroz caldoso suave, ideal para una noche tranquila.',
            precaucion: 'Usa solo media cucharadita de aceite de oliva para mantener la cena ligera.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n8: {
        kcal: 300, proteinaG: 22, carbohidratosG: 49, grasaG: 2, fibraG: 3.0, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Buena proteína magra del atún en agua con carbohidratos suaves que dan saciedad nocturna sin grasa pesada.',
            precaucion: 'Escurre bien el atún y tuesta el pan ligeramente para facilitar la digestión.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n9: {
        kcal: 290, proteinaG: 16, carbohidratosG: 30, grasaG: 12, fibraG: 3.5, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Aporta proteína y calcio en una cena cálida y reconfortante con flor de calabaza muy tierna.',
            precaucion: 'Si tienes diarrea o reflujo por la noche, cambia por una cena sin queso y con menos grasa.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea', 'reflujo']
        }
    },
    n10: {
        kcal: 270, proteinaG: 24, carbohidratosG: 28, grasaG: 6, fibraG: 1.4, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Cena rápida rica en proteína y vitamina B12; el toque mínimo de mayonesa ligera aporta humedad sin irritar.',
            precaucion: 'Limita la mayonesa a 1 cucharadita; si tienes náuseas o reflujo, cámbiala por caldo claro.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['nauseas', 'reflujo']
        }
    },
    n11: {
        kcal: 320, proteinaG: 29, carbohidratosG: 42, grasaG: 4, fibraG: 3.5, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Muy completa para recuperarte: alta en proteína del pollo y textura suave de papa y zanahoria.',
            precaucion: 'Tómala tibia y sin prisa para aprovechar su digestión gentil antes de dormir.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n12: {
        kcal: 190, proteinaG: 9, carbohidratosG: 25, grasaG: 5, fibraG: 3.2, fibraTipo: 'soluble',
        impacto: {
            positivo: 'Combina proteína completa del huevo con camote dulce rico en fibra soluble y potasio.',
            precaucion: 'Pela bien el camote y quita las semillas de la calabacita para evitar gases nocturnos.',
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        }
    },
    n13: {
        kcal: 290, proteinaG: 18, carbohidratosG: 30, grasaG: 11, fibraG: 3.2, fibraTipo: 'mixta',
        impacto: {
            positivo: 'Suma proteína de pavo y panela con calcio de la tortilla en una cena sabrosa y suave.',
            precaucion: 'Evita el queso en días de diarrea y cena con tiempo suficiente antes de acostarte.',
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    }
};

if (typeof window !== 'undefined') {
    window.NUTRICION_RECETAS = NUTRICION_RECETAS;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NUTRICION_RECETAS;
}
