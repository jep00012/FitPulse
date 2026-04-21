const palette = {
  move: "#ff2d86",
  exercise: "#b6ff21",
  cyan: "#00f5d4",
  blue: "#31a8ff",
  violet: "#8b5cff",
  yellow: "#ffd426",
  orange: "#ff9f0a",
  red: "#ff453a",
};

const foodDatabase = [
  { id: "pollo_pechuga", name: "Pollo, pechuga cruda sin piel", group: "Proteina", kcal: 110, protein: 23, carbs: 0, fat: 1.6, fiber: 0 },
  { id: "pollo_asado", name: "Pollo asado sin piel", group: "Proteina", kcal: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 },
  { id: "pavo_pechuga", name: "Pavo, pechuga", group: "Proteina", kcal: 104, protein: 24, carbs: 0, fat: 1, fiber: 0 },
  { id: "ternera_magra", name: "Ternera magra", group: "Proteina", kcal: 170, protein: 21, carbs: 0, fat: 9, fiber: 0 },
  { id: "lomo_cerdo", name: "Lomo de cerdo", group: "Proteina", kcal: 143, protein: 22, carbs: 0, fat: 6, fiber: 0 },
  { id: "jamon_cocido", name: "Jamon cocido extra", group: "Proteina", kcal: 110, protein: 19, carbs: 1.5, fat: 3, fiber: 0 },
  { id: "jamon_serrano", name: "Jamon serrano", group: "Proteina", kcal: 240, protein: 31, carbs: 0, fat: 13, fiber: 0 },
  { id: "huevo", name: "Huevo entero", group: "Proteina", kcal: 143, protein: 12.6, carbs: 0.7, fat: 9.5, fiber: 0 },
  { id: "claras", name: "Claras de huevo", group: "Proteina", kcal: 52, protein: 11, carbs: 0.7, fat: 0.2, fiber: 0 },
  { id: "atun_natural", name: "Atun al natural escurrido", group: "Pescado", kcal: 116, protein: 26, carbs: 0, fat: 1, fiber: 0 },
  { id: "atun_aceite", name: "Atun en aceite escurrido", group: "Pescado", kcal: 198, protein: 29, carbs: 0, fat: 8.5, fiber: 0 },
  { id: "salmon", name: "Salmon", group: "Pescado", kcal: 208, protein: 20, carbs: 0, fat: 13, fiber: 0 },
  { id: "merluza", name: "Merluza", group: "Pescado", kcal: 86, protein: 18, carbs: 0, fat: 1.8, fiber: 0 },
  { id: "bacalao", name: "Bacalao fresco", group: "Pescado", kcal: 82, protein: 18, carbs: 0, fat: 0.7, fiber: 0 },
  { id: "gambas", name: "Gambas", group: "Pescado", kcal: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0 },
  { id: "arroz_blanco", name: "Arroz blanco crudo", group: "Carbohidrato", kcal: 360, protein: 7, carbs: 79, fat: 0.7, fiber: 1.3 },
  { id: "arroz_cocido", name: "Arroz blanco cocido", group: "Carbohidrato", kcal: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 },
  { id: "pasta_cruda", name: "Pasta seca", group: "Carbohidrato", kcal: 360, protein: 12, carbs: 72, fat: 1.5, fiber: 3 },
  { id: "pasta_cocida", name: "Pasta cocida", group: "Carbohidrato", kcal: 155, protein: 5.8, carbs: 30, fat: 0.9, fiber: 1.8 },
  { id: "pan_blanco", name: "Pan blanco", group: "Carbohidrato", kcal: 265, protein: 8.5, carbs: 49, fat: 3.2, fiber: 2.7 },
  { id: "pan_integral", name: "Pan integral", group: "Carbohidrato", kcal: 247, protein: 9, carbs: 41, fat: 4, fiber: 7 },
  { id: "tortilla_trigo", name: "Tortilla de trigo", group: "Carbohidrato", kcal: 320, protein: 8, carbs: 52, fat: 8, fiber: 3 },
  { id: "patata", name: "Patata cocida", group: "Carbohidrato", kcal: 87, protein: 1.9, carbs: 20, fat: 0.1, fiber: 1.8 },
  { id: "boniato", name: "Boniato cocido", group: "Carbohidrato", kcal: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3 },
  { id: "avena", name: "Copos de avena", group: "Carbohidrato", kcal: 389, protein: 16.9, carbs: 66, fat: 6.9, fiber: 10.6 },
  { id: "cereales_maiz", name: "Cereales de maiz", group: "Carbohidrato", kcal: 370, protein: 7, carbs: 84, fat: 1, fiber: 3 },
  { id: "quinoa_cocida", name: "Quinoa cocida", group: "Carbohidrato", kcal: 120, protein: 4.4, carbs: 21.3, fat: 1.9, fiber: 2.8 },
  { id: "lentejas_cocidas", name: "Lentejas cocidas", group: "Legumbre", kcal: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9 },
  { id: "garbanzos_cocidos", name: "Garbanzos cocidos", group: "Legumbre", kcal: 164, protein: 8.9, carbs: 27, fat: 2.6, fiber: 7.6 },
  { id: "alubias_cocidas", name: "Alubias cocidas", group: "Legumbre", kcal: 127, protein: 8.7, carbs: 22.8, fat: 0.5, fiber: 6.4 },
  { id: "leche_semidesnatada", name: "Leche semidesnatada", group: "Lacteo", kcal: 46, protein: 3.2, carbs: 4.8, fat: 1.6, fiber: 0 },
  { id: "leche_entera", name: "Leche entera", group: "Lacteo", kcal: 63, protein: 3.2, carbs: 4.7, fat: 3.6, fiber: 0 },
  { id: "yogur_natural", name: "Yogur natural", group: "Lacteo", kcal: 61, protein: 3.5, carbs: 4.7, fat: 3.3, fiber: 0 },
  { id: "yogur_griego", name: "Yogur griego natural", group: "Lacteo", kcal: 97, protein: 9, carbs: 3.6, fat: 5, fiber: 0 },
  { id: "skyr", name: "Skyr natural", group: "Lacteo", kcal: 63, protein: 11, carbs: 4, fat: 0.2, fiber: 0 },
  { id: "queso_fresco_batido", name: "Queso fresco batido 0%", group: "Lacteo", kcal: 46, protein: 8.5, carbs: 3.5, fat: 0.2, fiber: 0 },
  { id: "queso_burgos", name: "Queso fresco tipo Burgos", group: "Lacteo", kcal: 174, protein: 12, carbs: 3, fat: 13, fiber: 0 },
  { id: "queso_curado", name: "Queso curado", group: "Lacteo", kcal: 400, protein: 25, carbs: 1, fat: 33, fiber: 0 },
  { id: "whey", name: "Proteina whey en polvo", group: "Suplemento", kcal: 390, protein: 78, carbs: 7, fat: 6, fiber: 0 },
  { id: "aceite_oliva", name: "Aceite de oliva virgen extra", group: "Grasa", kcal: 884, protein: 0, carbs: 0, fat: 100, fiber: 0 },
  { id: "aguacate", name: "Aguacate", group: "Grasa", kcal: 160, protein: 2, carbs: 8.5, fat: 14.7, fiber: 6.7 },
  { id: "almendras", name: "Almendras", group: "Frutos secos", kcal: 579, protein: 21, carbs: 22, fat: 50, fiber: 12.5 },
  { id: "nueces", name: "Nueces", group: "Frutos secos", kcal: 654, protein: 15, carbs: 14, fat: 65, fiber: 6.7 },
  { id: "crema_cacahuete", name: "Crema de cacahuete", group: "Frutos secos", kcal: 588, protein: 25, carbs: 20, fat: 50, fiber: 6 },
  { id: "platano", name: "Platano", group: "Fruta", kcal: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6 },
  { id: "manzana", name: "Manzana", group: "Fruta", kcal: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4 },
  { id: "naranja", name: "Naranja", group: "Fruta", kcal: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4 },
  { id: "fresas", name: "Fresas", group: "Fruta", kcal: 32, protein: 0.7, carbs: 7.7, fat: 0.3, fiber: 2 },
  { id: "arandanos", name: "Arandanos", group: "Fruta", kcal: 57, protein: 0.7, carbs: 14.5, fat: 0.3, fiber: 2.4 },
  { id: "brocoli", name: "Brocoli", group: "Verdura", kcal: 34, protein: 2.8, carbs: 6.6, fat: 0.4, fiber: 2.6 },
  { id: "espinacas", name: "Espinacas", group: "Verdura", kcal: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2 },
  { id: "lechuga", name: "Lechuga", group: "Verdura", kcal: 15, protein: 1.4, carbs: 2.9, fat: 0.2, fiber: 1.3 },
  { id: "tomate", name: "Tomate", group: "Verdura", kcal: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2 },
  { id: "zanahoria", name: "Zanahoria", group: "Verdura", kcal: 41, protein: 0.9, carbs: 9.6, fat: 0.2, fiber: 2.8 },
  { id: "calabacin", name: "Calabacin", group: "Verdura", kcal: 17, protein: 1.2, carbs: 3.1, fat: 0.3, fiber: 1 },
  { id: "cebolla", name: "Cebolla", group: "Verdura", kcal: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7 },
  { id: "chocolate_85", name: "Chocolate negro 85%", group: "Snack", kcal: 600, protein: 10, carbs: 19, fat: 52, fiber: 12 },
  { id: "tortitas_arroz", name: "Tortitas de arroz", group: "Snack", kcal: 380, protein: 8, carbs: 81, fat: 3, fiber: 3 },
  { id: "bedca_arroz_integral_crudo", name: "Arroz integral crudo", group: "Carbohidrato", kcal: 350, protein: 7.5, carbs: 73, fat: 2.2, fiber: 3.5 },
  { id: "bedca_arroz_integral_cocido", name: "Arroz integral cocido", group: "Carbohidrato", kcal: 111, protein: 2.6, carbs: 23, fat: 0.9, fiber: 1.8 },
  { id: "bedca_cuscus_cocido", name: "Cuscus cocido", group: "Carbohidrato", kcal: 112, protein: 3.8, carbs: 23.2, fat: 0.2, fiber: 1.4 },
  { id: "bedca_pan_centeno", name: "Pan de centeno", group: "Carbohidrato", kcal: 259, protein: 8.5, carbs: 48.3, fat: 3.3, fiber: 5.8 },
  { id: "bedca_pan_molde_integral", name: "Pan de molde integral", group: "Carbohidrato", kcal: 250, protein: 9.1, carbs: 41.5, fat: 4.4, fiber: 6.9 },
  { id: "bedca_galleta_maria", name: "Galleta tipo Maria", group: "Snack", kcal: 436, protein: 7.1, carbs: 74.8, fat: 11.5, fiber: 2.4 },
  { id: "bedca_maiz_dulce", name: "Maiz dulce en conserva", group: "Verdura", kcal: 86, protein: 3.2, carbs: 18.6, fat: 1.2, fiber: 2.7 },
  { id: "bedca_guisantes_cocidos", name: "Guisantes cocidos", group: "Legumbre", kcal: 80, protein: 5.4, carbs: 10.6, fat: 0.4, fiber: 5.1 },
  { id: "bedca_lentejas_secas", name: "Lentejas secas", group: "Legumbre", kcal: 351, protein: 23.8, carbs: 54, fat: 1.8, fiber: 11.7 },
  { id: "bedca_garbanzos_secos", name: "Garbanzos secos", group: "Legumbre", kcal: 373, protein: 19.4, carbs: 55, fat: 6, fiber: 15 },
  { id: "bedca_alubias_secas", name: "Alubias blancas secas", group: "Legumbre", kcal: 333, protein: 21.4, carbs: 54.8, fat: 1.5, fiber: 23.2 },
  { id: "bedca_soja_texturizada", name: "Soja texturizada seca", group: "Legumbre", kcal: 364, protein: 50, carbs: 30, fat: 4, fiber: 15 },
  { id: "bedca_tofu", name: "Tofu firme", group: "Proteina", kcal: 124, protein: 12, carbs: 1.9, fat: 7.6, fiber: 0.6 },
  { id: "bedca_tempeh", name: "Tempeh", group: "Proteina", kcal: 193, protein: 20.3, carbs: 7.6, fat: 10.8, fiber: 6.5 },
  { id: "bedca_seitan", name: "Seitan", group: "Proteina", kcal: 121, protein: 24.7, carbs: 4.2, fat: 1.9, fiber: 0.6 },
  { id: "bedca_pechuga_pollo_cocida", name: "Pollo, pechuga cocida", group: "Proteina", kcal: 151, protein: 29, carbs: 0, fat: 3.2, fiber: 0 },
  { id: "bedca_muslo_pollo", name: "Pollo, muslo con piel", group: "Proteina", kcal: 215, protein: 18.6, carbs: 0, fat: 15.4, fiber: 0 },
  { id: "bedca_conejo", name: "Conejo", group: "Proteina", kcal: 133, protein: 21.9, carbs: 0, fat: 4.6, fiber: 0 },
  { id: "bedca_solomillo_ternera", name: "Ternera, solomillo", group: "Proteina", kcal: 131, protein: 21.2, carbs: 0, fat: 5.4, fiber: 0 },
  { id: "bedca_carne_picada_ternera", name: "Ternera, carne picada", group: "Proteina", kcal: 212, protein: 18.7, carbs: 0, fat: 15.3, fiber: 0 },
  { id: "bedca_cerdo_magro", name: "Cerdo magro", group: "Proteina", kcal: 155, protein: 21.2, carbs: 0, fat: 7.6, fiber: 0 },
  { id: "bedca_chorizo", name: "Chorizo", group: "Proteina", kcal: 455, protein: 24.1, carbs: 1.9, fat: 38.3, fiber: 0 },
  { id: "bedca_morcilla", name: "Morcilla", group: "Proteina", kcal: 379, protein: 14.4, carbs: 3.4, fat: 34.5, fiber: 0 },
  { id: "bedca_salchicha_fresca", name: "Salchicha fresca", group: "Proteina", kcal: 310, protein: 16.4, carbs: 1.8, fat: 26.9, fiber: 0 },
  { id: "bedca_sardina", name: "Sardina", group: "Pescado", kcal: 153, protein: 18.1, carbs: 0, fat: 8.6, fiber: 0 },
  { id: "bedca_caballa", name: "Caballa", group: "Pescado", kcal: 182, protein: 18.7, carbs: 0, fat: 11.9, fiber: 0 },
  { id: "bedca_dorada", name: "Dorada", group: "Pescado", kcal: 77, protein: 17, carbs: 0, fat: 1, fiber: 0 },
  { id: "bedca_lubina", name: "Lubina", group: "Pescado", kcal: 85, protein: 18, carbs: 0, fat: 1.5, fiber: 0 },
  { id: "bedca_rape", name: "Rape", group: "Pescado", kcal: 65, protein: 14.9, carbs: 0, fat: 0.7, fiber: 0 },
  { id: "bedca_trucha", name: "Trucha", group: "Pescado", kcal: 135, protein: 18.6, carbs: 0, fat: 6.2, fiber: 0 },
  { id: "bedca_mejillon", name: "Mejillon", group: "Pescado", kcal: 86, protein: 11.9, carbs: 3.7, fat: 2.2, fiber: 0 },
  { id: "bedca_calamar", name: "Calamar", group: "Pescado", kcal: 80, protein: 16.2, carbs: 0.7, fat: 1.4, fiber: 0 },
  { id: "bedca_pulpo", name: "Pulpo", group: "Pescado", kcal: 82, protein: 14.9, carbs: 2.2, fat: 1, fiber: 0 },
  { id: "bedca_anchoa_aceite", name: "Anchoa en aceite", group: "Pescado", kcal: 210, protein: 28.9, carbs: 0, fat: 9.7, fiber: 0 },
  { id: "bedca_sardina_lata_aceite", name: "Sardina en aceite", group: "Pescado", kcal: 208, protein: 24.6, carbs: 0, fat: 11.5, fiber: 0 },
  { id: "bedca_leche_desnatada", name: "Leche desnatada", group: "Lacteo", kcal: 34, protein: 3.4, carbs: 4.9, fat: 0.2, fiber: 0 },
  { id: "bedca_yogur_desnatado", name: "Yogur natural desnatado", group: "Lacteo", kcal: 42, protein: 4.3, carbs: 5.6, fat: 0.1, fiber: 0 },
  { id: "bedca_yogur_sabores", name: "Yogur de sabores", group: "Lacteo", kcal: 92, protein: 3.9, carbs: 13.5, fat: 2.6, fiber: 0 },
  { id: "bedca_kefir", name: "Kefir natural", group: "Lacteo", kcal: 59, protein: 3.3, carbs: 4, fat: 3.5, fiber: 0 },
  { id: "bedca_requeson", name: "Requeson", group: "Lacteo", kcal: 98, protein: 13.6, carbs: 3.4, fat: 3.6, fiber: 0 },
  { id: "bedca_mozzarella", name: "Queso mozzarella", group: "Lacteo", kcal: 280, protein: 18.7, carbs: 2.2, fat: 22.4, fiber: 0 },
  { id: "bedca_queso_manchego", name: "Queso manchego curado", group: "Lacteo", kcal: 420, protein: 28, carbs: 1, fat: 34, fiber: 0 },
  { id: "bedca_mantequilla", name: "Mantequilla", group: "Grasa", kcal: 717, protein: 0.7, carbs: 0.1, fat: 81.1, fiber: 0 },
  { id: "bedca_margarina", name: "Margarina", group: "Grasa", kcal: 717, protein: 0.2, carbs: 0.4, fat: 80, fiber: 0 },
  { id: "bedca_aceituna_verde", name: "Aceituna verde", group: "Grasa", kcal: 145, protein: 1, carbs: 3.8, fat: 15.3, fiber: 3.3 },
  { id: "bedca_pistachos", name: "Pistachos", group: "Frutos secos", kcal: 594, protein: 20, carbs: 27.5, fat: 45.3, fiber: 10.3 },
  { id: "bedca_avellanas", name: "Avellanas", group: "Frutos secos", kcal: 646, protein: 14.1, carbs: 10.5, fat: 62.9, fiber: 9.7 },
  { id: "bedca_anacardos", name: "Anacardos", group: "Frutos secos", kcal: 577, protein: 17.5, carbs: 30.2, fat: 42.2, fiber: 3.3 },
  { id: "bedca_semillas_chia", name: "Semillas de chia", group: "Frutos secos", kcal: 486, protein: 16.5, carbs: 42.1, fat: 30.7, fiber: 34.4 },
  { id: "bedca_semillas_lino", name: "Semillas de lino", group: "Frutos secos", kcal: 534, protein: 18.3, carbs: 28.9, fat: 42.2, fiber: 27.3 },
  { id: "bedca_pera", name: "Pera", group: "Fruta", kcal: 57, protein: 0.4, carbs: 15.2, fat: 0.1, fiber: 3.1 },
  { id: "bedca_melocoton", name: "Melocoton", group: "Fruta", kcal: 39, protein: 0.9, carbs: 9.5, fat: 0.3, fiber: 1.5 },
  { id: "bedca_kiwi", name: "Kiwi", group: "Fruta", kcal: 61, protein: 1.1, carbs: 14.7, fat: 0.5, fiber: 3 },
  { id: "bedca_uvas", name: "Uvas", group: "Fruta", kcal: 69, protein: 0.7, carbs: 18.1, fat: 0.2, fiber: 0.9 },
  { id: "bedca_melon", name: "Melon", group: "Fruta", kcal: 34, protein: 0.8, carbs: 8.2, fat: 0.2, fiber: 0.9 },
  { id: "bedca_sandia", name: "Sandia", group: "Fruta", kcal: 30, protein: 0.6, carbs: 7.6, fat: 0.2, fiber: 0.4 },
  { id: "bedca_pinya", name: "Pina natural", group: "Fruta", kcal: 50, protein: 0.5, carbs: 13.1, fat: 0.1, fiber: 1.4 },
  { id: "bedca_mango", name: "Mango", group: "Fruta", kcal: 60, protein: 0.8, carbs: 15, fat: 0.4, fiber: 1.6 },
  { id: "bedca_frambuesas", name: "Frambuesas", group: "Fruta", kcal: 52, protein: 1.2, carbs: 11.9, fat: 0.7, fiber: 6.5 },
  { id: "bedca_coliflor", name: "Coliflor", group: "Verdura", kcal: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2 },
  { id: "bedca_judias_verdes", name: "Judias verdes", group: "Verdura", kcal: 31, protein: 1.8, carbs: 7, fat: 0.1, fiber: 3.4 },
  { id: "bedca_pimiento_rojo", name: "Pimiento rojo", group: "Verdura", kcal: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1 },
  { id: "bedca_pepino", name: "Pepino", group: "Verdura", kcal: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5 },
  { id: "bedca_champinyon", name: "Champinon", group: "Verdura", kcal: 22, protein: 3.1, carbs: 3.3, fat: 0.3, fiber: 1 },
  { id: "bedca_esparrago", name: "Esparrago verde", group: "Verdura", kcal: 20, protein: 2.2, carbs: 3.9, fat: 0.1, fiber: 2.1 },
  { id: "bedca_alcachofa", name: "Alcachofa", group: "Verdura", kcal: 47, protein: 3.3, carbs: 10.5, fat: 0.2, fiber: 5.4 },
  { id: "bedca_berenjena", name: "Berenjena", group: "Verdura", kcal: 25, protein: 1, carbs: 5.9, fat: 0.2, fiber: 3 },
  { id: "bedca_calabaza", name: "Calabaza", group: "Verdura", kcal: 26, protein: 1, carbs: 6.5, fat: 0.1, fiber: 0.5 },
  { id: "bedca_tortilla_patata", name: "Tortilla de patata", group: "Plato preparado", kcal: 157, protein: 5.7, carbs: 11.5, fat: 10.1, fiber: 1.2 },
  { id: "bedca_paella", name: "Paella", group: "Plato preparado", kcal: 158, protein: 6.5, carbs: 22, fat: 4.7, fiber: 1.3 },
  { id: "bedca_gazpacho", name: "Gazpacho", group: "Plato preparado", kcal: 44, protein: 1, carbs: 4.4, fat: 2.5, fiber: 1.1 },
  { id: "bedca_salmorejo", name: "Salmorejo", group: "Plato preparado", kcal: 98, protein: 2.4, carbs: 7.6, fat: 6.6, fiber: 1.5 },
  { id: "bedca_croquetas_jamon", name: "Croquetas de jamon", group: "Plato preparado", kcal: 210, protein: 7.2, carbs: 20.2, fat: 11, fiber: 1.1 },
  { id: "bedca_empanada_atun", name: "Empanada de atun", group: "Plato preparado", kcal: 278, protein: 9.4, carbs: 28.5, fat: 13.8, fiber: 1.8 },
  { id: "bedca_lasana_carne", name: "Lasana de carne", group: "Plato preparado", kcal: 163, protein: 8.5, carbs: 14.5, fat: 7.8, fiber: 1.3 },
  { id: "bedca_pizza_margarita", name: "Pizza margarita", group: "Plato preparado", kcal: 266, protein: 11, carbs: 33, fat: 9.7, fiber: 2.3 },
  { id: "bedca_hummus", name: "Hummus", group: "Plato preparado", kcal: 166, protein: 7.9, carbs: 14.3, fat: 9.6, fiber: 6 },
  { id: "bedca_patatas_fritas_bolsa", name: "Patatas fritas de bolsa", group: "Snack", kcal: 536, protein: 6.5, carbs: 53, fat: 34.6, fiber: 4.8 },
  { id: "bedca_cacao_polvo", name: "Cacao puro en polvo", group: "Snack", kcal: 228, protein: 19.6, carbs: 57.9, fat: 13.7, fiber: 37 },
  { id: "bedca_miel", name: "Miel", group: "Snack", kcal: 304, protein: 0.3, carbs: 82.4, fat: 0, fiber: 0 },
];

