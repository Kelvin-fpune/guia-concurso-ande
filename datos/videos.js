/* Videos de YouTube por tema del temario oficial de Estadística básica (Acta N° 02/2026).
   Títulos, canales y duraciones verificados en YouTube el 01/12/2026.
   v: [id, título, canal, duración, nota]. El primero de cada tema es el recomendado para empezar. */
window.VIDEOS = {
  intro: `Videos en español para cada punto del temario oficial de estadística. En cada tema el primero es el recomendado para empezar; los demás sirven para reforzar o practicar con más ejemplos. El botón <b>Ver todos seguidos</b> arma una lista de reproducción con los videos del tema. Los videos no los revisamos completos: se eligieron por título, canal y tema.`,
  cursos: [
    ["PLeySRPnY35dHPj-BOGu_fPKa30L61ITHF", "Gráficos Estadísticos (Curso COMPLETO)", "Matemáticas profe Alex", "lista"],
    ["PLeySRPnY35dEtzvR4hUhigwTCHQcxP28l", "Probabilidad (Curso COMPLETO)", "Matemáticas profe Alex", "lista"],
    ["AIl0hheH2ro", "CURSO de ESTADÍSTICA BÁSICA, desde CERO", "FrankAyudas", "55:03"]
  ],
  temas: [
    { titulo: "Población, muestra y unidad de análisis", tema: "t-est/te-01", v: [
      ["Xq3thcQqwbc", "Conceptos básicos de estadística", "Matemáticas profe Alex", "10:36", "Población, muestra, individuo y variables, con ejemplos."],
      ["TaQXhtWu2LU", "Ejemplos de [POBLACIÓN Y MUESTRA] estadística", "Amigo Matemático", "8:17", "Ejercicios para identificar población y muestra."],
      ["SgoZoLIUSd0", "Población y muestra estadística", "Canal Aprendalia", "1:49", "Repaso rápido."] ]},
    { titulo: "Tipos de variables: cualitativas y cuantitativas (discretas y continuas)", tema: "t-est/te-02", v: [
      ["QMDdj4GRnoo", "Variables Estadísticas Cualitativas y Cuantitativas, Nominales y Ordinales, Discretas y Continuas", "El Estadístico", "10:10", "Clasificación completa con ejemplos."],
      ["B4iA_Rkuwp8", "Tipos de variables: cuantitativas, cualitativas, discretas, continuas, nominales y ordinales", "EducAndoTec", "5:37", ""],
      ["9rHQ2Zf4b2E", "Variables estadísticas: cualitativas, cuantitativas, discretas, continuas, ordinales, entre otras", "UTEZ Academia de ciencias", "3:37", "Repaso corto."] ]},
    { titulo: "Tablas de frecuencias: absoluta, relativa, acumulada y porcentual", tema: "t-est/te-03", v: [
      ["cyXenZEbGz4", "Tablas de frecuencia | Ejemplo 1", "Matemáticas profe Alex", "8:48", "Arma la tabla con frecuencia absoluta, relativa, acumulada y porcentaje."],
      ["ylUkKuh-4kM", "Ejercicio TABLAS DE FRECUENCIAS (frecuencias absolutas, relativas, acumuladas y porcentuales)", "Felipe Delgado", "21:13", "Ejercicio largo con las cuatro frecuencias."],
      ["6d9zYF53Nc8", "TABLA DE FRECUENCIAS | Frecuencia relativa, frecuencia absoluta y acumulada", "Juliana la profe", "6:54", ""] ]},
    { titulo: "Gráficos básicos: barras, sectores, líneas e histograma", tema: "t-est/te-05", v: [
      ["kgZd-jcZU1o", "TODOS los GRÁFICOS estadísticos en un solo video (con ejemplos claros)", "Magimaticas", "16:26", "Barras, sectores, histograma y polígono: cuándo usar cada uno."],
      ["L2F2VkzsZwU", "Diagrama de Barras, Polígono de Frecuencias y Gráfica Circular - Ejemplos y Ejercicios", "Matemóvil", "18:31", "Incluye el cálculo de los ángulos del gráfico circular."] ]},
    { titulo: "Media aritmética, media ponderada, mediana y moda", tema: "t-est/te-06", v: [
      ["fOuRqk1nzgY", "Media mediana y moda | Datos sin agrupar", "Matemáticas profe Alex", "12:30", "Cálculo con datos sueltos, número par e impar de datos."],
      ["s7eMGwM0gG4", "MODA, MEDIA Y MEDIANA | Datos sin agrupar | Medidas de tendencia central", "Juliana la profe", "5:06", ""],
      ["r2hE9wl5lOE", "5. Ejercicios de MEDIA, MEDIANA y MODA Resueltos Paso a Paso | Datos NO AGRUPADOS", "Profe Carlos Vinicio", "15:23", "Para practicar."],
      ["KViZD0JyVME", "Promedio Ponderado // Explicación Sencilla", "Ahorro e Invierto", "4:48", "Media ponderada: qué es y cómo se calcula."],
      ["bHrT4W7UU8k", "Media Aritmética Ponderada | Promedio ponderado con porcentajes", "ProfeSergioCM", "15:35", "Media ponderada con pesos en porcentaje (como la matriz del concurso)."] ]},
    { titulo: "Cuándo usar cada una (efecto de valores extremos)", tema: "t-est/te-06", v: [
      ["ASga1sB5OoU", "Media, Mediana y Moda | Definiciones y diferencias", "Ingeniería y Química Fácil con Dr. Andagon", "15:17", "Diferencias entre las tres medidas. Completalo con el ejemplo de sueldos del tema 6 de la teoría."] ]},
    { titulo: "Rango, varianza y desviación estándar", tema: "t-est/te-08", v: [
      ["ZAyDAf_mo5Y", "Estadística - Medidas de dispersión - Ejemplo 1 (Datos NO agrupados)", "El Inge Carlos", "11:27", "Rango, desviación media, varianza, desviación típica y coeficiente de variación en un mismo ejemplo."],
      ["mKj4HS9rrqs", "Cómo calcular la VARIANZA y la DESVIACIÓN ESTÁNDAR ejercicio ejemplo", "Felipe Delgado", "6:16", "Paso a paso con una muestra pequeña."],
      ["0tPHJ5aE4eM", "Desviación Estándar - Explicado sencillamente en 5 min", "numiqo - Español", "5:04", "La idea de la dispersión, sin cuentas largas."] ]},
    { titulo: "Coeficiente de variación", tema: "t-est/te-08", v: [
      ["ZKAkN-rd4Dk", "Coeficiente de Variación (medidas de dispersión)", "ProfeLeo", "6:10", "Para qué sirve y un ejemplo."],
      ["f4tM99h2NO0", "Coeficiente de Variación", "Luis Medina Gual", "5:09", ""],
      ["MkmPmHTHyyk", "Varianza, Desviación Estándar y Coeficiente de Variación | Datos agrupados en intervalos", "Matemáticas profe Alex", "13:49", "Con datos agrupados (complementario)."] ]},
    { titulo: "Cuartiles y percentiles", tema: "t-est/te-07", v: [
      ["VI2XVXw5rOM", "CUARTILES Y PERCENTILES EN DATOS SIN AGRUPAR", "Montero Espinosa (SPyB)", "9:53", "Ejercicio con datos sin agrupar."],
      ["dwQUGEQ5GPs", "Estadística: Cuartiles, deciles, percentiles, datos no agrupados", "Academia LA TORRE", "9:37", "Fórmulas de posición para cuartil, decil y percentil."],
      ["vu3ckSw-Ngk", "Cómo calcular CUARTILES para datos no agrupados", "El profe Antonio", "9:39", "Cuatro ejemplos razonados."] ]},
    { titulo: "Porcentajes, variación porcentual y tasas", tema: "t-est/te-16", v: [
      ["k2l0-s5wAi8", "Variación porcentual: calcula aumentos y disminuciones sin errores", "TURBO CLASES", "8:45", "Aumentos, disminuciones y la fórmula (final − inicial) / inicial."],
      ["QzFCJE0_hHA", "Cómo calcular la VARIACIÓN PORCENTUAL ejercicio / ejemplo (variación relativa)", "Felipe Delgado", "3:27", "Repaso corto con un ejemplo."] ]},
    { titulo: "Probabilidad clásica (casos favorables / casos posibles)", tema: "t-est/te-10", v: [
      ["naRPi9cY0RI", "Probabilidad clásica o regla de Laplace con 5 ejemplos explicados paso a paso y 10 ejercicios", "PROFE JUSTINO Matemáticas y física", "35:42", "Desde cero, con ejercicios para practicar."],
      ["rMacfQdvDyY", "Regla de Laplace, curso de probabilidad", "shurprofe", "21:20", ""] ]},
    { titulo: "Calculadora permitida (CASIO fx-82) en modo estadístico", tema: "t-est/te-18", v: [
      ["qguhqq0xvM0", "Media, Varianza y Desviación Estándar usando la calculadora CASIO fx-82MS para datos simples", "Andrés Arcos (ProfeAndru)", "4:31", "Modelos MS (fx-82MS, fx-350MS, RD-82MS)."],
      ["2FPsN0oZsyU", "Media, Varianza y Desviación Estándar con tablas de frecuencia y calculadora CASIO fx-82MS", "Andrés Arcos (ProfeAndru)", "6:02", "MS con frecuencias."],
      ["7s77eMDRkdc", "Media, Varianza y Desviación Estándar de datos simples usando la calculadora CASIO fx-82ES-Plus", "Andrés Arcos (ProfeAndru)", "3:33", "Modelos ES / ES PLUS / fx-350ES / fx-85ES PLUS."],
      ["sRiMUgfxzwo", "Media, Varianza y Desviación Estándar con tablas de frecuencia y calculadora CASIO fx-82ES-Plus", "Andrés Arcos (ProfeAndru)", "4:55", "ES PLUS con frecuencias."] ]}
  ]
};
