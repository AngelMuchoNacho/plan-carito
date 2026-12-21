/**
 * Plan de Carito — Catálogo Nutricional por Alimento y Motor de Ajuste de Porciones (alimentos.js)
 * Funciones puras (sin acceso al DOM), exporta window.Alimentos y module.exports.
 *
 * APROXIMADO — valores de referencia basados en SMAE (5.ª ed.) y USDA FoodData Central.
 * Coherencia energética Atwater: kcal ≈ 4*P + 4*C + 9*G.
 */

const Alimentos = {
    /**
     * Catálogo nutricional centralizado:
     * - Cubre los 60 IDs de PlanComidas.SHOPPING_LIST + auxiliares culinarios.
     * - `porCantidad` está en gramos (o ml, o 1 unidad cuando es `pza`/`sobre`/`pizca`).
     * - `unidades` convierte cada unidad soportada a la base de `porCantidad`.
     */
    CATALOGO: {
        // =====================================================================
        // PROTEÍNAS SUAVES
        // =====================================================================
        pollo: {
            nombre: 'pechuga de pollo sin piel',
            porCantidad: 100,
            kcal: 145, proteinaG: 27, carbohidratosG: 0, grasaG: 3.6, fibraG: 0,
            unidades: { g: 1, pza: 140 },
            rolDefault: 'proteina',
            pasoDefault: { g: 20, pza: 0.25 }
        },
        carne_pavo: {
            nombre: 'carne molida magra de pavo',
            porCantidad: 100,
            kcal: 150, proteinaG: 24, carbohidratosG: 0, grasaG: 5.5, fibraG: 0,
            unidades: { g: 1 },
            rolDefault: 'proteina',
            pasoDefault: { g: 20 }
        },
        pescado: {
            nombre: 'filete de pescado blanco (tilapia o basa)',
            porCantidad: 100,
            kcal: 112, proteinaG: 22, carbohidratosG: 0, grasaG: 2.5, fibraG: 0,
            unidades: { g: 1, filete: 150, pza: 150 },
            rolDefault: 'proteina',
            pasoDefault: { g: 25, filete: 0.25, pza: 0.25 }
        },
        huevo: {
            nombre: 'huevo blanco',
            porCantidad: 1, // 1 pieza (~50 g)
            kcal: 72, proteinaG: 6.3, carbohidratosG: 0.4, grasaG: 5.0, fibraG: 0,
            unidades: { pza: 1, g: 0.02 },
            rolDefault: 'proteina',
            pasoDefault: { pza: 1, g: 50 }
        },
        jamon_pavo: {
            nombre: 'pechuga de pavo natural baja en sodio',
            porCantidad: 100,
            kcal: 110, proteinaG: 21, carbohidratosG: 2, grasaG: 2, fibraG: 0,
            unidades: { g: 1, rebanada: 25, lamina: 25 },
            rolDefault: 'proteina',
            pasoDefault: { g: 25, rebanada: 1, lamina: 1 }
        },
        atun: {
            nombre: 'atún en agua escurrido',
            porCantidad: 100, // escurrido (1 lata 140 g ≈ 100 g drenado)
            kcal: 116, proteinaG: 25.5, carbohidratosG: 0, grasaG: 1.2, fibraG: 0,
            unidades: { g: 1, lata: 100 },
            rolDefault: 'proteina',
            pasoDefault: { g: 25, lata: 0.25 }
        },
        salmon: {
            nombre: 'filete de salmón',
            porCantidad: 100,
            kcal: 205, proteinaG: 21, carbohidratosG: 0, grasaG: 13, fibraG: 0,
            unidades: { g: 1, filete: 140 },
            rolDefault: 'proteina',
            pasoDefault: { g: 20, filete: 0.25 }
        },
        res_magra: {
            nombre: 'res magra (95/5 o bistec suave)',
            porCantidad: 100,
            kcal: 168, proteinaG: 26, carbohidratosG: 0, grasaG: 6.5, fibraG: 0,
            unidades: { g: 1, pza: 110 },
            rolDefault: 'proteina',
            pasoDefault: { g: 20, pza: 0.25 }
        },
        lentejas: {
            nombre: 'lentejas secas',
            porCantidad: 100,
            kcal: 345, proteinaG: 24, carbohidratosG: 60, grasaG: 1.1, fibraG: 11,
            unidades: { g: 1, taza_crudo: 190, taza_cocido: 65, cda: 12 },
            rolDefault: 'energia',
            pasoDefault: { g: 20, taza_crudo: 0.125, taza_cocido: 0.25, cda: 1 }
        },

        // =====================================================================
        // FRUTAS Y VERDURAS
        // =====================================================================
        flor_calabaza: {
            nombre: 'flor de calabaza limpia',
            porCantidad: 100,
            kcal: 22, proteinaG: 1.6, carbohidratosG: 3.6, grasaG: 0.2, fibraG: 1.2,
            unidades: { g: 1, taza: 40 },
            rolDefault: 'volumen',
            pasoDefault: { g: 20, taza: 0.25 }
        },
        camote: {
            nombre: 'camote pelado',
            porCantidad: 100,
            kcal: 86, proteinaG: 1.6, carbohidratosG: 20, grasaG: 0.1, fibraG: 3.0,
            unidades: { g: 1, pza: 140, taza: 130 },
            rolDefault: 'energia',
            pasoDefault: { g: 40, pza: 0.5, taza: 0.25 }
        },
        manzana: {
            nombre: 'manzana pelada (golden o gala)',
            porCantidad: 100,
            kcal: 52, proteinaG: 0.3, carbohidratosG: 13.8, grasaG: 0.1, fibraG: 1.8,
            unidades: { g: 1, pza: 150, taza: 110 },
            rolDefault: 'volumen',
            pasoDefault: { g: 50, pza: 0.5, taza: 0.25 }
        },
        pera: {
            nombre: 'pera madura pelada',
            porCantidad: 100,
            kcal: 57, proteinaG: 0.4, carbohidratosG: 15, grasaG: 0.1, fibraG: 2.3,
            unidades: { g: 1, pza: 160, taza: 120 },
            rolDefault: 'volumen',
            pasoDefault: { g: 50, pza: 0.5, taza: 0.25 }
        },
        platano: {
            nombre: 'plátano tabasco maduro',
            porCantidad: 100,
            kcal: 90, proteinaG: 1.1, carbohidratosG: 22.8, grasaG: 0.3, fibraG: 2.6,
            unidades: { g: 1, pza: 115, taza: 140 },
            rolDefault: 'energia',
            pasoDefault: { g: 30, pza: 0.5, taza: 0.25 }
        },
        papa: {
            nombre: 'papa blanca pelada',
            porCantidad: 100,
            kcal: 77, proteinaG: 2.0, carbohidratosG: 17.5, grasaG: 0.1, fibraG: 1.8,
            unidades: { g: 1, pza: 135, taza: 140 },
            rolDefault: 'energia',
            pasoDefault: { g: 40, pza: 0.5, taza: 0.25 }
        },
        zanahoria: {
            nombre: 'zanahoria pelada',
            porCantidad: 100,
            kcal: 41, proteinaG: 0.9, carbohidratosG: 9.6, grasaG: 0.2, fibraG: 2.6,
            unidades: { g: 1, pza: 75, taza: 125 },
            rolDefault: 'volumen',
            pasoDefault: { g: 30, pza: 0.5, taza: 0.25 }
        },
        calabacita: {
            nombre: 'calabacita pelada sin semillas',
            porCantidad: 100,
            kcal: 19, proteinaG: 1.2, carbohidratosG: 3.5, grasaG: 0.2, fibraG: 1.0,
            unidades: { g: 1, pza: 120, taza: 110 },
            rolDefault: 'volumen',
            pasoDefault: { g: 30, pza: 0.5, taza: 0.25 }
        },
        chayote: {
            nombre: 'chayote pelado',
            porCantidad: 100,
            kcal: 22, proteinaG: 0.8, carbohidratosG: 4.8, grasaG: 0.1, fibraG: 1.7,
            unidades: { g: 1, pza: 180, taza: 130 },
            rolDefault: 'volumen',
            pasoDefault: { g: 40, pza: 0.5, taza: 0.25 }
        },
        perejil: {
            nombre: 'perejil fresco',
            porCantidad: 100,
            kcal: 40, proteinaG: 3.0, carbohidratosG: 6.3, grasaG: 0.8, fibraG: 3.3,
            unidades: { g: 1, rama: 4, hoja: 1, cda: 4 },
            rolDefault: 'fijo',
            pasoDefault: { rama: 1 }
        },
        aguacate: {
            nombre: 'aguacate Hass maduro',
            porCantidad: 100,
            kcal: 165, proteinaG: 2.0, carbohidratosG: 8.5, grasaG: 15.0, fibraG: 6.7,
            unidades: { g: 1, pza: 150, cda: 15 },
            rolDefault: 'energia',
            pasoDefault: { g: 20, pza: 0.25, cda: 1 }
        },
        espinaca: {
            nombre: 'espinaca baby limpia',
            porCantidad: 100,
            kcal: 27, proteinaG: 2.9, carbohidratosG: 3.6, grasaG: 0.4, fibraG: 2.2,
            unidades: { g: 1, taza: 30 },
            rolDefault: 'volumen',
            pasoDefault: { g: 15, taza: 0.5 }
        },
        jitomate: {
            nombre: 'jitomate saladet pelado sin semillas',
            porCantidad: 100,
            kcal: 19, proteinaG: 0.9, carbohidratosG: 4.0, grasaG: 0.2, fibraG: 1.0,
            unidades: { g: 1, pza: 95, taza: 150 },
            rolDefault: 'volumen',
            pasoDefault: { g: 40, pza: 0.5, taza: 0.25 }
        },
        champinones: {
            nombre: 'champiñones frescos rebanados',
            porCantidad: 100,
            kcal: 26, proteinaG: 3.1, carbohidratosG: 3.3, grasaG: 0.3, fibraG: 1.0,
            unidades: { g: 1, taza: 70 },
            rolDefault: 'volumen',
            pasoDefault: { g: 25, taza: 0.25 }
        },
        ejotes: {
            nombre: 'ejotes tiernos',
            porCantidad: 100,
            kcal: 34, proteinaG: 1.8, carbohidratosG: 7.0, grasaG: 0.2, fibraG: 2.7,
            unidades: { g: 1, taza: 100 },
            rolDefault: 'volumen',
            pasoDefault: { g: 25, taza: 0.25 }
        },
        nopales: {
            nombre: 'nopalitos tiernos',
            porCantidad: 100,
            kcal: 18, proteinaG: 1.3, carbohidratosG: 3.5, grasaG: 0.1, fibraG: 2.2,
            unidades: { g: 1, taza: 95 },
            rolDefault: 'volumen',
            pasoDefault: { g: 25, taza: 0.25 }
        },
        papaya: {
            nombre: 'papaya madura en cubos',
            porCantidad: 100,
            kcal: 43, proteinaG: 0.5, carbohidratosG: 10.8, grasaG: 0.2, fibraG: 1.7,
            unidades: { g: 1, taza: 145 },
            rolDefault: 'volumen',
            pasoDefault: { g: 40, taza: 0.25 }
        },
        melon: {
            nombre: 'melón chino maduro',
            porCantidad: 100,
            kcal: 36, proteinaG: 0.8, carbohidratosG: 8.5, grasaG: 0.2, fibraG: 0.9,
            unidades: { g: 1, taza: 155 },
            rolDefault: 'volumen',
            pasoDefault: { g: 40, taza: 0.25 }
        },
        fresas: {
            nombre: 'fresas maduras',
            porCantidad: 100,
            kcal: 33, proteinaG: 0.7, carbohidratosG: 7.7, grasaG: 0.3, fibraG: 2.0,
            unidades: { g: 1, pza: 18, taza: 150 },
            rolDefault: 'volumen',
            pasoDefault: { g: 30, pza: 2, taza: 0.25 }
        },
        cilantro: {
            nombre: 'cilantro fresco',
            porCantidad: 100,
            kcal: 25, proteinaG: 2.1, carbohidratosG: 3.7, grasaG: 0.5, fibraG: 2.8,
            unidades: { g: 1, cda: 4, rama: 4, pizca: 1, hoja: 1 },
            rolDefault: 'fijo',
            pasoDefault: { cda: 1 }
        },
        moras_azules: {
            nombre: 'moras azules / arándanos frescos',
            porCantidad: 100,
            kcal: 57, proteinaG: 0.7, carbohidratosG: 14.5, grasaG: 0.3, fibraG: 2.4,
            unidades: { g: 1, taza: 145 },
            rolDefault: 'volumen',
            pasoDefault: { g: 25, taza: 0.25 }
        },
        betabel: {
            nombre: 'betabel cocido pelado',
            porCantidad: 100,
            kcal: 44, proteinaG: 1.7, carbohidratosG: 10.0, grasaG: 0.2, fibraG: 2.0,
            unidades: { g: 1, taza: 170, pza: 120 },
            rolDefault: 'volumen',
            pasoDefault: { g: 30, taza: 0.25 }
        },
        setas: {
            nombre: 'setas frescas (bien cocidas)',
            porCantidad: 100,
            kcal: 33, proteinaG: 3.3, carbohidratosG: 6.1, grasaG: 0.4, fibraG: 2.3,
            unidades: { g: 1, taza: 85 },
            rolDefault: 'volumen',
            pasoDefault: { g: 25, taza: 0.25 }
        },
        uvas: {
            nombre: 'uvas sin semilla',
            porCantidad: 100,
            kcal: 69, proteinaG: 0.7, carbohidratosG: 18.1, grasaG: 0.2, fibraG: 0.9,
            unidades: { g: 1, pza: 5 },
            rolDefault: 'volumen',
            pasoDefault: { pza: 3, g: 15 }
        },

        // =====================================================================
        // CEREALES Y CARBOHIDRATOS
        // =====================================================================
        tortilla: {
            nombre: 'tortilla de maíz',
            porCantidad: 30, // 1 pieza
            kcal: 65, proteinaG: 1.6, carbohidratosG: 13.8, grasaG: 0.7, fibraG: 1.5,
            unidades: { pza: 30, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { pza: 1, g: 30 }
        },
        pan_blanco: {
            nombre: 'pan blanco de caja',
            porCantidad: 28, // 1 rebanada estándar
            kcal: 72, proteinaG: 2.3, carbohidratosG: 13.8, grasaG: 0.9, fibraG: 0.7,
            unidades: { rebanada: 28, pza: 28, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { rebanada: 1, pza: 1, g: 28 }
        },
        galletas_avena: {
            nombre: 'galletas de avena sencillas',
            porCantidad: 15, // 1 galleta (~15 g)
            kcal: 65, proteinaG: 1.1, carbohidratosG: 10.5, grasaG: 2.1, fibraG: 0.9,
            unidades: { pza: 15, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { pza: 1, g: 15 }
        },
        avena: {
            nombre: 'avena en hojuelas o harina',
            porCantidad: 100,
            kcal: 380, proteinaG: 13.5, carbohidratosG: 67, grasaG: 6.5, fibraG: 10.0,
            unidades: { g: 1, taza: 85, cda: 10 },
            rolDefault: 'energia',
            pasoDefault: { g: 20, taza: 0.25, cda: 1 }
        },
        arroz: {
            nombre: 'arroz blanco',
            porCantidad: 100, // g en seco
            kcal: 360, proteinaG: 7.0, carbohidratosG: 80.0, grasaG: 0.7, fibraG: 1.2,
            unidades: { g: 1, taza_crudo: 185, taza_cocido: 60, cda: 10 },
            rolDefault: 'energia',
            pasoDefault: { g: 20, taza_crudo: 0.25, taza_cocido: 0.25, cda: 1 }
        },
        pasta: {
            nombre: 'pasta blanca (fideo, codito o espagueti)',
            porCantidad: 100, // g en seco
            kcal: 365, proteinaG: 12.5, carbohidratosG: 74.0, grasaG: 1.5, fibraG: 2.5,
            unidades: { g: 1, paq: 200, taza_crudo: 110, taza_cocido: 55 },
            rolDefault: 'energia',
            pasoDefault: { g: 25, paq: 0.1667, taza_crudo: 0.25, taza_cocido: 0.25 }
        },
        maicena: {
            nombre: 'fécula de maíz (maicena)',
            porCantidad: 100,
            kcal: 380, proteinaG: 0.3, carbohidratosG: 91.0, grasaG: 0.1, fibraG: 0.9,
            unidades: { g: 1, cda: 9, cdita: 3 },
            rolDefault: 'energia',
            pasoDefault: { g: 9, cda: 1, cdita: 1 }
        },
        galletas_saladas: {
            nombre: 'galletas saladas sencillas',
            porCantidad: 100,
            kcal: 420, proteinaG: 9.0, carbohidratosG: 72.0, grasaG: 10.5, fibraG: 2.5,
            unidades: { g: 1, paquetito: 22, pza: 4.5 },
            rolDefault: 'energia',
            pasoDefault: { g: 15, paquetito: 0.5, pza: 2 }
        },
        galletas_maria: {
            nombre: 'galletas tipo María',
            porCantidad: 5, // 1 galleta (~5 g)
            kcal: 21, proteinaG: 0.4, carbohidratosG: 3.9, grasaG: 0.5, fibraG: 0.1,
            unidades: { pza: 5, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { pza: 2, g: 10 }
        },
        pan_integral: {
            nombre: 'pan integral suave',
            porCantidad: 30, // 1 rebanada
            kcal: 75, proteinaG: 3.0, carbohidratosG: 13.5, grasaG: 1.1, fibraG: 2.0,
            unidades: { rebanada: 30, pza: 30, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { rebanada: 1, pza: 1, g: 30 }
        },
        tostadas_horneadas: {
            nombre: 'tostada de maíz horneada',
            porCantidad: 14, // 1 tostada (~14 g)
            kcal: 54, proteinaG: 1.2, carbohidratosG: 11.2, grasaG: 0.5, fibraG: 1.2,
            unidades: { pza: 14, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { pza: 1, g: 14 }
        },
        tortilla_harina_integral: {
            nombre: 'tortilla de harina integral suave',
            porCantidad: 45, // 1 pieza mediana
            kcal: 130, proteinaG: 3.8, carbohidratosG: 22.5, grasaG: 2.8, fibraG: 2.5,
            unidades: { pza: 45, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { pza: 1, g: 45 }
        },

        // =====================================================================
        // LÁCTEOS LIGEROS (OPCIONAL) Y BEBIDAS VEGETALES
        // =====================================================================
        panela: {
            nombre: 'queso panela deslactosado o bajo en grasa',
            porCantidad: 100,
            kcal: 255, proteinaG: 18.5, carbohidratosG: 2.5, grasaG: 19.0, fibraG: 0,
            unidades: { g: 1, rebanada: 25, lamina: 20 },
            rolDefault: 'proteina',
            pasoDefault: { g: 20, rebanada: 1, lamina: 1 }
        },
        requeson: {
            nombre: 'requesón o queso cottage deslactosado',
            porCantidad: 100,
            kcal: 110, proteinaG: 13.0, carbohidratosG: 3.5, grasaG: 4.8, fibraG: 0,
            unidades: { g: 1, cda: 15, taza: 225 },
            rolDefault: 'proteina',
            pasoDefault: { g: 20, cda: 1, taza: 0.25 }
        },
        yogur: {
            nombre: 'yogur natural deslactosado sin azúcar',
            porCantidad: 100,
            kcal: 62, proteinaG: 4.5, carbohidratosG: 6.5, grasaG: 2.0, fibraG: 0,
            unidades: { g: 1, ml: 1, taza: 240, cda: 15 },
            rolDefault: 'proteina',
            pasoDefault: { g: 40, ml: 40, taza: 0.25, cda: 2 }
        },
        queso_oaxaca: {
            nombre: 'queso Oaxaca reducido en grasa',
            porCantidad: 100,
            kcal: 255, proteinaG: 22.0, carbohidratosG: 2.0, grasaG: 17.5, fibraG: 0,
            unidades: { g: 1 },
            rolDefault: 'proteina',
            pasoDefault: { g: 15 }
        },
        bebida_avena: {
            nombre: 'bebida de avena sin azúcar',
            porCantidad: 100,
            kcal: 42, proteinaG: 1.0, carbohidratosG: 7.0, grasaG: 1.1, fibraG: 0.6,
            unidades: { ml: 1, g: 1, taza: 240 },
            rolDefault: 'energia',
            pasoDefault: { ml: 60, g: 60, taza: 0.25 }
        },
        queso_cottage: {
            nombre: 'queso cottage bajo en grasa (deslactosado si lo encuentras)',
            porCantidad: 100,
            kcal: 84, proteinaG: 11.0, carbohidratosG: 4.8, grasaG: 2.3, fibraG: 0,
            unidades: { g: 1, cda: 15, taza: 225 },
            rolDefault: 'proteina',
            pasoDefault: { g: 15, cda: 1, taza: 0.25 }
        },

        // =====================================================================
        // SEMILLAS Y GRASAS BUENAS
        // =====================================================================
        nuez: {
            nombre: 'nuez de Castilla (mitades)',
            porCantidad: 100,
            kcal: 654, proteinaG: 15.2, carbohidratosG: 13.7, grasaG: 65.2, fibraG: 6.7,
            unidades: { g: 1, mitad: 2.5, cda: 7 },
            rolDefault: 'energia',
            pasoDefault: { mitad: 2, g: 5 }
        },
        almendra: {
            nombre: 'almendras naturales',
            porCantidad: 100,
            kcal: 579, proteinaG: 21.2, carbohidratosG: 21.6, grasaG: 49.9, fibraG: 12.5,
            unidades: { g: 1, pza: 1.2, cda: 9 },
            rolDefault: 'energia',
            pasoDefault: { pza: 2, g: 5 }
        },

        // =====================================================================
        // LÍQUIDOS, ADEREZOS Y EXTRAS
        // =====================================================================
        mayonesa: {
            nombre: 'mayonesa ligera o con aceite de oliva',
            porCantidad: 100,
            kcal: 360, proteinaG: 0.8, carbohidratosG: 5.0, grasaG: 37.5, fibraG: 0,
            unidades: { g: 1, cda: 14, cdita: 5 },
            rolDefault: 'energia',
            pasoDefault: { g: 5, cda: 0.5, cdita: 1 }
        },
        te_manzanilla: {
            nombre: 'té de manzanilla',
            porCantidad: 1,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { sobre: 1, taza: 1 },
            rolDefault: 'fijo',
            pasoDefault: { sobre: 1 }
        },
        te_hierbabuena: {
            nombre: 'té de hierbabuena',
            porCantidad: 1,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { sobre: 1, taza: 1 },
            rolDefault: 'fijo',
            pasoDefault: { sobre: 1 }
        },
        te_tila: {
            nombre: 'té de tila o toronjil',
            porCantidad: 1,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { sobre: 1, taza: 1 },
            rolDefault: 'fijo',
            pasoDefault: { sobre: 1 }
        },
        canela: {
            nombre: 'canela',
            porCantidad: 1,
            kcal: 2, proteinaG: 0, carbohidratosG: 0.5, grasaG: 0, fibraG: 0.3,
            unidades: { pza: 1, pizca: 1, cdita: 1 },
            rolDefault: 'fijo',
            pasoDefault: { pza: 1, pizca: 1 }
        },
        suero: {
            nombre: 'suero oral',
            porCantidad: 250,
            kcal: 25, proteinaG: 0, carbohidratosG: 6.0, grasaG: 0, fibraG: 0,
            unidades: { ml: 1, taza: 250, pza: 250 },
            rolDefault: 'fijo',
            pasoDefault: { taza: 1 }
        },
        gelatina: {
            nombre: 'gelatina de agua preparada',
            porCantidad: 125, // ½ taza (1 porción)
            kcal: 70, proteinaG: 1.5, carbohidratosG: 16.0, grasaG: 0, fibraG: 0,
            unidades: { porcion: 125, taza: 250, g: 1 },
            rolDefault: 'energia',
            pasoDefault: { porcion: 0.5, taza: 0.25, g: 60 }
        },
        gelatina_sin_azucar: {
            nombre: 'gelatina de agua sin azúcar',
            porCantidad: 125, // ½ taza (1 porción)
            kcal: 10, proteinaG: 1.2, carbohidratosG: 1.0, grasaG: 0, fibraG: 0,
            unidades: { porcion: 125, taza: 250, g: 1 },
            rolDefault: 'fijo',
            pasoDefault: { porcion: 0.5 }
        },
        aceite_oliva: {
            nombre: 'aceite de oliva',
            porCantidad: 100,
            kcal: 884, proteinaG: 0, carbohidratosG: 0, grasaG: 100, fibraG: 0,
            unidades: { ml: 0.92, g: 1, cda: 13.5, cdita: 4.5, gota: 0.15 },
            rolDefault: 'energia',
            pasoDefault: { cdita: 0.5, cda: 0.5, ml: 2.5, gota: 2 }
        },
        crema_cacahuate: {
            nombre: 'crema de cacahuate natural lisa',
            porCantidad: 100,
            kcal: 590, proteinaG: 25.0, carbohidratosG: 20.0, grasaG: 48.0, fibraG: 6.0,
            unidades: { g: 1, cda: 16, cdita: 5.5 },
            rolDefault: 'energia',
            pasoDefault: { cdita: 1, cda: 0.5, g: 5 }
        },
        miel: {
            nombre: 'miel de abeja natural',
            porCantidad: 100,
            kcal: 304, proteinaG: 0.3, carbohidratosG: 82.0, grasaG: 0, fibraG: 0,
            unidades: { g: 1, cda: 21, cdita: 7 },
            rolDefault: 'energia',
            pasoDefault: { cdita: 0.5, cda: 0.5, g: 5 }
        },
        limon: {
            nombre: 'jugo de limón suave',
            porCantidad: 100,
            kcal: 28, proteinaG: 0.4, carbohidratosG: 6.9, grasaG: 0.2, fibraG: 0.3,
            unidades: { ml: 1, cdita: 5, gota: 0.15, pza: 30 },
            rolDefault: 'fijo',
            pasoDefault: { cdita: 0.5 }
        },
        polvo_hornear: {
            nombre: 'polvo para hornear',
            porCantidad: 1,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { cdita: 1, pizca: 1 },
            rolDefault: 'fijo',
            pasoDefault: { cdita: 0.5 }
        },
        miel_maple: {
            nombre: 'miel de maple pura',
            porCantidad: 100,
            kcal: 260, proteinaG: 0, carbohidratosG: 67.0, grasaG: 0, fibraG: 0,
            unidades: { g: 1, ml: 1.3, cda: 20, cdita: 6.7 },
            rolDefault: 'energia',
            pasoDefault: { cdita: 0.5, cda: 0.5, g: 5 }
        },

        // =====================================================================
        // AUXILIARES CULINARIOS (no forman parte de SHOPPING_LIST)
        // =====================================================================
        clara_huevo: {
            nombre: 'clara de huevo',
            porCantidad: 1, // 1 clara (~33 g)
            kcal: 17, proteinaG: 3.6, carbohidratosG: 0.2, grasaG: 0.1, fibraG: 0,
            unidades: { pza: 1, g: 0.03 },
            rolDefault: 'proteina',
            pasoDefault: { pza: 1 }
        },
        caldo_pollo: {
            nombre: 'caldo de pollo desgrasado',
            porCantidad: 240, // 1 taza
            kcal: 15, proteinaG: 1.8, carbohidratosG: 0.8, grasaG: 0.5, fibraG: 0,
            unidades: { taza: 240, ml: 1, cda: 15 },
            rolDefault: 'fijo',
            pasoDefault: { taza: 0.5 }
        },
        agua: {
            nombre: 'agua natural',
            porCantidad: 240,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { taza: 240, ml: 1, cda: 15, cdita: 5 },
            rolDefault: 'fijo',
            pasoDefault: { taza: 0.5 }
        },
        sal: {
            nombre: 'sal',
            porCantidad: 1,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { pizca: 1, cdita: 1, g: 1 },
            rolDefault: 'fijo',
            pasoDefault: { pizca: 1 }
        },
        vainilla: {
            nombre: 'esencia de vainilla',
            porCantidad: 1,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { cdita: 1, gota: 1 },
            rolDefault: 'fijo',
            pasoDefault: { cdita: 0.5 }
        },
        azucar: {
            nombre: 'azúcar o miel',
            porCantidad: 100,
            kcal: 387, proteinaG: 0, carbohidratosG: 100, grasaG: 0, fibraG: 0,
            unidades: { g: 1, cdita: 4, cda: 12 },
            rolDefault: 'fijo',
            pasoDefault: { cdita: 0.5 }
        },
        papel_aluminio: {
            nombre: 'papel aluminio',
            porCantidad: 1,
            kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0,
            unidades: { cuadro: 1, pza: 1 },
            rolDefault: 'fijo',
            pasoDefault: { cuadro: 1 }
        }
    },

    /**
     * Refuerzos energéticos suaves de 1 toque (añaden densidad calórica sin volumen excesivo)
     */
    BOOSTERS: [
        {
            id: 'boost_aceite',
            label: '+1 cdita aceite de oliva',
            desc: 'Agrégala en comida o cena para sumar energía sin volumen.',
            icon: '🫒',
            kcal: 40, proteinaG: 0, carbohidratosG: 0, grasaG: 4.5, fibraG: 0,
            stage: 'blanda',
            hasDairy: false,
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_pan_tostado',
            label: '+1 pan blanco tostado',
            desc: 'Acompaña tu desayuno o cena con una rebanada tostada extra.',
            icon: '🍞',
            kcal: 70, proteinaG: 2, carbohidratosG: 14, grasaG: 1, fibraG: 0.7,
            stage: 'blanda',
            hasDairy: false,
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_tortilla',
            label: '+1 tortilla de maíz tibia',
            desc: 'Fácil de sumar en comida o cena para elevar carbohidratos suaves.',
            icon: '🫓',
            kcal: 65, proteinaG: 2, carbohidratosG: 14, grasaG: 1, fibraG: 1.5,
            stage: 'blanda',
            hasDairy: false,
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_platano',
            label: '+½ plátano maduro',
            desc: 'Potasio y energía suave entre comidas o en el desayuno.',
            icon: '🍌',
            kcal: 55, proteinaG: 1, carbohidratosG: 13, grasaG: 0, fibraG: 1.5,
            stage: 'blanda',
            hasDairy: false,
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_avena',
            label: '+¼ taza de avena cocida',
            desc: 'Suma fibra soluble calmante y energía sostenida.',
            icon: '🥣',
            kcal: 80, proteinaG: 3, carbohidratosG: 14, grasaG: 1.5, fibraG: 2.1,
            stage: 'blanda',
            hasDairy: false,
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: ['gases']
        },
        {
            id: 'boost_panela',
            label: '+40 g queso panela deslactosado',
            desc: 'Refuerzo práctico de proteína y energía para cualquier comida.',
            icon: '🧀',
            kcal: 105, proteinaG: 7, carbohidratosG: 1, grasaG: 8, fibraG: 0,
            stage: 'blanda',
            hasDairy: true,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        },
        {
            id: 'boost_yogur',
            label: '+½ taza yogur deslactosado',
            desc: 'Probióticos suaves con proteína ligera (sin azúcar).',
            icon: '🥛',
            kcal: 75, proteinaG: 5, carbohidratosG: 8, grasaG: 2.5, fibraG: 0,
            stage: 'blanda',
            hasDairy: true,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        },
        {
            id: 'boost_aguacate',
            label: '+¼ de aguacate Hass',
            desc: 'Grasas monoinsaturadas suaves con alto aporte energético en poco volumen.',
            icon: '🥑',
            kcal: 80, proteinaG: 1, carbohidratosG: 4, grasaG: 7.5, fibraG: 2.5,
            stage: 'transicion',
            hasDairy: false,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_cacahuate',
            label: '+1 cda crema de cacahuate lisa',
            desc: 'Excelente densidad calórica (+95 kcal) y proteína en una sola cucharada.',
            icon: '🥜',
            kcal: 95, proteinaG: 4, carbohidratosG: 3, grasaG: 8, fibraG: 1.0,
            stage: 'transicion',
            hasDairy: false,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_bebida_avena',
            label: '1 taza bebida de avena sin azúcar',
            desc: 'Sustituye agua en tu avena o tómala tibia entre comidas.',
            icon: '🌾',
            kcal: 100, proteinaG: 2, carbohidratosG: 17, grasaG: 2.5, fibraG: 1.4,
            stage: 'transicion',
            hasDairy: false,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_miel',
            label: '+1 cdita de miel natural',
            desc: 'Toque dulce suave y energía rápida en té, fruta o hot cakes.',
            icon: '🍯',
            kcal: 25, proteinaG: 0, carbohidratosG: 6, grasaG: 0, fibraG: 0,
            stage: 'transicion',
            hasDairy: false,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: [],
            evitarDiabetes: true,
            evitarSop: true
        },
        {
            id: 'boost_claras',
            label: '+2 claras cocidas',
            desc: 'Proteína magra casi pura (+7 g) con solo 34 kcal, ideal para recomposición.',
            icon: '🥚',
            kcal: 34, proteinaG: 7.2, carbohidratosG: 0.4, grasaG: 0.2, fibraG: 0,
            stage: 'blanda',
            hasDairy: false,
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_cottage',
            label: '+3 cdas queso cottage bajo en grasa',
            desc: 'Proteína ligera (+5 g) y calcio con muy pocas calorías.',
            icon: '🥣',
            kcal: 38, proteinaG: 4.7, carbohidratosG: 2.2, grasaG: 1.0, fibraG: 0,
            stage: 'blanda',
            hasDairy: true,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        },
        {
            id: 'boost_pollo',
            label: '+30 g pechuga de pollo',
            desc: 'Refuerzo magro de proteína (+8 g) de excelente digestibilidad.',
            icon: '🍗',
            kcal: 44, proteinaG: 8.1, carbohidratosG: 0, grasaG: 1.1, fibraG: 0,
            stage: 'blanda',
            hasDairy: false,
            mejorEn: ['brote', 'recuperacion', 'remision'],
            evitarSi: []
        },
        {
            id: 'boost_nuez',
            label: '+6 mitades de nuez',
            desc: 'Omega-3 y grasas saludables ideales para SOP (picada fina en dieta estricta).',
            icon: '🌰',
            kcal: 98, proteinaG: 2.3, carbohidratosG: 2.1, grasaG: 9.8, fibraG: 1.0,
            stage: 'transicion',
            hasDairy: false,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        },
        {
            id: 'boost_almendra',
            label: '+10 almendras',
            desc: 'Grasas buenas, fibra y saciedad para acompañar fruta en SOP.',
            icon: '🥜',
            kcal: 70, proteinaG: 2.5, carbohidratosG: 2.6, grasaG: 6.0, fibraG: 1.5,
            stage: 'transicion',
            hasDairy: false,
            mejorEn: ['recuperacion', 'remision'],
            evitarSi: ['diarrea']
        }
    ],

    REPARTO_ENERGIA: {
        desayuno: 0.25,
        colacion1: 0.12,
        comida: 0.30,
        colacion2: 0.12,
        cena: 0.21
    },

    redondear5(valor) {
        return Math.round(valor / 5) * 5;
    },

    roundStep(val, step) {
        if (!step || step <= 0) return Math.round(val * 100) / 100;
        const factor = Math.round(1 / step);
        if (factor >= 1 && Math.abs(factor * step - 1) < 0.001) {
            return Math.round(val * factor) / factor;
        }
        return Math.round((val / step)) * step;
    },

    /**
     * Calcula los macros de un único ítem estructurado { foodId, qty, unit }
     */
    calcularItem(item, qtyOverride) {
        if (!item || !item.foodId) {
            return { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 };
        }
        const food = this.CATALOGO[item.foodId];
        if (!food) {
            return { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 };
        }
        const qty = qtyOverride !== undefined && qtyOverride !== null ? Number(qtyOverride) : Number(item.qty);
        if (!qty || qty <= 0 || isNaN(qty)) {
            return { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 };
        }
        const unitFactor = (food.unidades && food.unidades[item.unit]) !== undefined
            ? food.unidades[item.unit]
            : 1;
        const baseAmount = (qty * unitFactor) / (food.porCantidad || 1);
        return {
            kcal: food.kcal * baseAmount,
            proteinaG: food.proteinaG * baseAmount,
            carbohidratosG: food.carbohidratosG * baseAmount,
            grasaG: food.grasaG * baseAmount,
            fibraG: food.fibraG * baseAmount
        };
    },

    /**
     * Suma una lista de ítems [{ foodId, qty, unit }, ...] (o { item, effectiveQty })
     */
    calcularLista(items) {
        if (!Array.isArray(items) || items.length === 0) return null;
        let kcal = 0;
        let proteinaG = 0;
        let carbohidratosG = 0;
        let grasaG = 0;
        let fibraG = 0;

        items.forEach(entry => {
            const item = entry && entry.item ? entry.item : entry;
            const qty = entry && entry.effectiveQty !== undefined ? entry.effectiveQty : item.qty;
            const m = this.calcularItem(item, qty);
            kcal += m.kcal;
            proteinaG += m.proteinaG;
            carbohidratosG += m.carbohidratosG;
            grasaG += m.grasaG;
            fibraG += m.fibraG;
        });

        return {
            kcal: this.redondear5(kcal),
            proteinaG: Math.round(proteinaG),
            carbohidratosG: Math.round(carbohidratosG),
            grasaG: Math.round(grasaG),
            fibraG: Math.round(fibraG * 10) / 10
        };
    },

    /**
     * Calcula los macros base de una receta por ID desde RECETAS_DETALLE
     */
    calcularReceta(recipeId, recetasDetalle) {
        const source = recetasDetalle || (typeof window !== 'undefined' ? window.RECETAS_DETALLE : null);
        if (!source || !source[recipeId] || !Array.isArray(source[recipeId].items)) return null;
        return this.calcularLista(source[recipeId].items);
    },

    /**
     * Formatea una cantidad numérica a texto natural en español con fracciones unicode
     */
    formatearCantidad(qty, unit) {
        const n = Math.round(Number(qty) * 1000) / 1000;
        if (isNaN(n) || n <= 0) return '0';
        if (unit === 'g' || unit === 'ml' || unit === 'gota') {
            return String(Math.round(n));
        }

        const whole = Math.floor(n + 0.001);
        const frac = n - whole;
        const fracs = [
            [0.125, '⅛'],
            [0.25, '¼'],
            [0.333, '⅓'],
            [0.5, '½'],
            [0.667, '⅔'],
            [0.75, '¾']
        ];

        if (frac < 0.05) return String(whole);
        for (let i = 0; i < fracs.length; i++) {
            if (Math.abs(frac - fracs[i][0]) < 0.06) {
                return whole > 0 ? `${whole}${fracs[i][1]}` : fracs[i][1];
            }
        }
        return String(Math.round(n * 10) / 10);
    },

    /**
     * Etiqueta legible de unidad según singular/plural
     */
    etiquetaUnidad(unit, qty) {
        const plural = Number(qty) > 1.05;
        const map = {
            g: ['g', 'g'],
            ml: ['ml', 'ml'],
            pza: ['', ''],
            mitad: ['mitad de', 'mitades de'],
            rebanada: ['rebanada de', 'rebanadas de'],
            lamina: ['lámina de', 'láminas de'],
            taza: ['taza de', 'tazas de'],
            taza_crudo: ['taza de', 'tazas de'],
            taza_cocido: ['taza de', 'tazas de'],
            cda: ['cda de', 'cdas de'],
            cdita: ['cdita de', 'cditas de'],
            gota: ['gota de', 'gotas de'],
            lata: ['lata de', 'latas de'],
            paq: ['paquete de', 'paquetes de'],
            paquetito: ['paquetito de', 'paquetitos de'],
            sobre: ['sobre de', 'sobres de'],
            rama: ['ramita de', 'ramitas de'],
            hoja: ['hojita de', 'hojitas de'],
            pizca: ['pizca de', 'pizcas de'],
            porcion: ['porción de', 'porciones de'],
            filete: ['filete de', 'filetes de'],
            cuadro: ['cuadro de', 'cuadros de']
        };
        const pair = map[unit];
        if (!pair) return unit;
        return plural ? pair[1] : pair[0];
    },

    /**
     * Formatea un ítem de receta en texto legible en español
     */
    formatearItem(item, qtyOverride) {
        if (!item) return '';
        const qty = qtyOverride !== undefined && qtyOverride !== null ? Number(qtyOverride) : Number(item.qty);
        const qtyStr = this.formatearCantidad(qty, item.unit);
        const unitStr = this.etiquetaUnidad(item.unit, qty);
        const useSingular = qty <= 1.05 && Boolean(item.labelSing);
        const foodLabel = useSingular
            ? item.labelSing
            : (item.label || (this.CATALOGO[item.foodId] ? this.CATALOGO[item.foodId].nombre : item.foodId));
        const parts = [qtyStr];
        if (unitStr) parts.push(unitStr);
        parts.push(foodLabel);
        let text = parts.join(' ');
        if (item.note) {
            text += ` ${item.note}`;
        }
        return text;
    },

    /**
     * Formatea un delta compacto para chips ("+1 tortilla", "+¼ taza arroz", "-20 g pollo")
     */
    formatearDelta(item, deltaQty) {
        if (!item || Math.abs(deltaQty) < 0.01) return '';
        const sign = deltaQty > 0 ? '+' : '-';
        const abs = Math.abs(deltaQty);
        const qtyStr = this.formatearCantidad(abs, item.unit);
        const unitShort = {
            g: 'g',
            ml: 'ml',
            pza: '',
            mitad: abs > 1.05 ? 'mitades' : 'mitad',
            rebanada: abs > 1.05 ? 'rebanadas' : 'rebanada',
            lamina: abs > 1.05 ? 'láminas' : 'lámina',
            taza: abs > 1.05 ? 'tazas' : 'taza',
            taza_crudo: abs > 1.05 ? 'tazas' : 'taza',
            taza_cocido: abs > 1.05 ? 'tazas' : 'taza',
            cda: abs > 1.05 ? 'cdas' : 'cda',
            cdita: abs > 1.05 ? 'cditas' : 'cdita',
            gota: 'gotas',
            lata: 'lata',
            paq: 'paq.',
            paquetito: 'paq.',
            porcion: 'porción',
            filete: 'filete'
        }[item.unit] || '';

        const shortFood = item.shortLabel || item.labelSing || item.label || (this.CATALOGO[item.foodId] ? this.CATALOGO[item.foodId].nombre : item.foodId);
        const cleanFood = shortFood.split('(')[0].trim();
        return unitShort ? `${sign}${qtyStr} ${unitShort} ${cleanFood}` : `${sign}${qtyStr} ${cleanFood}`;
    },

    getBooster(id) {
        return this.BOOSTERS.find(b => b.id === id) || null;
    },

    getCompatibleBoosters({ fase = 'recuperacion', diarrheaMode = false, stage = 'blanda', diabetes = false, sop = false, gastritis = false, activeIds = [] } = {}) {
        const activeSet = new Set(activeIds || []);
        const faseNorm = diarrheaMode ? 'brote' : fase;
        return this.BOOSTERS.filter(b => {
            if (activeSet.has(b.id)) return false;
            if (diarrheaMode && (b.hasDairy || b.stage === 'transicion')) return false;
            if (stage === 'blanda' && b.stage === 'transicion') return false;
            if (diabetes && b.evitarDiabetes) return false;
            if (sop && b.evitarSop) return false;
            if (gastritis && b.evitarGastritis) return false;
            if (Array.isArray(b.mejorEn) && !b.mejorEn.includes(faseNorm)) return false;
            if (diarrheaMode && Array.isArray(b.evitarSi) && b.evitarSi.includes('diarrea')) return false;
            return true;
        });
    },

    /**
     * Motor principal de ajuste inteligente de porciones del día.
     *
     * @param {Array} activeMeals [{ slot, meal, detail, baseNutrition }]
     * @param {Object|null} calculo resultado de Requerimientos.calcular(...)
     * @param {Object|null} perfil perfil del usuario
     * @param {Object} opciones { enabled, diarrheaMode, stage, activeBoosters, overridesBySlot }
     */
    ajustarDia(activeMeals, calculo, perfil, opciones = {}) {
        const enabled = opciones.enabled !== false;
        const diarrheaMode = Boolean(opciones.diarrheaMode);
        const stage = opciones.stage || 'blanda';
        const activeBoosterIds = Array.isArray(opciones.activeBoosters) ? opciones.activeBoosters : [];
        const overridesBySlot = opciones.overridesBySlot || {};

        const fase = (perfil && perfil.fase) || 'recuperacion';
        const esBroteODiarrea = diarrheaMode || fase === 'brote';
        const esDiabetes = Boolean(calculo && calculo.valido && calculo.banderas && calculo.banderas.diabetes);
        const esSop = Boolean(calculo && calculo.valido && calculo.banderas && calculo.banderas.sop);
        const esGastritis = Boolean(calculo && calculo.valido && calculo.banderas && calculo.banderas.gastritis);
        const esRecomposicion = Boolean(calculo && calculo.valido && calculo.banderas && calculo.banderas.recomposicion);
        const esMetaClinica = Boolean(calculo && calculo.valido && calculo.energia && calculo.energia.fuente === 'clinica');
        const condCtx = opciones.condiciones || (typeof window !== 'undefined' && window.Condiciones && perfil
            ? window.Condiciones.condicionesActivas(perfil, { diarrheaMode })
            : null);

        // Construir estado mutable por comida
        const mealStates = (activeMeals || []).map(entry => {
            const slotKey = entry.slot.key;
            const detail = entry.detail || null;
            const rawItems = detail && Array.isArray(detail.items) ? detail.items : [];
            const items = (typeof window !== 'undefined' && window.Condiciones && condCtx && rawItems.length > 0)
                ? window.Condiciones.transformarItems(rawItems, condCtx)
                : rawItems;
            const slotOverrides = overridesBySlot[slotKey] || {};
            const scaleMode = detail && detail.scaleMode ? detail.scaleMode : 'ingredient';

            const workingItems = items.map((item, idx) => {
                const baseQty = Number(item.qty) || 0;
                const esOmitido = Boolean(item.omitido || (item.sustituido && baseQty === 0));
                const hasOverride = !esOmitido && Object.prototype.hasOwnProperty.call(slotOverrides, idx) && slotOverrides[idx] !== null && slotOverrides[idx] !== undefined;
                const effectiveQty = esOmitido ? 0 : (hasOverride ? Number(slotOverrides[idx]) : baseQty);
                const food = this.CATALOGO[item.foodId];
                const role = esOmitido ? 'fijo' : (item.role || (food ? food.rolDefault : 'fijo') || 'fijo');
                const step = item.step || (food && food.pasoDefault && food.pasoDefault[item.unit]) || 1;
                const minQty = esOmitido ? 0 : (item.min !== undefined ? Number(item.min) : baseQty);
                let maxQty = esOmitido ? 0 : (item.max !== undefined ? Number(item.max) : baseQty);

                if (!esOmitido && esBroteODiarrea) {
                    const conservativeCap = this.roundStep(baseQty * 1.4, step);
                    maxQty = Math.min(maxQty, Math.max(baseQty, conservativeCap));
                }

                return {
                    idx,
                    item,
                    role,
                    step,
                    minQty,
                    maxQty,
                    baseQty,
                    effectiveQty,
                    isManual: hasOverride,
                    batch: Boolean(item.batch)
                };
            });

            const baseCalc = items.length > 0 ? this.calcularLista(items) : entry.baseNutrition;

            return {
                slot: entry.slot,
                meal: entry.meal,
                detail,
                scaleMode,
                baseNutrition: entry.baseNutrition || baseCalc,
                workingItems,
                batchScale: 1
            };
        });

        const getMealMacros = (ms) => {
            if (ms.workingItems.length === 0) {
                return ms.baseNutrition || { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 };
            }
            const calc = this.calcularLista(ms.workingItems);
            return {
                ...(ms.baseNutrition || {}),
                ...calc
            };
        };

        const computeMealsTotals = () => {
            let kcal = 0, proteinaG = 0, carbohidratosG = 0, grasaG = 0, fibraG = 0;
            mealStates.forEach(ms => {
                const m = getMealMacros(ms);
                kcal += m.kcal || 0;
                proteinaG += m.proteinaG || 0;
                carbohidratosG += m.carbohidratosG || 0;
                grasaG += m.grasaG || 0;
                fibraG += m.fibraG || 0;
            });
            return {
                kcal: Math.round(kcal),
                proteinaG: Math.round(proteinaG),
                carbohidratosG: Math.round(carbohidratosG),
                grasaG: Math.round(grasaG),
                fibraG: Math.round(fibraG * 10) / 10
            };
        };

        const baseTotals = (() => {
            let kcal = 0, proteinaG = 0, carbohidratosG = 0, grasaG = 0, fibraG = 0;
            mealStates.forEach(ms => {
                const b = ms.baseNutrition || { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 };
                kcal += b.kcal || 0;
                proteinaG += b.proteinaG || 0;
                carbohidratosG += b.carbohidratosG || 0;
                grasaG += b.grasaG || 0;
                fibraG += b.fibraG || 0;
            });
            return {
                kcal: Math.round(kcal),
                proteinaG: Math.round(proteinaG),
                carbohidratosG: Math.round(carbohidratosG),
                grasaG: Math.round(grasaG),
                fibraG: Math.round(fibraG * 10) / 10
            };
        })();

        // Calcular boosters activos
        const activeBoosters = activeBoosterIds
            .map(id => this.getBooster(id))
            .filter(Boolean);

        const boosterTotals = activeBoosters.reduce((acc, b) => ({
            kcal: acc.kcal + (b.kcal || 0),
            proteinaG: acc.proteinaG + (b.proteinaG || 0),
            carbohidratosG: acc.carbohidratosG + (b.carbohidratosG || 0),
            grasaG: acc.grasaG + (b.grasaG || 0),
            fibraG: Math.round((acc.fibraG + (b.fibraG || 0)) * 10) / 10
        }), { kcal: 0, proteinaG: 0, carbohidratosG: 0, grasaG: 0, fibraG: 0 });

        const tieneMetas = Boolean(calculo && calculo.valido && (calculo.energia || calculo.proteina));
        let phaseLimited = false;

        if (enabled && tieneMetas) {
            const energiaMin = calculo.energia ? calculo.energia.rango[0] : null;
            const energiaMax = calculo.energia ? calculo.energia.rango[1] : null;
            const kcalTarget = energiaMin && energiaMax
                ? Math.round((energiaMin + energiaMax) / 2)
                : energiaMin;
            const protMin = calculo.proteina ? calculo.proteina.gramos[0] : null;
            const protMaxBase = calculo.proteina ? calculo.proteina.gramos[1] : null;
            const protTargetMax = protMin ? Math.max(protMaxBase || protMin, Math.round(protMin * 1.18)) : null;

            const tryStepItem = (wi, dir) => {
                if (wi.isManual) return false;
                if (wi.role === 'fijo' || wi.role === 'volumen') return false;
                const next = this.roundStep(wi.effectiveQty + dir * wi.step, wi.step);
                if (dir > 0 && next > wi.maxQty + 0.001) return false;
                if (dir < 0 && next < wi.minQty - 0.001) return false;
                if (Math.abs(next - wi.effectiveQty) < 0.001) return false;
                wi.effectiveQty = next;
                return true;
            };

            const tryStepBatch = (ms, dir) => {
                if (ms.scaleMode !== 'batch') return false;
                const batchItems = ms.workingItems.filter(wi => wi.batch);
                if (batchItems.length === 0 || batchItems.some(wi => wi.isManual)) return false;
                const maxScale = esBroteODiarrea ? 1.5 : 2.0;
                const nextScale = Math.round((ms.batchScale + dir * 0.5) * 10) / 10;
                if (nextScale < 1 || nextScale > maxScale) return false;
                ms.batchScale = nextScale;
                batchItems.forEach(wi => {
                    wi.effectiveQty = Math.round(wi.baseQty * nextScale * 1000) / 1000;
                });
                return true;
            };

            // PASADA 1: Proteína — priorizar los tiempos con mayor déficit frente a su reparto objetivo
            if (protMin) {
                for (let iter = 0; iter < 30; iter++) {
                    const totals = computeMealsTotals();
                    if (totals.proteinaG + boosterTotals.proteinaG >= protMin - 2) break;

                    const candidates = [];
                    mealStates.forEach(ms => {
                        const slotKey = ms.slot.key;
                        const currentMacros = getMealMacros(ms);
                        const slotTarget = calculo.proteina.porTiempo && calculo.proteina.porTiempo[slotKey]
                            ? calculo.proteina.porTiempo[slotKey][0]
                            : protMin * 0.2;
                        const deficit = slotTarget - (currentMacros.proteinaG || 0);
                        ms.workingItems.forEach(wi => {
                            if (wi.role === 'proteina' && !wi.isManual && !wi.batch && wi.effectiveQty + wi.step <= wi.maxQty + 0.001) {
                                candidates.push({ ms, wi, deficit });
                            }
                        });
                    });

                    if (candidates.length === 0) break;
                    candidates.sort((a, b) => b.deficit - a.deficit);
                    const picked = candidates[0];
                    if (!tryStepItem(picked.wi, 1)) break;
                }
            }

            // PASADA 2: Energía — escalar ítems `energia` y lotes `batch` en los tiempos más bajos vs. su cuota
            if (kcalTarget) {
                for (let iter = 0; iter < 60; iter++) {
                    const totals = computeMealsTotals();
                    const currentKcal = totals.kcal + boosterTotals.kcal;
                    if (currentKcal >= kcalTarget - 45) break;

                    const candidates = [];
                    mealStates.forEach(ms => {
                        const slotKey = ms.slot.key;
                        const currentMacros = getMealMacros(ms);
                        const cuota = this.REPARTO_ENERGIA[slotKey] || 0.2;
                        const slotEnergyTarget = kcalTarget * cuota;
                        const ratio = slotEnergyTarget > 0 ? (currentMacros.kcal || 0) / slotEnergyTarget : 1;

                        if (ms.scaleMode === 'batch') {
                            const maxScale = esBroteODiarrea ? 1.5 : 2.0;
                            const batchItems = ms.workingItems.filter(wi => wi.batch);
                            if (ms.batchScale + 0.5 <= maxScale && batchItems.length > 0 && !batchItems.some(wi => wi.isManual)) {
                                // Evitar disparar proteína demasiado si ya estamos por encima del tope
                                const deltaProt = batchItems.reduce((s, wi) => s + this.calcularItem(wi.item, wi.baseQty * 0.5).proteinaG, 0);
                                if (!protTargetMax || (totals.proteinaG + boosterTotals.proteinaG + deltaProt <= protTargetMax + 15)) {
                                    candidates.push({ type: 'batch', ms, ratio });
                                }
                            }
                        }

                        ms.workingItems.forEach(wi => {
                            if (wi.role === 'energia' && !wi.isManual && !wi.batch && wi.effectiveQty + wi.step <= wi.maxQty + 0.001) {
                                const delta = this.calcularItem(wi.item, wi.step);
                                const margenTecho = esMetaClinica ? 60 : 110;
                                if (currentKcal + delta.kcal <= kcalTarget + margenTecho) {
                                    candidates.push({ type: 'item', ms, wi, ratio });
                                }
                            }
                        });
                    });

                    if (candidates.length === 0) break;
                    candidates.sort((a, b) => a.ratio - b.ratio);
                    const picked = candidates[0];
                    const ok = picked.type === 'batch'
                        ? tryStepBatch(picked.ms, 1)
                        : tryStepItem(picked.wi, 1);
                    if (!ok) break;
                }
            }

            // PASADA 3: Si supera la meta máxima (ej. bajar_suave en remisión o meta clínica), recortar suavemente energía hacia minQty
            if (energiaMax) {
                const margenRecorte = esMetaClinica ? 80 : 100;
                for (let iter = 0; iter < 30; iter++) {
                    const totals = computeMealsTotals();
                    const currentKcal = totals.kcal + boosterTotals.kcal;
                    if (currentKcal <= energiaMax + margenRecorte) break;

                    const candidates = [];
                    mealStates.forEach(ms => {
                        ms.workingItems.forEach(wi => {
                            if (wi.role === 'energia' && !wi.isManual && !wi.batch && wi.effectiveQty - wi.step >= wi.minQty - 0.001) {
                                const delta = this.calcularItem(wi.item, wi.step);
                                const nextProt = totals.proteinaG + boosterTotals.proteinaG - delta.proteinaG;
                                if (!protMin || nextProt >= protMin) {
                                    candidates.push({ ms, wi, kcalDrop: delta.kcal });
                                }
                            }
                        });
                    });
                    if (candidates.length === 0) break;
                    candidates.sort((a, b) => b.kcalDrop - a.kcalDrop);
                    if (!tryStepItem(candidates[0].wi, -1)) break;
                }
            }
        }

        // Construir salida final por comida
        const mealsOut = mealStates.map(ms => {
            const adjustedNutrition = getMealMacros(ms);
            const hasManualOverride = ms.workingItems.some(wi => wi.isManual);
            const changesSummary = [];

            if (ms.scaleMode === 'batch' && ms.batchScale > 1.01 && !hasManualOverride) {
                changesSummary.push(`Lote ×${ms.batchScale}`);
                ms.workingItems.forEach(wi => {
                    if (!wi.batch && Math.abs(wi.effectiveQty - wi.baseQty) > 0.01) {
                        const d = this.formatearDelta(wi.item, wi.effectiveQty - wi.baseQty);
                        if (d) changesSummary.push(d);
                    }
                });
            } else {
                ms.workingItems.forEach(wi => {
                    const diff = wi.effectiveQty - wi.baseQty;
                    if (Math.abs(diff) > 0.01) {
                        const d = this.formatearDelta(wi.item, diff);
                        if (d) changesSummary.push(d);
                    }
                });
            }

            const adjustedItems = ms.workingItems.map(wi => ({
                idx: wi.idx,
                item: wi.item,
                role: wi.role,
                step: wi.step,
                minQty: wi.minQty,
                maxQty: wi.maxQty,
                baseQty: wi.baseQty,
                effectiveQty: wi.effectiveQty,
                changed: Math.abs(wi.effectiveQty - wi.baseQty) > 0.01,
                isManual: wi.isManual,
                macros: this.calcularItem(wi.item, wi.effectiveQty)
            }));

            return {
                slot: ms.slot,
                meal: ms.meal,
                detail: ms.detail,
                scaleMode: ms.scaleMode,
                batchScale: ms.batchScale,
                baseNutrition: ms.baseNutrition,
                nutrition: adjustedNutrition,
                adjustedItems,
                changesSummary,
                hasManualOverride,
                hasAutoAdjustment: changesSummary.length > 0 && !hasManualOverride
            };
        });

        const adjustedTotals = computeMealsTotals();
        const finalTotals = {
            kcal: adjustedTotals.kcal + boosterTotals.kcal,
            proteinaG: adjustedTotals.proteinaG + boosterTotals.proteinaG,
            carbohidratosG: adjustedTotals.carbohidratosG + boosterTotals.carbohidratosG,
            grasaG: adjustedTotals.grasaG + boosterTotals.grasaG,
            fibraG: Math.round((adjustedTotals.fibraG + boosterTotals.fibraG) * 10) / 10
        };

        const kcalGoalMin = (calculo && calculo.valido && calculo.energia) ? calculo.energia.rango[0] : null;
        const protGoalMin = (calculo && calculo.valido && calculo.proteina) ? calculo.proteina.gramos[0] : null;
        const remainingKcal = kcalGoalMin ? Math.max(0, kcalGoalMin - finalTotals.kcal) : 0;
        const remainingProt = protGoalMin ? Math.max(0, protGoalMin - finalTotals.proteinaG) : 0;

        if (esBroteODiarrea && remainingKcal > 150) {
            phaseLimited = true;
        }

        const compatibleBoosters = this.getCompatibleBoosters({
            fase,
            diarrheaMode,
            stage,
            diabetes: esDiabetes,
            sop: esSop,
            gastritis: esGastritis,
            activeIds: activeBoosterIds
        });

        // Ordenar boosters sugeridos según si falta más proteína o más energía
        const suggestedBoosters = [...compatibleBoosters].sort((a, b) => {
            if (esRecomposicion && remainingProt > 6) {
                const ratioA = (a.proteinaG || 0) / Math.max(20, a.kcal || 1);
                const ratioB = (b.proteinaG || 0) / Math.max(20, b.kcal || 1);
                return ratioB - ratioA || (b.proteinaG || 0) - (a.proteinaG || 0);
            }
            if (remainingProt > 10 && remainingKcal < 250) {
                return b.proteinaG - a.proteinaG || b.kcal - a.kcal;
            }
            if (remainingProt > 10) {
                return (b.kcal + b.proteinaG * 10) - (a.kcal + a.proteinaG * 10);
            }
            return b.kcal - a.kcal;
        }).slice(0, 3);

        return {
            enabled,
            meals: mealsOut,
            baseTotals,
            adjustedTotals,
            boosterTotals,
            finalTotals,
            activeBoosters,
            suggestedBoosters,
            remainingKcal,
            remainingProt,
            phaseLimited
        };
    }
};

if (typeof window !== 'undefined') {
    window.Alimentos = Alimentos;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Alimentos;
}