const storageKey = "fitpulse-data-v3";
const csvColumns = [
  "recordType",
  "id",
  "date",
  "name",
  "sex",
  "age",
  "heightCm",
  "weightKg",
  "bodyFatPct",
  "muscleKg",
  "proteinKg",
  "goalWeightKg",
  "bmrManual",
  "caloriesTarget",
  "proteinTarget",
  "carbTarget",
  "fatTarget",
  "fiberTarget",
  "sugarTarget",
  "distanceTargetKm",
  "foodId",
  "mealSlot",
  "foodName",
  "foodGroup",
  "grams",
  "kcal",
  "protein",
  "carbs",
  "fat",
  "fiber",
  "sugar",
  "notes",
  "move",
  "distanceKm",
];

const routes = [
  { id: "summary", label: "Resumen", color: palette.move },
  { id: "nutrition", label: "Nutricion", color: palette.exercise },
  { id: "trends", label: "Tendencias", color: palette.yellow },
  { id: "exercise", label: "Ejercicio", color: palette.orange },
  { id: "body", label: "Peso", color: palette.blue },
];

function routeFromHash() {
  const hash = window.location.hash.replace("#", "");
  return routes.some((route) => route.id === hash) ? hash : "summary";
}

const state = {
  route: routeFromHash(),
  data: null,
  toast: "",
  showProfile: false,
  period: {
    mode: "day",
    date: localDate(),
    week: localDate(),
    from: dateDaysAgo(11),
    to: localDate(),
    month: localDate().slice(0, 7),
    year: localDate().slice(0, 4),
  },
};

let toastTimer = null;

function uid(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function localDate(input = new Date()) {
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function normalizeDateInput(value, fallback = localDate()) {
  const text = String(value || "").trim();

  if (!text) {
    return fallback;
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return text;
  }

  const slashMatch = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
  if (slashMatch) {
    const [, day, month, yearRaw] = slashMatch;
    const year = yearRaw.length === 2 ? `20${yearRaw}` : yearRaw;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const parsed = new Date(text);
  if (!Number.isNaN(parsed.getTime())) {
    return localDate(parsed);
  }

  return fallback;
}

function dateDaysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return localDate(date);
}

function addDays(dateString, days) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return localDate(date);
}

function daysBetween(from, to) {
  const start = new Date(from);
  const end = new Date(to);
  const diff = Math.round((end - start) / 86400000);
  return Number.isFinite(diff) ? diff : 0;
}

function datesBetween(from, to) {
  const start = from <= to ? from : to;
  const end = from <= to ? to : from;
  const days = clamp(daysBetween(start, end), 0, 730);
  return Array.from({ length: days + 1 }, (_, index) => addDays(start, index));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

function safeNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function parseNumberish(value, fallback = 0) {
  if (value == null || value === "") {
    return fallback;
  }

  let normalized = String(value).trim().replace(/\s/g, "");
  if (normalized.includes(",") && normalized.includes(".")) {
    normalized = normalized.replace(/\./g, "").replace(",", ".");
  } else if (normalized.includes(",")) {
    normalized = normalized.replace(",", ".");
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatNumber(value, decimals = 0) {
  return new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(value);
}

function formatShortDate(dateString) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
  }).format(new Date(dateString));
}

function formatDayLabel(dateString) {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "short",
  })
    .format(new Date(dateString))
    .replace(".", "")
    .slice(0, 1)
    .toUpperCase();
}

