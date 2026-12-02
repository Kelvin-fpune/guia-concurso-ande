/* Datos del concurso tomados de las actas de la Comisión de Selección (ANDE-CPIEP-74-2026).
   Acta N° 02/2026 – GT (08/10/2026): temario y bibliografía de estadística y Excel.
   Acta N° 04/2026 – GT (19/11/2026): cierre de tachas, fecha de la prueba y bibliografía de legislación. */
window.CONCURSO = {
  puesto: "Ingeniero Electricista Junior – Alto Paraná – 1055_CPIEP_ANDE",
  convocatoria: "ANDE-CPIEP-74-2026",
  idPortal: "12565",
  prueba: { fecha: "2026-12-05T07:00:00-03:00", texto: "Sábado 5 de diciembre de 2026, 07:00 h",
    lugar: "Facultad Politécnica – Universidad Nacional de Asunción (Campus San Lorenzo)", modalidad: "Presencial" },
  llevar: [
    "<b>Cédula de identidad</b> (obligatoria para acreditar la identidad).",
    "<b>Una calculadora permitida</b> para el examen de estadística (ver lista).",
    "<b>Tu cuenta de Gmail</b> con su contraseña: los cargos profesionales deben contar con una cuenta Gmail para el examen de Excel. Si usás verificación en dos pasos, llevá el celular.",
    "Lápiz, bolígrafo y borrador. Llegar con tiempo: faltar a una evaluación es causal de descalificación automática (Res. VCHGO 33/2026, art. 21 d)."
  ],
  calculadoras: ["CASIO fx-82 TL", "CASIO fx-82 MS", "CASIO fx-82 ES", "CASIO fx-82 ES PLUS", "CASIO fx-82 LA PLUS",
    "CASIO fx-82 SP XII (Iberia)", "CASIO fx-350 MS", "CASIO fx-350 ES", "CASIO fx-350 ES PLUS", "CASIO fx-85 ES PLUS", "RONADUO RD-82MS"],
  partes: [
    { sec: "est", nombre: "Estadística básica", puntos: 10, teoria: "t-est" },
    { sec: "xls", nombre: "Planilla electrónica (Excel)", puntos: 10, teoria: "t-xls" },
    { sec: "leg", nombre: "Legislación y función pública", puntos: 5, teoria: "t-leg" },
    { sec: "gua", nombre: "Idioma guaraní (escrita)", puntos: 5, teoria: "t-gua" }
  ],
  /* Temario oficial (Acta 02/2026 y Acta 04/2026), con el tema de la guía que lo cubre */
  temario: [
    { parte: "Estadística básica (Acta 02/2026)", items: [
      ["Población, muestra y unidad de análisis", "t-est/te-01"],
      ["Tipos de variables: cualitativas y cuantitativas (discretas y continuas)", "t-est/te-02"],
      ["Tablas de frecuencias: absoluta, relativa, acumulada y porcentual", "t-est/te-03"],
      ["Gráficos básicos: barras, sectores, líneas e histograma. Lectura e interpretación", "t-est/te-05"],
      ["Media aritmética, media ponderada, mediana y moda", "t-est/te-06"],
      ["Cuándo usar cada una (efecto de valores extremos)", "t-est/te-06"],
      ["Rango, varianza y desviación estándar. Coeficiente de variación", "t-est/te-08"],
      ["Cuartiles y percentiles", "t-est/te-07"],
      ["Porcentajes, variación porcentual y tasas", "t-est/te-16"],
      ["Probabilidad clásica (casos favorables / casos posibles)", "t-est/te-10"],
      ["Uso de la calculadora permitida en modo estadístico", "t-est/te-18"]
    ]},
    { parte: "Excel básico (Acta 02/2026)", items: [
      ["Libro, hoja, celda, fila, columna y rango. Abrir, guardar e imprimir", "t-xls/tx-01"],
      ["Ingreso de texto, números y fechas. Formato: número, moneda, porcentaje, alineación y bordes", "t-xls/tx-02"],
      ["Operadores aritméticos y orden de cálculo", "t-xls/tx-03"],
      ["Copiar fórmulas. Referencias relativas y absolutas ($)", "t-xls/tx-04"],
      ["SUMA, PROMEDIO, MAX, MIN y CONTAR", "t-xls/tx-05"],
      ["Función SI", "t-xls/tx-06"],
      ["Ordenar datos y filtrar (autofiltro)", "t-xls/tx-07"],
      ["Gráficos de columnas, barras, líneas y circular. Título, leyenda y etiquetas", "t-xls/tx-08"],
      ["Examen con cuenta Gmail: Google Sheets", "t-xls/tx-09"]
    ]},
    { parte: "Legislación y función pública (Acta 04/2026)", items: [
      ["Misión, Visión y Valores de la ANDE", "t-leg/tl-02"],
      ["Resolución VCHGO 33/2026: principios rectores", "t-leg/tl-04"],
      ["Resolución VCHGO 33/2026: deberes y atribuciones del postulante (art. 21)", "t-leg/tl-05"],
      ["Ley 7445/2025, Cap. III: Ingreso a la función pública (arts. 14 a 20)", "t-leg/tl-07"],
      ["Ley 7445/2025, Cap. IV: Evaluación de desempeño (arts. 21 a 26)", "t-leg/tl-08"]
    ]},
    { parte: "Idioma guaraní (Ley 4251/10, art. 17) – prueba escrita", items: [
      ["No hay temario detallado: se evalúa el idioma en forma escrita", "t-gua/tg-01"]
    ]}
  ],
  bibliografia: [
    ["Estadística", "Illowsky y Dean, <i>Introducción a la estadística</i>, OpenStax, cap. 1 a 3 (texto base)", "https://openstax.org/details/books/introducci%C3%B3n-estad%C3%ADstica"],
    ["Estadística", "Holmes, Illowsky y Dean, <i>Introducción a la estadística empresarial</i>, OpenStax, cap. 1 a 3", "https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica-empresarial/pages/1-introduccion"],
    ["Estadística", "Khan Academy, <i>Estadística y probabilidad</i> (ejercicios)", "https://es.khanacademy.org/math/estadistica-y-probabilidad-pe-pre-u"],
    ["Excel", "Microsoft, <i>Ayuda y formación de Excel</i>", "https://support.microsoft.com/es-es/excel/"],
    ["Excel", "Microsoft, <i>Funciones de Excel por categoría</i>", "https://support.microsoft.com/es-es/office/funciones-de-excel-por-categor%C3%ADa-5f91f4e9-7b42-46d2-9bd1-63f26a86c0eb"],
    ["Excel", "Heisserer, <i>Fundamentos de Computación para Estudiantes Técnicos</i>, LibreTexts, cap. 14 y 15", "https://espanol.libretexts.org/Bookshelves/Vocacional/Vocacional/Aplicaciones_informaticas_y_tecnologia_de_la_informacion/Aplicaciones_informaticas/Fundamentos_de_Computacion_para_Estudiantes_Tecnicos_(Heisserer)"],
    ["Legislación", "ANDE, <i>Misión, Visión y Valores</i>", "https://www.ande.gov.py/mision.php"],
    ["Legislación", "<i>Resolución VCHGO N° 33/2026</i> (principios rectores y deberes del postulante)", "https://www.mef.gov.py/sites/default/files/2026-02/Resolucion%20_VCHGO_33_2026.pdf"],
    ["Legislación", "<i>Ley N° 7445/2025 De la Función Pública y del Servicio Civil</i>, cap. III y IV", "https://www.bacn.gov.py/leyes-paraguayas/12637/ley-n-74452025-de-la-funcion-publica-y-del-servicio-civil"]
  ],
  estado: {
    acta: "Acta N° 04/2026 – GT, 19/11/2026",
    admitidos: 68, noAdmitidos: 27, vacancias: 1,
    texto: "Terminó el período de tachas y reclamos y se modificaron las listas de admitidos y no admitidos. La evaluación curricular empieza el día hábil siguiente de quedar firme la lista, sin presencia del postulante. Selección por orden de méritos; se aprueba con el 60 % al concluir todas las etapas.",
    pasos: [
      ["hecho", "Postulación y admisión", "Listas modificadas el 19/11/2026"],
      ["actual", "Evaluación curricular y prueba", "Prueba de conocimientos el 05/12/2026"],
      ["", "Resultados preliminares", "Matriz detallada y 2 días hábiles para tachas"],
      ["", "Acta de cierre", "Lista de seleccionados y elegibles"]
    ],
    contacto: "Sección Selección del Personal · andeseleccion2026@gmail.com · (021) 217 2880 / 217 2559 / 217 2765 / 217 2865 · lunes a viernes de 08:00 a 15:00 h"
  },
  /* Temas y ejercicios que están en la guía pero fuera del temario oficial (complementarios) */
  fuera: [
    "te-09", "te-11", "te-12", "te-13", "te-14", "te-15",
    "est-19", "est-20", "est-26", "est-27", "est-28", "est-29", "est-30", "est-31", "est-32", "est-33",
    "xls-07", "xls-12", "xls-13", "xls-14", "xls-17", "xls-18", "xls-19", "xls-22", "xls-23", "xls-25", "xls-27",
    "tl-06",
    "leg-01", "leg-02", "leg-03", "leg-04", "leg-05", "leg-06", "leg-07", "leg-08", "leg-09", "leg-10", "leg-11", "leg-12", "leg-13", "leg-14",
    "leg-17", "leg-18", "leg-19", "leg-20", "leg-21", "leg-22", "leg-25", "leg-27", "leg-28", "leg-29", "leg-30", "leg-31", "leg-32",
    "leg-33", "leg-34", "leg-35", "leg-36", "leg-38", "leg-39", "leg-40", "leg-41", "leg-42", "leg-72", "leg-74", "leg-75"
  ]
};