function initials(name) {
  return String(name || "FP")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function average(list) {
  if (!list.length) {
    return 0;
  }
  return list.reduce((sum, value) => sum + value, 0) / list.length;
}

function sumBy(list, getter) {
  return list.reduce((sum, item) => sum + getter(item), 0);
}

function pct(value, target) {
  return target === 0 ? 0 : (value / target) * 100;
}

function distributeTotal(total, weights) {
  let remaining = total;

  return weights.map((weight, index) => {
    if (index === weights.length - 1) {
      return Math.max(0, Math.round(remaining));
    }

    const share = Math.round(total * weight);
    remaining -= share;
    return Math.max(0, share);
  });
}

function makeHourlyMove(total) {
  return distributeTotal(total, [0.04, 0.05, 0.05, 0.08, 0.1, 0.08, 0.13, 0.15, 0.12, 0.1, 0.06, 0.04]);
}

function createDefaultData() {
  const activityTemplates = [
    { move: 390, distanceKm: 5.2 },
    { move: 420, distanceKm: 5.8 },
    { move: 445, distanceKm: 6.2 },
    { move: 480, distanceKm: 6.9 },
    { move: 515, distanceKm: 7.3 },
    { move: 468, distanceKm: 6.7 },
    { move: 550, distanceKm: 7.9 },
    { move: 575, distanceKm: 8.0 },
    { move: 530, distanceKm: 7.7 },
    { move: 598, distanceKm: 8.2 },
    { move: 610, distanceKm: 8.4 },
    { move: 620, distanceKm: 8.4 },
  ];

  const activity = activityTemplates.map((template, index) => {
    const date = dateDaysAgo(activityTemplates.length - index - 1);

    return {
      id: uid("act"),
      date,
      move: template.move,
      distanceKm: template.distanceKm,
      hourlyMove: makeHourlyMove(template.move),
    };
  });

  const meals = [
    {
      id: uid("meal"),
      date: localDate(),
      mealSlot: "Desayuno",
      foodName: "Skyr con avena y frutos rojos",
      foodGroup: "Desayuno",
      grams: 320,
      kcal: 430,
      protein: 31,
      carbs: 48,
      fat: 10,
      fiber: 8,
      notes: "",
    },
    {
      id: uid("meal"),
      date: localDate(),
      mealSlot: "Comida",
      foodName: "Pollo a la plancha con arroz",
      foodGroup: "Proteina",
      grams: 420,
      kcal: 640,
      protein: 56,
      carbs: 54,
      fat: 16,
      fiber: 4,
      notes: "Post entreno",
    },
    {
      id: uid("meal"),
      date: localDate(),
      mealSlot: "Snack",
      foodName: "Batido de whey con platano",
      foodGroup: "Snack",
      grams: 280,
      kcal: 290,
      protein: 30,
      carbs: 32,
      fat: 4,
      fiber: 3,
      notes: "",
    },
    {
      id: uid("meal"),
      date: localDate(),
      mealSlot: "Cena",
      foodName: "Salmon con patata y brocoli",
      foodGroup: "Cena",
      grams: 380,
      kcal: 480,
      protein: 38,
      carbs: 22,
      fat: 28,
      fiber: 5,
      notes: "",
    },
    {
      id: uid("meal"),
      date: dateDaysAgo(1),
      mealSlot: "Comida",
      foodName: "Pasta con pavo",
      foodGroup: "Carbohidrato",
      grams: 390,
      kcal: 610,
      protein: 42,
      carbs: 70,
      fat: 12,
      fiber: 5,
      notes: "",
    },
    {
      id: uid("meal"),
      date: dateDaysAgo(1),
      mealSlot: "Cena",
      foodName: "Tortilla con ensalada",
      foodGroup: "Cena",
      grams: 310,
      kcal: 410,
      protein: 29,
      carbs: 14,
      fat: 24,
      fiber: 4,
      notes: "",
    },
    {
      id: uid("meal"),
      date: dateDaysAgo(2),
      mealSlot: "Desayuno",
      foodName: "Yogur griego con banana",
      foodGroup: "Desayuno",
      grams: 260,
      kcal: 360,
      protein: 24,
      carbs: 34,
      fat: 11,
      fiber: 4,
      notes: "",
    },
    {
      id: uid("meal"),
      date: dateDaysAgo(2),
      mealSlot: "Comida",
      foodName: "Ternera magra con boniato",
      foodGroup: "Proteina",
      grams: 410,
      kcal: 670,
      protein: 52,
      carbs: 46,
      fat: 24,
      fiber: 6,
      notes: "",
    },
  ];

  const bodyRecords = [
    { id: uid("body"), date: dateDaysAgo(35), weightKg: 75.6, bodyFatPct: 17.2, muscleKg: 35.4, proteinKg: 11.8 },
    { id: uid("body"), date: dateDaysAgo(28), weightKg: 75.2, bodyFatPct: 17.0, muscleKg: 35.6, proteinKg: 11.9 },
    { id: uid("body"), date: dateDaysAgo(21), weightKg: 74.9, bodyFatPct: 16.8, muscleKg: 35.7, proteinKg: 12.0 },
    { id: uid("body"), date: dateDaysAgo(14), weightKg: 74.6, bodyFatPct: 16.6, muscleKg: 35.8, proteinKg: 12.0 },
    { id: uid("body"), date: dateDaysAgo(7), weightKg: 74.4, bodyFatPct: 16.5, muscleKg: 35.9, proteinKg: 12.1 },
    { id: uid("body"), date: localDate(), weightKg: 74.2, bodyFatPct: 16.4, muscleKg: 36.0, proteinKg: 12.1 },
  ];

  return {
    profile: {
      name: "Juli Perez",
      sex: "masculino",
      age: 31,
      heightCm: 178,
      weightKg: 74.2,
      bodyFatPct: 16.4,
      bmrManual: 0,
      goalWeightKg: 72.5,
    },
    goals: {
      caloriesTarget: 2300,
      proteinTarget: 150,
      carbTarget: 260,
      fatTarget: 70,
      fiberTarget: 30,
      sugarTarget: 50,
      distanceTargetKm: 8,
    },
    customFoods: [],
    meals,
    bodyRecords,
    activity,
  };
}

function normalizeFood(food) {
  return {
    id: food.id || uid("food"),
    name: String(food.name || food.foodName || "Alimento propio"),
    group: String(food.group || food.foodGroup || "Personal"),
    kcal: parseNumberish(food.kcal),
    protein: parseNumberish(food.protein),
    carbs: parseNumberish(food.carbs),
    fat: parseNumberish(food.fat),
    fiber: parseNumberish(food.fiber),
    sugar: parseNumberish(food.sugar ?? food.sugars ?? food.azucares, estimateSugar(food)),
    source: String(food.source || "personal"),
  };
}

function normalizeMeal(meal) {
  return {
    id: meal.id || uid("meal"),
    date: normalizeDateInput(meal.date),
    foodId: String(meal.foodId || ""),
    mealSlot: String(meal.mealSlot || "Comida"),
    foodName: String(meal.foodName || meal.name || "Alimento"),
    foodGroup: String(meal.foodGroup || "General"),
    grams: parseNumberish(meal.grams),
    kcal: parseNumberish(meal.kcal),
    protein: parseNumberish(meal.protein),
    carbs: parseNumberish(meal.carbs),
    fat: parseNumberish(meal.fat),
    fiber: parseNumberish(meal.fiber),
    sugar: parseNumberish(meal.sugar ?? meal.sugars ?? meal.azucares, estimateSugar(meal)),
    notes: String(meal.notes || ""),
  };
}

function normalizeBodyRecord(record) {
  const weightKg = parseNumberish(record.weightKg);
  return {
    id: record.id || uid("body"),
    date: normalizeDateInput(record.date),
    weightKg,
    bodyFatPct: parseNumberish(record.bodyFatPct),
    muscleKg: parseNumberish(record.muscleKg, weightKg ? weightKg * 0.48 : 0),
    proteinKg: parseNumberish(record.proteinKg, weightKg ? weightKg * 0.16 : 0),
  };
}

function normalizeActivityEntry(entry) {
  const move = parseNumberish(entry.move);

  return {
    id: entry.id || uid("act"),
    date: normalizeDateInput(entry.date),
    move,
    distanceKm: parseNumberish(entry.distanceKm),
    hourlyMove: Array.isArray(entry.hourlyMove) && entry.hourlyMove.length ? entry.hourlyMove.map((value) => parseNumberish(value)) : makeHourlyMove(move),
  };
}

function normalizeAppData(input) {
  const fallback = createDefaultData();
  const source = input || fallback;
  const mealsSource = Array.isArray(source.meals) ? source.meals : fallback.meals;
  const bodySource = Array.isArray(source.bodyRecords) ? source.bodyRecords : fallback.bodyRecords;
  const activitySource = Array.isArray(source.activity) ? source.activity : fallback.activity;
  const customFoodsSource = Array.isArray(source.customFoods) ? source.customFoods : fallback.customFoods;

  const data = {
    profile: {
      ...fallback.profile,
      ...(source.profile || {}),
    },
    goals: {
      ...fallback.goals,
      ...(source.goals || {}),
    },
    customFoods: customFoodsSource.map(normalizeFood),
    meals: mealsSource.map(normalizeMeal),
    bodyRecords: bodySource.map(normalizeBodyRecord),
    activity: activitySource.map(normalizeActivityEntry),
  };

  data.meals.sort((left, right) => `${right.date}${right.id}`.localeCompare(`${left.date}${left.id}`));
  data.bodyRecords.sort((left, right) => right.date.localeCompare(left.date));
  data.activity.sort((left, right) => left.date.localeCompare(right.date));

  const latestBody = data.bodyRecords[0];
  if (latestBody) {
    data.profile.weightKg = latestBody.weightKg || data.profile.weightKg;
    data.profile.bodyFatPct = latestBody.bodyFatPct || data.profile.bodyFatPct;
  }

  return data;
}

function loadAppData() {
  try {
    const raw = window.localStorage.getItem(storageKey);
    return normalizeAppData(raw ? JSON.parse(raw) : createDefaultData());
  } catch (error) {
    return normalizeAppData(createDefaultData());
  }
}

function persistData() {
  window.localStorage.setItem(storageKey, JSON.stringify(state.data));
}

function getTodayLabel() {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

function routeTitle(route) {
  const titles = {
    summary: "Control de dieta",
    nutrition: "Nutricion diaria",
    trends: "Tendencias",
    exercise: "Ejercicio",
    body: "Peso y medidas",
  };
  return titles[route];
}

function routeSubtitle(route) {
  const subtitles = {
    summary: "Ingesta, quemado estimado, macros y peso.",
    nutrition: "Elige alimentos de la base o añade productos por etiqueta.",
    trends: "Peso, deficit, adherencia y macros a lo largo del tiempo.",
    exercise: "Movimiento, distancia y gasto activo diario.",
    body: "Mediciones de peso, grasa, musculo y proteina.",
  };
  return subtitles[route];
}

function getTodayActivity(data) {
  const today = localDate();
  const activity = data.activity.find((item) => item.date === today);
  return activity || data.activity[data.activity.length - 1] || normalizeActivityEntry({});
}

function getActivityOnDate(data, date) {
  return data.activity.find((item) => item.date === date) || normalizeActivityEntry({ date });
}

function getLatestBodyRecord(data) {
  return (
    data.bodyRecords[0] ||
    normalizeBodyRecord({
      date: localDate(),
      weightKg: data.profile.weightKg,
      bodyFatPct: data.profile.bodyFatPct,
    })
  );
}

function getPreviousBodyRecord(data) {
  return data.bodyRecords[1] || getLatestBodyRecord(data);
}

function getMealsForDate(data, date) {
  return data.meals.filter((meal) => meal.date === date);
}

function totalsFromMeals(meals) {
  return meals.reduce(
    (totals, meal) => {
      totals.kcal += meal.kcal;
      totals.protein += meal.protein;
      totals.carbs += meal.carbs;
      totals.fat += meal.fat;
      totals.fiber += meal.fiber;
      totals.sugar += meal.sugar;
      return totals;
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0 },
  );
}

function getDailyTotalsMap(data) {
  return data.meals.reduce((map, meal) => {
    if (!map.has(meal.date)) {
      map.set(meal.date, { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, count: 0 });
    }
    const entry = map.get(meal.date);
    entry.kcal += meal.kcal;
    entry.protein += meal.protein;
    entry.carbs += meal.carbs;
    entry.fat += meal.fat;
    entry.fiber += meal.fiber;
    entry.sugar += meal.sugar;
    entry.count += 1;
    return map;
  }, new Map());
}

function getDateWindow(days) {
  return Array.from({ length: days }, (_, index) => dateDaysAgo(days - index - 1));
}

function getSeriesForDates(dates, getter) {
  return dates.map((date) => getter(date));
}

function monthBounds(monthValue) {
  const [year, month] = String(monthValue || localDate().slice(0, 7)).split("-").map(Number);
  const first = localDate(new Date(year, month - 1, 1));
  const last = localDate(new Date(year, month, 0));
  return { from: first, to: last };
}

function weekBounds(dateValue) {
  const selected = new Date(normalizeDateInput(dateValue));
  const day = selected.getDay() || 7;
  selected.setDate(selected.getDate() - day + 1);
  const from = localDate(selected);
  selected.setDate(selected.getDate() + 6);
  return { from, to: localDate(selected) };
}

function yearBounds(yearValue) {
  const year = Number(yearValue) || Number(localDate().slice(0, 4));
  return { from: `${year}-01-01`, to: `${year}-12-31` };
}

function getSelectedRange(period = state.period) {
  if (period.mode === "week") {
    return weekBounds(period.week || period.date);
  }

  if (period.mode === "month") {
    return monthBounds(period.month);
  }

  if (period.mode === "year") {
    return yearBounds(period.year);
  }

  if (period.mode === "range") {
    return {
      from: period.from <= period.to ? period.from : period.to,
      to: period.from <= period.to ? period.to : period.from,
    };
  }

  return { from: period.date, to: period.date };
}

function getSelectedDates(period = state.period) {
  const range = getSelectedRange(period);
  return datesBetween(range.from, range.to);
}

function getPeriodLabel(period = state.period) {
  const range = getSelectedRange(period);

  if (period.mode === "day") {
    return formatShortDate(period.date);
  }

  if (period.mode === "month") {
    return new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" }).format(new Date(`${period.month}-02`));
  }

  if (period.mode === "week") {
    return `Semana ${formatShortDate(range.from)} - ${formatShortDate(range.to)}`;
  }

  if (period.mode === "year") {
    return String(period.year);
  }

  return `${formatShortDate(range.from)} - ${formatShortDate(range.to)}`;
}

function getMealsForDates(data, dates) {
  const selected = new Set(dates);
  return data.meals.filter((meal) => selected.has(meal.date));
}

function getActivityForDates(data, dates) {
  const selected = new Set(dates);
  return data.activity.filter((item) => selected.has(item.date));
}

function getBodyRecordsForDates(data, dates) {
  const selected = new Set(dates);
  return data.bodyRecords.filter((record) => selected.has(record.date));
}

function sumActivityForDates(data, dates) {
  return getActivityForDates(data, dates).reduce(
    (totals, entry) => {
      totals.move += entry.move;
      totals.distanceKm += entry.distanceKm;
      totals.count += 1;
      return totals;
    },
    { move: 0, distanceKm: 0, count: 0 },
  );
}

function goalsForDays(goals, dayCount) {
  return {
    caloriesTarget: goals.caloriesTarget * dayCount,
    proteinTarget: goals.proteinTarget * dayCount,
    carbTarget: goals.carbTarget * dayCount,
    fatTarget: goals.fatTarget * dayCount,
    fiberTarget: goals.fiberTarget * dayCount,
    sugarTarget: goals.sugarTarget * dayCount,
    distanceTargetKm: goals.distanceTargetKm * dayCount,
  };
}

function latestBodyForRange(data, dates) {
  const end = dates[dates.length - 1] || localDate();
  return data.bodyRecords.find((record) => record.date <= end) || getLatestBodyRecord(data);
}

function previousBodyBeforeRange(data, dates) {
  const start = dates[0] || localDate();
  const latest = latestBodyForRange(data, dates);
  return data.bodyRecords.find((record) => record.date < start) || data.bodyRecords.find((record) => record.id !== latest.id) || latest;
}

function bucketDates(dates, mode = state.period.mode) {
  if (mode === "day") {
    return [
      { label: "Desayuno", dates, mealSlot: "Desayuno" },
      { label: "Comida", dates, mealSlot: "Comida" },
      { label: "Cena", dates, mealSlot: "Cena" },
      { label: "Snack", dates, mealSlot: "Snack" },
    ];
  }

  if (mode === "week") {
    return dates.map((date) => ({ label: formatDayLabel(date), dates: [date] }));
  }

  if (mode === "year" || dates.length > 62) {
    const map = new Map();
    dates.forEach((date) => {
      const key = date.slice(0, 7);
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key).push(date);
    });
    return Array.from(map.entries()).map(([key, bucketDatesValue]) => ({
      label: new Intl.DateTimeFormat("es-ES", { month: "short" }).format(new Date(`${key}-02`)),
      dates: bucketDatesValue,
    }));
  }

  return dates.map((date) => ({ label: formatShortDate(date), dates: [date] }));
}

function buildBucketSeries(data, dates, getter, mode = state.period.mode) {
  return bucketDates(dates, mode).map((bucket) => {
    const value = getter(bucket);
    return { label: bucket.label, value, dayCount: bucket.dates.length };
  });
}

function bucketTargetValue(dailyTarget, series) {
  if (!dailyTarget || !series.length) {
    return 0;
  }

  return dailyTarget * average(series.map((item) => item.dayCount || 1));
}

function getBodyValueOnDate(data, date, key) {
  const match = data.bodyRecords.find((record) => record.date <= date);
  if (match) {
    return safeNumber(match[key]);
  }

  if (key === "weightKg") {
    return safeNumber(data.profile.weightKg);
  }

  if (key === "bodyFatPct") {
    return safeNumber(data.profile.bodyFatPct);
  }

  if (key === "muscleKg") {
    return safeNumber(data.profile.weightKg) * 0.48;
  }

  if (key === "proteinKg") {
    return safeNumber(data.profile.weightKg) * 0.16;
  }

  return 0;
}

function getActivityValueOnDate(data, date, key) {
  const match = data.activity.find((item) => item.date === date);
  return match ? safeNumber(match[key]) : 0;
}

function getDailyTotalsOnDate(data, date) {
  return totalsFromMeals(getMealsForDate(data, date));
}

function estimateBasalMetabolism(profile) {
  const weight = safeNumber(profile.weightKg, 74);
  const height = safeNumber(profile.heightCm, 175);
  const age = safeNumber(profile.age, 30);
  const sexFactor = profile.sex === "femenino" ? -161 : 5;
  const manual = parseNumberish(profile.bmrManual);

  if (manual > 0) {
    return Math.round(manual);
  }

  return Math.round(10 * weight + 6.25 * height - 5 * age + sexFactor);
}

function getAllFoods(data = state.data) {
  return [...foodDatabase.map(normalizeFood), ...(data?.customFoods || []).map(normalizeFood)].sort((left, right) => left.name.localeCompare(right.name, "es"));
}

function getFoodById(id) {
  return getAllFoods().find((food) => food.id === id);
}

function estimateSugar(item) {
  const carbs = parseNumberish(item.carbs);
  const fiber = parseNumberish(item.fiber);
  const name = normalizeSearchText(item.name || item.foodName || "");
  const group = normalizeSearchText(item.group || item.foodGroup || "");

  if (!carbs) {
    return 0;
  }

  if (group.includes("fruta") || /platano|manzana|naranja|fresa|arandano|pera|melocoton|kiwi|uva|melon|sandia|pina|mango|frambuesa|mandarina|chirimoyo/.test(name)) {
    return Math.round(Math.max(0, carbs - fiber) * 10) / 10;
  }

  if (group.includes("lacteo") || /leche|yogur|kefir|skyr|queso fresco|requeson/.test(name)) {
    return Math.round(Math.min(carbs, Math.max(0, carbs - 0.2)) * 10) / 10;
  }

  if (/miel/.test(name)) {
    return Math.round(carbs * 10) / 10;
  }

  if (group.includes("snack") || /galleta|chocolate|cacao|tortita|patatas fritas/.test(name)) {
    return Math.round(Math.min(carbs, carbs * 0.45) * 10) / 10;
  }

  if (group.includes("verdura") || /tomate|zanahoria|cebolla|pimiento|calabaza|gazpacho|salmorejo/.test(name)) {
    return Math.round(Math.min(carbs, Math.max(0, carbs - fiber) * 0.7) * 10) / 10;
  }

  if (group.includes("plato preparado")) {
    return Math.round(Math.min(carbs, carbs * 0.18) * 10) / 10;
  }

  if (group.includes("carbohidrato") || group.includes("legumbre")) {
    return Math.round(Math.min(carbs, carbs * 0.04) * 10) / 10;
  }

  return Math.round(Math.min(carbs, carbs * 0.1) * 10) / 10;
}

function scaleFood(food, grams) {
  const factor = grams / 100;
  return {
    kcal: Math.round(food.kcal * factor),
    protein: Math.round(food.protein * factor * 10) / 10,
    carbs: Math.round(food.carbs * factor * 10) / 10,
    fat: Math.round(food.fat * factor * 10) / 10,
    fiber: Math.round(food.fiber * factor * 10) / 10,
    sugar: Math.round(food.sugar * factor * 10) / 10,
  };
}

function getBurnedForDates(data, dates) {
  const activity = sumActivityForDates(data, dates);
  return estimateBasalMetabolism(data.profile) * dates.length + activity.move;
}

function buildDietMetrics(data, dates = getSelectedDates()) {
  const totals = totalsFromMeals(getMealsForDates(data, dates));
  const goals = goalsForDays(data.goals, dates.length);
  const burned = getBurnedForDates(data, dates);
  const deficit = burned - totals.kcal;
  const latest = latestBodyForRange(data, dates);
  const previous = previousBodyBeforeRange(data, dates);

  return [
    {
      label: "Ingesta",
      value: totals.kcal,
      unit: "kcal",
      caption: `${formatNumber(Math.round(pct(totals.kcal, goals.caloriesTarget)))}% de la meta del periodo`,
      accent: palette.move,
    },
    {
      label: "Quemado estimado",
      value: burned,
      unit: "kcal",
      caption: `Base + actividad diaria`,
      accent: palette.orange,
    },
    {
      label: "Balance",
      value: deficit,
      unit: "kcal",
      caption: deficit >= 0 ? "Deficit estimado" : "Superavit estimado",
      accent: deficit >= 0 ? palette.exercise : palette.red,
    },
    {
      label: "Peso",
      value: latest.weightKg,
      unit: "kg",
      caption: `${latest.weightKg - previous.weightKg >= 0 ? "+" : ""}${formatNumber(latest.weightKg - previous.weightKg, 1)} kg vs anterior`,
      accent: palette.blue,
      decimals: 1,
    },
  ];
}

function buildSummaryMetrics(data) {
  const today = localDate();
  const totals = getDailyTotalsOnDate(data, today);
  const activity = getTodayActivity(data);
  const remaining = data.goals.caloriesTarget - totals.kcal;
  const proteinProgress = pct(totals.protein, data.goals.proteinTarget);
  const distanceProgress = pct(activity.distanceKm, data.goals.distanceTargetKm);
  const basal = estimateBasalMetabolism(data.profile);
  const burned = basal + activity.move;

  return [
    {
      label: "Kcal consumidas",
      value: totals.kcal,
      unit: "kcal",
      caption: remaining >= 0 ? `${formatNumber(remaining)} kcal libres` : `${formatNumber(Math.abs(remaining))} kcal sobre`,
      accent: palette.move,
    },
    {
      label: "Proteina",
      value: totals.protein,
      unit: "g",
      caption: `${formatNumber(Math.round(proteinProgress))}% de la meta`,
      accent: palette.exercise,
    },
    {
      label: "Movimiento",
      value: activity.move,
      unit: "kcal",
      caption: `${formatNumber(burned)} kcal quemadas hoy`,
      accent: palette.orange,
    },
    {
      label: "Distancia",
      value: activity.distanceKm,
      unit: "km",
      caption: `${formatNumber(Math.round(distanceProgress))}% del objetivo`,
      accent: palette.violet,
      decimals: 1,
    },
  ];
}

function buildNutritionMetrics(data) {
  const dates = getSelectedDates();
  const totals = totalsFromMeals(getMealsForDates(data, dates));
  const goals = goalsForDays(data.goals, dates.length);
  const burned = getBurnedForDates(data, dates);
  const balance = burned - totals.kcal;

  return [
    {
      label: "Balance energetico",
      value: balance,
      unit: "kcal",
      caption: `Quemado estimado ${formatNumber(burned)}`,
      accent: balance >= 0 ? palette.exercise : palette.red,
    },
    {
      label: "Carbohidratos",
      value: totals.carbs,
      unit: "g",
      caption: `${formatNumber(Math.round(pct(totals.carbs, goals.carbTarget)))}% completado`,
      accent: palette.blue,
    },
    {
      label: "Grasas",
      value: totals.fat,
      unit: "g",
      caption: `${formatNumber(Math.round(pct(totals.fat, goals.fatTarget)))}% del objetivo`,
      accent: palette.yellow,
    },
    {
      label: "Fibra",
      value: totals.fiber,
      unit: "g",
      caption: `${formatNumber(Math.round(pct(totals.fiber, goals.fiberTarget)))}% cubierta`,
      accent: palette.cyan,
    },
    {
      label: "Azucares",
      value: totals.sugar,
      unit: "g",
      caption: `${formatNumber(Math.round(pct(totals.sugar, goals.sugarTarget)))}% del objetivo`,
      accent: palette.orange,
    },
  ];
}

function buildBodyMetrics(data, dates = getSelectedDates()) {
  const latest = latestBodyForRange(data, dates);
  const previous = previousBodyBeforeRange(data, dates);
  const deltaWeight = latest.weightKg - previous.weightKg;
  const deltaFat = latest.bodyFatPct - previous.bodyFatPct;
  const deltaMuscle = latest.muscleKg - previous.muscleKg;
  const deltaProtein = latest.proteinKg - previous.proteinKg;

  return [
    {
      label: "Peso actual",
      value: latest.weightKg,
      unit: "kg",
      caption: `${deltaWeight >= 0 ? "+" : ""}${formatNumber(deltaWeight, 1)} kg vs anterior`,
      accent: palette.blue,
      decimals: 1,
    },
    {
      label: "Grasa corporal",
      value: latest.bodyFatPct,
      unit: "%",
      caption: `${deltaFat >= 0 ? "+" : ""}${formatNumber(deltaFat, 1)}% vs anterior`,
      accent: palette.violet,
      decimals: 1,
    },
    {
      label: "Musculo",
      value: latest.muscleKg,
      unit: "kg",
      caption: `${deltaMuscle >= 0 ? "+" : ""}${formatNumber(deltaMuscle, 1)} kg vs anterior`,
      accent: palette.exercise,
      decimals: 1,
    },
    {
      label: "Proteina corporal",
      value: latest.proteinKg,
      unit: "kg",
      caption: `${deltaProtein >= 0 ? "+" : ""}${formatNumber(deltaProtein, 1)} kg vs anterior`,
      accent: palette.cyan,
      decimals: 1,
    },
  ];
}

function buildExerciseMetrics(data, dates = getSelectedDates()) {
  const activity = sumActivityForDates(data, dates);
  const basal = estimateBasalMetabolism(data.profile) * dates.length;
  const burned = basal + activity.move;
  const distanceGoal = state.data.goals.distanceTargetKm * dates.length;
  const dayCount = Math.max(dates.length, 1);

  return [
    {
      label: "Movimiento",
      value: activity.move,
      unit: "kcal",
      caption: `${formatNumber(Math.round(activity.move / dayCount))} kcal de media diaria`,
      accent: palette.orange,
    },
    {
      label: "Distancia",
      value: activity.distanceKm,
      unit: "km",
      caption: `${formatNumber(Math.round(pct(activity.distanceKm, distanceGoal)))}% del objetivo`,
      accent: palette.violet,
      decimals: 1,
    },
    {
      label: "Quemado total",
      value: burned,
      unit: "kcal",
      caption: `Base ${formatNumber(basal)} + actividad`,
      accent: palette.move,
    },
    {
      label: "Dias registrados",
      value: activity.count,
      unit: "",
      caption: `${formatNumber(Math.round(pct(activity.count, dayCount)))}% del periodo`,
      accent: palette.cyan,
    },
  ];
}

function buildTrendCards(data, dates = getSelectedDates()) {
  const dailyTotalsMap = getDailyTotalsMap(data);
  const intakeSeries = getSeriesForDates(dates, (date) => (dailyTotalsMap.get(date)?.kcal || 0));
  const burnSeries = getSeriesForDates(dates, (date) => estimateBasalMetabolism(data.profile) + getActivityValueOnDate(data, date, "move"));
  const balanceSeries = intakeSeries.map((value, index) => burnSeries[index] - value);
  const proteinSeries = getSeriesForDates(dates, (date) => (dailyTotalsMap.get(date)?.protein || 0));
  const weightSeries = getSeriesForDates(dates, (date) => getBodyValueOnDate(data, date, "weightKg"));
  const fiberSeries = getSeriesForDates(dates, (date) => (dailyTotalsMap.get(date)?.fiber || 0));
  const sugarSeries = getSeriesForDates(dates, (date) => (dailyTotalsMap.get(date)?.sugar || 0));
  const adherenceSeries = getSeriesForDates(dates, (date) => clamp(((dailyTotalsMap.get(date)?.count || 0) / 3) * 100, 0, 100));

  return [
    {
      label: "Deficit medio",
      detail: "Quemado menos ingesta",
      value: formatNumber(average(balanceSeries), 0),
      unit: "kcal",
      accent: palette.move,
      series: balanceSeries,
    },
    {
      label: "Proteina media",
      detail: "Consistencia de ingesta",
      value: formatNumber(average(proteinSeries), 0),
      unit: "g",
      accent: palette.exercise,
      series: proteinSeries,
      target: data.goals.proteinTarget,
    },
    {
      label: "Peso",
      detail: "Tendencia de medidas",
      value: formatNumber(weightSeries[weightSeries.length - 1], 1),
      unit: "kg",
      accent: palette.blue,
      series: weightSeries,
      target: data.profile.goalWeightKg,
    },
    {
      label: "Ingesta media",
      detail: "Calorias registradas",
      value: formatNumber(average(intakeSeries), 0),
      unit: "kcal",
      accent: palette.violet,
      series: intakeSeries,
      target: data.goals.caloriesTarget,
    },
    {
      label: "Fibra",
      detail: "Media diaria",
      value: formatNumber(average(fiberSeries), 0),
      unit: "g",
      accent: palette.cyan,
      series: fiberSeries,
      target: data.goals.fiberTarget,
    },
    {
      label: "Azucares",
      detail: "Media diaria",
      value: formatNumber(average(sugarSeries), 0),
      unit: "g",
      accent: palette.orange,
      series: sugarSeries,
      target: data.goals.sugarTarget,
    },
    {
      label: "Adherencia",
      detail: "Dias con registros",
      value: formatNumber(average(adherenceSeries.slice(-7)), 0),
      unit: "%",
      accent: palette.yellow,
      series: adherenceSeries,
    },
  ];
}

function buildIntakeSeries(data) {
  const dates = getSelectedDates();
  return buildBucketSeries(
    data,
    dates,
    (bucket) => {
      if (bucket.mealSlot) {
        return sumBy(getMealsForDates(data, bucket.dates).filter((meal) => meal.mealSlot === bucket.mealSlot), (meal) => meal.kcal);
      }
      return totalsFromMeals(getMealsForDates(data, bucket.dates)).kcal;
    },
    state.period.mode,
  );
}

function AppShell() {
  const profileName = escapeHtml(state.data.profile.name);

  return `
    <div class="app-shell">
      <header class="topbar">
        <div>
          <p class="eyebrow">${getTodayLabel()}</p>
          <h1 class="headline">${routeTitle(state.route)}</h1>
          <p class="subheadline">${routeSubtitle(state.route)}</p>
        </div>
        <button class="profile-chip" type="button" data-action="open-profile" aria-label="Abrir perfil de ${profileName}">
          ${escapeHtml(initials(state.data.profile.name))}
        </button>
      </header>
      <main class="route-panel" aria-live="polite">
        ${screens[state.route]()}
      </main>
    </div>
    <input id="csv-input" type="file" accept=".csv,text/csv" hidden />
    ${GlassTabBar()}
    ${state.showProfile ? ProfileModal() : ""}
    ${Toast()}
  `;
}

function ProfileModal() {
  return `
    <div class="modal-backdrop" data-action="close-profile" role="presentation">
      <section class="profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title">
        <div class="card-header">
          <div>
            <h3 id="profile-title">Perfil y datos generales</h3>
            <p>Datos personales, objetivos y archivo CSV.</p>
          </div>
          <button class="icon-button modal-close" type="button" data-action="close-profile">Cerrar</button>
        </div>
        <div class="profile-modal-grid">
          ${ProfileEditorCard()}
          ${CsvHubCard()}
        </div>
      </section>
    </div>
  `;
}

function Toast() {
  if (!state.toast) {
    return "";
  }

  return `
    <div class="toast" role="status" aria-live="polite">
      ${escapeHtml(state.toast)}
    </div>
  `;
}

function GlassTabBar() {
  return `
    <nav class="glass-tabbar" aria-label="Navegacion principal">
      ${routes
        .map(
          (route) => `
            <button
              class="tab-item"
              type="button"
              data-route="${route.id}"
              aria-selected="${state.route === route.id}"
              style="--tab-color:${route.color}"
            >
              <span class="tab-mark" aria-hidden="true"></span>
              <span class="tab-label">${route.label}</span>
            </button>
          `,
        )
        .join("")}
    </nav>
  `;
}

function DietBalanceCard() {
  const dates = getSelectedDates();
  const totals = totalsFromMeals(getMealsForDates(state.data, dates));
  const goals = goalsForDays(state.data.goals, dates.length);
  const burned = getBurnedForDates(state.data, dates);
  const deficit = burned - totals.kcal;
  const targetProgress = Math.min(pct(totals.kcal, goals.caloriesTarget), 140);
  const burnProgress = Math.min(pct(burned, Math.max(goals.caloriesTarget, 1)), 160);
  const latestBody = latestBodyForRange(state.data, dates);

  return `
    <section class="card activity-card" aria-label="Balance de dieta">
      <div class="card-header">
        <div>
          <h3>Ingesta vs quemado</h3>
          <p>Balance estimado para ajustar el peso.</p>
        </div>
        <span class="badge" style="--accent:${deficit >= 0 ? palette.exercise : palette.red}">
          ${deficit >= 0 ? "-" : "+"}${formatNumber(Math.abs(deficit))} kcal
        </span>
      </div>
      <div class="energy-layout">
        <div class="energy-score">
          <strong data-count="${Math.abs(deficit)}">${formatNumber(Math.abs(deficit))}</strong>
          <span>${deficit >= 0 ? "deficit" : "superavit"}</span>
        </div>
        <div class="macro-list">
          <div class="macro-row" style="--accent:${palette.move}; --progress-width:${Math.round(Math.min(targetProgress, 100))}%">
            <div class="macro-copy">
              <span>Ingesta</span>
              <span>${formatNumber(totals.kcal)} / ${formatNumber(goals.caloriesTarget)} kcal</span>
            </div>
            <div class="progress-track"><div class="progress-fill"></div></div>
          </div>
          <div class="macro-row" style="--accent:${palette.orange}; --progress-width:${Math.round(Math.min(burnProgress, 100))}%">
            <div class="macro-copy">
              <span>Quemado estimado</span>
              <span>${formatNumber(burned)} kcal</span>
            </div>
            <div class="progress-track"><div class="progress-fill"></div></div>
          </div>
          <div class="macro-row" style="--accent:${palette.blue}; --progress-width:${Math.round(Math.min(pct(getLatestBodyRecord(state.data).weightKg, state.data.profile.goalWeightKg), 100))}%">
            <div class="macro-copy">
              <span>Peso objetivo</span>
              <span>${formatNumber(latestBody.weightKg, 1)} / ${formatNumber(state.data.profile.goalWeightKg, 1)} kg</span>
            </div>
            <div class="progress-track"><div class="progress-fill"></div></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function MetricCard(metric) {
  const decimals = metric.decimals ?? 0;

  return `
    <article class="card metric-card" style="--accent:${metric.accent}">
      <div class="metric-content">
        <div class="metric-label">${escapeHtml(metric.label)}</div>
        <div>
          <div class="metric-value">
            <strong data-count="${metric.value}" data-decimals="${decimals}">${formatNumber(metric.value, decimals)}</strong>
            <span>${escapeHtml(metric.unit)}</span>
          </div>
          <div class="metric-caption">${escapeHtml(metric.caption)}</div>
        </div>
      </div>
    </article>
  `;
}

function MiniBarChart({ title, subtitle, values, color, badge, axis = ["", "", "", "", ""], target = 0 }) {
  const max = Math.max(...values, target, 1);
  const targetPos = target > 0 ? clamp(100 - (target / max) * 100, 0, 100) : 0;
  const axisIndexes =
    values.length <= 6
      ? values.map((_, index) => index)
      : [0, Math.floor((values.length - 1) * 0.25), Math.floor((values.length - 1) * 0.5), Math.floor((values.length - 1) * 0.75), values.length - 1];

  return `
    <section class="card chart-card">
      <div class="card-header">
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(subtitle)}</p>
        </div>
        <span class="badge" style="--accent:${color}">${escapeHtml(badge)}</span>
      </div>
      <div class="mini-bars" style="--bar-color:${color}; --bar-count:${values.length}; --target-pos:${targetPos}%" aria-hidden="true">
        ${target > 0 ? `<span class="chart-target-line"></span>` : ""}
        ${values
          .map((value, index) => {
            const height = Math.max(8, Math.round((value / max) * 100));
            return `
              <div class="bar">
                <div class="bar-fill" style="--height:${height}; --delay:${index * 32}ms"></div>
              </div>
            `;
          })
          .join("")}
      </div>
      <div class="chart-axis">
        ${axisIndexes.map((index) => `<span>${escapeHtml(axis[index] || "")}</span>`).join("")}
      </div>
    </section>
  `;
}

function MacroProgressCard() {
  const dates = getSelectedDates();
  const totals = totalsFromMeals(getMealsForDates(state.data, dates));
  const goals = goalsForDays(state.data.goals, dates.length);
  const rows = [
    { label: "Proteina", value: totals.protein, target: goals.proteinTarget, unit: "g", color: palette.exercise },
    { label: "Carbohidratos", value: totals.carbs, target: goals.carbTarget, unit: "g", color: palette.blue },
    { label: "Grasas", value: totals.fat, target: goals.fatTarget, unit: "g", color: palette.yellow },
    { label: "Azucares", value: totals.sugar, target: goals.sugarTarget, unit: "g", color: palette.orange },
  ];
  const averageProgress = Math.round(average(rows.map((row) => pct(row.value, row.target))));

  return `
    <section class="card macro-card">
      <div class="card-header">
        <div>
          <h3>Macros</h3>
          <p>Calculados desde lo que has metido hoy.</p>
        </div>
        <span class="badge" style="--accent:${palette.exercise}">${averageProgress}%</span>
      </div>
      <div class="macro-list">
        ${rows
          .map((row) => {
            const progress = Math.min(row.value / row.target, 1);
            return `
              <div class="macro-row" style="--accent:${row.color}; --progress-width:${Math.round(progress * 100)}%">
                <div class="macro-copy">
                  <span>${row.label}</span>
                  <span>${formatNumber(row.value)} / ${formatNumber(row.target)} ${row.unit}</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill"></div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function TrendCard(item) {
  return `
    <article class="card trend-card" style="--accent:${item.accent}">
      <div class="trend-top">
        <div class="trend-title">
          <h3>${escapeHtml(item.label)}</h3>
          <p>${escapeHtml(item.detail)}</p>
        </div>
        <div class="trend-number">${escapeHtml(item.value)}<span>${escapeHtml(item.unit)}</span></div>
      </div>
      ${Sparkline(item.series, item.target)}
    </article>
  `;
}

function Sparkline(series, target = 0) {
  const width = 120;
  const height = 64;
  const targetValues = target > 0 ? [target] : [];
  const min = Math.min(...series, ...targetValues);
  const max = Math.max(...series, ...targetValues);
  const range = max - min || 1;
  const points = series.map((value, index) => {
    const x = series.length <= 1 ? width / 2 : (index / (series.length - 1)) * width;
    const y = height - 8 - ((value - min) / range) * (height - 18);
    return [x, y];
  });
  const pointString = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const areaString = `0,64 ${pointString} 120,64`;
  const targetY = target > 0 ? height - 8 - ((target - min) / range) * (height - 18) : 0;

  return `
    <svg class="sparkline" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <line class="grid" x1="0" y1="20" x2="120" y2="20"></line>
      <line class="grid" x1="0" y1="44" x2="120" y2="44"></line>
      ${target > 0 ? `<line class="target" x1="0" y1="${targetY.toFixed(1)}" x2="120" y2="${targetY.toFixed(1)}"></line>` : ""}
      <polygon class="area" points="${areaString}"></polygon>
      <polyline class="line" points="${pointString}"></polyline>
    </svg>
  `;
}

function Field({ id, label, type = "text", name, value = "", min = "", step = "", placeholder = "", inputmode = "", options = [], wide = false }) {
  if (type === "select") {
    return `
      <div class="field ${wide ? "field-wide" : ""}">
        <label for="${id}">${escapeHtml(label)}</label>
        <select id="${id}" name="${name}">
          ${options
            .map(
              (option) => `
                <option value="${escapeHtml(option.value)}" ${option.value === value ? "selected" : ""}>
                  ${escapeHtml(option.label)}
                </option>
              `,
            )
            .join("")}
        </select>
      </div>
    `;
  }

  if (type === "textarea") {
    return `
      <div class="field ${wide ? "field-wide" : ""}">
        <label for="${id}">${escapeHtml(label)}</label>
        <textarea id="${id}" name="${name}" placeholder="${escapeHtml(placeholder)}">${escapeHtml(value)}</textarea>
      </div>
    `;
  }

  return `
    <div class="field ${wide ? "field-wide" : ""}">
      <label for="${id}">${escapeHtml(label)}</label>
      <input
        id="${id}"
        name="${name}"
        type="${type}"
        value="${escapeHtml(value)}"
        min="${min}"
        step="${step}"
        placeholder="${escapeHtml(placeholder)}"
        inputmode="${inputmode}"
      />
    </div>
  `;
}

function LogMealPanel() {
  const foods = getAllFoods();
  const defaultFood = foods.find((food) => food.id === "pollo_pechuga") || foods[0];
  const defaultDate = state.period.mode === "day" ? state.period.date : localDate();

  return `
    <form class="card form-card" id="meal-form" style="--accent:${palette.exercise}">
      <div class="card-header">
        <div>
          <h3>Registrar alimento</h3>
          <p>Busca o elige un alimento con macros por 100 g.</p>
        </div>
        <span class="badge" style="--accent:${palette.exercise}">${foods.length} alimentos</span>
      </div>
      <div class="form-grid form-grid-2">
        ${Field({ id: "meal-date", label: "Fecha", name: "date", type: "date", value: defaultDate })}
        ${Field({
          id: "meal-slot",
          label: "Momento",
          name: "mealSlot",
          type: "select",
          value: "Comida",
          options: [
            { value: "Desayuno", label: "Desayuno" },
            { value: "Comida", label: "Comida" },
            { value: "Cena", label: "Cena" },
            { value: "Snack", label: "Snack" },
          ],
        })}
        ${Field({ id: "food-search", label: "Buscar alimento", name: "foodSearch", placeholder: "pollo arroz yogur...", wide: true })}
        ${Field({
          id: "food-id",
          label: "Alimento",
          name: "foodId",
          type: "select",
          value: defaultFood.id,
          options: foods.map((food) => ({
            value: food.id,
            label: `${food.name} · ${food.group} · ${formatNumber(food.kcal)} kcal/100 g`,
          })),
          wide: true,
        })}
        ${Field({ id: "food-grams", label: "Cantidad", name: "grams", type: "number", min: "0", step: "1", inputmode: "decimal", placeholder: "gramos", value: 100 })}
        <div class="food-preview field-wide" id="food-preview">${FoodPreview(defaultFood, 100)}</div>
        ${Field({ id: "food-notes", label: "Notas", name: "notes", type: "textarea", placeholder: "Opcional", wide: true })}
        <button class="primary-button form-submit field-wide" type="submit">Guardar alimento</button>
      </div>
    </form>
  `;
}

function FoodPreview(food, grams) {
  const scaled = scaleFood(food, grams);

  return `
    <div class="preview-title">
      <strong>${escapeHtml(food.name)}</strong>
      <span>${escapeHtml(food.group)} · por ${formatNumber(grams)} g</span>
    </div>
    <div class="preview-macros">
      <span>${formatNumber(scaled.kcal)} kcal</span>
      <span>${formatNumber(scaled.protein, 1)}P</span>
      <span>${formatNumber(scaled.carbs, 1)}C</span>
      <span>${formatNumber(scaled.fat, 1)}G</span>
      <span>${formatNumber(scaled.fiber, 1)} fibra</span>
      <span>${formatNumber(scaled.sugar, 1)} azucares</span>
    </div>
  `;
}

function PeriodControl() {
  const period = state.period;
  const mode = period.mode;

  return `
    <section class="card period-card" style="--accent:${routes.find((route) => route.id === state.route)?.color || palette.move}">
      <div class="period-head">
        <div>
          <h3>${escapeHtml(getPeriodLabel(period))}</h3>
          <p>Vista por dia, semana, mes, año o rango concreto.</p>
        </div>
        <span class="badge" style="--accent:${routes.find((route) => route.id === state.route)?.color || palette.move}">
          ${mode === "range" ? "rango" : mode === "year" ? "año" : mode === "month" ? "mes" : mode === "week" ? "semana" : "dia"}
        </span>
      </div>
      <div class="period-grid">
        ${Field({
          id: "period-mode",
          label: "Vista",
          name: "mode",
          type: "select",
          value: mode,
          options: [
            { value: "day", label: "Dia" },
            { value: "week", label: "Semana" },
            { value: "month", label: "Mes" },
            { value: "year", label: "Año" },
            { value: "range", label: "Rango" },
          ],
        })}
        ${mode === "day" ? Field({ id: "period-date", label: "Dia", name: "date", type: "date", value: period.date }) : ""}
        ${mode === "week" ? Field({ id: "period-week", label: "Semana", name: "week", type: "date", value: period.week || period.date }) : ""}
        ${mode === "month" ? Field({ id: "period-month", label: "Mes", name: "month", type: "month", value: period.month }) : ""}
        ${mode === "year" ? Field({ id: "period-year", label: "Año", name: "year", type: "number", min: "2000", step: "1", value: period.year, inputmode: "numeric" }) : ""}
        ${mode === "range" ? Field({ id: "period-from", label: "Desde", name: "from", type: "date", value: period.from }) : ""}
        ${mode === "range" ? Field({ id: "period-to", label: "Hasta", name: "to", type: "date", value: period.to }) : ""}
      </div>
    </section>
  `;
}

function CustomFoodCard() {
  return `
    <form class="card form-card" id="custom-food-form" style="--accent:${palette.yellow}">
      <div class="card-header">
        <div>
          <h3>Añadir producto</h3>
          <p>Copia la etiqueta nutricional de Espana por 100 g o 100 ml.</p>
        </div>
        <span class="badge" style="--accent:${palette.yellow}">100 g</span>
      </div>
      <div class="form-grid form-grid-2">
        ${Field({ id: "custom-name", label: "Nombre", name: "name", placeholder: "Pechuga de pavo marca X", wide: true })}
        ${Field({
          id: "custom-group",
          label: "Tipo",
          name: "group",
          type: "select",
          value: "Personal",
          options: ["Proteina", "Carbohidrato", "Lacteo", "Legumbre", "Pescado", "Grasa", "Snack", "Personal"].map((item) => ({ value: item, label: item })),
        })}
        ${Field({ id: "custom-kcal", label: "Energia", name: "kcal", type: "number", min: "0", step: "1", inputmode: "decimal", placeholder: "kcal" })}
        ${Field({ id: "custom-protein", label: "Proteinas", name: "protein", type: "number", min: "0", step: "0.1", inputmode: "decimal", placeholder: "g" })}
        ${Field({ id: "custom-carbs", label: "Hidratos", name: "carbs", type: "number", min: "0", step: "0.1", inputmode: "decimal", placeholder: "g" })}
        ${Field({ id: "custom-fat", label: "Grasas", name: "fat", type: "number", min: "0", step: "0.1", inputmode: "decimal", placeholder: "g" })}
        ${Field({ id: "custom-fiber", label: "Fibra", name: "fiber", type: "number", min: "0", step: "0.1", inputmode: "decimal", placeholder: "g" })}
        ${Field({ id: "custom-sugar", label: "Azucares", name: "sugar", type: "number", min: "0", step: "0.1", inputmode: "decimal", placeholder: "g" })}
        <button class="secondary-button field-wide" type="submit">Guardar en mi base</button>
      </div>
    </form>
  `;
}

function MealLogCard() {
  const dates = getSelectedDates();
  const periodMeals = getMealsForDates(state.data, dates);
  const recentMeals = periodMeals.slice(0, 8);
  const totals = totalsFromMeals(periodMeals);

  return `
    <section class="card list-card">
      <div class="card-header">
        <div>
          <h3>Comidas registradas</h3>
          <p>${recentMeals.length ? `Entradas dentro de ${getPeriodLabel()}.` : "No hay comidas en este periodo."}</p>
        </div>
        <span class="badge" style="--accent:${palette.blue}">${formatNumber(totals.kcal)} kcal</span>
      </div>
      ${recentMeals.length ? MealRows(recentMeals) : InlineEmptyState("Empieza por una comida", "El nombre del alimento y sus macros se guardan aqui.")}
    </section>
  `;
}

function MealRows(entries) {
  return `
    <div class="log-list">
      ${entries
        .map(
          (entry) => `
            <article class="log-row">
              <div class="log-main">
                <div class="log-title-row">
                  <strong>${escapeHtml(entry.foodName)}</strong>
                  <button class="icon-button" type="button" data-delete-meal="${entry.id}" aria-label="Eliminar ${escapeHtml(entry.foodName)}">Eliminar</button>
                </div>
                <div class="tag-row">
                  <span class="token subtle-token">${escapeHtml(formatShortDate(entry.date))}</span>
                  <span class="token">${escapeHtml(entry.mealSlot)}</span>
                  <span class="token subtle-token">${escapeHtml(entry.foodGroup)}</span>
                  <span class="token subtle-token">${formatNumber(entry.grams)} g</span>
                </div>
                <p class="log-meta">
                  ${formatNumber(entry.protein, 1)}P · ${formatNumber(entry.carbs, 1)}C · ${formatNumber(entry.fat, 1)}G · ${formatNumber(entry.fiber, 1)} fibra · ${formatNumber(entry.sugar, 1)} azucares
                </p>
              </div>
              <div class="log-side">
                <strong>${formatNumber(entry.kcal)}</strong>
                <span>kcal</span>
              </div>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function ProfileEditorCard() {
  const { profile, goals } = state.data;
  const estimatedBmr = estimateBasalMetabolism({ ...profile, bmrManual: 0 });

  return `
    <form class="card form-card" id="profile-form" style="--accent:${palette.blue}">
      <div class="card-header">
        <div>
          <h3>Perfil</h3>
          <p>Datos personales y objetivos nutricionales.</p>
        </div>
        <span class="badge" style="--accent:${palette.blue}">${formatNumber(estimateBasalMetabolism(profile))} kcal base</span>
      </div>
      <div class="form-grid form-grid-2">
        ${Field({ id: "profile-name", label: "Nombre", name: "name", value: profile.name, wide: true })}
        ${Field({
          id: "profile-sex",
          label: "Sexo",
          name: "sex",
          type: "select",
          value: profile.sex,
          options: [
            { value: "masculino", label: "Masculino" },
            { value: "femenino", label: "Femenino" },
          ],
        })}
        ${Field({ id: "profile-age", label: "Edad", name: "age", type: "number", min: "0", step: "1", value: profile.age, inputmode: "numeric" })}
        ${Field({ id: "profile-height", label: "Altura", name: "heightCm", type: "number", min: "0", step: "1", value: profile.heightCm, inputmode: "numeric" })}
        ${Field({ id: "profile-weight", label: "Peso actual", name: "weightKg", type: "number", min: "0", step: "0.1", value: profile.weightKg, inputmode: "decimal" })}
        ${Field({ id: "profile-fat", label: "Grasa corporal", name: "bodyFatPct", type: "number", min: "0", step: "0.1", value: profile.bodyFatPct, inputmode: "decimal" })}
        ${Field({ id: "profile-goal-weight", label: "Peso objetivo", name: "goalWeightKg", type: "number", min: "0", step: "0.1", value: profile.goalWeightKg, inputmode: "decimal" })}
        ${Field({ id: "profile-bmr", label: `TMB manual (${formatNumber(estimatedBmr)} estimada)`, name: "bmrManual", type: "number", min: "0", step: "1", value: profile.bmrManual || "", inputmode: "numeric", placeholder: "opcional" })}
        ${Field({ id: "goal-kcal", label: "Meta kcal", name: "caloriesTarget", type: "number", min: "0", step: "1", value: goals.caloriesTarget, inputmode: "numeric" })}
        ${Field({ id: "goal-protein", label: "Meta proteina", name: "proteinTarget", type: "number", min: "0", step: "1", value: goals.proteinTarget, inputmode: "numeric" })}
        ${Field({ id: "goal-carbs", label: "Meta carbos", name: "carbTarget", type: "number", min: "0", step: "1", value: goals.carbTarget, inputmode: "numeric" })}
        ${Field({ id: "goal-fat", label: "Meta grasas", name: "fatTarget", type: "number", min: "0", step: "1", value: goals.fatTarget, inputmode: "numeric" })}
        ${Field({ id: "goal-fiber", label: "Meta fibra", name: "fiberTarget", type: "number", min: "0", step: "1", value: goals.fiberTarget, inputmode: "numeric" })}
        ${Field({ id: "goal-sugar", label: "Meta azucares", name: "sugarTarget", type: "number", min: "0", step: "1", value: goals.sugarTarget, inputmode: "numeric" })}
        ${Field({ id: "goal-distance", label: "Meta distancia", name: "distanceTargetKm", type: "number", min: "0", step: "0.1", value: goals.distanceTargetKm, inputmode: "decimal" })}
        <button class="primary-button form-submit field-wide" type="submit">Guardar perfil</button>
      </div>
    </form>
  `;
}

function BodyEntryCard() {
  const latest = getLatestBodyRecord(state.data);
  const defaultDate = state.period.mode === "day" ? state.period.date : localDate();

  return `
    <form class="card form-card" id="body-form" style="--accent:${palette.violet}">
      <div class="card-header">
        <div>
          <h3>Nueva medicion</h3>
          <p>Guarda peso y composicion corporal.</p>
        </div>
        <span class="badge" style="--accent:${palette.violet}">${formatShortDate(defaultDate)}</span>
      </div>
      <div class="form-grid form-grid-2">
        ${Field({ id: "body-date", label: "Fecha", name: "date", type: "date", value: defaultDate })}
        ${Field({ id: "body-weight", label: "Peso", name: "weightKg", type: "number", min: "0", step: "0.1", value: latest.weightKg, inputmode: "decimal" })}
        ${Field({ id: "body-fat", label: "Grasa corporal", name: "bodyFatPct", type: "number", min: "0", step: "0.1", value: latest.bodyFatPct, inputmode: "decimal" })}
        ${Field({ id: "body-muscle", label: "Musculo", name: "muscleKg", type: "number", min: "0", step: "0.1", value: latest.muscleKg, inputmode: "decimal" })}
        ${Field({ id: "body-protein", label: "Proteina corporal", name: "proteinKg", type: "number", min: "0", step: "0.1", value: latest.proteinKg, inputmode: "decimal" })}
        <button class="primary-button form-submit field-wide" type="submit">Guardar medicion</button>
      </div>
    </form>
  `;
}

function BodyLogCard() {
  const records = getBodyRecordsForDates(state.data, getSelectedDates()).slice(0, 8);

  return `
    <section class="card list-card">
      <div class="card-header">
        <div>
          <h3>Historial corporal</h3>
          <p>Ultimas mediciones guardadas.</p>
        </div>
        <span class="badge" style="--accent:${palette.violet}">${records.length}</span>
      </div>
      ${
        records.length
          ? `
            <div class="log-list">
              ${records
                .map(
                  (record) => `
                    <article class="log-row">
                      <div class="log-main">
                        <div class="log-title-row">
                          <strong>${formatShortDate(record.date)}</strong>
                          <button class="icon-button" type="button" data-delete-body="${record.id}" aria-label="Eliminar medicion ${formatShortDate(record.date)}">Eliminar</button>
                        </div>
                        <p class="log-meta">${formatNumber(record.bodyFatPct, 1)}% grasa · ${formatNumber(record.muscleKg, 1)} kg musculo · ${formatNumber(record.proteinKg, 1)} kg proteina</p>
                      </div>
                      <div class="log-side">
                        <strong>${formatNumber(record.weightKg, 1)}</strong>
                        <span>kg</span>
                      </div>
                    </article>
                  `,
                )
                .join("")}
            </div>
          `
          : InlineEmptyState("Sin mediciones", "Guarda la primera para activar la tendencia.")
      }
    </section>
  `;
}

function CsvHubCard() {
  return `
    <section class="card form-card" style="--accent:${palette.yellow}">
      <div class="card-header">
        <div>
          <h3>Archivo CSV</h3>
          <p>Carga o guarda perfil, mediciones, ejercicio y comidas.</p>
        </div>
        <span class="badge" style="--accent:${palette.yellow}">CSV</span>
      </div>
      <p class="support-copy">
        Acepta el snapshot exportado desde esta app y tambien un CSV simple de comidas con columnas como
        <span class="inline-code">date</span>, <span class="inline-code">mealSlot</span>, <span class="inline-code">foodName</span>, <span class="inline-code">kcal</span>.
      </p>
      <div class="button-row">
        <button class="secondary-button" type="button" data-action="open-import">Cargar CSV</button>
        <button class="action-button" type="button" data-action="export-csv">Guardar CSV</button>
      </div>
      <p class="support-copy muted-copy">
        Todo lo que guardas aqui tambien se persiste en local automaticamente.
      </p>
    </section>
  `;
}

function ExerciseEntryCard() {
  const defaultDate = state.period.mode === "day" ? state.period.date : localDate();
  const activity = getActivityOnDate(state.data, defaultDate);

  return `
    <form class="card form-card" id="exercise-form" style="--accent:${palette.orange}">
      <div class="card-header">
        <div>
          <h3>Ejercicio diario</h3>
          <p>Movimiento y distancia para el quemado total.</p>
        </div>
        <span class="badge" style="--accent:${palette.orange}">${formatShortDate(defaultDate)}</span>
      </div>
      <div class="form-grid form-grid-2">
        ${Field({ id: "exercise-date", label: "Fecha", name: "date", type: "date", value: defaultDate })}
        ${Field({ id: "exercise-move", label: "Movimiento", name: "move", type: "number", min: "0", step: "1", value: activity.move, inputmode: "numeric", placeholder: "kcal" })}
        ${Field({ id: "exercise-distance", label: "Distancia", name: "distanceKm", type: "number", min: "0", step: "0.1", value: activity.distanceKm, inputmode: "decimal", placeholder: "km" })}
        <button class="primary-button form-submit field-wide" type="submit">Guardar ejercicio</button>
      </div>
    </form>
  `;
}

function ExerciseLogCard() {
  const entries = getActivityForDates(state.data, getSelectedDates()).slice(-8).reverse();
  const totals = sumActivityForDates(state.data, getSelectedDates());

  return `
    <section class="card list-card">
      <div class="card-header">
        <div>
          <h3>Actividad registrada</h3>
          <p>Movimiento diario que suma al gasto.</p>
        </div>
        <span class="badge" style="--accent:${palette.orange}">${formatNumber(totals.move)} kcal</span>
      </div>
      ${
        entries.length
          ? `
            <div class="log-list">
              ${entries
                .map(
                  (entry) => `
                    <article class="log-row">
                      <div class="log-main">
                        <div class="log-title-row">
                          <strong>${formatShortDate(entry.date)}</strong>
                          <button class="icon-button" type="button" data-delete-activity="${entry.id}" aria-label="Eliminar ejercicio ${formatShortDate(entry.date)}">Eliminar</button>
                        </div>
                        <p class="log-meta">${formatNumber(entry.distanceKm, 1)} km de distancia</p>
                      </div>
                      <div class="log-side">
                        <strong>${formatNumber(entry.move)}</strong>
                        <span>kcal</span>
                      </div>
                    </article>
                  `,
                )
                .join("")}
            </div>
          `
          : InlineEmptyState("Sin ejercicio", "Guarda movimiento y distancia para ver el gasto diario.")
      }
    </section>
  `;
}

function InlineEmptyState(title, copy) {
  return `
    <div class="inline-empty">
      <div class="empty-icon">+</div>
      <h4>${escapeHtml(title)}</h4>
      <p>${escapeHtml(copy)}</p>
    </div>
  `;
}

const screens = {
  summary() {
    const dates = getSelectedDates();
    const intakeSeries = buildIntakeSeries(state.data);
    const summaryMetrics = buildDietMetrics(state.data, dates);

    return `
      <div class="stack">
        ${PeriodControl()}
        <div class="dashboard-grid">
          ${DietBalanceCard()}
          ${MiniBarChart({
            title: "Ingesta del periodo",
            subtitle: "Calorias registradas segun la vista elegida.",
            values: intakeSeries.map((item) => item.value),
            color: palette.move,
            badge: `${formatNumber(sumBy(intakeSeries, (item) => item.value), 0)} kcal`,
            axis: intakeSeries.map((item) => item.label),
            target: bucketTargetValue(state.data.goals.caloriesTarget, intakeSeries),
          })}
        </div>
        <div class="metric-grid">
          ${summaryMetrics.map(MetricCard).join("")}
        </div>
        <div class="nutrition-grid">
          ${MacroProgressCard()}
          ${BodyLogCard()}
        </div>
      </div>
    `;
  },
  nutrition() {
    const dates = getSelectedDates();
    const nutritionMetrics = buildNutritionMetrics(state.data);
    const intakeSeries = buildIntakeSeries(state.data);

    return `
      <div class="stack">
        ${PeriodControl()}
        <div class="nutrition-grid">
          ${LogMealPanel()}
          ${MealLogCard()}
        </div>
        <div class="nutrition-grid">
          ${MacroProgressCard()}
          ${CustomFoodCard()}
        </div>
        <div class="metric-grid">
          ${nutritionMetrics.map(MetricCard).join("")}
        </div>
        ${MiniBarChart({
          title: "Ingesta del periodo",
          subtitle: "Calorias segun dia, mes, año o rango.",
          values: intakeSeries.map((item) => item.value),
          color: palette.exercise,
          badge: `${formatNumber(sumBy(intakeSeries, (item) => item.value), 0)} kcal`,
          axis: intakeSeries.map((item) => item.label),
          target: bucketTargetValue(state.data.goals.caloriesTarget, intakeSeries),
        })}
      </div>
    `;
  },
  trends() {
    const dates = getSelectedDates();
    const trendCards = buildTrendCards(state.data, dates);

    return `
      <div class="stack">
        ${PeriodControl()}
        <div class="trend-grid">
          ${trendCards.map(TrendCard).join("")}
        </div>
      </div>
    `;
  },
  exercise() {
    const dates = getSelectedDates();
    const exerciseMetrics = buildExerciseMetrics(state.data, dates);
    const moveSeries = buildBucketSeries(
      state.data,
      dates,
      (bucket) => sumActivityForDates(state.data, bucket.dates).move,
      state.period.mode,
    );
    const burnSeries = buildBucketSeries(
      state.data,
      dates,
      (bucket) => estimateBasalMetabolism(state.data.profile) * bucket.dates.length + sumActivityForDates(state.data, bucket.dates).move,
      state.period.mode,
    );
    const distanceSeries = buildBucketSeries(
      state.data,
      dates,
      (bucket) => sumActivityForDates(state.data, bucket.dates).distanceKm,
      state.period.mode,
    );

    return `
      <div class="stack">
        ${PeriodControl()}
        <div class="metric-grid">
          ${exerciseMetrics.map(MetricCard).join("")}
        </div>
        <div class="nutrition-grid">
          ${ExerciseEntryCard()}
          ${ExerciseLogCard()}
        </div>
        ${MiniBarChart({
          title: "Movimiento",
          subtitle: "Kcal activas registradas por dia o periodo.",
          values: moveSeries.map((item) => item.value),
          color: palette.orange,
          badge: `${formatNumber(sumBy(moveSeries, (item) => item.value))} kcal`,
          axis: moveSeries.map((item) => item.label),
        })}
        ${MiniBarChart({
          title: "Quemado estimado",
          subtitle: "Base metabolica + actividad registrada.",
          values: burnSeries.map((item) => item.value),
          color: palette.orange,
          badge: `${formatNumber(sumBy(burnSeries, (item) => item.value))} kcal`,
          axis: burnSeries.map((item) => item.label),
        })}
        ${MiniBarChart({
          title: "Distancia",
          subtitle: "Km diarios o acumulados segun la vista.",
          values: distanceSeries.map((item) => item.value),
          color: palette.violet,
          badge: `${formatNumber(sumBy(distanceSeries, (item) => item.value), 1)} km`,
          axis: distanceSeries.map((item) => item.label),
          target: bucketTargetValue(state.data.goals.distanceTargetKm, distanceSeries),
        })}
      </div>
    `;
  },
  body() {
    const dates = getSelectedDates();
    const bodyMetrics = buildBodyMetrics(state.data, dates);
    const bodyRecords = getBodyRecordsForDates(state.data, dates);
    const bodySeriesDates = dates;

    return `
      <div class="stack">
        ${PeriodControl()}
        <div class="metric-grid">
          ${bodyMetrics.map(MetricCard).join("")}
        </div>
        <div class="body-grid">
          ${BodyEntryCard()}
          ${BodyLogCard()}
        </div>
        <div class="body-grid">
          ${TrendCard({
            label: "Peso",
            detail: "Mediciones guardadas",
            value: formatNumber(latestBodyForRange(state.data, dates).weightKg, 1),
            unit: "kg",
            accent: palette.blue,
            series: bodySeriesDates.map((date) => getBodyValueOnDate(state.data, date, "weightKg")),
            target: state.data.profile.goalWeightKg,
          })}
          ${TrendCard({
            label: "Grasa corporal",
            detail: "Tendencia de composicion",
            value: formatNumber(latestBodyForRange(state.data, dates).bodyFatPct, 1),
            unit: "%",
            accent: palette.violet,
            series: bodySeriesDates.map((date) => getBodyValueOnDate(state.data, date, "bodyFatPct")),
          })}
          ${TrendCard({
            label: "Musculo",
            detail: "Mediciones guardadas",
            value: formatNumber(latestBodyForRange(state.data, dates).muscleKg, 1),
            unit: "kg",
            accent: palette.exercise,
            series: bodySeriesDates.map((date) => getBodyValueOnDate(state.data, date, "muscleKg")),
          })}
          ${TrendCard({
            label: "Proteina corporal",
            detail: "Mediciones guardadas",
            value: formatNumber(latestBodyForRange(state.data, dates).proteinKg, 1),
            unit: "kg",
            accent: palette.cyan,
            series: bodySeriesDates.map((date) => getBodyValueOnDate(state.data, date, "proteinKg")),
          })}
        </div>
      </div>
    `;
  },
};

function showToast(message) {
  state.toast = message;
  render();

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2200);
}

function upsertBodyRecord(record) {
  const normalized = normalizeBodyRecord(record);
  const match = state.data.bodyRecords.find((item) => item.date === normalized.date);

  if (match) {
    Object.assign(match, normalized, { id: match.id });
  } else {
    state.data.bodyRecords.unshift(normalized);
  }

  state.data.bodyRecords.sort((left, right) => right.date.localeCompare(left.date));
  state.data.profile.weightKg = normalized.weightKg;
  state.data.profile.bodyFatPct = normalized.bodyFatPct;
}

function upsertActivityEntry(entry) {
  const normalized = normalizeActivityEntry(entry);
  const match = state.data.activity.find((item) => item.date === normalized.date);

  if (match) {
    Object.assign(match, normalized, { id: match.id });
  } else {
    state.data.activity.push(normalized);
  }

  state.data.activity.sort((left, right) => left.date.localeCompare(right.date));
}

function handleMealSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const food = getFoodById(String(formData.get("foodId") || ""));
  const grams = parseNumberish(formData.get("grams"));

  if (!food || grams <= 0) {
    showToast("Elige un alimento de la base y una cantidad mayor que cero.");
    return;
  }

  const scaled = scaleFood(food, grams);

  state.data.meals.unshift(
    normalizeMeal({
      id: uid("meal"),
      date: formData.get("date"),
      foodId: food.id,
      mealSlot: formData.get("mealSlot"),
      foodName: food.name,
      foodGroup: food.group,
      grams,
      kcal: scaled.kcal,
      protein: scaled.protein,
      carbs: scaled.carbs,
      fat: scaled.fat,
      fiber: scaled.fiber,
      sugar: scaled.sugar,
      notes: formData.get("notes"),
    }),
  );

  persistData();
  showToast(`Guardado ${food.name}.`);
}

function handleCustomFoodSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") || "").trim();
  const kcal = parseNumberish(formData.get("kcal"));

  if (!name || kcal <= 0) {
    showToast("Falta el nombre del producto y la energia por 100 g.");
    return;
  }

  state.data.customFoods.push(
    normalizeFood({
      id: uid("food"),
      name,
      group: formData.get("group"),
      kcal,
      protein: formData.get("protein"),
      carbs: formData.get("carbs"),
      fat: formData.get("fat"),
      fiber: formData.get("fiber"),
      sugar: formData.get("sugar"),
      source: "personal",
    }),
  );

  persistData();
  showToast(`${name} añadido a tu base.`);
}

function handleProfileSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);

  state.data.profile = {
    name: String(formData.get("name") || "Perfil"),
    sex: String(formData.get("sex") || "masculino"),
    age: parseNumberish(formData.get("age")),
    heightCm: parseNumberish(formData.get("heightCm")),
    weightKg: parseNumberish(formData.get("weightKg")),
    bodyFatPct: parseNumberish(formData.get("bodyFatPct")),
    bmrManual: parseNumberish(formData.get("bmrManual")),
    goalWeightKg: parseNumberish(formData.get("goalWeightKg")),
  };

  state.data.goals = {
    ...state.data.goals,
    caloriesTarget: parseNumberish(formData.get("caloriesTarget")),
    proteinTarget: parseNumberish(formData.get("proteinTarget")),
    carbTarget: parseNumberish(formData.get("carbTarget")),
    fatTarget: parseNumberish(formData.get("fatTarget")),
    fiberTarget: parseNumberish(formData.get("fiberTarget")),
    sugarTarget: parseNumberish(formData.get("sugarTarget")),
    distanceTargetKm: parseNumberish(formData.get("distanceTargetKm")),
  };

  const currentBody = getLatestBodyRecord(state.data);
  upsertBodyRecord({
    date: localDate(),
    weightKg: state.data.profile.weightKg,
    bodyFatPct: state.data.profile.bodyFatPct,
    muscleKg: currentBody.muscleKg,
    proteinKg: currentBody.proteinKg,
  });

  persistData();
  showToast("Perfil actualizado.");
}

function handleBodySubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const weightKg = parseNumberish(formData.get("weightKg"));

  if (weightKg <= 0) {
    showToast("El peso debe ser mayor que cero.");
    return;
  }

  upsertBodyRecord({
    id: uid("body"),
    date: formData.get("date"),
    weightKg,
    bodyFatPct: parseNumberish(formData.get("bodyFatPct")),
    muscleKg: parseNumberish(formData.get("muscleKg")),
    proteinKg: parseNumberish(formData.get("proteinKg")),
  });

  persistData();
  showToast("Medicion guardada.");
}

function handleExerciseSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);

  upsertActivityEntry({
    id: uid("act"),
    date: formData.get("date"),
    move: parseNumberish(formData.get("move")),
    distanceKm: parseNumberish(formData.get("distanceKm")),
  });

  persistData();
  showToast("Ejercicio guardado.");
}

function deleteMeal(id) {
  state.data.meals = state.data.meals.filter((meal) => meal.id !== id);
  persistData();
  showToast("Registro de comida eliminado.");
}

function deleteBodyRecord(id) {
  state.data.bodyRecords = state.data.bodyRecords.filter((record) => record.id !== id);
  state.data = normalizeAppData(state.data);
  persistData();
  showToast("Medicion eliminada.");
}

function deleteActivityEntry(id) {
  state.data.activity = state.data.activity.filter((entry) => entry.id !== id);
  state.data = normalizeAppData(state.data);
  persistData();
  showToast("Ejercicio eliminado.");
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function exportRows(data) {
  const profileRow = {
    recordType: "profile",
    id: "profile",
    date: localDate(),
    name: data.profile.name,
    sex: data.profile.sex,
    age: data.profile.age,
    heightCm: data.profile.heightCm,
    weightKg: data.profile.weightKg,
    bodyFatPct: data.profile.bodyFatPct,
    bmrManual: data.profile.bmrManual,
    goalWeightKg: data.profile.goalWeightKg,
    caloriesTarget: data.goals.caloriesTarget,
    proteinTarget: data.goals.proteinTarget,
    carbTarget: data.goals.carbTarget,
    fatTarget: data.goals.fatTarget,
    fiberTarget: data.goals.fiberTarget,
    sugarTarget: data.goals.sugarTarget,
    distanceTargetKm: data.goals.distanceTargetKm,
  };

  const bodyRows = data.bodyRecords.map((record) => ({
    recordType: "body",
    id: record.id,
    date: record.date,
    weightKg: record.weightKg,
    bodyFatPct: record.bodyFatPct,
    muscleKg: record.muscleKg,
    proteinKg: record.proteinKg,
  }));

  const activityRows = data.activity.map((entry) => ({
    recordType: "activity",
    id: entry.id,
    date: entry.date,
    move: entry.move,
    distanceKm: entry.distanceKm,
  }));

  const mealRows = data.meals.map((meal) => ({
    recordType: "meal",
    id: meal.id,
    foodId: meal.foodId,
    date: meal.date,
    mealSlot: meal.mealSlot,
    foodName: meal.foodName,
    foodGroup: meal.foodGroup,
    grams: meal.grams,
    kcal: meal.kcal,
    protein: meal.protein,
    carbs: meal.carbs,
    fat: meal.fat,
    fiber: meal.fiber,
    sugar: meal.sugar,
    notes: meal.notes,
  }));

  const foodRows = data.customFoods.map((food) => ({
    recordType: "food",
    id: food.id,
    foodId: food.id,
    foodName: food.name,
    foodGroup: food.group,
    grams: 100,
    kcal: food.kcal,
    protein: food.protein,
    carbs: food.carbs,
    fat: food.fat,
    fiber: food.fiber,
    sugar: food.sugar,
    notes: "Alimento propio por 100 g",
  }));

  return [profileRow, ...foodRows, ...bodyRows, ...activityRows, ...mealRows];
}

function buildCsv(data) {
  const rows = exportRows(data);
  const header = csvColumns.join(",");
  const content = rows.map((row) => csvColumns.map((column) => csvEscape(row[column])).join(","));
  return `${header}\n${content.join("\n")}`;
}

function splitCsvLine(line, delimiter = ",") {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === delimiter && !inQuotes) {
      result.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  result.push(current);
  return result;
}

function parseCsv(text) {
  let lines = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").filter((line) => line.trim().length);

  if (!lines.length) {
    throw new Error("El archivo CSV esta vacio.");
  }

  let delimiter = ",";
  const sepMatch = lines[0].match(/^sep=(.)/i);
  if (sepMatch) {
    delimiter = sepMatch[1];
    lines = lines.slice(1);
  } else {
    const firstLine = lines[0];
    delimiter = (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length ? ";" : ",";
  }

  const headers = splitCsvLine(lines[0], delimiter).map((header) => normalizeHeader(header));

  return lines.slice(1).map((line) => {
    const values = splitCsvLine(line, delimiter);
    return headers.reduce((row, header, index) => {
      row[header] = values[index] ?? "";
      return row;
    }, {});
  });
}

function normalizeHeader(header) {
  return String(header || "")
    .trim()
    .replace(/^\uFEFF/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[%()]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeSearchText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function pick(row, keys, fallback = "") {
  for (const key of keys) {
    const normalized = normalizeHeader(key);
    if (row[normalized] != null && row[normalized] !== "") {
      return row[normalized];
    }
  }
  return fallback;
}

function normalizeRecordType(value) {
  const type = normalizeHeader(value);
  const aliases = {
    perfil: "profile",
    profile: "profile",
    comida: "meal",
    comidas: "meal",
    meal: "meal",
    alimento: "food",
    food: "food",
    producto: "food",
    peso: "body",
    medicion: "body",
    medida: "body",
    body: "body",
    actividad: "activity",
    activity: "activity",
  };
  return aliases[type] || type;
}

function inferLatestCsvDate(rows) {
  const dates = rows
    .map((row) => normalizeDateInput(pick(row, ["date", "fecha", "dia"], "")))
    .filter(Boolean)
    .sort();
  return dates[dates.length - 1] || localDate();
}

function focusImportedDate(date) {
  state.period.mode = "day";
  state.period.date = normalizeDateInput(date);
  state.period.week = state.period.date;
  state.period.month = state.period.date.slice(0, 7);
  state.period.year = state.period.date.slice(0, 4);
  state.period.from = addDays(state.period.date, -11);
  state.period.to = state.period.date;
}

function importSnapshotRows(rows) {
  const next = cloneData(state.data);
  let hasProfile = false;
  let hasMeals = false;
  let hasBody = false;
  let hasActivity = false;
  let hasFoods = false;

  rows.forEach((row) => {
    const type = normalizeRecordType(pick(row, ["recordType", "record_type", "tipo", "tipo_registro"]));

    if (type === "profile") {
      hasProfile = true;
      next.profile = {
        ...next.profile,
        name: pick(row, ["name", "nombre"], next.profile.name),
        sex: pick(row, ["sex", "sexo"], next.profile.sex),
        age: parseNumberish(pick(row, ["age", "edad"], next.profile.age), next.profile.age),
        heightCm: parseNumberish(pick(row, ["heightCm", "height_cm", "altura", "altura_cm"], next.profile.heightCm), next.profile.heightCm),
        weightKg: parseNumberish(pick(row, ["weightKg", "weight_kg", "peso", "peso_kg"], next.profile.weightKg), next.profile.weightKg),
        bodyFatPct: parseNumberish(pick(row, ["bodyFatPct", "body_fat_pct", "grasa", "grasa_corporal"], next.profile.bodyFatPct), next.profile.bodyFatPct),
        bmrManual: parseNumberish(pick(row, ["bmrManual", "bmr_manual", "tmb", "tmb_manual", "metabolismo_basal"], next.profile.bmrManual), next.profile.bmrManual),
        goalWeightKg: parseNumberish(pick(row, ["goalWeightKg", "goal_weight_kg", "peso_objetivo"], next.profile.goalWeightKg), next.profile.goalWeightKg),
      };
      next.goals = {
        ...next.goals,
        caloriesTarget: parseNumberish(pick(row, ["caloriesTarget", "calories_target", "meta_kcal"], next.goals.caloriesTarget), next.goals.caloriesTarget),
        proteinTarget: parseNumberish(pick(row, ["proteinTarget", "protein_target", "meta_proteina"], next.goals.proteinTarget), next.goals.proteinTarget),
        carbTarget: parseNumberish(pick(row, ["carbTarget", "carb_target", "meta_carbohidratos"], next.goals.carbTarget), next.goals.carbTarget),
        fatTarget: parseNumberish(pick(row, ["fatTarget", "fat_target", "meta_grasas"], next.goals.fatTarget), next.goals.fatTarget),
        fiberTarget: parseNumberish(pick(row, ["fiberTarget", "fiber_target", "meta_fibra"], next.goals.fiberTarget), next.goals.fiberTarget),
        sugarTarget: parseNumberish(pick(row, ["sugarTarget", "sugar_target", "sugarsTarget", "sugars_target", "meta_azucares"], next.goals.sugarTarget), next.goals.sugarTarget),
        distanceTargetKm: parseNumberish(pick(row, ["distanceTargetKm", "distance_target_km", "meta_distancia"], next.goals.distanceTargetKm), next.goals.distanceTargetKm),
      };
    }

    if (type === "meal") {
      if (!hasMeals) {
        next.meals = [];
      }
      hasMeals = true;
      next.meals.push(
        normalizeMeal({
          id: pick(row, ["id"]),
          foodId: pick(row, ["foodId", "food_id"]),
          date: pick(row, ["date", "fecha", "dia"]),
          mealSlot: pick(row, ["mealSlot", "meal_slot", "comida", "momento"]),
          foodName: pick(row, ["foodName", "food_name", "alimento", "producto", "nombre"]),
          foodGroup: pick(row, ["foodGroup", "food_group", "tipo", "categoria"]),
          grams: pick(row, ["grams", "gramos", "cantidad", "cantidad_g"]),
          kcal: pick(row, ["kcal", "calorias", "energia", "energia_kcal"]),
          protein: pick(row, ["protein", "proteina", "proteinas"]),
          carbs: pick(row, ["carbs", "carbohidratos", "hidratos", "hidratos_de_carbono"]),
          fat: pick(row, ["fat", "grasas", "grasa"]),
          fiber: pick(row, ["fiber", "fibra"]),
          sugar: pick(row, ["sugar", "sugars", "azucares", "azucar"]),
          notes: pick(row, ["notes", "notas"]),
        }),
      );
    }

    if (type === "food") {
      if (!hasFoods) {
        next.customFoods = [];
      }
      hasFoods = true;
      next.customFoods.push(
        normalizeFood({
          id: pick(row, ["foodId", "food_id", "id"]),
          name: pick(row, ["foodName", "food_name", "name", "nombre", "alimento", "producto"]),
          group: pick(row, ["foodGroup", "food_group", "group", "grupo", "tipo", "categoria"]),
          kcal: pick(row, ["kcal", "calorias", "energia", "energia_kcal"]),
          protein: pick(row, ["protein", "proteina", "proteinas"]),
          carbs: pick(row, ["carbs", "carbohidratos", "hidratos", "hidratos_de_carbono"]),
          fat: pick(row, ["fat", "grasas", "grasa"]),
          fiber: pick(row, ["fiber", "fibra"]),
          sugar: pick(row, ["sugar", "sugars", "azucares", "azucar"]),
          source: "personal",
        }),
      );
    }

    if (type === "body") {
      if (!hasBody) {
        next.bodyRecords = [];
      }
      hasBody = true;
      next.bodyRecords.push(
        normalizeBodyRecord({
          id: pick(row, ["id"]),
          date: pick(row, ["date", "fecha", "dia"]),
          weightKg: pick(row, ["weightKg", "weight_kg", "peso", "peso_kg"]),
          bodyFatPct: pick(row, ["bodyFatPct", "body_fat_pct", "grasa", "grasa_corporal"]),
          muscleKg: pick(row, ["muscleKg", "muscle_kg", "musculo", "musculo_kg"]),
          proteinKg: pick(row, ["proteinKg", "protein_kg", "proteina_corporal", "proteina_kg"]),
        }),
      );
    }

    if (type === "activity") {
      if (!hasActivity) {
        next.activity = [];
      }
      hasActivity = true;
      next.activity.push(
        normalizeActivityEntry({
          id: pick(row, ["id"]),
          date: pick(row, ["date", "fecha", "dia"]),
          move: pick(row, ["move", "movimiento", "kcal_activas"]),
          distanceKm: pick(row, ["distanceKm", "distance_km", "distancia", "distancia_km"]),
        }),
      );
    }
  });

  return normalizeAppData(next);
}

function importMealRows(rows) {
  const importedMeals = rows
    .filter((row) => pick(row, ["foodName", "food_name", "name", "nombre", "alimento", "producto"]))
    .map((row) =>
      normalizeMeal({
        id: pick(row, ["id"]) || uid("meal"),
        foodId: pick(row, ["foodId", "food_id"]),
        date: pick(row, ["date", "fecha", "dia"]) || localDate(),
        mealSlot: pick(row, ["mealSlot", "mealType", "meal_slot", "comida", "momento"], "Comida"),
        foodName: pick(row, ["foodName", "food_name", "name", "nombre", "alimento", "producto"]),
        foodGroup: pick(row, ["foodGroup", "food_group", "category", "categoria", "tipo"], "General"),
        grams: pick(row, ["grams", "gramos", "cantidad", "cantidad_g"]),
        kcal: pick(row, ["kcal", "calorias", "energia", "energia_kcal"]),
        protein: pick(row, ["protein", "proteina", "proteinas"]),
        carbs: pick(row, ["carbs", "carbohidratos", "hidratos", "hidratos_de_carbono"]),
        fat: pick(row, ["fat", "grasas", "grasa"]),
        fiber: pick(row, ["fiber", "fibra"]),
        sugar: pick(row, ["sugar", "sugars", "azucares", "azucar"]),
        notes: pick(row, ["notes", "notas"]),
      }),
    );

  if (!importedMeals.length) {
    throw new Error("No he encontrado filas de comidas validas en ese CSV.");
  }

  state.data.meals = importedMeals;
  state.data = normalizeAppData(state.data);
  return importedMeals.length;
}

function importGenericRows(rows) {
  const next = cloneData(state.data);
  const mealRows = [];
  const bodyRows = [];
  const activityRows = [];

  rows.forEach((row) => {
    const hasFood = Boolean(pick(row, ["foodName", "food_name", "name", "nombre", "alimento", "producto"]));
    const hasBody = Boolean(pick(row, ["weightKg", "weight_kg", "peso", "peso_kg"]) || pick(row, ["bodyFatPct", "body_fat_pct", "grasa", "grasa_corporal"]));
    const hasActivity = Boolean(pick(row, ["move", "movimiento", "kcal_activas"]) || pick(row, ["distanceKm", "distance_km", "distancia", "distancia_km"]));

    if (hasFood) {
      mealRows.push(
        normalizeMeal({
          id: pick(row, ["id"]) || uid("meal"),
          foodId: pick(row, ["foodId", "food_id"]),
          date: pick(row, ["date", "fecha", "dia"]) || localDate(),
          mealSlot: pick(row, ["mealSlot", "mealType", "meal_slot", "comida", "momento"], "Comida"),
          foodName: pick(row, ["foodName", "food_name", "name", "nombre", "alimento", "producto"]),
          foodGroup: pick(row, ["foodGroup", "food_group", "category", "categoria", "tipo"], "General"),
          grams: pick(row, ["grams", "gramos", "cantidad", "cantidad_g"]),
          kcal: pick(row, ["kcal", "calorias", "energia", "energia_kcal"]),
          protein: pick(row, ["protein", "proteina", "proteinas"]),
          carbs: pick(row, ["carbs", "carbohidratos", "hidratos", "hidratos_de_carbono"]),
          fat: pick(row, ["fat", "grasas", "grasa"]),
          fiber: pick(row, ["fiber", "fibra"]),
          sugar: pick(row, ["sugar", "sugars", "azucares", "azucar"]),
          notes: pick(row, ["notes", "notas"]),
        }),
      );
    }

    if (hasBody) {
      bodyRows.push(
        normalizeBodyRecord({
          id: pick(row, ["id"]),
          date: pick(row, ["date", "fecha", "dia"]) || localDate(),
          weightKg: pick(row, ["weightKg", "weight_kg", "peso", "peso_kg"]),
          bodyFatPct: pick(row, ["bodyFatPct", "body_fat_pct", "grasa", "grasa_corporal"]),
          muscleKg: pick(row, ["muscleKg", "muscle_kg", "musculo", "musculo_kg"]),
          proteinKg: pick(row, ["proteinKg", "protein_kg", "proteina_corporal", "proteina_kg"]),
        }),
      );
    }

    if (hasActivity) {
      activityRows.push(
        normalizeActivityEntry({
          id: pick(row, ["id"]),
          date: pick(row, ["date", "fecha", "dia"]) || localDate(),
          move: pick(row, ["move", "movimiento", "kcal_activas"]),
          distanceKm: pick(row, ["distanceKm", "distance_km", "distancia", "distancia_km"]),
        }),
      );
    }
  });

  if (!mealRows.length && !bodyRows.length && !activityRows.length) {
    throw new Error("No he encontrado comidas, mediciones o ejercicio validos en ese CSV.");
  }

  if (mealRows.length) {
    next.meals = mealRows;
  }

  if (bodyRows.length) {
    next.bodyRecords = bodyRows;
  }

  if (activityRows.length) {
    next.activity = activityRows;
  }

  state.data = normalizeAppData(next);
  return { meals: mealRows.length, body: bodyRows.length, activity: activityRows.length };
}

async function handleCsvImport(event) {
  const file = event.target.files?.[0];

  if (!file) {
    return;
  }

  try {
    const text = await file.text();
    const rows = parseCsv(text);
    const importedDate = inferLatestCsvDate(rows);
    const hasSnapshot = rows.some((row) => pick(row, ["recordType", "record_type", "tipo", "tipo_registro"]));

    if (hasSnapshot) {
      state.data = importSnapshotRows(rows);
      persistData();
      focusImportedDate(importedDate);
      state.route = rows.some((row) => normalizeRecordType(pick(row, ["recordType", "record_type", "tipo", "tipo_registro"])) === "body")
        ? "body"
        : rows.some((row) => normalizeRecordType(pick(row, ["recordType", "record_type", "tipo", "tipo_registro"])) === "activity")
          ? "exercise"
          : "nutrition";
      window.location.hash = state.route;
      showToast(`CSV cargado. Vista movida a ${formatShortDate(state.period.date)}.`);
    } else {
      const counts = importGenericRows(rows);
      persistData();
      focusImportedDate(importedDate);
      state.route = counts.body ? "body" : counts.activity ? "exercise" : "nutrition";
      window.location.hash = state.route;
      showToast(`CSV cargado. ${counts.meals} comidas, ${counts.body} medidas, ${counts.activity} ejercicios.`);
    }
  } catch (error) {
    showToast(error.message || "No he podido leer ese CSV.");
  } finally {
    event.target.value = "";
  }
}

function exportCsv() {
  const csv = buildCsv(state.data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `fitpulse-${localDate()}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("CSV preparado y descargado.");
}

function bindEvents() {
  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.route));
  });

  const periodMode = document.querySelector("#period-mode");
  if (periodMode) {
    periodMode.addEventListener("change", () => {
      state.period.mode = periodMode.value;
      render();
    });
  }

  const periodInputs = [
    ["#period-date", "date"],
    ["#period-week", "week"],
    ["#period-month", "month"],
    ["#period-year", "year"],
    ["#period-from", "from"],
    ["#period-to", "to"],
  ];
  periodInputs.forEach(([selector, key]) => {
    const input = document.querySelector(selector);
    if (input) {
      input.addEventListener("change", () => {
        state.period[key] = input.value || state.period[key];
        render();
      });
    }
  });

  const mealForm = document.querySelector("#meal-form");
  if (mealForm) {
    mealForm.addEventListener("submit", handleMealSubmit);
  }

  const customFoodForm = document.querySelector("#custom-food-form");
  if (customFoodForm) {
    customFoodForm.addEventListener("submit", handleCustomFoodSubmit);
  }

  const foodSelect = document.querySelector("#food-id");
  const foodSearch = document.querySelector("#food-search");
  const gramsInput = document.querySelector("#food-grams");
  const foodPreview = document.querySelector("#food-preview");
  const renderFoodOptions = () => {
    if (!foodSelect) {
      return;
    }

    const foods = getAllFoods();
    const words = normalizeSearchText(foodSearch?.value || "")
      .split(/\s+/)
      .filter(Boolean);
    const matches = words.length
      ? foods.filter((food) => {
          const haystack = normalizeSearchText(`${food.name} ${food.group}`);
          return words.every((word) => haystack.includes(word));
        })
      : foods;
    const visibleFoods = matches.length ? matches : foods.slice(0, 1);
    const previousValue = foodSelect.value;

    foodSelect.innerHTML = visibleFoods
      .map(
        (food) => `
          <option value="${escapeHtml(food.id)}">
            ${escapeHtml(`${food.name} · ${food.group} · ${formatNumber(food.kcal)} kcal/100 g`)}
          </option>
        `,
      )
      .join("");

    foodSelect.value = visibleFoods.some((food) => food.id === previousValue) ? previousValue : visibleFoods[0]?.id || "";
  };
  const updateFoodPreview = () => {
    const food = getFoodById(foodSelect?.value || "");
    const grams = parseNumberish(gramsInput?.value, 100);
    if (food && foodPreview) {
      foodPreview.innerHTML = FoodPreview(food, grams || 100);
    }
  };
  if (foodSelect && gramsInput && foodPreview) {
    renderFoodOptions();
    foodSelect.addEventListener("change", updateFoodPreview);
    gramsInput.addEventListener("input", updateFoodPreview);
    foodSearch?.addEventListener("input", () => {
      renderFoodOptions();
      updateFoodPreview();
    });
  }

  const profileForm = document.querySelector("#profile-form");
  if (profileForm) {
    profileForm.addEventListener("submit", handleProfileSubmit);
  }

  const bodyForm = document.querySelector("#body-form");
  if (bodyForm) {
    bodyForm.addEventListener("submit", handleBodySubmit);
  }

  const exerciseForm = document.querySelector("#exercise-form");
  if (exerciseForm) {
    exerciseForm.addEventListener("submit", handleExerciseSubmit);
  }

  document.querySelectorAll("[data-delete-meal]").forEach((button) => {
    button.addEventListener("click", () => deleteMeal(button.dataset.deleteMeal));
  });

  document.querySelectorAll("[data-delete-body]").forEach((button) => {
    button.addEventListener("click", () => deleteBodyRecord(button.dataset.deleteBody));
  });

  document.querySelectorAll("[data-delete-activity]").forEach((button) => {
    button.addEventListener("click", () => deleteActivityEntry(button.dataset.deleteActivity));
  });

  document.querySelectorAll('[data-action="open-import"]').forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("#csv-input")?.click();
    });
  });

  document.querySelectorAll('[data-action="export-csv"]').forEach((button) => {
    button.addEventListener("click", exportCsv);
  });

  document.querySelectorAll('[data-action="open-profile"]').forEach((button) => {
    button.addEventListener("click", () => {
      state.showProfile = true;
      render();
    });
  });

  document.querySelectorAll('[data-action="close-profile"]').forEach((button) => {
    button.addEventListener("click", (event) => {
      if (event.currentTarget !== event.target && event.currentTarget.classList.contains("modal-backdrop")) {
        return;
      }
      state.showProfile = false;
      render();
    });
  });

  const csvInput = document.querySelector("#csv-input");
  if (csvInput) {
    csvInput.addEventListener("change", handleCsvImport);
  }
}

function navigate(route) {
  if (!routes.some((item) => item.id === route) || state.route === route) {
    return;
  }

  const update = () => {
    state.route = route;
    state.showProfile = false;
    window.location.hash = route;
    render();
  };

  if (document.startViewTransition) {
    document.startViewTransition(update);
  } else {
    update();
  }
}

function animateNumbers() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-count]").forEach((node) => {
    const target = Number(node.dataset.count);
    const decimals = Number(node.dataset.decimals || 0);
    const duration = prefersReduced ? 1 : 620;
    const start = performance.now();
    const startValue = target * 0.88;
    const ease = (time) => 1 - Math.pow(1 - time, 3);

    function frame(now) {
      const elapsed = Math.min((now - start) / duration, 1);
      const value = startValue + (target - startValue) * ease(elapsed);
      node.textContent = formatNumber(value, decimals);

      if (elapsed < 1) {
        requestAnimationFrame(frame);
      } else {
        node.textContent = formatNumber(target, decimals);
      }
    }

    requestAnimationFrame(frame);
  });
}

function render() {
  const root = document.querySelector("#app");
  root.innerHTML = AppShell();
  bindEvents();
  animateNumbers();
}

state.data = loadAppData();
window.addEventListener("hashchange", () => {
  const nextRoute = routeFromHash();
  if (nextRoute !== state.route) {
    state.route = nextRoute;
    render();
  }
});
render();
