/* Ejercicios resueltos de estadística: libros de la bibliografía oficial (OpenStax, CC BY 4.0) y ejercicios propios.
   Generado automáticamente desde los JSON revisados. */
window.LIBRO_EJ = {
 "libros": {
  "A": "Libro A",
  "B": "Libro B"
 },
 "fuente": "Libro A: Illowsky, B. y Dean, S., <i>Introducción a la estadística</i>; Libro B: Holmes, A., Illowsky, B. y Dean, S., <i>Introducción a la estadística empresarial</i>. OpenStax, Rice University, licencia CC BY 4.0 (openstax.org). Las soluciones de los ejercicios pares y las explicaciones paso a paso son de esta guía.",
 "notaPaginas": "Libro A = <i>Introducción a la estadística</i> (texto base del Acta 02/2026). Libro B = <i>Introducción a la estadística empresarial</i>. Páginas <b>impresas</b> del libro (en el PDF, sumá 12). Los libros traen la respuesta solo de los ejercicios <b>impares</b>, en \"Soluciones\" al final de cada capítulo. <b>Media ponderada</b> y <b>porcentajes, variación porcentual y tasas</b> no están en los libros: están en los temas 6 y 16 de esta guía, con ejercicios propios.",
 "paginas": [
  [
   "Población, muestra y unidad",
   "1.1 → p. 5–8",
   "Práctica 1–5 (p. 46) · Tarea 42–52 (p. 53–54)",
   "1.1 → p. 5–7 · Tarea 1–11",
   "te-01"
  ],
  [
   "Tipos de variables",
   "1.2 → p. 9–13",
   "Práctica 6–38 (p. 47–53) · Tarea 53–79 (p. 54–58)",
   "1.2 → p. 8–20 · Tarea 12–38",
   "te-02"
  ],
  [
   "Tablas de frecuencias",
   "1.3 → p. 25–33",
   "Práctica 39 (p. 53) · Tarea 80–86 (p. 58–62)",
   "1.3 → p. 21–27 · Tarea 39–45",
   "te-03"
  ],
  [
   "Gráfico de sectores",
   "1.2 → p. 12–17",
   "en 1.2",
   "1.2 → p. 11–16",
   "te-05"
  ],
  [
   "Barras y líneas",
   "2.1 → p. 72–80",
   "Práctica 1–11 (p. 127–130) · Tarea 74–75 (p. 146–147)",
   "2.1 → p. 48–65 · Práctica 1–18",
   "te-05"
  ],
  [
   "Histograma",
   "2.2 → p. 81–90",
   "Práctica 12–22 (p. 130–136) · Tarea 76–81 (p. 149–153)",
   "2.1 → p. 55–60",
   "te-05"
  ],
  [
   "Cuartiles y percentiles",
   "2.3 → p. 91–98",
   "Práctica 23–39 (p. 136–137) · Tarea 82–85 (p. 154–155)",
   "2.2 → p. 66–72 · Práctica 19–35",
   "te-07"
  ],
  [
   "Media, mediana y moda",
   "2.5 → p. 103–107",
   "Práctica 42–48 (p. 139–140) · Tarea 91–92 (p. 158)",
   "2.3–2.4 → p. 73–77 · Práctica 36–50",
   "te-06"
  ],
  [
   "Media ponderada",
   "— (no está)",
   "—",
   "— (no está)",
   "te-06"
  ],
  [
   "Valores extremos: cuál usar",
   "2.6 → p. 108–111",
   "Práctica 49–68 (p. 140–143) · Tarea 93 (p. 159)",
   "2.6 → p. 79–80 · Práctica 59–78",
   "te-06"
  ],
  [
   "Rango, varianza y desviación",
   "2.7 → p. 112–123",
   "Práctica 69–73 (p. 144–145) · Tarea 94–108 (p. 159–162)",
   "2.7 → p. 81–87 · Práctica 79–83",
   "te-08"
  ],
  [
   "Coeficiente de variación",
   "— (no está)",
   "—",
   "2.7 → p. 88",
   "te-08"
  ],
  [
   "Porcentajes, variación porcentual y tasas",
   "— (no está)",
   "—",
   "— (no está)",
   "te-16"
  ],
  [
   "Probabilidad clásica",
   "3.1 → p. 184–187",
   "Práctica 1–39 (p. 217–220) · Tarea 66–67 (p. 223)",
   "3.1 → p. 145–148 · Práctica 1–39",
   "te-10"
  ]
 ],
 "ejercicios": [
  {
   "id": "lib-te01-01",
   "tema": "te-01",
   "libro": "A",
   "ref": "Práctica, ej. 1–5",
   "pagina": 46,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los siguientes cinco ejercicios.</i> Las compañías farmacéuticas suelen realizar estudios para determinar la eficacia de un programa de tratamiento. Supongamos que se está estudiando un nuevo fármaco contra el sida. Se administra a los pacientes una vez que los síntomas del sida se han manifestado. Resulta interesante la duración promedio (media) de la vida de los pacientes, en meses, una vez iniciado el tratamiento. Dos investigadores siguen cada uno a un conjunto diferente de 40 pacientes con sida desde el inicio del tratamiento hasta su muerte. Se recogen los siguientes datos (en meses).</p><p><b>Investigador A:</b> 3; 4; 11; 15; 16; 17; 22; 44; 37; 16; 14; 24; 25; 15; 26; 27; 33; 29; 35; 44; 13; 21; 22; 10; 12; 8; 40; 32; 26; 27; 31; 34; 29; 17; 8; 24; 18; 47; 33; 34</p><p><b>Investigador B:</b> 3; 14; 11; 5; 16; 17; 28; 41; 31; 18; 14; 14; 26; 25; 21; 22; 31; 2; 35; 44; 23; 21; 21; 16; 12; 18; 41; 22; 16; 25; 33; 34; 29; 13; 18; 24; 23; 42; 33; 29</p><p>Determine a qué se refieren los términos clave en el ejemplo del investigador A.</p><ol><li>población</li><li>muestra</li><li>parámetro</li><li>estadística</li><li>variable</li></ol>",
   "solucion": "<p>Primero fijate qué se quiere conocer: la <b>duración media de vida (en meses) después del tratamiento</b> de los pacientes con sida. Todo lo demás se ordena alrededor de esa pregunta.</p><ol><li><b>Población:</b> todos los pacientes con sida (que reciben el tratamiento). Es el grupo completo sobre el que se quiere sacar conclusiones.</li><li><b>Muestra:</b> los 40 pacientes con sida que sigue el investigador A. Es solo una parte de la población, la que realmente se observa.</li><li><b>Parámetro:</b> la duración promedio (en meses) de la vida de <i>todos</i> los pacientes con sida después del tratamiento. Describe a la población y en la práctica es desconocido.</li><li><b>Estadística (estadístico):</b> la duración promedio de vida de los 40 pacientes de la muestra del investigador A. Se calcula con los datos: 943 / 40 = 23,575 meses. Sirve para estimar el parámetro.</li><li><b>Variable:</b> X = el tiempo (en meses) que vive un paciente con sida después de iniciar el tratamiento. Es la característica que se mide en cada individuo.</li></ol><p>Regla práctica: <i>parámetro ↔ población</i>, <i>estadístico ↔ muestra</i>.</p><p><i>Respuesta del libro:</i> 1. Pacientes con sida. 3. La duración promedio (en meses) de la vida de los pacientes con sida después del tratamiento. 5. X = el tiempo (en meses) que viven los pacientes con sida después del tratamiento. (Los ítems 2 y 4 no tienen respuesta en el libro; están resueltos arriba.)</p>"
  },
  {
   "id": "lib-te01-02",
   "tema": "te-01",
   "libro": "A",
   "ref": "Práctica, ej. 10",
   "pagina": 47,
   "origen": "guia",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos cuatro ejercicios:</i> Se realizó un estudio para determinar la edad, el número de veces por semana y la duración (cantidad de tiempo) de los residentes que utilizan un parque local en San Antonio, Texas. Se seleccionó al azar la primera casa del vecindario que rodea el parque y, a continuación, se entrevistó al residente de una de cada ocho casas del vecindario que rodea el parque.</p><p>10. La población es ______________________</p>",
   "solucion": "<p>La población es el conjunto completo de individuos sobre los que el estudio quiere sacar conclusiones. El estudio quiere conocer la edad, la frecuencia semanal y la duración del uso del parque por parte de los <i>residentes</i>, y de ese grupo se eligió la muestra (una de cada ocho casas del vecindario).</p><p>Ojo: la población no son “las casas entrevistadas” (eso es la muestra), ni “el parque”.</p><p><b>Población: todos los residentes del vecindario que rodea el parque local de San Antonio (los que usan ese parque).</b></p>"
  },
  {
   "id": "lib-te01-03",
   "tema": "te-01",
   "libro": "A",
   "ref": "Práctica, ej. 12–15",
   "pagina": 48,
   "origen": "libro",
   "enunciado": "<p>Para los cuatro ejercicios siguientes, determine el tipo de muestreo utilizado (aleatorio simple, estratificado, sistemático, por conglomerados o de conveniencia).</p><p>12. Un grupo de sujetos de prueba se divide en doce grupos; luego se eligen cuatro de los grupos al azar.</p><p>13. Un investigador de mercado encuesta a una de cada diez personas que entran en una tienda.</p><p>14. Se encuesta a las primeras 50 personas que entran en un evento deportivo sobre sus preferencias televisivas.</p><p>15. Una computadora genera 100 números aleatorios y se eligen 100 personas cuyos nombres se corresponden con los números de la lista.</p>",
   "solucion": "<p>Clave para distinguir: en el <b>estratificado</b> se toma una muestra <i>de cada</i> grupo; en el de <b>conglomerados</b> se eligen <i>algunos grupos enteros</i> al azar; el <b>sistemático</b> toma “uno de cada k”; el <b>aleatorio simple</b> da a cada individuo la misma chance (sorteo, números aleatorios); el de <b>conveniencia</b> toma a los que están más a mano.</p><ul><li>12. Se divide en 12 grupos y se eligen 4 grupos completos al azar → <b>por conglomerados</b>.</li><li>13. Una de cada diez personas que entran → <b>sistemático</b>.</li><li>14. Las primeras 50 personas que llegan: no hay azar, se toma lo más fácil → <b>de conveniencia</b>.</li><li>15. Se usan números aleatorios para elegir 100 personas de una lista → <b>aleatorio simple</b>.</li></ul><p><i>Respuesta del libro:</i> 13. sistemático. 15. simple aleatorio. (Los ítems 12 y 14 no tienen respuesta en el libro.)</p>"
  },
  {
   "id": "lib-te01-04",
   "tema": "te-01",
   "libro": "A",
   "ref": "Práctica, ej. 22",
   "pagina": 51,
   "origen": "guia",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos siete ejercicios:</i> Las compañías farmacéuticas suelen realizar estudios para determinar la eficacia de un programa de tratamiento. Supongamos que se está estudiando un nuevo fármaco contra el sida. Se administra a los pacientes una vez que los síntomas del sida se han manifestado. Resulta interesante la duración promedio (media) de la vida de los pacientes, en meses, una vez iniciado el tratamiento. Dos investigadores siguen cada uno a un grupo diferente de 40 pacientes con SIDA desde el inicio del tratamiento hasta su muerte. Se recopilan los siguientes datos (en meses) [mismos datos de los investigadores A y B del ejercicio anterior].</p><p>22. Supongamos que el primer investigador realiza su encuesta eligiendo al azar un estado de la nación y luego escogiendo al azar 40 pacientes de ese estado. ¿Qué método de muestreo habría utilizado ese investigador?</p>",
   "solucion": "<p>La población (pacientes con sida del país) está naturalmente dividida en grupos: los <i>estados</i>. El investigador no toma pacientes de cada estado (eso sería estratificado), sino que <i>sortea un grupo</i> (un estado) y trabaja solo dentro de él. Elegir grupos al azar es la idea del muestreo por conglomerados; acá además se sortean 40 pacientes dentro del conglomerado elegido (conglomerados en dos etapas).</p><p><b>Muestreo por conglomerados</b> (cada estado es un conglomerado). Ojo: con un solo estado la muestra puede no representar a todo el país.</p>"
  },
  {
   "id": "lib-te01-05",
   "tema": "te-01",
   "libro": "A",
   "ref": "Tarea, ej. 43",
   "pagina": 53,
   "origen": "libro",
   "enunciado": "<p>Para cada uno de los ocho ejercicios siguientes, identifique: a. la población, b. la muestra, c. el parámetro, d. el estadístico, e. la variable y f. los datos. Dé ejemplos cuando sea necesario.</p><p>43. Las estaciones de esquí se interesan por la edad media a la que los niños toman sus primeras clases de esquí y snowboard. Necesitan esta información para planificar sus clases de esquí de forma óptima.</p>",
   "solucion": "<p>Lo que interesa es una <b>media</b> (edad media), así que el parámetro y el estadístico van a ser medias; la variable es la edad de <i>un</i> niño.</p><ul><li>a. <b>Población:</b> todos los niños que toman clases de esquí o snowboard (por primera vez).</li><li>b. <b>Muestra:</b> un grupo de esos niños, elegido de la población.</li><li>c. <b>Parámetro:</b> la edad media de <i>todos</i> los niños de la población cuando toman su primera clase.</li><li>d. <b>Estadístico:</b> la edad media de los niños de la <i>muestra</i> cuando toman su primera clase.</li><li>e. <b>Variable:</b> X = la edad de un niño que toma su primera clase de esquí o snowboard (cuantitativa).</li><li>f. <b>Datos:</b> los valores observados de X, por ejemplo 3, 7, 5 años…</li></ul><p><i>Respuesta del libro:</i> a. todos los niños que reciben clases de esquí o snowboard; b. un grupo de estos niños; c. la edad media de la población de los niños que toman su primera clase; d. la edad media muestral de esos niños; e. X = la edad de un niño que toma su primera clase de esquí o snowboard; f. valores para X, como 3, 7, etc.</p>"
  },
  {
   "id": "lib-te01-06",
   "tema": "te-01",
   "libro": "A",
   "ref": "Tarea, ej. 44",
   "pagina": 54,
   "origen": "guia",
   "enunciado": "<p>Para cada uno de los ocho ejercicios siguientes, identifique: a. la población, b. la muestra, c. el parámetro, d. el estadístico, e. la variable y f. los datos. Dé ejemplos cuando sea necesario.</p><p>44. Una cardióloga está interesada en el periodo medio de recuperación de sus pacientes que han sufrido infartos.</p>",
   "solucion": "<p>Mismo esquema que el ej. 43: se busca una <b>media</b> (período medio de recuperación), y el universo son <i>sus</i> pacientes con infarto, no todos los pacientes del mundo.</p><ul><li>a. <b>Población:</b> todos los pacientes de esta cardióloga que sufrieron un infarto.</li><li>b. <b>Muestra:</b> un grupo de esos pacientes (por ejemplo, 30 elegidos al azar de su lista).</li><li>c. <b>Parámetro:</b> el período medio de recuperación de <i>todos</i> sus pacientes con infarto.</li><li>d. <b>Estadístico:</b> el período medio de recuperación de los pacientes de la <i>muestra</i>.</li><li>e. <b>Variable:</b> X = el período de recuperación de un paciente que sufrió un infarto (cuantitativa continua, es un tiempo).</li><li>f. <b>Datos:</b> valores de X, por ejemplo 6; 8,5; 12 semanas…</li></ul>"
  },
  {
   "id": "lib-te01-07",
   "tema": "te-01",
   "libro": "A",
   "ref": "Tarea, ej. 50–52",
   "pagina": 54,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los tres próximos ejercicios:</i> Una instructora del Lake Tahoe Community College está interesada en el número medio de días que los estudiantes de Matemáticas del Lake Tahoe Community College se ausentan de clase durante un trimestre.</p><p>50. ¿Cuál es la población que le interesa?<br>a. todos los estudiantes del Lake Tahoe Community College<br>b. todos los estudiantes de Inglés del Lake Tahoe Community College<br>c. todos los estudiantes del Lake Tahoe Community College en sus clases<br>d. todos los estudiantes de Matemáticas del Lake Tahoe Community College</p><p>51. Considere lo siguiente: X = número de días de ausencia de un estudiante de Matemáticas del Lake Tahoe Community College. En este caso, X es un ejemplo de:<br>a. variable.<br>b. población.<br>c. estadístico.<br>d. datos.</p><p>52. La muestra de la instructora arroja una media de días de ausencia de 3,5 días. Este valor es un ejemplo de:<br>a. parámetro.<br>b. datos.<br>c. estadístico.<br>d. variable.</p>",
   "solucion": "<ul><li>50. La instructora quiere saber sobre los estudiantes <i>de Matemáticas</i> del college (no todos los del college, ni solo los de sus clases). → <b>d</b>.</li><li>51. X describe una característica que se mide en <i>cada</i> estudiante y cambia de uno a otro: es una <b>variable</b> → <b>a</b>. (Los datos serían los valores concretos, como 0, 2, 5…)</li><li>52. 3,5 días es una media calculada con la <i>muestra</i>, no con toda la población → <b>c. estadístico</b>. (Si fuera la media de todos los estudiantes de Matemáticas, sería un parámetro.)</li></ul><p><i>Respuesta del libro:</i> 51. a. (Los ítems 50 y 52 no tienen respuesta en el libro.)</p>"
  },
  {
   "id": "lib-te01-08",
   "tema": "te-01",
   "libro": "A",
   "ref": "Tarea, ej. 73",
   "pagina": 56,
   "origen": "libro",
   "enunciado": "<p>73. Nombre el método de muestreo utilizado en cada una de las siguientes situaciones:</p><p>a. Una mujer en el aeropuerto está repartiendo cuestionarios a los viajeros pidiéndoles que evalúen el servicio del aeropuerto. No les pregunta a los viajeros que se apresuran a pasar por el aeropuerto con las manos llenas de equipaje, sino a todos los que están sentados cerca de las puertas de embarque y no toman una siesta mientras esperan.</p><p>b. Una maestra quiere saber si sus estudiantes están haciendo sus tareas para la casa, así que selecciona al azar las filas dos y cinco y luego llama a todos los estudiantes de la fila dos y a todos los de la fila cinco para que presenten a la clase las soluciones de los problemas de las tareas para la casa.</p><p>c. El gerente de mercadeo de una cadena de tiendas de electrónica quiere información sobre la edad de sus clientes. Durante las dos semanas siguientes, en cada establecimiento, se les entregan cuestionarios a 100 clientes seleccionados al azar para que los rellenen; se les pide información sobre la edad, así como sobre otras variables de interés.</p><p>d. La bibliotecaria de una biblioteca pública quiere determinar qué proporción de sus usuarios son niños. La bibliotecaria tiene una hoja de registro en la que marca si los libros se prestan a adultos o a niños. Registra estos datos para uno de cada cuatro clientes que pide libros prestados.</p><p>e. Un partido político quiere conocer la reacción de los votantes ante un debate entre los candidatos. El día después del debate, el personal de sondeos del partido llama a 1.200 números de teléfono seleccionados al azar. Si un votante registrado contesta el teléfono o está disponible para tomar la llamada, se le pregunta por quién piensa votar y si el debate ha cambiado su opinión sobre los candidatos.</p>",
   "solucion": "<ul><li>a. Elige a quienes están sentados y disponibles, los más fáciles de encuestar; no hay sorteo → <b>de conveniencia</b>.</li><li>b. Las filas son grupos; se sortean dos filas y se toma a <i>todos</i> sus integrantes → <b>por conglomerados</b>.</li><li>c. Cada tienda es un grupo (estrato) y se toma una muestra aleatoria de 100 clientes <i>en cada</i> tienda → <b>estratificado</b>.</li><li>d. Registra a uno de cada cuatro clientes → <b>sistemático</b>.</li><li>e. 1.200 números telefónicos elegidos al azar, todos con la misma chance → <b>aleatorio simple</b>.</li></ul><p>Tip: “todos los de algunos grupos” = conglomerados; “algunos de todos los grupos” = estratificado.</p><p><i>Respuesta del libro:</i> a. de conveniencia; b. conglomerado; c. estratificado; d. sistemático; e. simple aleatorio.</p>"
  },
  {
   "id": "lib-te02-01",
   "tema": "te-02",
   "libro": "A",
   "ref": "Práctica, ej. 6",
   "pagina": 47,
   "origen": "guia",
   "enunciado": "<p>6. “Número de veces por semana”, ¿qué tipo de datos son?<br>a. cualitativo (categórico); b. cuantitativo discreto; c. continuo cuantitativo</p>",
   "solucion": "<p>Es un número (cuantitativo), y se obtiene <i>contando</i>: 0, 1, 2, 3… veces. No puede valer 2,7 veces. Los datos que surgen de contar son discretos; los que surgen de medir (tiempo, peso, distancia) son continuos.</p><p><b>b. cuantitativo discreto.</b></p>"
  },
  {
   "id": "lib-te02-02",
   "tema": "te-02",
   "libro": "A",
   "ref": "Práctica, ej. 8–9",
   "pagina": 47,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos cuatro ejercicios:</i> Se realizó un estudio para determinar la edad, el número de veces por semana y la duración (cantidad de tiempo) de los residentes que utilizan un parque local en San Antonio, Texas. Se seleccionó al azar la primera casa del vecindario que rodea el parque y, a continuación, se entrevistó al residente de una de cada ocho casas del vecindario que rodea el parque.</p><p>8. La “duración (cantidad de tiempo)”, ¿qué tipo de dato es?<br>a. cualitativo (categórico); b. cuantitativo discreto; c. continuo cuantitativo</p><p>9. Los colores de las casas que rodean el parque, ¿qué tipo de datos son?<br>a. cualitativo (categórico); b. cuantitativo discreto; c. continuo cuantitativo</p>",
   "solucion": "<ul><li>8. La duración es un tiempo: se <i>mide</i> y puede tomar cualquier valor en un intervalo (por ejemplo 45,5 minutos) → <b>c. cuantitativo continuo</b>.</li><li>9. El color (blanco, verde, amarillo…) es una categoría, no un número; no tiene sentido sumarlo ni promediarlo → <b>a. cualitativo (categórico)</b>.</li></ul><p><i>Respuesta del libro:</i> 9. a. (El ítem 8 no tiene respuesta en el libro.)</p>"
  },
  {
   "id": "lib-te02-03",
   "tema": "te-02",
   "libro": "A",
   "ref": "Práctica, ej. 39",
   "pagina": 53,
   "origen": "libro",
   "enunciado": "<p>39. ¿Qué tipo de escala de medición se utiliza? Nominal, ordinal, de intervalo o de cociente.</p><p>a. Los jugadores de fútbol de la escuela secundaria se clasifican por su capacidad atlética: Superior, promedio, por encima del promedio<br>b. Las temperaturas de cocción para varios platos principales: 350, 400, 325, 250, 300<br>c. Los colores de los lápices de colores en una caja de 24 lápices<br>d. Los números de la seguridad social<br>e. Los ingresos medidos en dólares<br>f. Una encuesta de satisfacción de un sitio web social por número: 1 = muy satisfecho, 2 = algo satisfecho, 3 = no satisfecho<br>g. La perspectiva política: extrema izquierda, centro-izquierda, centro-derecha, extrema derecha<br>h. La hora del día en un reloj analógico<br>i. La distancia en millas a la tienda de comestibles más cercana<br>j. Las fechas 1066, 1492, 1644, 1947 y 1944<br>k. La altura de las mujeres de 21 a 65 años<br>l. Notas con letras comunes: A, B, C, D y F</p>",
   "solucion": "<p>Preguntas para decidir: ¿solo son etiquetas? → <b>nominal</b>. ¿Se pueden ordenar pero las diferencias no significan nada? → <b>ordinal</b>. ¿Las diferencias tienen sentido pero el cero es arbitrario (no hay cocientes)? → <b>intervalo</b>. ¿Hay un cero verdadero y tiene sentido decir “el doble”? → <b>cociente (razón)</b>.</p><ul><li>a. Categorías con orden (superior &gt; por encima del promedio &gt; promedio) → <b>ordinal</b>.</li><li>b. Temperaturas (°F): las diferencias tienen sentido, pero 0° no es “ausencia de calor”; 400° no es el doble de 200° → <b>intervalo</b>.</li><li>c. Colores: solo nombres, sin orden → <b>nominal</b>.</li><li>d. Números de seguridad social: son números, pero funcionan como etiquetas de identificación → <b>nominal</b>.</li><li>e. Ingresos en dólares: 0 dólares es cero real y $2000 es el doble de $1000 → <b>cociente</b>.</li><li>f. 1, 2, 3 indican orden de satisfacción, pero la “distancia” entre niveles no está definida → <b>ordinal</b>.</li><li>g. Perspectiva política: son etiquetas de posición, sin diferencias medibles; el libro las trata como categorías sin orden → <b>nominal</b> (en un examen podrías ver que alguien argumente ordinal por el eje izquierda-derecha; seguí al libro).</li><li>h. Hora en reloj: las diferencias (3 horas) tienen sentido, pero no hay cero absoluto ni cocientes → <b>intervalo</b>.</li><li>i. Distancia en millas: cero real, 4 millas es el doble de 2 → <b>cociente</b>.</li><li>j. Fechas (años): diferencias con sentido, el año 0 es arbitrario → <b>intervalo</b>.</li><li>k. Altura: cero real y cocientes con sentido → <b>cociente</b>.</li><li>l. Notas A, B, C, D, F: tienen orden, pero no diferencias medibles → <b>ordinal</b>.</li></ul><p>Relación con el tipo de variable: nominal y ordinal corresponden a variables <i>cualitativas</i>; intervalo y cociente, a <i>cuantitativas</i>.</p><p><i>Respuesta del libro:</i> a. ordinal; b. intervalo; c. nominal; d. nominal; e. cociente; f. ordinal; g. nominal; h. intervalo; i. cociente; j. intervalo; k. cociente; l. ordinal.</p>"
  },
  {
   "id": "lib-te02-04",
   "tema": "te-02",
   "libro": "A",
   "ref": "Tarea, ej. 53–57",
   "pagina": 54,
   "origen": "libro",
   "enunciado": "<p>En los siguientes ejercicios identifique el tipo de datos que se utilizaría para describir una respuesta (cuantitativa discreta, cuantitativa continua o cualitativa) y dé un ejemplo de los datos.</p><p>53. número de entradas vendidas para un concierto<br>54. porcentaje de grasa corporal<br>55. equipo de béisbol favorito<br>56. tiempo en la fila para comprar alimentos<br>57. número de estudiantes inscritos en el Evergreen Valley College</p>",
   "solucion": "<p>Regla: si la respuesta es una categoría → cualitativa; si es un número que sale de <i>contar</i> → discreta; si sale de <i>medir</i> → continua.</p><ul><li>53. Se cuentan entradas (no hay media entrada) → <b>cuantitativa discreta</b>; ej.: 150.</li><li>54. Es una medición que puede tomar cualquier valor en un intervalo → <b>cuantitativa continua</b>; ej.: 22,5 %.</li><li>55. La respuesta es un nombre de equipo → <b>cualitativa</b>; ej.: Oakland A’s.</li><li>56. Es un tiempo, se mide → <b>cuantitativa continua</b>; ej.: 7,5 minutos.</li><li>57. Se cuentan estudiantes → <b>cuantitativa discreta</b>; ej.: 11.234 estudiantes.</li></ul><p><i>Respuesta del libro:</i> 53. cuantitativa discreta, 150. 55. cualitativo, Oakland A’s. 57. cuantitativo discreto, 11.234 estudiantes. (Los ítems 54 y 56 no tienen respuesta en el libro.)</p>"
  },
  {
   "id": "lib-te02-05",
   "tema": "te-02",
   "libro": "A",
   "ref": "Tarea, ej. 58–62",
   "pagina": 55,
   "origen": "libro",
   "enunciado": "<p>En los siguientes ejercicios identifique el tipo de datos que se utilizaría para describir una respuesta (cuantitativa discreta, cuantitativa continua o cualitativa) y dé un ejemplo de los datos.</p><p>58. programa de televisión más visto<br>59. marca de pasta de dientes<br>60. distancia a la sala de cine más cercana<br>61. edad de los ejecutivos de las compañías de la lista Fortune 500<br>62. número de paquetes de software de hojas de cálculo de la competencia</p>",
   "solucion": "<ul><li>58. La respuesta es el nombre de un programa → <b>cualitativa</b>; ej.: un noticiero.</li><li>59. Una marca es una categoría → <b>cualitativa</b>; ej.: Crest.</li><li>60. La distancia se mide y puede tomar cualquier valor → <b>cuantitativa continua</b>; ej.: 3,2 km.</li><li>61. La edad es un tiempo vivido, se mide (aunque a menudo se redondee a años enteros) → <b>cuantitativa continua</b>; ej.: 47,3 años.</li><li>62. Se cuentan paquetes de software → <b>cuantitativa discreta</b>; ej.: 4.</li></ul><p>Ojo con la edad: aunque se informe en años enteros, el libro la trata como continua porque es una medición de tiempo.</p><p><i>Respuesta del libro:</i> 59. cualitativo, Crest. 61. cuantitativo continuo, 47,3 años. (Los ítems 58, 60 y 62 no tienen respuesta en el libro.)</p>"
  },
  {
   "id": "lib-te02-06",
   "tema": "te-02",
   "libro": "A",
   "ref": "Tarea, ej. 75",
   "pagina": 57,
   "origen": "libro",
   "enunciado": "<p>75. El Índice de Bienestar es una encuesta que sigue periódicamente las tendencias de los residentes en EE. UU. La encuesta abarca seis áreas de salud y bienestar: evaluación de la vida, salud emocional, salud física, comportamiento saludable, ambiente laboral y acceso básico. A continuación se enumeran algunas de las preguntas utilizadas para medir el Índice.</p><p>Identifique el tipo de datos obtenidos de cada pregunta utilizada en esta encuesta: cualitativos, cuantitativos discretos o cuantitativos continuos.</p><p>a. ¿Tiene algún problema de salud que le impida hacer alguna de las cosas que la gente de su edad puede hacer normalmente?<br>b. Durante los 30 días pasados, ¿cuántos días no pudo hacer sus actividades habituales debido a condiciones de salud deficientes?<br>c. Durante los siete días pasados, ¿cuántos días hizo ejercicio por 30 minutos o más?<br>d. ¿Tiene seguro médico?</p>",
   "solucion": "<p>Fijate en <i>la forma de la respuesta</i>, no en el tema de la pregunta.</p><ul><li>a. Se responde sí / no → <b>cualitativo</b>.</li><li>b. “¿Cuántos días…?” se responde contando días enteros (0 a 30) → <b>cuantitativo discreto</b>.</li><li>c. También se cuentan días (0 a 7). Aunque aparezcan “30 minutos”, lo que se registra es el número de días → <b>cuantitativo discreto</b>.</li><li>d. Sí / no → <b>cualitativo</b>.</li></ul><p><i>Respuesta del libro:</i> a. cualitativo; b. cuantitativo discreto; c. cuantitativo discreto; d. cualitativo.</p>"
  },
  {
   "id": "lib-te03-07",
   "tema": "te-03",
   "libro": "A",
   "ref": "Práctica, ej. 12 (cap. 2)",
   "pagina": 130,
   "origen": "guia",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>Rellene la tabla.</p><table><tr><th>Valor de datos (N.º de vehículos)</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td></td><td></td><td></td><td></td></tr></table><p><i>Tabla 2.42</i></p>",
   "solucion": "<p>Los valores de datos son 3, 4, 5, 6 y 7 autos; las frecuencias son 14, 19, 12, 9 y 11. n = 14 + 19 + 12 + 9 + 11 = 65.</p><p>Frecuencia relativa = f/65; la acumulada es la suma de las relativas hasta esa fila.</p><table><tr><th>Valor de datos (N.º de vehículos)</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>3</td><td>14</td><td>14/65 = 0,2154</td><td>0,2154</td></tr><tr><td>4</td><td>19</td><td>19/65 = 0,2923</td><td>0,5077</td></tr><tr><td>5</td><td>12</td><td>12/65 = 0,1846</td><td>0,6923</td></tr><tr><td>6</td><td>9</td><td>9/65 = 0,1385</td><td>0,8308</td></tr><tr><td>7</td><td>11</td><td>11/65 = 0,1692</td><td>1,0000</td></tr><tr><td>Total</td><td>65</td><td>1,0000</td><td></td></tr></table><p>Control: las relativas suman 0,2154 + 0,2923 + 0,1846 + 0,1385 + 0,1692 = 1,0000 y la última acumulada es 1.</p><p><b>Tabla completa arriba</b>; por ejemplo, el 50,77 % vende 4 autos o menos.</p>"
  },
  {
   "id": "lib-te03-08",
   "tema": "te-03",
   "libro": "A",
   "ref": "Práctica, ej. 13 (cap. 2)",
   "pagina": 130,
   "origen": "libro",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>Con esos datos se armó la Tabla 2.42 (valor de datos, frecuencia, frecuencia relativa y frecuencia relativa acumulada).</p><p>¿A cuánto asciende la columna de frecuencia en la Tabla 2.42? ¿Por qué?</p>",
   "solucion": "<p>La columna de frecuencia cuenta cuántos vendedores dieron cada respuesta, así que su suma es el total de personas encuestadas:</p><p>14 + 19 + 12 + 9 + 11 = 65.</p><p>La suma es <b>65</b>, porque cada uno de los 65 vendedores aparece contado exactamente una vez en alguna fila (la suma de las frecuencias es n).</p><p><i>Respuesta del libro:</i> 65</p>"
  },
  {
   "id": "lib-te03-01",
   "tema": "te-03",
   "libro": "A",
   "ref": "Tarea, ej. 80",
   "pagina": 58,
   "origen": "guia",
   "enunciado": "<p>Se les preguntó a cincuenta estudiantes a tiempo parcial cuántos cursos estaban tomando este trimestre. Los resultados (incompletos) se muestran a continuación:</p><table><tr><th>Número de cursos</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>1</td><td>30</td><td>0,6</td><td></td></tr><tr><td>2</td><td>15</td><td></td><td></td></tr><tr><td>3</td><td></td><td></td><td></td></tr></table><p><i>Tabla 1.33: Carga lectiva de los estudiantes a tiempo parcial</i></p><p>a. Llene los espacios en blanco en la Tabla 1.33.<br>b. ¿Qué porcentaje de estudiantes toman exactamente dos cursos?<br>c. ¿Qué porcentaje de estudiantes toman uno o dos cursos?</p>",
   "solucion": "<p><b>a.</b> Primero la frecuencia que falta: las frecuencias tienen que sumar n = 50, así que f(3) = 50 − 30 − 15 = <b>5</b>.</p><p>Frecuencia relativa = f / n. Frecuencia relativa acumulada = suma de las frecuencias relativas hasta esa fila.</p><table><tr><th>Número de cursos</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>1</td><td>30</td><td>30/50 = 0,6</td><td>0,6</td></tr><tr><td>2</td><td>15</td><td>15/50 = 0,3</td><td>0,6 + 0,3 = 0,9</td></tr><tr><td>3</td><td>5</td><td>5/50 = 0,1</td><td>0,9 + 0,1 = 1,0</td></tr><tr><td>Total</td><td>50</td><td>1,0</td><td></td></tr></table><p>Control: 30 + 15 + 5 = 50 y 0,6 + 0,3 + 0,1 = 1. La última acumulada da 1, como tiene que ser.</p><p><b>b.</b> Exactamente dos cursos: frecuencia relativa de la fila 2 = 0,3 → <b>30 %</b>.</p><p><b>c.</b> Uno o dos cursos: fijate que es la frecuencia relativa acumulada hasta 2 = 0,6 + 0,3 = 0,9 → <b>90 %</b>.</p>"
  },
  {
   "id": "lib-te03-02",
   "tema": "te-03",
   "libro": "A",
   "ref": "Tarea, ej. 81",
   "pagina": 59,
   "origen": "libro",
   "enunciado": "<p>Antes de emitir el diagnóstico se les preguntó a sesenta adultos con enfermedades de las encías el número de veces por semana que utilizaban el hilo dental. Los resultados (incompletos) se muestran en la Tabla 1.34.</p><table><tr><th>N.º de usos del hilo dental a la semana</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>0</td><td>27</td><td>0,4500</td><td></td></tr><tr><td>1</td><td>18</td><td></td><td></td></tr><tr><td>3</td><td></td><td></td><td>0,9333</td></tr><tr><td>6</td><td>3</td><td>0,0500</td><td></td></tr><tr><td>7</td><td>1</td><td>0,0167</td><td></td></tr></table><p><i>Tabla 1.34: Frecuencia de uso del hilo dental en adultos con enfermedades de las encías</i></p><p>a. Llene los espacios en blanco en la Tabla 1.34.<br>b. ¿Qué porcentaje de adultos utiliza el hilo dental seis veces por semana?<br>c. ¿Qué porcentaje utiliza el hilo dental como máximo tres veces por semana?</p>",
   "solucion": "<p><b>a.</b> n = 60. La frecuencia que falta (fila 3) sale de que todo suma 60: f(3) = 60 − 27 − 18 − 3 − 1 = <b>11</b>.</p><p>Frecuencia relativa = f / 60; la acumulada se va sumando fila por fila.</p><table><tr><th>Usos por semana</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>0</td><td>27</td><td>27/60 = 0,4500</td><td>0,4500</td></tr><tr><td>1</td><td>18</td><td>18/60 = 0,3000</td><td>0,7500</td></tr><tr><td>3</td><td>11</td><td>11/60 = 0,1833</td><td>0,9333</td></tr><tr><td>6</td><td>3</td><td>3/60 = 0,0500</td><td>0,9833</td></tr><tr><td>7</td><td>1</td><td>1/60 = 0,0167</td><td>1,0000</td></tr><tr><td>Total</td><td>60</td><td>1,0000</td><td></td></tr></table><p>Control: la acumulada en la fila 3 da (27 + 18 + 11)/60 = 56/60 = 0,9333, que coincide con el dato de la tabla.</p><p><b>b.</b> Seis veces por semana: frecuencia relativa 0,0500 → <b>5,00 %</b>.</p><p><b>c.</b> Como máximo tres veces (0, 1 o 3): es la acumulada hasta 3 = 0,9333 → <b>93,33 %</b>.</p><p><i>Respuesta del libro:</i> a. f(3) = 11; frecuencias relativas 0,4500; 0,3000; 0,1833; 0,0500; 0,0167; acumuladas 0,4500; 0,7500; 0,9333; 0,9833; 1. b. 5,00 %. c. 93,33 %.</p>"
  },
  {
   "id": "lib-te03-03",
   "tema": "te-03",
   "libro": "A",
   "ref": "Tarea, ej. 82",
   "pagina": 60,
   "origen": "guia",
   "enunciado": "<p>Se les preguntó a diecinueve inmigrantes en EE. UU. cuántos años, con una aproximación de un año, han vivido en EE. UU. Los datos son los siguientes: 2; 5; 7; 2; 2; 10; 20; 15; 0; 7; 0; 20; 5; 12; 15; 12; 4; 5; 10. Se produjo la Tabla 1.35.</p><table><tr><th>Datos</th><th>Frecuencia</th><th>Frecuencia relativa acumulada</th></tr><tr><td>0</td><td>2</td><td>0,1053</td></tr><tr><td>2</td><td>3</td><td>0,2632</td></tr><tr><td>4</td><td>1</td><td>0,3158</td></tr><tr><td>5</td><td>3</td><td>0,4737</td></tr><tr><td>7</td><td>2</td><td>0,5789</td></tr><tr><td>10</td><td>2</td><td>0,6842</td></tr><tr><td>12</td><td>2</td><td>0,7895</td></tr><tr><td>15</td><td>1</td><td>0,8421</td></tr><tr><td>20</td><td>1</td><td>1,0000</td></tr></table><p><i>Tabla 1.35: Frecuencia de las respuestas de los inmigrantes a la encuesta (en el libro la tabla tiene además una columna de frecuencia relativa).</i></p><p>a. Corrija los errores en la Tabla 1.35. Además, explique cómo alguien podría haber llegado a los números incorrectos.<br>b. Explique qué está errado en esta afirmación: “El 47 % de los encuestados lleva 5 años viviendo en EE. UU.”.<br>c. Corrija el enunciado en b para que sea correcto.<br>d. ¿Qué fracción de las personas encuestadas ha vivido en EE. UU. cinco o siete años?<br>e. ¿Qué fracción de las personas encuestadas ha vivido como máximo 12 años en EE. UU.?<br>f. ¿Qué fracción de las personas encuestadas ha vivido en EE. UU. menos de 12 años?<br>g. ¿Qué fracción de las personas encuestadas ha vivido en EE. UU. de cinco a 20 años, ambos inclusive?</p>",
   "solucion": "<p><b>a.</b> Ordená los datos y contá: 0, 0, 2, 2, 2, 4, 5, 5, 5, 7, 7, 10, 10, 12, 12, 15, 15, 20, 20. El valor 15 aparece <b>2</b> veces (no 1) y el 20 aparece <b>2</b> veces (no 1). Con n = 19, frecuencia relativa = f/19:</p><table><tr><th>Datos</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>0</td><td>2</td><td>2/19 = 0,1053</td><td>0,1053</td></tr><tr><td>2</td><td>3</td><td>3/19 = 0,1579</td><td>0,2632</td></tr><tr><td>4</td><td>1</td><td>1/19 = 0,0526</td><td>0,3158</td></tr><tr><td>5</td><td>3</td><td>3/19 = 0,1579</td><td>0,4737</td></tr><tr><td>7</td><td>2</td><td>2/19 = 0,1053</td><td>0,5789</td></tr><tr><td>10</td><td>2</td><td>2/19 = 0,1053</td><td>0,6842</td></tr><tr><td>12</td><td>2</td><td>2/19 = 0,1053</td><td>0,7895</td></tr><tr><td>15</td><td>2</td><td>2/19 = 0,1053</td><td>0,8947</td></tr><tr><td>20</td><td>2</td><td>2/19 = 0,1053</td><td>1,0000</td></tr></table><p>Control: 2 + 3 + 1 + 3 + 2 + 2 + 2 + 2 + 2 = 19. Lo que cambia: la frecuencia de 15 y de 20 pasa a 2 (frecuencia relativa 2/19 = 0,1053 cada una) y la acumulada en 15 pasa a <b>0,8947</b> (el 1,0000 final queda bien).</p><p>¿Cómo se llegó al error? Probablemente se saltearon un 15 y un 20 al contar (las frecuencias suman 17, no 19), pero se siguió dividiendo entre 19; la última acumulada habría dado 17/19 = 0,8947 y se escribió 1,0000 “porque tiene que terminar en 1”.</p><p><b>b.</b> 0,4737 es la frecuencia relativa <i>acumulada</i> hasta 5: incluye a los que vivieron 0, 2, 4 o 5 años, no solo a los de 5 años.</p><p><b>c.</b> <b>“El 47 % de los encuestados ha vivido 5 años o menos en EE. UU.”</b> (o bien: “el 15,79 % lleva exactamente 5 años”, porque 3/19 = 0,1579).</p><p><b>d.</b> Cinco o siete años: (3 + 2)/19 = <b>5/19</b> ≈ 0,2632.</p><p><b>e.</b> Como máximo 12 (incluye el 12): 2 + 3 + 1 + 3 + 2 + 2 + 2 = 15 → <b>15/19</b> ≈ 0,7895 (es la acumulada en 12).</p><p><b>f.</b> Menos de 12 (sin el 12): 15 − 2 = 13 → <b>13/19</b> ≈ 0,6842 (la acumulada en 10).</p><p><b>g.</b> De 5 a 20 inclusive: 3 + 2 + 2 + 2 + 2 + 2 = 13 → <b>13/19</b> ≈ 0,6842 (también 1 − 6/19, restando los de 0, 2 y 4 años).</p>"
  },
  {
   "id": "lib-te03-04",
   "tema": "te-03",
   "libro": "A",
   "ref": "Tarea, ej. 84",
   "pagina": 61,
   "origen": "guia",
   "enunciado": "<p>La revista Forbes publicó datos sobre las mejores pequeñas compañías en 2012. Se trata de compañías que cotizan en la bolsa desde hace al menos un año, con un precio de las acciones de al menos 5 dólares por acción y con unos ingresos anuales entre 5 millones de dólares y 1 mil millones de dólares. La Tabla 1.37 muestra la edad de los directores generales de las primeras 60 compañías clasificadas.</p><table><tr><th>Edad</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>40-44</td><td>3</td><td></td><td></td></tr><tr><td>45-49</td><td>11</td><td></td><td></td></tr><tr><td>50-54</td><td>13</td><td></td><td></td></tr><tr><td>55-59</td><td>16</td><td></td><td></td></tr><tr><td>60-64</td><td>10</td><td></td><td></td></tr><tr><td>65-69</td><td>6</td><td></td><td></td></tr><tr><td>70-74</td><td>1</td><td></td><td></td></tr></table><p>a. ¿Cuál es la frecuencia para los directores generales entre 54 y 65 años?<br>b. ¿Qué porcentaje de directores generales tienen 65 años o más?<br>c. ¿Cuál es la frecuencia relativa de las edades inferiores a 50 años?<br>d. ¿Cuál es la frecuencia relativa acumulada de los directores generales menores de 55 años?</p><p><i>(Se omite la parte e, que depende de una figura del libro.)</i></p>",
   "solucion": "<p>Primero completá la tabla con n = 60 (3 + 11 + 13 + 16 + 10 + 6 + 1 = 60). Frecuencia relativa = f/60:</p><table><tr><th>Edad</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>40-44</td><td>3</td><td>3/60 = 0,0500</td><td>0,0500</td></tr><tr><td>45-49</td><td>11</td><td>11/60 = 0,1833</td><td>0,2333</td></tr><tr><td>50-54</td><td>13</td><td>13/60 = 0,2167</td><td>0,4500</td></tr><tr><td>55-59</td><td>16</td><td>16/60 = 0,2667</td><td>0,7167</td></tr><tr><td>60-64</td><td>10</td><td>10/60 = 0,1667</td><td>0,8833</td></tr><tr><td>65-69</td><td>6</td><td>6/60 = 0,1000</td><td>0,9833</td></tr><tr><td>70-74</td><td>1</td><td>1/60 = 0,0167</td><td>1,0000</td></tr></table><p>(Las relativas redondeadas suman 1,0001 por redondeo; la acumulada se calculó con los valores exactos y termina en 1.)</p><p><b>a.</b> Las clases que quedan entre 54 y 65 años son 55-59 y 60-64 (el 54 está en la clase 50-54 y el 65 en la 65-69, y con datos agrupados no se pueden separar). Frecuencia = 16 + 10 = <b>26</b>.</p><p><b>b.</b> 65 años o más: clases 65-69 y 70-74 → (6 + 1)/60 = 7/60 = 0,1167 → <b>11,67 %</b>.</p><p><b>c.</b> Menores de 50: clases 40-44 y 45-49 → (3 + 11)/60 = 14/60 = <b>0,2333</b>.</p><p><b>d.</b> Menores de 55: acumulada hasta 50-54 → (3 + 11 + 13)/60 = 27/60 = <b>0,45</b>.</p>"
  },
  {
   "id": "lib-te03-05",
   "tema": "te-03",
   "libro": "A",
   "ref": "Tarea, ej. 85",
   "pagina": 62,
   "origen": "libro",
   "enunciado": "<p>Use la siguiente información para responder los próximos dos ejercicios: la Tabla 1.38 contiene datos sobre los huracanes que han impactado directamente a EE. UU. entre 1851 y 2004. Un huracán recibe una categoría de fuerza basada en la velocidad mínima del viento generada por la tormenta.</p><table><tr><th>Categoría</th><th>Número de impactos directos</th><th>Frecuencia relativa</th><th>Frecuencia acumulada</th></tr><tr><td>1</td><td>109</td><td>0,3993</td><td>0,3993</td></tr><tr><td>2</td><td>72</td><td>0,2637</td><td>0,6630</td></tr><tr><td>3</td><td>71</td><td>0,2601</td><td></td></tr><tr><td>4</td><td>18</td><td></td><td>0,9890</td></tr><tr><td>5</td><td>3</td><td>0,0110</td><td>1,0000</td></tr><tr><td></td><td>Total = 273</td><td></td><td></td></tr></table><p><i>Tabla 1.38: Frecuencia de los impactos directos de los huracanes</i></p><p>¿Cuál es la frecuencia relativa de los impactos directos que fueron huracanes de categoría 4?</p><p>a. 0,0768<br>b. 0,0659<br>c. 0,2601<br>d. No hay suficiente información para calcular</p>",
   "solucion": "<p>Frecuencia relativa = f / n. Para la categoría 4: f = 18 y n = 273.</p><p>18 / 273 = 0,0659.</p><p>Control con la columna acumulada: 0,9890 − 0,9231 (acumulada hasta la categoría 3, que es 0,6630 + 0,2601) = 0,0659.</p><p>Respuesta: <b>b. 0,0659</b>.</p><p><i>Respuesta del libro:</i> b</p>"
  },
  {
   "id": "lib-te03-06",
   "tema": "te-03",
   "libro": "A",
   "ref": "Tarea, ej. 86",
   "pagina": 62,
   "origen": "guia",
   "enunciado": "<p>Use la siguiente información para responder los próximos dos ejercicios: la Tabla 1.38 contiene datos sobre los huracanes que han impactado directamente a EE. UU. entre 1851 y 2004. Un huracán recibe una categoría de fuerza basada en la velocidad mínima del viento generada por la tormenta.</p><table><tr><th>Categoría</th><th>Número de impactos directos</th><th>Frecuencia relativa</th><th>Frecuencia acumulada</th></tr><tr><td>1</td><td>109</td><td>0,3993</td><td>0,3993</td></tr><tr><td>2</td><td>72</td><td>0,2637</td><td>0,6630</td></tr><tr><td>3</td><td>71</td><td>0,2601</td><td></td></tr><tr><td>4</td><td>18</td><td></td><td>0,9890</td></tr><tr><td>5</td><td>3</td><td>0,0110</td><td>1,0000</td></tr><tr><td></td><td>Total = 273</td><td></td><td></td></tr></table><p><i>Tabla 1.38: Frecuencia de los impactos directos de los huracanes</i></p><p>¿Cuál es la frecuencia relativa de los impactos directos que fueron COMO MÁXIMO una tormenta de categoría 3?</p><p>a. 0,3480<br>b. 0,9231<br>c. 0,2601<br>d. 0,3370</p>",
   "solucion": "<p>“Como máximo categoría 3” significa categorías 1, 2 o 3, o sea, la frecuencia relativa <i>acumulada</i> hasta la categoría 3.</p><p>Con frecuencias: (109 + 72 + 71)/273 = 252/273 = 0,9231.</p><p>Con la tabla: 0,6630 + 0,2601 = 0,9231 (el casillero vacío de la columna acumulada).</p><p>Ojo con la opción c (0,2601): es solo la categoría 3, no “como máximo 3”.</p><p>Respuesta: <b>b. 0,9231</b>.</p>"
  },
  {
   "id": "lib-te05-01",
   "tema": "te-05",
   "libro": "A",
   "ref": "Práctica, ej. 8 (cap. 2)",
   "pagina": 129,
   "origen": "guia",
   "enunciado": "<p>Los estudiantes de la clase de Matemáticas de la Sra. Ramírez cumplen años en cada una de las cuatro estaciones. La Tabla 2.40 muestra las cuatro estaciones, el número de estudiantes que cumplen años en cada estación y el porcentaje (%) de estudiantes en cada grupo. Construya un gráfico de barras que muestre el número de estudiantes.</p><table><tr><th>Estaciones</th><th>Número de estudiantes</th><th>Proporción de la población</th></tr><tr><td>Primavera</td><td>8</td><td>24 %</td></tr><tr><td>Verano</td><td>9</td><td>26 %</td></tr><tr><td>Otoño</td><td>11</td><td>32 %</td></tr><tr><td>Invierno</td><td>6</td><td>18 %</td></tr></table><p><i>Tabla 2.40</i></p>",
   "solucion": "<p>Un gráfico de barras sirve para una variable <i>cualitativa</i> (acá, la estación): cada categoría lleva su barra, separada de las demás.</p><ul><li><b>Eje x:</b> “Estación”, con las cuatro categorías Primavera, Verano, Otoño, Invierno (barras separadas, mismo ancho).</li><li><b>Eje y:</b> “Número de estudiantes”, de 0 a 12, con marcas de 1 en 1 (o de 2 en 2).</li><li><b>Alturas:</b> Primavera = 8, Verano = 9, Otoño = 11, Invierno = 6.</li></ul><p>Total de la clase: 8 + 9 + 11 + 6 = 34. Chequeo de los porcentajes de la tabla: 8/34 = 23,5 % ≈ 24 %; 9/34 = 26,5 % ≈ 26 %; 11/34 = 32,4 % ≈ 32 %; 6/34 = 17,6 % ≈ 18 % (suman 100 %).</p><p><b>La barra más alta es Otoño (11) y la más baja Invierno (6).</b> Si en el eje y ponés los porcentajes (ej. 9), el gráfico tiene exactamente la misma forma; solo cambia la escala.</p>"
  },
  {
   "id": "lib-te05-02",
   "tema": "te-05",
   "libro": "A",
   "ref": "Práctica, ej. 17 (cap. 2)",
   "pagina": 131,
   "origen": "libro",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>Con esos datos se armó la Tabla 2.42:</p><table><tr><th>Valor de datos (N.º de vehículos)</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>3</td><td>14</td><td>14/65 = 0,2154</td><td>0,2154</td></tr><tr><td>4</td><td>19</td><td>19/65 = 0,2923</td><td>0,5077</td></tr><tr><td>5</td><td>12</td><td>12/65 = 0,1846</td><td>0,6923</td></tr><tr><td>6</td><td>9</td><td>9/65 = 0,1385</td><td>0,8308</td></tr><tr><td>7</td><td>11</td><td>11/65 = 0,1692</td><td>1,0000</td></tr><tr><td>Total</td><td>65</td><td>1,0000</td><td></td></tr></table><p>Para construir el histograma de los datos en la Tabla 2.42, determine los valores mínimos y máximos de x y y y la escala. Dibuje el histograma. Identifique los ejes horizontal y vertical con palabras. Incluya la escala numérica.</p>",
   "solucion": "<p>Los datos son discretos (3 a 7 autos), así que conviene usar barras de ancho 1 centradas en cada valor: cada barra va de x − 0,5 a x + 0,5.</p><ul><li><b>Eje x:</b> “Número de autos vendidos por semana”. Mínimo x = 2,5 y máximo x = 7,5; escala de 1 en 1 (marcas en 3, 4, 5, 6, 7).</li><li><b>Eje y:</b> “Frecuencia (número de vendedores)”. Mínimo y = 0; máximo un poco por encima de la mayor frecuencia (19), por ejemplo y = 20; escala de 2 en 2 (o de 5 en 5).</li><li><b>Barras</b> (pegadas, sin espacios porque es un histograma): 2,5-3,5 altura 14; 3,5-4,5 altura 19; 4,5-5,5 altura 12; 5,5-6,5 altura 9; 6,5-7,5 altura 11.</li></ul><p>Ancho de clase = (7,5 − 2,5)/5 = 1. <b>x de 2,5 a 7,5 (escala 1), y de 0 a 20 (escala 2); la barra más alta es la de 4 autos (19).</b> Otras escalas razonables también valen.</p><p><i>Respuesta del libro:</i> Las respuestas variarán; el libro muestra un posible histograma.</p>"
  },
  {
   "id": "lib-te05-03",
   "tema": "te-05",
   "libro": "A",
   "ref": "Práctica, ej. 19 (cap. 2)",
   "pagina": 133,
   "origen": "libro",
   "enunciado": "<p>Construya un polígono de frecuencias a partir de la distribución de frecuencias para los 50 países con más puntos en cuanto a la magnitud del hambre.</p><table><tr><th>Magnitud del hambre</th><th>Frecuencia</th></tr><tr><td>230-259</td><td>21</td></tr><tr><td>260-289</td><td>13</td></tr><tr><td>290-319</td><td>5</td></tr><tr><td>320-349</td><td>7</td></tr><tr><td>350-379</td><td>1</td></tr><tr><td>380-409</td><td>1</td></tr><tr><td>410-439</td><td>1</td></tr></table><p><i>Tabla 2.46</i></p>",
   "solucion": "<p>En un polígono de frecuencias cada clase se representa por su <b>punto medio</b>: punto medio = (límite inferior + límite superior)/2. Ejemplo: (230 + 259)/2 = 244,5. El ancho de clase es 30, así que los demás puntos medios van sumando 30.</p><table><tr><th>Clase</th><th>Punto medio (x)</th><th>Frecuencia (y)</th></tr><tr><td>230-259</td><td>244,5</td><td>21</td></tr><tr><td>260-289</td><td>274,5</td><td>13</td></tr><tr><td>290-319</td><td>304,5</td><td>5</td></tr><tr><td>320-349</td><td>334,5</td><td>7</td></tr><tr><td>350-379</td><td>364,5</td><td>1</td></tr><tr><td>380-409</td><td>394,5</td><td>1</td></tr><tr><td>410-439</td><td>424,5</td><td>1</td></tr></table><p>Se grafican los puntos (244,5; 21), (274,5; 13), (304,5; 5), (334,5; 7), (364,5; 1), (394,5; 1), (424,5; 1) y se unen con segmentos. Para cerrar el polígono se suele agregar un punto con frecuencia 0 a cada lado: (214,5; 0) y (454,5; 0).</p><p>Eje x: “Magnitud del hambre” (puntos medios); eje y: “Frecuencia”, de 0 a 22 aprox. <b>El polígono arranca alto en 244,5 (21 países), baja, tiene un pequeño repunte en 334,5 y termina con una cola larga a la derecha (asimetría a la derecha).</b></p><p>Nota: las frecuencias de la tabla suman 21 + 13 + 5 + 7 + 1 + 1 + 1 = 49, aunque el enunciado dice 50 países.</p><p><i>Respuesta del libro:</i> Calcule el punto medio de cada clase; los puntos medios se grafican en el eje x y las frecuencias en el eje y.</p>"
  },
  {
   "id": "lib-te05-04",
   "tema": "te-05",
   "libro": "A",
   "ref": "Práctica, ej. 20 (cap. 2)",
   "pagina": 134,
   "origen": "guia",
   "enunciado": "<p>Utilice las dos tablas de frecuencia para comparar la esperanza de vida de hombres y mujeres de 20 países seleccionados al azar. Incluya un polígono de frecuencias superpuesto y analice las formas de las distribuciones, el centro, la dispersión y cualquier valor atípico. ¿Qué podemos concluir sobre la esperanza de vida de las mujeres en comparación con la de los hombres?</p><table><tr><th>Esperanza de vida al nacer: mujeres</th><th>Frecuencia</th></tr><tr><td>49-55</td><td>3</td></tr><tr><td>56-62</td><td>3</td></tr><tr><td>63-69</td><td>1</td></tr><tr><td>70-76</td><td>3</td></tr><tr><td>77-83</td><td>8</td></tr><tr><td>84-90</td><td>2</td></tr></table><p><i>Tabla 2.47</i></p><table><tr><th>Esperanza de vida al nacer: hombres</th><th>Frecuencia</th></tr><tr><td>49-55</td><td>3</td></tr><tr><td>56-62</td><td>3</td></tr><tr><td>63-69</td><td>1</td></tr><tr><td>70-76</td><td>1</td></tr><tr><td>77-83</td><td>7</td></tr><tr><td>84-90</td><td>5</td></tr></table><p><i>Tabla 2.48</i></p>",
   "solucion": "<p><b>Puntos medios</b> (ancho de clase 7): (49 + 55)/2 = 52, y luego 59, 66, 73, 80, 87. Las dos tablas suman 20 países.</p><table><tr><th>Punto medio</th><th>Frecuencia mujeres</th><th>Frecuencia hombres</th></tr><tr><td>52</td><td>3</td><td>3</td></tr><tr><td>59</td><td>3</td><td>3</td></tr><tr><td>66</td><td>1</td><td>1</td></tr><tr><td>73</td><td>3</td><td>1</td></tr><tr><td>80</td><td>8</td><td>7</td></tr><tr><td>87</td><td>2</td><td>5</td></tr></table><p><b>Polígono superpuesto:</b> en los mismos ejes (x = esperanza de vida, puntos medios 52 a 87, más 45 y 94 con frecuencia 0 para cerrar; y = frecuencia, 0 a 9) dibujás dos líneas de distinto color: mujeres (3, 3, 1, 3, 8, 2) y hombres (3, 3, 1, 1, 7, 5).</p><p><b>Forma:</b> las dos son asimétricas a la izquierda (cola larga hacia las edades bajas, 49-62) y con el grueso de los países en las clases altas. <b>Centro:</b> la clase con más países (clase modal) es 77-83 en ambas; la media estimada con puntos medios es Σ(m·f)/n = 1432/20 = 71,6 años para mujeres y 1467/20 = 73,35 años para hombres. <b>Dispersión:</b> ambas van de 49 a 90 (mismo rango). <b>Atípicos:</b> no hay clases aisladas; los 6 países con valores bajos (49-62) forman la cola, aunque podrían revisarse como posibles valores atípicos.</p><p><b>Conclusión:</b> según estas tablas las dos distribuciones son muy parecidas (iguales en las tres primeras clases); la de hombres tiene más países en la clase más alta (5 contra 2), por lo que su centro estimado queda algo más arriba. Con estos datos no se ve que las mujeres tengan mayor esperanza de vida; la diferencia es chica y está concentrada en las dos clases superiores.</p>"
  },
  {
   "id": "lib-te05-05",
   "tema": "te-05",
   "libro": "A",
   "ref": "Práctica, ej. 22 (cap. 2)",
   "pagina": 136,
   "origen": "guia",
   "enunciado": "<p>Los siguientes conjuntos de datos enumeran los policías a tiempo completo por cada 100.000 ciudadanos junto con los homicidios por cada 100.000 ciudadanos para la ciudad de Detroit, Michigan, durante el periodo de 1961 a 1973.</p><table><tr><th>Año</th><th>1961</th><th>1962</th><th>1963</th><th>1964</th><th>1965</th><th>1966</th><th>1967</th></tr><tr><td>Policía</td><td>260,35</td><td>269,8</td><td>272,04</td><td>272,96</td><td>272,51</td><td>261,34</td><td>268,89</td></tr><tr><td>Homicidios</td><td>8,6</td><td>8,9</td><td>8,52</td><td>8,89</td><td>13,07</td><td>14,57</td><td>21,36</td></tr></table><table><tr><th>Año</th><th>1968</th><th>1969</th><th>1970</th><th>1971</th><th>1972</th><th>1973</th></tr><tr><td>Policía</td><td>295,99</td><td>319,87</td><td>341,43</td><td>356,59</td><td>376,69</td><td>390,19</td></tr><tr><td>Homicidios</td><td>28,03</td><td>31,49</td><td>37,39</td><td>46,26</td><td>47,24</td><td>52,33</td></tr></table><p><i>Tablas 2.52 y 2.53</i></p><p>a. Construya un gráfico de serie temporal doble utilizando un eje x común para ambos conjuntos de datos.<br>b. ¿Qué variable aumentó más rápido? Explique.<br>c. ¿El aumento de policías en Detroit tuvo un efecto en la tasa de homicidios? Explique.</p>",
   "solucion": "<p><b>a.</b> Eje x: “Año”, de 1961 a 1973. Como las magnitudes son muy distintas (policía ≈ 260-390; homicidios ≈ 8-52), lo práctico es usar dos ejes y: a la izquierda “Policías por 100.000” (por ejemplo de 250 a 400) y a la derecha “Homicidios por 100.000” (de 0 a 60). Cada serie es una línea con un punto por año. La de policías queda casi plana hasta 1967 (260-273) y sube fuerte desde 1968; la de homicidios queda cerca de 9 hasta 1964 y sube sin parar desde 1965.</p><p><b>b.</b> Compará el crecimiento relativo entre 1961 y 1973:</p><ul><li>Policía: 390,19/260,35 = 1,50 → aumento de ≈ 50 % (+129,84).</li><li>Homicidios: 52,33/8,6 = 6,08 → aumento de ≈ 508 % (+43,73).</li></ul><p><b>Los homicidios aumentaron mucho más rápido</b> en términos relativos: se multiplicaron por 6, mientras que los policías se multiplicaron por 1,5.</p><p><b>c.</b> <b>No se puede concluir que el aumento de policías tuviera un efecto</b> (ni bueno ni malo): en los datos ambas series suben juntas y la tasa de homicidios no bajó al aumentar los policías. Pero un gráfico de series temporales solo muestra asociación, no causa: es posible, por ejemplo, que se contrataran más policías <i>como respuesta</i> al aumento de homicidios, o que otros factores influyeran en ambas variables.</p>"
  },
  {
   "id": "lib-te05-06",
   "tema": "te-05",
   "libro": "A",
   "ref": "Tarea, ej. 75 b y c (cap. 2)",
   "pagina": 147,
   "origen": "guia",
   "enunciado": "<p>La Tabla 2.61 contiene las tasas de obesidad de 2010 en estados de EE. UU. y en Washington, DC. (Se reproducen solo los estados que se usan en este ejercicio.)</p><table><tr><th>Estado</th><th>Porcentaje (%)</th></tr><tr><td>Alabama</td><td>32,2</td></tr><tr><td>Alaska</td><td>24,5</td></tr><tr><td>Arizona</td><td>24,3</td></tr><tr><td>Arkansas</td><td>30,1</td></tr><tr><td>Maine</td><td>26,8</td></tr><tr><td>Maryland</td><td>27,1</td></tr><tr><td>Massachusetts</td><td>23,0</td></tr><tr><td>Michigan</td><td>30,9</td></tr><tr><td>Minnesota</td><td>24,8</td></tr><tr><td>Misisipi</td><td>34,0</td></tr><tr><td>Misuri</td><td>30,5</td></tr><tr><td>Montana</td><td>23,0</td></tr></table><p>b. Construya un gráfico de barras para todos los estados que comienzan con la letra “A”.<br>c. Construya un gráfico de barras para todos los estados que comienzan con la letra “M”.</p><p><i>(Se omite la parte a, que usa un generador de números aleatorios.)</i></p>",
   "solucion": "<p>La variable del eje x es cualitativa (estado), así que va un gráfico de barras: una barra separada por estado, todas del mismo ancho, con altura igual al porcentaje de obesidad.</p><p><b>b.</b> Eje x: “Estado” (Alabama, Alaska, Arizona, Arkansas). Eje y: “Tasa de obesidad (%)”, de 0 a 35 con marcas cada 5. Alturas: Alabama 32,2; Alaska 24,5; Arizona 24,3; Arkansas 30,1. <b>La barra más alta es Alabama (32,2 %) y la más baja Arizona (24,3 %).</b></p><p><b>c.</b> Eje x: “Estado” con los 8 estados que empiezan con M; eje y igual que antes (0 a 35). Alturas: Maine 26,8; Maryland 27,1; Massachusetts 23,0; Michigan 30,9; Minnesota 24,8; Misisipi 34,0; Misuri 30,5; Montana 23,0. <b>La barra más alta es Misisipi (34,0 %); las más bajas, Massachusetts y Montana (23,0 % cada una).</b></p><p>Tip: si el eje y no empieza en 0 las diferencias se ven exageradas; para comparar tasas conviene arrancar en 0.</p>"
  },
  {
   "id": "lib-te05-07",
   "tema": "te-05",
   "libro": "A",
   "ref": "Tarea, ej. 77 (cap. 2)",
   "pagina": 151,
   "origen": "libro",
   "enunciado": "<p>A menudo, los cruceros realizan todas las transacciones a bordo sin dinero en efectivo, a excepción de los juegos de azar. Al final del crucero, los huéspedes pagan una sola factura que cubre todas las transacciones a bordo. Supongamos que se encuestaron 60 viajeros solteros y 70 parejas sobre sus facturas a bordo para un crucero de siete días desde Los Ángeles a la riviera mexicana. A continuación, un resumen de las facturas de cada grupo.</p><table><tr><th>Monto (en dólares)</th><th>Frecuencia</th><th>Rel. Frecuencia</th></tr><tr><td>51-100</td><td>5</td><td></td></tr><tr><td>101-150</td><td>10</td><td></td></tr><tr><td>151-200</td><td>15</td><td></td></tr><tr><td>201-250</td><td>15</td><td></td></tr><tr><td>251-300</td><td>10</td><td></td></tr><tr><td>301-350</td><td>5</td><td></td></tr></table><p><i>Tabla 2.65: Solteros</i></p><table><tr><th>Monto (en dólares)</th><th>Frecuencia</th><th>Rel. Frecuencia</th></tr><tr><td>100-150</td><td>5</td><td></td></tr><tr><td>201-250</td><td>5</td><td></td></tr><tr><td>251-300</td><td>5</td><td></td></tr><tr><td>301-350</td><td>5</td><td></td></tr><tr><td>351-400</td><td>10</td><td></td></tr><tr><td>401-450</td><td>10</td><td></td></tr><tr><td>451-500</td><td>10</td><td></td></tr><tr><td>501-550</td><td>10</td><td></td></tr><tr><td>551-600</td><td>5</td><td></td></tr><tr><td>601-650</td><td>5</td><td></td></tr></table><p><i>Tabla 2.66: Parejas</i></p><p>a. Rellene la frecuencia relativa de cada grupo.<br>b. Construya un histograma para el grupo de solteros. Escale el eje x a 50 dólares de ancho. Utilice la frecuencia relativa en el eje y.<br>c. Construya un histograma para el grupo de parejas. Escale el eje x a 50 dólares de ancho. Utilice la frecuencia relativa en el eje y.<br>d. Compare los dos gráficos: i. Enumere dos similitudes entre los gráficos. ii. Enumere dos diferencias entre los gráficos. iii. En general, ¿los gráficos son más parecidos o más diferentes?</p><p><i>(Se omiten las partes e–h.)</i></p>",
   "solucion": "<p><b>a.</b> Frecuencia relativa = f/n, con n = 60 para solteros y n = 70 para parejas (redondeado a dos decimales, como en el libro).</p><table><tr><th>Solteros</th><th>Frecuencia</th><th>Frecuencia relativa</th></tr><tr><td>51-100</td><td>5</td><td>5/60 = 0,08</td></tr><tr><td>101-150</td><td>10</td><td>10/60 = 0,17</td></tr><tr><td>151-200</td><td>15</td><td>15/60 = 0,25</td></tr><tr><td>201-250</td><td>15</td><td>15/60 = 0,25</td></tr><tr><td>251-300</td><td>10</td><td>10/60 = 0,17</td></tr><tr><td>301-350</td><td>5</td><td>5/60 = 0,08</td></tr></table><table><tr><th>Parejas</th><th>Frecuencia</th><th>Frecuencia relativa</th></tr><tr><td>100-150</td><td>5</td><td>5/70 = 0,07</td></tr><tr><td>201-250</td><td>5</td><td>5/70 = 0,07</td></tr><tr><td>251-300</td><td>5</td><td>5/70 = 0,07</td></tr><tr><td>301-350</td><td>5</td><td>5/70 = 0,07</td></tr><tr><td>351-400</td><td>10</td><td>10/70 = 0,14</td></tr><tr><td>401-450</td><td>10</td><td>10/70 = 0,14</td></tr><tr><td>451-500</td><td>10</td><td>10/70 = 0,14</td></tr><tr><td>501-550</td><td>10</td><td>10/70 = 0,14</td></tr><tr><td>551-600</td><td>5</td><td>5/70 = 0,07</td></tr><tr><td>601-650</td><td>5</td><td>5/70 = 0,07</td></tr></table><p>Control: 5 + 10 + 15 + 15 + 10 + 5 = 60 y 4·5 + 4·10 + 2·5 = 70 (con cuatro decimales, las relativas suman 1 en ambos grupos).</p><p><b>b.</b> Solteros: eje x “Monto de la factura (dólares)” de 50 a 350 en clases de 50; eje y “Frecuencia relativa” de 0 a 0,30. Barras pegadas con alturas 0,08; 0,17; 0,25; 0,25; 0,17; 0,08: un solo pico en 151-250 y forma simétrica.</p><p><b>c.</b> Parejas: eje x de 100 a 650 en clases de 50; eje y de 0 a 0,15. Alturas: 0,07 (100-150), <b>0</b> en 151-200 (la tabla no tiene esa clase: queda un hueco), 0,07; 0,07; 0,07; luego cuatro barras de 0,14 (351-550) y dos de 0,07 (551-650).</p><p><b>d.</b> i. Similitudes: ambos tienen un solo pico (la zona central es la más alta) y ambos usan clases de 50 dólares. ii. Diferencias: el de parejas tiene una clase vacía (151-200), y necesita casi el doble de clases (10 contra 6) porque los montos llegan hasta 650. iii. <b>Son más parecidos que diferentes</b>, porque el patrón general (subir hasta un pico central y bajar) es el mismo.</p><p><i>Respuesta del libro:</i> Solteros: 0,08; 0,17; 0,25; 0,25; 0,17; 0,08. Parejas: 0,07; 0,07; 0,07; 0,07; 0,14; 0,14; 0,14; 0,14; 0,07; 0,07. Similitudes: un solo pico y clases de 50 dólares; diferencias: una clase sin valores y casi el doble de clases; más similares que diferentes porque los patrones generales son iguales.</p>"
  },
  {
   "id": "lib-te05-08",
   "tema": "te-05",
   "libro": "A",
   "ref": "Tarea, ej. 78 (cap. 2)",
   "pagina": 152,
   "origen": "guia",
   "enunciado": "<p>Se les preguntó a veinticinco estudiantes seleccionados al azar el número de películas que habían visto la semana anterior. Los resultados son los siguientes.</p><table><tr><th>N.º de películas</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>0</td><td>5</td><td></td><td></td></tr><tr><td>1</td><td>9</td><td></td><td></td></tr><tr><td>2</td><td>6</td><td></td><td></td></tr><tr><td>3</td><td>4</td><td></td><td></td></tr><tr><td>4</td><td>1</td><td></td><td></td></tr></table><p><i>Tabla 2.67</i></p><p>a. Construya un histograma de los datos.<br>b. Rellene las columnas del cuadro.</p>",
   "solucion": "<p><b>b.</b> (Conviene hacerla primero.) n = 5 + 9 + 6 + 4 + 1 = 25. Frecuencia relativa = f/25:</p><table><tr><th>N.º de películas</th><th>Frecuencia</th><th>Frecuencia relativa</th><th>Frecuencia relativa acumulada</th></tr><tr><td>0</td><td>5</td><td>5/25 = 0,20</td><td>0,20</td></tr><tr><td>1</td><td>9</td><td>9/25 = 0,36</td><td>0,56</td></tr><tr><td>2</td><td>6</td><td>6/25 = 0,24</td><td>0,80</td></tr><tr><td>3</td><td>4</td><td>4/25 = 0,16</td><td>0,96</td></tr><tr><td>4</td><td>1</td><td>1/25 = 0,04</td><td>1,00</td></tr></table><p>Control: 0,20 + 0,36 + 0,24 + 0,16 + 0,04 = 1,00.</p><p><b>a.</b> Datos discretos → barras de ancho 1 centradas en cada valor, pegadas entre sí:</p><ul><li>Eje x: “Número de películas vistas la semana anterior”, de −0,5 a 4,5 (marcas en 0, 1, 2, 3, 4).</li><li>Eje y: “Frecuencia (número de estudiantes)”, de 0 a 10, de 1 en 1.</li><li>Barras: −0,5 a 0,5 altura 5; 0,5 a 1,5 altura 9; 1,5 a 2,5 altura 6; 2,5 a 3,5 altura 4; 3,5 a 4,5 altura 1.</li></ul><p><b>El pico está en 1 película (9 estudiantes) y la distribución tiene cola a la derecha.</b> Si usás la frecuencia relativa en el eje y, la forma es la misma (alturas 0,20; 0,36; 0,24; 0,16; 0,04).</p>"
  },
  {
   "id": "lib-te06-01",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 42",
   "pagina": 139,
   "origen": "guia",
   "enunciado": "<p>42. Calcule la media de las siguientes tablas de frecuencia.</p><p>a.</p><table><tr><th>Grado</th><th>Frecuencia</th></tr><tr><td>49,5-59,5</td><td>2</td></tr><tr><td>59,5-69,5</td><td>3</td></tr><tr><td>69,5-79,5</td><td>8</td></tr><tr><td>79,5-89,5</td><td>12</td></tr><tr><td>89,5-99,5</td><td>5</td></tr></table><p>Tabla 2.54</p><p>b.</p><table><tr><th>Temperatura mínima diaria</th><th>Frecuencia</th></tr><tr><td>49,5-59,5</td><td>53</td></tr><tr><td>59,5-69,5</td><td>32</td></tr><tr><td>69,5-79,5</td><td>15</td></tr><tr><td>79,5-89,5</td><td>1</td></tr><tr><td>89,5-99,5</td><td>0</td></tr></table><p>Tabla 2.55</p><p>c.</p><table><tr><th>Puntos por partido</th><th>Frecuencia</th></tr><tr><td>49,5-59,5</td><td>14</td></tr><tr><td>59,5-69,5</td><td>32</td></tr><tr><td>69,5-79,5</td><td>15</td></tr><tr><td>79,5-89,5</td><td>23</td></tr><tr><td>89,5-99,5</td><td>2</td></tr></table><p>Tabla 2.56</p>",
   "solucion": "<p>Con datos agrupados en intervalos no conocés los valores exactos, así que usás el <b>punto medio</b> de cada clase como representante: m = (límite inferior + límite superior)/2. Después calculás x̄ = Σ(m·f)/Σf.</p><p>Los puntos medios son: (49,5+59,5)/2 = 54,5; 64,5; 74,5; 84,5; 94,5.</p><p><b>a.</b></p><table><tr><th>Grado</th><th>Punto medio (m)</th><th>f</th><th>m·f</th></tr><tr><td>49,5-59,5</td><td>54,5</td><td>2</td><td>109</td></tr><tr><td>59,5-69,5</td><td>64,5</td><td>3</td><td>193,5</td></tr><tr><td>69,5-79,5</td><td>74,5</td><td>8</td><td>596</td></tr><tr><td>79,5-89,5</td><td>84,5</td><td>12</td><td>1.014</td></tr><tr><td>89,5-99,5</td><td>94,5</td><td>5</td><td>472,5</td></tr><tr><td>Total</td><td></td><td>30</td><td>2.385</td></tr></table><p>x̄ = 2.385/30 = <b>79,5</b></p><p><b>b.</b></p><table><tr><th>Temperatura</th><th>Punto medio (m)</th><th>f</th><th>m·f</th></tr><tr><td>49,5-59,5</td><td>54,5</td><td>53</td><td>2.888,5</td></tr><tr><td>59,5-69,5</td><td>64,5</td><td>32</td><td>2.064</td></tr><tr><td>69,5-79,5</td><td>74,5</td><td>15</td><td>1.117,5</td></tr><tr><td>79,5-89,5</td><td>84,5</td><td>1</td><td>84,5</td></tr><tr><td>89,5-99,5</td><td>94,5</td><td>0</td><td>0</td></tr><tr><td>Total</td><td></td><td>101</td><td>6.154,5</td></tr></table><p>x̄ = 6.154,5/101 ≈ <b>60,94</b></p><p><b>c.</b></p><table><tr><th>Puntos</th><th>Punto medio (m)</th><th>f</th><th>m·f</th></tr><tr><td>49,5-59,5</td><td>54,5</td><td>14</td><td>763</td></tr><tr><td>59,5-69,5</td><td>64,5</td><td>32</td><td>2.064</td></tr><tr><td>69,5-79,5</td><td>74,5</td><td>15</td><td>1.117,5</td></tr><tr><td>79,5-89,5</td><td>84,5</td><td>23</td><td>1.943,5</td></tr><tr><td>89,5-99,5</td><td>94,5</td><td>2</td><td>189</td></tr><tr><td>Total</td><td></td><td>86</td><td>6.077</td></tr></table><p>x̄ = 6.077/86 ≈ <b>70,66</b></p><p>Ojo: fijate que n es la <i>suma de las frecuencias</i>, no la cantidad de filas (5).</p><p><i>Con la CASIO fx-82ES PLUS:</i> MODE 3 → 1 (1-VAR); si necesitás la columna de frecuencias, activala con SHIFT MODE ▼ 4 (STAT) → 1 (FREQ ON). Cargá los puntos medios en x y las frecuencias en FREQ, AC, SHIFT 1 → Var → x̄ =.</p>"
  },
  {
   "id": "lib-te06-02",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 43",
   "pagina": 139,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos tres ejercicios:</i> los siguientes datos muestran las esloras de barcos atracados en un puerto. Los datos están ordenados de menor a mayor: 16; 17; 19; 20; 20; 21; 23; 24; 25; 25; 25; 26; 26; 27; 27; 27; 28; 29; 30; 32; 33; 33; 34; 35; 37; 39; 40</p><p>43. Calcule la media.</p>",
   "solucion": "<p>Contá los datos: n = 27.</p><p>Sumalos: Σx = 16 + 17 + 19 + 20 + 20 + 21 + 23 + 24 + 25 + 25 + 25 + 26 + 26 + 27 + 27 + 27 + 28 + 29 + 30 + 32 + 33 + 33 + 34 + 35 + 37 + 39 + 40 = 738.</p><p>x̄ = Σx/n = 738/27 = 27,333… ≈ <b>27,33</b></p><p><i>Con la CASIO fx-82ES PLUS:</i> MODE 3 → 1 (1-VAR). Cargá los 27 datos, AC, SHIFT 1 → Var → x̄ =.</p><p><i>Respuesta del libro:</i> Media: suma = 738; 738/27 = 27,33.</p>"
  },
  {
   "id": "lib-te06-03",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 44",
   "pagina": 139,
   "origen": "guia",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos tres ejercicios:</i> los siguientes datos muestran las esloras de barcos atracados en un puerto. Los datos están ordenados de menor a mayor: 16; 17; 19; 20; 20; 21; 23; 24; 25; 25; 25; 26; 26; 27; 27; 27; 28; 29; 30; 32; 33; 33; 34; 35; 37; 39; 40</p><p>44. Identifique la mediana.</p>",
   "solucion": "<p>Los datos ya están ordenados de menor a mayor y n = 27 (impar).</p><p>Posición de la mediana: (n + 1)/2 = (27 + 1)/2 = 14.º dato.</p><p>Contando: 16 (1.º), 17, 19, 20, 20, 21, 23, 24, 25, 25, 25, 26, 26 (13.º), <b>27</b> (14.º).</p><p>Quedan 13 datos por debajo y 13 por encima. <b>Mediana = 27</b>.</p>"
  },
  {
   "id": "lib-te06-04",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 45",
   "pagina": 140,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos tres ejercicios:</i> los siguientes datos muestran las esloras de barcos atracados en un puerto. Los datos están ordenados de menor a mayor: 16; 17; 19; 20; 20; 21; 23; 24; 25; 25; 25; 26; 26; 27; 27; 27; 28; 29; 30; 32; 33; 33; 34; 35; 37; 39; 40</p><p>45. Identifique la moda.</p>",
   "solucion": "<p>La moda es el valor que más se repite. Contá las repeticiones: 20 aparece 2 veces; 25 aparece 3 veces; 26 aparece 2 veces; 27 aparece 3 veces; 33 aparece 2 veces; el resto aparece 1 vez.</p><p>Hay dos valores empatados con la mayor frecuencia (3), así que el conjunto es <b>bimodal: moda = 25 y 27</b>.</p><p><i>Respuesta del libro:</i> Las esloras más frecuentes son 25 y 27, que aparecen tres veces. Moda = 25, 27.</p>"
  },
  {
   "id": "lib-te06-05",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 46",
   "pagina": 140,
   "origen": "guia",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos tres ejercicios:</i> se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete. Calcule lo siguiente:</p><p>46. media muestral = x̄ = _______</p>",
   "solucion": "<p>Armá la tabla de frecuencias y multiplicá cada valor por su frecuencia:</p><table><tr><th>x</th><th>f</th><th>x·f</th></tr><tr><td>3</td><td>14</td><td>42</td></tr><tr><td>4</td><td>19</td><td>76</td></tr><tr><td>5</td><td>12</td><td>60</td></tr><tr><td>6</td><td>9</td><td>54</td></tr><tr><td>7</td><td>11</td><td>77</td></tr><tr><td>Total</td><td>65</td><td>309</td></tr></table><p>x̄ = Σ(x·f)/Σf = 309/65 = 4,7538… ≈ <b>4,75 automóviles por semana</b></p><p><i>Con la CASIO fx-82ES PLUS:</i> MODE 3 → 1 (1-VAR); si necesitás la columna de frecuencias, activala con SHIFT MODE ▼ 4 (STAT) → 1 (FREQ ON). Cargá x y f, AC, SHIFT 1 → Var → x̄ =.</p>"
  },
  {
   "id": "lib-te06-06",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 47",
   "pagina": 140,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos tres ejercicios:</i> se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete. Calcule lo siguiente:</p><p>47. mediana = _______</p>",
   "solucion": "<p>n = 14 + 19 + 12 + 9 + 11 = 65 (impar). Posición de la mediana: (65 + 1)/2 = 33.º dato.</p><p>Usá las frecuencias acumuladas para ubicarlo:</p><table><tr><th>Autos vendidos (x)</th><th>Frecuencia (f)</th><th>Posiciones acumuladas</th></tr><tr><td>3</td><td>14</td><td>1.º a 14.º</td></tr><tr><td>4</td><td>19</td><td>15.º a 33.º</td></tr><tr><td>5</td><td>12</td><td>34.º a 45.º</td></tr><tr><td>6</td><td>9</td><td>46.º a 54.º</td></tr><tr><td>7</td><td>11</td><td>55.º a 65.º</td></tr></table><p>El 33.º dato cae entre las posiciones 15.ª y 33.ª, que corresponden al valor 4. <b>Mediana = 4</b>.</p><p><i>Respuesta del libro:</i> 4</p>"
  },
  {
   "id": "lib-te06-07",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 51",
   "pagina": 140,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos tres ejercicios:</i> Indique si los datos son simétricos, distorsionados a la izquierda o distorsionados a la derecha.</p><p>51. 87; 87; 87; 87; 87; 88; 89; 89; 90; 91</p>",
   "solucion": "<p>Calculá las tres medidas de centro (n = 10, datos ya ordenados):</p><ul><li>Media: Σx = 87·5 + 88 + 89·2 + 90 + 91 = 435 + 88 + 178 + 90 + 91 = 882; x̄ = 882/10 = 88,2.</li><li>Mediana: n par, promedio de los datos 5.º y 6.º: (87 + 88)/2 = 87,5.</li><li>Moda: 87 (aparece 5 veces).</li></ul><p>Orden: moda (87) &lt; mediana (87,5) &lt; media (88,2). La mayoría de los datos se amontona a la izquierda (en 87) y la cola se estira hacia los valores altos (90, 91), que &quot;tiran&quot; de la media hacia arriba.</p><p><b>Los datos están distorsionados a la derecha.</b></p><p><i>Respuesta del libro:</i> Los datos están distorsionados a la derecha. La mediana es de 87,5 y la media de 88,2; la moda se encuentra a la izquierda del centro de los datos y hay muchos más casos de 87 que de cualquier otro número.</p>"
  },
  {
   "id": "lib-te06-08",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 52",
   "pagina": 140,
   "origen": "guia",
   "enunciado": "<p>52. Cuando los datos están distorsionados a la izquierda, ¿cuál es la relación típica entre la media y la mediana?</p>",
   "solucion": "<p>En una distribución distorsionada (sesgada) a la izquierda, la cola larga está del lado de los valores <i>pequeños</i>. Esos pocos valores bajos arrastran la media hacia abajo, mientras que la mediana (que solo depende de la posición central) casi no se mueve.</p><p><b>La media suele ser menor que la mediana</b> (y típicamente media &lt; mediana &lt; moda).</p><p>Regla para recordar: la media siempre &quot;se va hacia la cola&quot;. Cola a la derecha → media &gt; mediana; cola a la izquierda → media &lt; mediana; simétrica → media ≈ mediana.</p>"
  },
  {
   "id": "lib-te06-09",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 65",
   "pagina": 143,
   "origen": "libro",
   "enunciado": "<p>65. ¿Cuál es la mayor, la media, la moda o la mediana del conjunto de datos?</p><p>11; 11; 12; 12; 12; 12; 13; 15; 17; 22; 22; 22</p>",
   "solucion": "<p>n = 12 (datos ya ordenados).</p><ul><li>Moda: 12 (aparece 4 veces; 11 aparece 2 y 22 aparece 3).</li><li>Mediana: n par, promedio de los datos 6.º y 7.º: (12 + 13)/2 = 12,5.</li><li>Media: Σx = 11·2 + 12·4 + 13 + 15 + 17 + 22·3 = 22 + 48 + 13 + 15 + 17 + 66 = 181; x̄ = 181/12 = 15,083… ≈ 15,1.</li></ul><p>Los valores altos (22; 22; 22) suben la media. <b>La mayor es la media (≈ 15,1)</b>.</p><p><i>Respuesta del libro:</i> La moda es 12, la mediana es 12,5 y la media es 15,1. La media es la mayor.</p>"
  },
  {
   "id": "lib-te06-10",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 66",
   "pagina": 143,
   "origen": "guia",
   "enunciado": "<p>66. ¿Cuál es menor, la media, la moda y la mediana del conjunto de datos?</p><p>56; 56; 56; 58; 59; 60; 62; 64; 64; 65; 67</p>",
   "solucion": "<p>n = 11 (datos ya ordenados).</p><ul><li>Moda: 56 (aparece 3 veces).</li><li>Mediana: n impar, posición (11 + 1)/2 = 6.º dato → 60.</li><li>Media: Σx = 56·3 + 58 + 59 + 60 + 62 + 64·2 + 65 + 67 = 168 + 58 + 59 + 60 + 62 + 128 + 65 + 67 = 667; x̄ = 667/11 = 60,636… ≈ 60,64.</li></ul><p>Orden: moda (56) &lt; mediana (60) &lt; media (60,64). <b>La menor es la moda (56)</b>.</p>"
  },
  {
   "id": "lib-te06-11",
   "tema": "te-06",
   "libro": "A",
   "ref": "Práctica, ej. 67",
   "pagina": 143,
   "origen": "libro",
   "enunciado": "<p>67. De las tres medidas, ¿cuál tiende a reflejar más la distorsión: la media, la moda o la mediana? ¿Por qué?</p>",
   "solucion": "<p>La media usa el <i>valor</i> de todos los datos (Σx/n), así que un valor extremo (atípico) la desplaza directamente hacia la cola. La mediana solo depende de la posición central y la moda del valor más frecuente: un atípico no las cambia (o casi nada).</p><p>Ejemplo: en 2; 3; 4 la media y la mediana valen 3; si el 4 pasa a ser 40, la mediana sigue en 3, pero la media sube a 45/3 = 15.</p><p><b>La media, porque es la más afectada por los valores atípicos.</b> Por eso, con datos sesgados o con atípicos conviene informar la mediana como medida de centro.</p><p><i>Respuesta del libro:</i> La media tiende a reflejar más la distorsión porque es la más afectada por los valores atípicos.</p>"
  },
  {
   "id": "lib-te06-12",
   "tema": "te-06",
   "libro": "A",
   "ref": "Tarea, ej. 92",
   "pagina": 158,
   "origen": "guia",
   "enunciado": "<p>92. La Tabla 2.72 da el porcentaje de niños menores de cinco años considerados con bajo peso. ¿Cuál es la mejor estimación del porcentaje medio de niños con bajo peso?</p><table><tr><th>Porcentaje de niños con bajo peso</th><th>Número de países</th></tr><tr><td>16-21,45</td><td>23</td></tr><tr><td>21,45-26,9</td><td>4</td></tr><tr><td>26,9-32,35</td><td>9</td></tr><tr><td>32,35-37,8</td><td>7</td></tr><tr><td>37,8-43,25</td><td>6</td></tr><tr><td>43,25-48,7</td><td>1</td></tr></table><p>Tabla 2.72</p>",
   "solucion": "<p>Como los datos están agrupados, estimá la media con los puntos medios de cada intervalo: x̄ ≈ Σ(m·f)/Σf.</p><table><tr><th>Porcentaje</th><th>Punto medio (m)</th><th>f</th><th>m·f</th></tr><tr><td>16-21,45</td><td>18,725</td><td>23</td><td>430,675</td></tr><tr><td>21,45-26,9</td><td>24,175</td><td>4</td><td>96,7</td></tr><tr><td>26,9-32,35</td><td>29,625</td><td>9</td><td>266,625</td></tr><tr><td>32,35-37,8</td><td>35,075</td><td>7</td><td>245,525</td></tr><tr><td>37,8-43,25</td><td>40,525</td><td>6</td><td>243,15</td></tr><tr><td>43,25-48,7</td><td>45,975</td><td>1</td><td>45,975</td></tr><tr><td>Total</td><td></td><td>50</td><td>1.328,65</td></tr></table><p>x̄ ≈ 1.328,65/50 = 26,573 → <b>aproximadamente 26,57 %</b> de niños con bajo peso.</p><p><i>Con la CASIO fx-82ES PLUS:</i> MODE 3 → 1 (1-VAR); si necesitás la columna de frecuencias, activala con SHIFT MODE ▼ 4 (STAT) → 1 (FREQ ON). Cargá los puntos medios en x y las frecuencias en FREQ, AC, SHIFT 1 → Var → x̄ =.</p>"
  },
  {
   "id": "gui-te06-01",
   "tema": "te-06",
   "libro": "G",
   "ref": "Media ponderada 1",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>En una evaluación, la nota final se calcula así: examen 40 %, trabajos prácticos 35 % y participación 25 %. Un postulante obtuvo 70 en el examen, 85 en los trabajos y 90 en participación (todo sobre 100). ¿Cuál es su nota final?</p>",
   "solucion": "<p>Es una <b>media ponderada</b>: cada nota se multiplica por su peso y se divide entre la suma de los pesos.</p><p>x̄<sub>p</sub> = (70·0,40 + 85·0,35 + 90·0,25) / (0,40 + 0,35 + 0,25) = (28 + 29,75 + 22,5) / 1 = 80,25</p><p>Como los pesos suman 1 (100 %), no hace falta dividir.</p><p><b>Nota final = 80,25</b>. (El promedio simple sería 81,7: no corresponde porque las partes no pesan igual.)</p>"
  },
  {
   "id": "gui-te06-02",
   "tema": "te-06",
   "libro": "G",
   "ref": "Media ponderada 2",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>Un estudiante tiene estas notas finales: Matemática 3 (4 créditos), Física 4 (3 créditos) y Dibujo 5 (2 créditos). ¿Cuál es su promedio ponderado por créditos?</p>",
   "solucion": "<p>x̄<sub>p</sub> = Σ(x·w) / Σw = (3·4 + 4·3 + 5·2) / (4 + 3 + 2) = (12 + 12 + 10) / 9 = 34 / 9</p><p><b>Promedio ponderado ≈ 3,78</b> (el promedio simple de 3, 4 y 5 sería 4).</p>"
  },
  {
   "id": "gui-te06-03",
   "tema": "te-06",
   "libro": "G",
   "ref": "Media ponderada 3",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>Una industria compró energía en tres tramos: 200 kWh a 450 Gs./kWh, 150 kWh a 520 Gs./kWh y 50 kWh a 600 Gs./kWh. ¿Cuál fue el precio medio que pagó por kWh?</p>",
   "solucion": "<p>Los precios pesan según la cantidad comprada en cada tramo: media ponderada con pesos = kWh.</p><p>Costo total = 200·450 + 150·520 + 50·600 = 90.000 + 78.000 + 30.000 = 198.000 Gs.<br>Energía total = 200 + 150 + 50 = 400 kWh</p><p>Precio medio = 198.000 / 400 = <b>495 Gs./kWh</b></p><p>Error típico: promediar los tres precios (450 + 520 + 600)/3 = 523,3 Gs., que ignora que se compró mucho más al precio bajo.</p>"
  },
  {
   "id": "gui-te06-04",
   "tema": "te-06",
   "libro": "G",
   "ref": "Media ponderada 4",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>Calculá la media de esta tabla de frecuencias (cantidad de fallas por día en 20 días):</p><table><tr><th>Fallas (x)</th><th>Días (f)</th></tr><tr><td>1</td><td>5</td></tr><tr><td>2</td><td>8</td></tr><tr><td>3</td><td>4</td></tr><tr><td>4</td><td>3</td></tr></table>",
   "solucion": "<p>La media de una tabla de frecuencias es una media ponderada donde los pesos son las frecuencias.</p><p>x̄ = Σ(x·f) / Σf = (1·5 + 2·8 + 3·4 + 4·3) / 20 = (5 + 16 + 12 + 12) / 20 = 45 / 20</p><p><b>x̄ = 2,25 fallas por día</b></p><p>Con la CASIO: modo STAT con columna FREQ activada; cargás x = 1, 2, 3, 4 y FREQ = 5, 8, 4, 3; luego x̄.</p>"
  },
  {
   "id": "gui-te06-05",
   "tema": "te-06",
   "libro": "G",
   "ref": "Media ponderada 5",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>La nota de una materia se forma con un parcial (50 %) y un final (50 %). Si en el parcial sacaste 6, ¿cuánto necesitás en el final para que la nota sea 7?</p>",
   "solucion": "<p>Planteo: 0,5·6 + 0,5·x = 7 → 3 + 0,5x = 7 → 0,5x = 4 → x = 8.</p><p><b>Necesitás 8 en el final.</b></p>"
  },
  {
   "id": "gui-te06-06",
   "tema": "te-06",
   "libro": "G",
   "ref": "Media ponderada 6",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>En la prueba de conocimientos del concurso, un postulante obtuvo: estadística 8 de 10, planilla 7 de 10, legislación 4 de 5 y guaraní 3 de 5. ¿Qué porcentaje logró del total de la prueba? ¿Por qué no se puede promediar 80 %, 70 %, 80 % y 60 %?</p>",
   "solucion": "<p>Total obtenido = 8 + 7 + 4 + 3 = 22 de 30 puntos → 22/30 = <b>73,3 %</b>.</p><p>El promedio simple de los porcentajes (80 + 70 + 80 + 60)/4 = 72,5 % está mal porque cada parte vale distinto: estadística y planilla pesan el doble (10 puntos) que legislación y guaraní (5). Hecho como media ponderada: (80·10 + 70·10 + 80·5 + 60·5)/30 = 2.200/30 = 73,3 %, lo mismo que sumar los puntos.</p>"
  },
  {
   "id": "lib-te07-01",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 23",
   "pagina": 136,
   "origen": "libro",
   "enunciado": "<p>Se enumeran 29 edades de los mejores actores ganadores del Oscar en orden de menor a mayor.</p><p>18; 21; 22; 25; 26; 27; 29; 30; 31; 33; 36; 37; 41; 42; 47; 52; 55; 57; 58; 62; 64; 67; 69; 71; 72; 73; 74; 76; 77</p><p>a. Calcule el percentil 40.</p><p>b. Calcule el percentil 78.</p>",
   "solucion": "<p>Los datos ya están ordenados y n = 29. Para el percentil k, la posición es i = k(n + 1)/100.</p><p><b>a.</b> i = 40·(29 + 1)/100 = 40·30/100 = 12. La posición es entera, así que el percentil 40 es el dato 12: <b>P<sub>40</sub> = 37 años</b>.</p><p><b>b.</b> i = 78·30/100 = 23,4. No es entera: el percentil queda entre el dato 23 (69) y el dato 24 (71). Interpolá: 69 + 0,4·(71 − 69) = 69 + 0,8 = 69,8. Redondeando, <b>P<sub>78</sub> ≈ 70 años</b>.</p><p><i>Nota:</i> se usa el método del libro (mediana de cada mitad para los cuartiles; posición i = k(n + 1)/100 para el percentil k). Las planillas de cálculo y calculadoras usan otros métodos de interpolación y pueden dar valores levemente distintos.</p><p><i>Respuesta del libro:</i> a. El percentil 40 es 37 años. b. El percentil 78 es 70 años.</p>"
  },
  {
   "id": "lib-te07-02",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 24",
   "pagina": 136,
   "origen": "guia",
   "enunciado": "<p>Se enumeran las 32 edades de los mejores actores ganadores de los Premios de la Academia (Oscar) en orden de menor a mayor.</p><p>18; 18; 21; 22; 25; 26; 27; 29; 30; 31; 31; 33; 36; 37; 37; 41; 42; 47; 52; 55; 57; 58; 62; 64; 67; 69; 71; 72; 73; 74; 76; 77</p><p>a. Calcule el percentil de 37.</p><p>b. Calcule el percentil de 72.</p>",
   "solucion": "<p>Para hallar el percentil de un valor usá la fórmula del libro: (x + 0,5y)/n · 100, donde x = cantidad de datos menores que el valor, y = cantidad de datos iguales al valor y n = total de datos (n = 32).</p><p><b>a.</b> Valores menores que 37: 18; 18; 21; 22; 25; 26; 27; 29; 30; 31; 31; 33; 36, o sea x = 13. El 37 aparece dos veces: y = 2.<br>(13 + 0,5·2)/32 · 100 = 14/32 · 100 = 43,75. La edad 37 está aproximadamente en el <b>percentil 44</b>.</p><p><b>b.</b> Valores menores que 72: todos hasta el 71 inclusive, x = 27. El 72 aparece una vez: y = 1.<br>(27 + 0,5·1)/32 · 100 = 27,5/32 · 100 = 85,94. La edad 72 está aproximadamente en el <b>percentil 86</b>.</p><p>Interpretación: cerca del 44 % de los ganadores tenía 37 años o menos, y cerca del 86 % tenía 72 años o menos.</p>"
  },
  {
   "id": "lib-te07-03",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 25",
   "pagina": 136,
   "origen": "libro",
   "enunciado": "<p>Jesse ocupó el puesto 37 de su promoción de 180 estudiantes. ¿En qué percentil se encuentra Jesse?</p>",
   "solucion": "<p>Usá la fórmula (x + 0,5y)/n · 100. Fijate que el puesto 1 es el mejor, así que lo que importa son los estudiantes clasificados <i>por debajo</i> de Jesse.</p><p>Debajo de Jesse hay x = 180 − 37 = 143 estudiantes; Jesse es uno solo en su puesto, y = 1; n = 180.</p><p>(143 + 0,5·1)/180 · 100 = 143,5/180 · 100 = 79,72.</p><p>Jesse está en el <b>percentil 80</b> (aprox.): alrededor del 80 % de su promoción quedó por debajo de él.</p><p><i>Respuesta del libro:</i> x = 143 y y = 1; (143 + 0,5)/180 · 100 = 79,72. El puesto 37 de Jesse le sitúa en el percentil 80.</p>"
  },
  {
   "id": "lib-te07-04",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 29",
   "pagina": 137,
   "origen": "libro",
   "enunciado": "<p>Mina está esperando en la fila del Departamento de Vehículos Motorizados (Department of Motor Vehicles, DMV). Su tiempo de espera de 32 minutos está en el percentil 85 de los tiempos de espera. ¿Es eso bueno o malo? Escriba una oración con la interpretación del percentil 85 en el contexto de esta situación.</p>",
   "solucion": "<p>Un percentil alto significa que el valor es grande comparado con el resto. En tiempos de espera, un valor grande es malo: Mina esperó más que la mayoría.</p><p>Interpretación: <b>es malo; el 85 % de las personas en el DMV esperó 32 minutos o menos, y solo el 15 % esperó 32 minutos o más.</b> A Mina le convendría un percentil bajo.</p><p><i>Respuesta del libro:</i> el percentil 85 sería un tiempo de espera largo; el 85 % de las personas esperaron 32 minutos o menos y el 15 % esperaron 32 minutos o más. Mina preferiría un percentil inferior.</p>"
  },
  {
   "id": "lib-te07-05",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 34",
   "pagina": 137,
   "origen": "guia",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>Primer cuartil = _______</p>",
   "solucion": "<p>Ordená los 65 datos y ubicá las posiciones de cada valor:</p><table><tr><th>Valor</th><th>Frecuencia</th><th>Posiciones</th></tr><tr><td>3</td><td>14</td><td>1 a 14</td></tr><tr><td>4</td><td>19</td><td>15 a 33</td></tr><tr><td>5</td><td>12</td><td>34 a 45</td></tr><tr><td>6</td><td>9</td><td>46 a 54</td></tr><tr><td>7</td><td>11</td><td>55 a 65</td></tr></table><p>Como n = 65 es impar, la mediana es el dato de la posición (65 + 1)/2 = 33, que vale 4. Ese dato central queda fuera de las mitades: la mitad inferior son las posiciones 1 a 32 y la superior, las posiciones 34 a 65 (32 datos cada una).</p><p>Q<sub>1</sub> es la mediana de la mitad inferior (posiciones 1 a 32, 32 datos). Como son 32, la mediana es el promedio de los datos 16 y 17. Ambos están en el bloque de las posiciones 15 a 33, que valen 4.</p><p>Q<sub>1</sub> = (4 + 4)/2 = <b>4</b>.</p><p><i>Nota:</i> se usa el método del libro (mediana de cada mitad para los cuartiles; posición i = k(n + 1)/100 para el percentil k). Las planillas de cálculo y calculadoras usan otros métodos de interpolación y pueden dar valores levemente distintos.</p>"
  },
  {
   "id": "lib-te07-06",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 35",
   "pagina": 137,
   "origen": "libro",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>Segundo cuartil = mediana = percentil 50 = _______</p>",
   "solucion": "<p>Ordená los 65 datos y ubicá las posiciones de cada valor:</p><table><tr><th>Valor</th><th>Frecuencia</th><th>Posiciones</th></tr><tr><td>3</td><td>14</td><td>1 a 14</td></tr><tr><td>4</td><td>19</td><td>15 a 33</td></tr><tr><td>5</td><td>12</td><td>34 a 45</td></tr><tr><td>6</td><td>9</td><td>46 a 54</td></tr><tr><td>7</td><td>11</td><td>55 a 65</td></tr></table><p>Con n = 65 (impar), la mediana es el dato de la posición (65 + 1)/2 = 33. La posición 33 es la última del bloque de los 4.</p><p>Q<sub>2</sub> = mediana = P<sub>50</sub> = <b>4</b>.</p><p><i>Respuesta del libro:</i> 4.</p>"
  },
  {
   "id": "lib-te07-07",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 36",
   "pagina": 137,
   "origen": "guia",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>Tercer cuartil = _______</p>",
   "solucion": "<p>Ordená los 65 datos y ubicá las posiciones de cada valor:</p><table><tr><th>Valor</th><th>Frecuencia</th><th>Posiciones</th></tr><tr><td>3</td><td>14</td><td>1 a 14</td></tr><tr><td>4</td><td>19</td><td>15 a 33</td></tr><tr><td>5</td><td>12</td><td>34 a 45</td></tr><tr><td>6</td><td>9</td><td>46 a 54</td></tr><tr><td>7</td><td>11</td><td>55 a 65</td></tr></table><p>Como n = 65 es impar, la mediana es el dato de la posición (65 + 1)/2 = 33, que vale 4. Ese dato central queda fuera de las mitades: la mitad inferior son las posiciones 1 a 32 y la superior, las posiciones 34 a 65 (32 datos cada una).</p><p>Q<sub>3</sub> es la mediana de la mitad superior (posiciones 34 a 65, 32 datos). Es el promedio del 16.º y el 17.º dato de esa mitad, es decir, de las posiciones 33 + 16 = 49 y 33 + 17 = 50. Ambas están en el bloque de las posiciones 46 a 54, que valen 6.</p><p>Q<sub>3</sub> = (6 + 6)/2 = <b>6</b>.</p><p><i>Nota:</i> se usa el método del libro (mediana de cada mitad para los cuartiles; posición i = k(n + 1)/100 para el percentil k). Las planillas de cálculo y calculadoras usan otros métodos de interpolación y pueden dar valores levemente distintos.</p>"
  },
  {
   "id": "lib-te07-08",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 37",
   "pagina": 137,
   "origen": "libro",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>Rango intercuartil (IQR) = _____ – _____ = _____</p>",
   "solucion": "<p>De los ejercicios anteriores: Q<sub>1</sub> = 4 (mediana de las posiciones 1 a 32) y Q<sub>3</sub> = 6 (mediana de las posiciones 34 a 65).</p><p>RIC = Q<sub>3</sub> − Q<sub>1</sub> = <b>6 − 4 = 2</b>.</p><p>Complemento (valores atípicos): límite inferior = Q<sub>1</sub> − 1,5·RIC = 4 − 3 = 1; límite superior = Q<sub>3</sub> + 1,5·RIC = 6 + 3 = 9. Los datos van de 3 a 7, todos dentro de [1; 9], así que <b>no hay valores atípicos</b>.</p><p><i>Respuesta del libro:</i> 6 – 4 = 2.</p>"
  },
  {
   "id": "lib-te07-09",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 39",
   "pagina": 137,
   "origen": "libro",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>percentil 70 = _______</p>",
   "solucion": "<p>Ordená los 65 datos y ubicá las posiciones de cada valor:</p><table><tr><th>Valor</th><th>Frecuencia</th><th>Posiciones</th></tr><tr><td>3</td><td>14</td><td>1 a 14</td></tr><tr><td>4</td><td>19</td><td>15 a 33</td></tr><tr><td>5</td><td>12</td><td>34 a 45</td></tr><tr><td>6</td><td>9</td><td>46 a 54</td></tr><tr><td>7</td><td>11</td><td>55 a 65</td></tr></table><p>Posición del percentil 70: i = k(n + 1)/100 = 70·66/100 = 46,2. Queda entre los datos 46 y 47; los dos valen 6 (bloque de posiciones 46 a 54), así que la interpolación da 6 + 0,2·(6 − 6) = 6.</p><p><b>P<sub>70</sub> = 6</b>: alrededor del 70 % de los vendedores vende 6 automóviles o menos por semana.</p><p><i>Nota:</i> se usa el método del libro (mediana de cada mitad para los cuartiles; posición i = k(n + 1)/100 para el percentil k). Las planillas de cálculo y calculadoras usan otros métodos de interpolación y pueden dar valores levemente distintos.</p><p><i>Respuesta del libro:</i> 6.</p>"
  },
  {
   "id": "lib-te07-10",
   "tema": "te-07",
   "libro": "A",
   "ref": "Práctica, ej. 41",
   "pagina": 138,
   "origen": "libro",
   "enunciado": "<p>Se preguntó a sesenta y cinco vendedores de automóviles seleccionados al azar el número de automóviles que suelen vender en una semana. Catorce personas respondieron que generalmente venden tres, diecinueve que venden cuatro, doce que venden cinco, nueve que venden seis y once que venden siete.</p><p>(Ejercicio 40: construya un diagrama de caja de estos datos.)</p><p>Al observar el diagrama de caja, ¿parece que los datos están concentrados juntos, repartidos uniformemente, o concentrados en algunas zonas, pero no en otras? ¿Cómo se puede saber?</p>",
   "solucion": "<p>Los cinco números del diagrama de caja (de los ejercicios 34 a 37): mínimo = 3, Q<sub>1</sub> = 4, mediana = 4, Q<sub>3</sub> = 6, máximo = 7. No hay atípicos (límites 1 y 9), así que los bigotes llegan hasta 3 y 7.</p><p>En palabras, el diagrama tiene: bigote izquierdo de 3 a 4, caja de 4 a 6 con la línea de la mediana pegada al borde izquierdo (en 4), y bigote derecho de 6 a 7.</p><p>Lectura: como Q<sub>1</sub> = mediana = 4, <b>los datos están concentrados en el 4</b>: entre Q<sub>1</sub> y la mediana (un 25 % de los datos) no hay dispersión, lo que indica que más del 25 % de los vendedores vende 4 autos. Los bigotes miden lo mismo (1 unidad cada uno), así que el 25 % inferior y el 25 % superior están repartidos de forma pareja.</p><p><i>Respuesta del libro:</i> Más del 25 % de los vendedores venden cuatro automóviles en una semana normal; se ve porque el primer cuartil es igual a la mediana. El 25 % superior y el 25 % inferior están repartidos uniformemente; los bigotes tienen la misma longitud.</p>"
  },
  {
   "id": "lib-te08-01",
   "tema": "te-08",
   "libro": "A",
   "ref": "Práctica, ej. 69",
   "pagina": 144,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos dos ejercicios:</i> Los siguientes datos son las distancias entre 20 tiendas minoristas y un gran centro de distribución. Las distancias están en millas.</p><p>29; 37; 38; 40; 58; 67; 68; 69; 76; 86; 87; 95; 96; 96; 99; 106; 112; 127; 145; 150</p><p><b>69.</b> Utilice una calculadora gráfica o una computadora para hallar la desviación típica y redondee a la décima más cercana.</p>",
   "solucion": "<p>Son 20 tiendas tomadas como <b>muestra</b>, así que usamos la desviación típica muestral (dividir entre n − 1), que es la que da el libro.</p><p><b>1) Media:</b> Σx = 1.681, n = 20 → x̄ = 1.681 / 20 = 84,05 millas.</p><p><b>2) Desviaciones y cuadrados:</b></p><table><tr><th>x</th><th>x − x̄</th><th>(x − x̄)<sup>2</sup></th></tr><tr><td>29</td><td>−55,05</td><td>3.030,5025</td></tr><tr><td>37</td><td>−47,05</td><td>2.213,7025</td></tr><tr><td>38</td><td>−46,05</td><td>2.120,6025</td></tr><tr><td>40</td><td>−44,05</td><td>1.940,4025</td></tr><tr><td>58</td><td>−26,05</td><td>678,6025</td></tr><tr><td>67</td><td>−17,05</td><td>290,7025</td></tr><tr><td>68</td><td>−16,05</td><td>257,6025</td></tr><tr><td>69</td><td>−15,05</td><td>226,5025</td></tr><tr><td>76</td><td>−8,05</td><td>64,8025</td></tr><tr><td>86</td><td>1,95</td><td>3,8025</td></tr><tr><td>87</td><td>2,95</td><td>8,7025</td></tr><tr><td>95</td><td>10,95</td><td>119,9025</td></tr><tr><td>96</td><td>11,95</td><td>142,8025</td></tr><tr><td>96</td><td>11,95</td><td>142,8025</td></tr><tr><td>99</td><td>14,95</td><td>223,5025</td></tr><tr><td>106</td><td>21,95</td><td>481,8025</td></tr><tr><td>112</td><td>27,95</td><td>781,2025</td></tr><tr><td>127</td><td>42,95</td><td>1.844,7025</td></tr><tr><td>145</td><td>60,95</td><td>3.714,9025</td></tr><tr><td>150</td><td>65,95</td><td>4.349,4025</td></tr></table><p><b>3) Suma de cuadrados:</b> Σ(x − x̄)<sup>2</sup> = 22.636,95.</p><p><b>4) Varianza muestral:</b> s<sup>2</sup> = 22.636,95 / (20 − 1) = 1.191,42.</p><p><b>5) Desviación típica:</b> s = √1.191,42 = 34,517 ≈ <b>34,5 millas</b>.</p><p>Ojo: si dividieras entre n = 20 (poblacional) te daría σ ≈ 33,6; el libro usa la muestral.</p><p><i>Con la CASIO fx-82ES PLUS:</i> MODE 3 → 1 (1-VAR); cargá los datos; AC; SHIFT 1 → 4:Var → 3:sx (muestral) = 34,516… (σx = 33,64… sería la poblacional).</p><p><i>Con la CASIO fx-82MS:</i> MODE 2 (SD); cargá cada dato y apretá M+; SHIFT 2 → xσn−1 = 34,516….</p><p><i>Respuesta del libro:</i> s = 34,5</p>"
  },
  {
   "id": "lib-te08-02",
   "tema": "te-08",
   "libro": "A",
   "ref": "Práctica, ej. 70",
   "pagina": 144,
   "origen": "guia",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos dos ejercicios:</i> Los siguientes datos son las distancias entre 20 tiendas minoristas y un gran centro de distribución. Las distancias están en millas.</p><p>29; 37; 38; 40; 58; 67; 68; 69; 76; 86; 87; 95; 96; 96; 99; 106; 112; 127; 145; 150</p><p><b>70.</b> Calcule el valor que está una desviación típica por debajo de la media.</p>",
   "solucion": "<p>Del ejercicio 69: x̄ = 84,05 millas y s ≈ 34,52 millas (muestral).</p><p>Una desviación típica por debajo de la media es x = x̄ − 1·s = 84,05 − 34,52 = 49,53.</p><p><b>≈ 49,5 millas</b> (con s redondeada a 34,5 te da 49,55; misma respuesta a la décima, ≈ 49,5–49,6).</p>"
  },
  {
   "id": "lib-te08-03",
   "tema": "te-08",
   "libro": "A",
   "ref": "Práctica, ej. 71",
   "pagina": 144,
   "origen": "libro",
   "enunciado": "<p><b>71.</b> Dos jugadores de béisbol, Fredo y Karl, de equipos diferentes, querían averiguar quién tenía el promedio de bateo más alto en comparación con su equipo. ¿Cuál jugador de béisbol tenía el promedio de bateo más alto en comparación con su equipo?</p><table><tr><th>Jugador de béisbol</th><th>Promedio de bateo</th><th>Promedio de bateo del equipo</th><th>Desviación típica del equipo</th></tr><tr><td>Fredo</td><td>0,158</td><td>0,166</td><td>0,012</td></tr><tr><td>Karl</td><td>0,177</td><td>0,189</td><td>0,015</td></tr></table><p>Tabla 2.57</p>",
   "solucion": "<p>Como los equipos tienen medias y desviaciones distintas, comparamos con la puntuación z: z = (x − μ) / σ (cuántas desviaciones típicas se aleja cada valor de la media de su equipo).</p><p><b>Fredo:</b> z = (0,158 − 0,166) / 0,012 = −0,008 / 0,012 ≈ −0,67</p><p><b>Karl:</b> z = (0,177 − 0,189) / 0,015 = −0,012 / 0,015 = −0,8</p><p>Los dos están por debajo del promedio de su equipo, pero −0,67 &gt; −0,8. En bateo, más alto es mejor, entonces <b>Fredo tiene el mejor promedio de bateo en comparación con su equipo</b>.</p><p><i>Respuesta del libro:</i> Para Fredo: z = −0,67; para Karl: z = −0,8. La puntuación z de Fredo es mayor, por lo que Fredo tiene un mejor promedio de bateo en comparación con su equipo.</p>"
  },
  {
   "id": "lib-te08-04",
   "tema": "te-08",
   "libro": "A",
   "ref": "Práctica, ej. 72",
   "pagina": 144,
   "origen": "guia",
   "enunciado": "<p>(Datos de la Tabla 2.57.)</p><table><tr><th>Jugador de béisbol</th><th>Promedio de bateo</th><th>Promedio de bateo del equipo</th><th>Desviación típica del equipo</th></tr><tr><td>Fredo</td><td>0,158</td><td>0,166</td><td>0,012</td></tr><tr><td>Karl</td><td>0,177</td><td>0,189</td><td>0,015</td></tr></table><p>Tabla 2.57</p><p><b>72.</b> Utilice la Tabla 2.57 para hallar el valor que tiene tres desviaciones típicas:</p><ul><li>por encima de la media</li><li>por debajo de la media</li></ul>",
   "solucion": "<p>Usamos x = media + z·σ con z = +3 y z = −3, para cada equipo.</p><p><b>Equipo de Fredo</b> (media 0,166; σ = 0,012): 3σ = 0,036.<br>Por encima: 0,166 + 0,036 = <b>0,202</b><br>Por debajo: 0,166 − 0,036 = <b>0,130</b></p><p><b>Equipo de Karl</b> (media 0,189; σ = 0,015): 3σ = 0,045.<br>Por encima: 0,189 + 0,045 = <b>0,234</b><br>Por debajo: 0,189 − 0,045 = <b>0,144</b></p>"
  },
  {
   "id": "lib-te08-05",
   "tema": "te-08",
   "libro": "A",
   "ref": "Práctica, ej. 73",
   "pagina": 145,
   "origen": "guia",
   "enunciado": "<p><b>73.</b> Calcule la desviación típica de las siguientes tablas de frecuencias utilizando la fórmula. Compruebe los cálculos con la TI 83/84.</p><p>a.</p><table><tr><th>Grado</th><th>Frecuencia</th></tr><tr><td>49,5-59,5</td><td>2</td></tr><tr><td>59,5-69,5</td><td>3</td></tr><tr><td>69,5-79,5</td><td>8</td></tr><tr><td>79,5-89,5</td><td>12</td></tr><tr><td>89,5-99,5</td><td>5</td></tr></table><p>Tabla 2.58</p><p>b.</p><table><tr><th>Temperatura mínima diaria</th><th>Frecuencia</th></tr><tr><td>49,5-59,5</td><td>53</td></tr><tr><td>59,5-69,5</td><td>32</td></tr><tr><td>69,5-79,5</td><td>15</td></tr><tr><td>79,5-89,5</td><td>1</td></tr><tr><td>89,5-99,5</td><td>0</td></tr></table><p>Tabla 2.59</p><p>c.</p><table><tr><th>Puntos por partido</th><th>Frecuencia</th></tr><tr><td>49,5-59,5</td><td>14</td></tr><tr><td>59,5-69,5</td><td>32</td></tr><tr><td>69,5-79,5</td><td>15</td></tr><tr><td>79,5-89,5</td><td>23</td></tr><tr><td>89,5-99,5</td><td>2</td></tr></table><p>Tabla 2.60</p>",
   "solucion": "<p>Son datos agrupados: usamos el <b>punto medio</b> m de cada intervalo como representante. Fórmulas: x̄ = Σ(f·m) / n y s = √[Σ f(m − x̄)<sup>2</sup> / (n − 1)]. Tomamos la desviación muestral (n − 1), que es la sx que da la TI 83/84 (y la que usa el libro en sus ejemplos de tablas agrupadas); al final te dejo también σ (÷ n) para comparar.</p><p><b>a)</b> n = 30; Σ(f·m) = 2.385,0 → x̄ = 2.385,0 / 30 = 79,5000</p><table><tr><th>Intervalo</th><th>m</th><th>f</th><th>f·m</th><th>m − x̄</th><th>f(m − x̄)<sup>2</sup></th></tr><tr><td>49,5-59,5</td><td>54,5</td><td>2</td><td>109,0</td><td>−25,0</td><td>1.250,0</td></tr><tr><td>59,5-69,5</td><td>64,5</td><td>3</td><td>193,5</td><td>−15,0</td><td>675,0</td></tr><tr><td>69,5-79,5</td><td>74,5</td><td>8</td><td>596,0</td><td>−5,0</td><td>200,0</td></tr><tr><td>79,5-89,5</td><td>84,5</td><td>12</td><td>1.014,0</td><td>5,0</td><td>300,0</td></tr><tr><td>89,5-99,5</td><td>94,5</td><td>5</td><td>472,5</td><td>15,0</td><td>1.125,0</td></tr></table><p>Σ f(m − x̄)<sup>2</sup> = 3.550,0000; s<sup>2</sup> = 3.550,0000 / 29 = 122,4138; s = <b>11,06</b> (poblacional: σ = 10,88).</p><p><b>b)</b> n = 101; Σ(f·m) = 6.154,5 → x̄ = 6.154,5 / 101 = 60,9356</p><table><tr><th>Intervalo</th><th>m</th><th>f</th><th>f·m</th><th>m − x̄</th><th>f(m − x̄)<sup>2</sup></th></tr><tr><td>49,5-59,5</td><td>54,5</td><td>53</td><td>2.888,5</td><td>−6,4356</td><td>2.195,1279</td></tr><tr><td>59,5-69,5</td><td>64,5</td><td>32</td><td>2.064,0</td><td>3,5644</td><td>406,5484</td></tr><tr><td>69,5-79,5</td><td>74,5</td><td>15</td><td>1.117,5</td><td>13,5644</td><td>2.759,8765</td></tr><tr><td>79,5-89,5</td><td>84,5</td><td>1</td><td>84,5</td><td>23,5644</td><td>555,2789</td></tr><tr><td>89,5-99,5</td><td>94,5</td><td>0</td><td>0,0</td><td>33,5644</td><td>0,0000</td></tr></table><p>Σ f(m − x̄)<sup>2</sup> = 5.916,8317; s<sup>2</sup> = 5.916,8317 / 100 = 59,1683; s = <b>7,69</b> (poblacional: σ = 7,65).</p><p><b>c)</b> n = 86; Σ(f·m) = 6.077,0 → x̄ = 6.077,0 / 86 = 70,6628</p><table><tr><th>Intervalo</th><th>m</th><th>f</th><th>f·m</th><th>m − x̄</th><th>f(m − x̄)<sup>2</sup></th></tr><tr><td>49,5-59,5</td><td>54,5</td><td>14</td><td>763,0</td><td>−16,1628</td><td>3.657,3012</td></tr><tr><td>59,5-69,5</td><td>64,5</td><td>32</td><td>2.064,0</td><td>−6,1628</td><td>1.215,3597</td></tr><tr><td>69,5-79,5</td><td>74,5</td><td>15</td><td>1.117,5</td><td>3,8372</td><td>220,8626</td></tr><tr><td>79,5-89,5</td><td>84,5</td><td>23</td><td>1.943,5</td><td>13,8372</td><td>4.403,7723</td></tr><tr><td>89,5-99,5</td><td>94,5</td><td>2</td><td>189,0</td><td>23,8372</td><td>1.136,4251</td></tr></table><p>Σ f(m − x̄)<sup>2</sup> = 10.633,7209; s<sup>2</sup> = 10.633,7209 / 85 = 125,1026; s = <b>11,18</b> (poblacional: σ = 11,12).</p><p><i>Con la CASIO fx-82ES PLUS:</i> activá la columna de frecuencias (SHIFT MODE ▼ → 4:STAT → 1:ON); MODE 3 → 1; cargá los puntos medios en X y las frecuencias en FREQ; AC; SHIFT 1 → 4:Var → 3:sx.</p><p><i>Con la CASIO fx-82MS:</i> MODE 2 (SD); para cada fila tecleá punto medio, SHIFT , (;) frecuencia, M+; SHIFT 2 → xσn−1.</p>"
  },
  {
   "id": "lib-te08-06",
   "tema": "te-08",
   "libro": "A",
   "ref": "Tarea, ej. 100",
   "pagina": 159,
   "origen": "libro",
   "enunciado": "<p><i>Información adicional:</i> La población FTES para 2005-2006 hasta 2010-2011 se dio en un informe actualizado. Los datos se presentan aquí.</p><table><tr><th>Año</th><th>2005-2006</th><th>2006–07</th><th>2007–08</th><th>2008–09</th><th>2009–10</th><th>2010–11</th></tr><tr><td>Total de FTES</td><td>1.585</td><td>1.690</td><td>1.735</td><td>1.935</td><td>2.021</td><td>1.890</td></tr></table><p>Tabla 2.73</p><p><b>100.</b> Calcule la media, la mediana, la desviación típica, el primer cuartil, el tercer cuartil y el IQR. Redondee a un decimal.</p>",
   "solucion": "<p>El enunciado habla de la <b>población</b> de FTES de esos 6 años, así que la desviación típica es la poblacional (dividir entre N = 6). Así coincide con el libro.</p><p><b>Media:</b> Σx = 10.856 → μ = 10.856 / 6 = 1.809,33 ≈ 1.809,3</p><table><tr><th>x</th><th>x − μ</th><th>(x − μ)<sup>2</sup></th></tr><tr><td>1.585</td><td>−224,33</td><td>50.325,44</td></tr><tr><td>1.690</td><td>−119,33</td><td>14.240,44</td></tr><tr><td>1.735</td><td>−74,33</td><td>5.525,44</td></tr><tr><td>1.935</td><td>125,67</td><td>15.792,11</td></tr><tr><td>2.021</td><td>211,67</td><td>44.802,78</td></tr><tr><td>1.890</td><td>80,67</td><td>6.507,11</td></tr></table><p>Σ(x − μ)<sup>2</sup> = 137.193,33; σ<sup>2</sup> = 137.193,33 / 6 = 22.865,56; σ = √22.865,56 = 151,21 ≈ 151,2</p><p>(Si la trataras como muestra, s = √(137.193,33 / 5) ≈ 165,6; no es lo que pide el libro.)</p><p><b>Ordenados:</b> 1.585; 1.690; 1.735; 1.890; 1.935; 2.021.<br>Mediana = (1.735 + 1.890) / 2 = 1.812,5<br>Q1 = mediana de la mitad inferior (1.585; 1.690; 1.735) = 1.690<br>Q3 = mediana de la mitad superior (1.890; 1.935; 2.021) = 1.935<br>IQR = 1.935 − 1.690 = 245</p><p><b>Media = 1.809,3; mediana = 1.812,5; desviación típica = 151,2; Q1 = 1.690; Q3 = 1.935; IQR = 245.</b></p><p><i>Con la CASIO fx-82ES PLUS:</i> MODE 3 → 1 (1-VAR); cargá los datos; AC; SHIFT 1 → 4:Var → 2:σx = 151,21….</p><p><i>Respuesta del libro:</i> media = 1.809,3; mediana = 1.812,5; desviación típica = 151,2; primer cuartil = 1.690; tercer cuartil = 1.935; IQR = 245.</p>"
  },
  {
   "id": "lib-te08-07",
   "tema": "te-08",
   "libro": "A",
   "ref": "Tarea, ej. 104",
   "pagina": 160,
   "origen": "libro",
   "enunciado": "<p><b>104.</b> Una escuela de música presupuestó la compra de tres instrumentos musicales. Planean comprar un piano que cuesta 3.000 dólares, una guitarra que cuesta 550 dólares y una batería que cuesta 600 dólares. El costo medio de un piano es de 4.000 dólares, con una desviación típica de 2.500 dólares. El costo medio de una guitarra es de 500 dólares, con una desviación típica de 200 dólares. El costo medio de la batería es de 700 dólares, con una desviación típica de 100 dólares. ¿Cuál es el costo más bajo en comparación con otros instrumentos del mismo tipo? ¿Qué costo es el más elevado en comparación con otros instrumentos del mismo tipo? Justifique su respuesta.</p>",
   "solucion": "<p>Calculá la puntuación z de cada precio respecto de su tipo de instrumento: z = (x − media) / desviación típica.</p><ul><li>Piano: z = (3.000 − 4.000) / 2.500 = −1.000 / 2.500 = −0,4</li><li>Guitarra: z = (550 − 500) / 200 = 50 / 200 = 0,25</li><li>Batería: z = (600 − 700) / 100 = −100 / 100 = −1,0</li></ul><p>El z más bajo es −1,0 y el más alto es 0,25. <b>La batería es la más barata en comparación con las de su tipo, y la guitarra es la más cara en comparación con las de su tipo.</b></p><p><i>Respuesta del libro:</i> Piano: 0,4 desviaciones típicas POR DEBAJO de la media; guitarra: 0,25 POR ENCIMA; batería: 1,0 POR DEBAJO. La batería es la que menos cuesta y la guitarra la que más cuesta en comparación con otros instrumentos del mismo tipo.</p>"
  },
  {
   "id": "lib-te08-08",
   "tema": "te-08",
   "libro": "A",
   "ref": "Tarea, ej. 106",
   "pagina": 161,
   "origen": "libro",
   "enunciado": "<p><b>106.</b> Los países más obesos del mundo tienen tasas de obesidad que van del 11,4 % al 74,6 %. Estos datos se resumen en la tabla 14.</p><table><tr><th>Porcentaje de población obesa</th><th>Número de países</th></tr><tr><td>11,4-20,45</td><td>29</td></tr><tr><td>20,45-29,45</td><td>13</td></tr><tr><td>29,45-38,45</td><td>4</td></tr><tr><td>38,45-47,45</td><td>0</td></tr><tr><td>47,45-56,45</td><td>2</td></tr><tr><td>56,45-65,45</td><td>1</td></tr><tr><td>65,45-74,45</td><td>0</td></tr><tr><td>74,45-83,45</td><td>1</td></tr></table><p>Tabla 2.75</p><p>¿Cuál es la mejor estimación del porcentaje promedio de obesidad en estos países? ¿Cuál es la desviación típica de las tasas de obesidad indicadas? Estados Unidos tiene una tasa promedio de obesidad del 33,9 %. ¿Esta tasa está por encima o por debajo del promedio? ¿Cuán “inusual” es la tasa de obesidad de Estados Unidos en comparación con la tasa promedio? Explique.</p>",
   "solucion": "<p>Datos agrupados: usamos los puntos medios m de cada intervalo. El libro usa la TI 83/84 y reporta la desviación <b>muestral</b> sx (÷ n − 1).</p><table><tr><th>Intervalo</th><th>m</th><th>f</th><th>f·m</th><th>f(m − x̄)<sup>2</sup></th></tr><tr><td>11,4-20,45</td><td>15,925</td><td>29</td><td>461,825</td><td>1.583,9652</td></tr><tr><td>20,45-29,45</td><td>24,950</td><td>13</td><td>324,350</td><td>34,7307</td></tr><tr><td>29,45-38,45</td><td>33,950</td><td>4</td><td>135,800</td><td>452,3704</td></tr><tr><td>38,45-47,45</td><td>42,950</td><td>0</td><td>0,000</td><td>0,0000</td></tr><tr><td>47,45-56,45</td><td>51,950</td><td>2</td><td>103,900</td><td>1.639,8692</td></tr><tr><td>56,45-65,45</td><td>60,950</td><td>1</td><td>60,950</td><td>1.416,3556</td></tr><tr><td>65,45-74,45</td><td>69,950</td><td>0</td><td>0,000</td><td>0,0000</td></tr><tr><td>74,45-83,45</td><td>78,950</td><td>1</td><td>78,950</td><td>3.095,1976</td></tr></table><p><b>Media:</b> n = 50; Σ(f·m) = 1.165,775 → x̄ = 1.165,775 / 50 = 23,3155 ≈ <b>23,32 %</b></p><p><b>Desviación típica:</b> Σ f(m − x̄)<sup>2</sup> = 8.222,4886; s<sup>2</sup> = 8.222,4886 / 49 = 167,8059; s = 12,9540 ≈ <b>12,95 %</b> (la poblacional daría 12,82).</p><p><b>EE. UU.:</b> 33,9 − 23,32 = 10,58 → está <b>10,58 puntos por encima</b> del promedio. Una desviación típica por encima de la media es 23,32 + 12,95 = 36,27. Como 33,9 &lt; 36,27, EE. UU. está a menos de una desviación típica de la media (z = 10,58 / 12,95 ≈ 0,82), así que <b>no es una tasa inusual</b>.</p><p><i>Con la CASIO fx-82ES PLUS:</i> frecuencias activadas (SHIFT MODE ▼ → 4:STAT → 1:ON); MODE 3 → 1; puntos medios en X, número de países en FREQ; AC; SHIFT 1 → 4:Var → 2:x̄ y 3:sx.</p><p><i>Respuesta del libro:</i> Media ≈ 23,32; desviación típica 12,95 (TI 83/84). La tasa de EE. UU. es un 10,58 % superior al promedio; como 23,32 + 12,95 = 36,27, está ligeramente por debajo de una desviación típica de la media, por lo que no tiene un porcentaje inusualmente alto de personas obesas.</p>"
  },
  {
   "id": "lib-te08-13",
   "tema": "te-08",
   "libro": "B",
   "ref": "Teoría 2.7, ejemplo (Ej. 2.29 y coeficiente de variación)",
   "pagina": 88,
   "origen": "guia",
   "enunciado": "<p><b>Coeficiente de variación (teoría, p. 88).</b> “Otra forma útil de comparar distribuciones, además de las simples comparaciones de medias o desviaciones típicas, es ajustar las diferencias en la escala de los datos que se miden. [...] Para ajustar la escala de los datos subyacentes se ha desarrollado el coeficiente de variación (CV)”: CV = (s / x̄) · 100 %. Mide la variabilidad como un porcentaje de la media.</p><p>En el Ejemplo 2.29 una maestra toma una MUESTRA de n = 20 edades de estudiantes de quinto grado (redondeadas al medio año):</p><p>9; 9,5; 9,5; 10; 10; 10; 10; 10,5; 10,5; 10,5; 10,5; 11; 11; 11; 11; 11; 11; 11,5; 11,5; 11,5</p><p>En el Ejemplo 2.30, las calificaciones del primer examen de una clase de Precálculo tienen media muestral 73,5 y desviación típica de la muestra 17,9.</p><p>a) Calculá la media y la desviación típica muestral de las edades. b) Calculá el CV de cada conjunto y decí cuál tiene mayor variabilidad relativa.</p>",
   "solucion": "<p><b>a)</b> Es una muestra → dividimos entre n − 1 = 19 (así lo hace el libro).</p><p>x̄ = 210,5 / 20 = 10,525 años.</p><table><tr><th>x</th><th>f</th><th>x − x̄</th><th>(x − x̄)<sup>2</sup></th><th>f(x − x̄)<sup>2</sup></th></tr><tr><td>9,0</td><td>1</td><td>−1,525</td><td>2,325625</td><td>2,325625</td></tr><tr><td>9,5</td><td>2</td><td>−1,025</td><td>1,050625</td><td>2,101250</td></tr><tr><td>10,0</td><td>4</td><td>−0,525</td><td>0,275625</td><td>1,102500</td></tr><tr><td>10,5</td><td>4</td><td>−0,025</td><td>0,000625</td><td>0,002500</td></tr><tr><td>11,0</td><td>6</td><td>0,475</td><td>0,225625</td><td>1,353750</td></tr><tr><td>11,5</td><td>3</td><td>0,975</td><td>0,950625</td><td>2,851875</td></tr></table><p>Σ f(x − x̄)<sup>2</sup> = 9,7375; s<sup>2</sup> = 9,7375 / 19 = 0,5125; s = √0,5125 ≈ 0,7159 ≈ 0,72 años.</p><p><b>b)</b> CV<sub>edades</sub> = (0,72 / 10,525) · 100 ≈ 6,84 %<br>CV<sub>examen</sub> = (17,9 / 73,5) · 100 ≈ 24,35 %</p><p>Las desviaciones típicas no se pueden comparar directamente (años contra puntos y medias muy diferentes); el CV pone todo en porcentaje de la media. <b>Las notas del examen tienen mucha más variabilidad relativa (CV ≈ 24,4 %) que las edades (CV ≈ 6,8 %).</b></p><p><i>Dato del libro (Ejemplo 2.29, p. 83):</i> s<sup>2</sup> = 9,7375 / 19; s = 0,72 (la edad promedio es 10,53 años). El CV de la parte b no figura en el libro: lo calculamos aplicando la definición de la p. 88.</p>"
  },
  {
   "id": "lib-te08-14",
   "tema": "te-08",
   "libro": "B",
   "ref": "Teoría 2.7, ejemplo (coeficiente de variación)",
   "pagina": 88,
   "origen": "guia",
   "enunciado": "<p><b>Coeficiente de variación: comparar dos periodos.</b> Con los datos del Lake Tahoe Community College: de 1976-1977 a 2004-2005 la población de FTES tiene μ = 1.000 y σ = 474; de 2005-2006 a 2010-2011 (Tabla 2.77: 1.585; 1.690; 1.735; 1.935; 2.021; 1.890) tiene μ ≈ 1.809,3 y σ ≈ 151,2. Usando CV = (σ / μ) · 100 %, ¿en qué periodo la cantidad de estudiantes fue relativamente más variable?</p>",
   "solucion": "<p>CV<sub>1976–2005</sub> = (474 / 1.000) · 100 = 47,4 %</p><p>CV<sub>2005–2011</sub> = (151,2 / 1.809,3) · 100 ≈ 8,36 %</p><p><b>El periodo 1976–2005 fue mucho más variable en términos relativos (CV ≈ 47,4 % contra ≈ 8,4 %)</b>: allí la desviación es casi la mitad de la media, mientras que en 2005–2011 es menos de una décima parte. Notá que acá también σ es mayor, pero el CV es la medida correcta cuando las medias son tan distintas.</p>"
  },
  {
   "id": "lib-te08-09",
   "tema": "te-08",
   "libro": "B",
   "ref": "Tarea, ej. 111",
   "pagina": 122,
   "origen": "guia",
   "enunciado": "<p><i>Utilice la siguiente información:</i> Los parámetros de población que aparecen a continuación describen el número de estudiantes equivalentes a tiempo completo (FTES) cada año en el Lake Tahoe Community College desde 1976-1977 hasta 2004-2005.</p><ul><li>μ = 1.000 FTES</li><li>mediana = 1.014 FTES</li><li>σ = 474 FTES</li><li>primer cuartil = 528,5 FTES</li><li>tercer cuartil = 1.447,5 FTES</li><li>n = 29 años</li></ul><p><b>111.</b> ¿A cuántas desviaciones típicas de la media está la mediana?</p>",
   "solucion": "<p>Usamos la puntuación z con parámetros de población: z = (x − μ) / σ, con x = mediana.</p><p>z = (1.014 − 1.000) / 474 = 14 / 474 ≈ 0,0295</p><p><b>La mediana está aproximadamente a 0,03 desviaciones típicas por encima de la media</b> (prácticamente coinciden).</p>"
  },
  {
   "id": "lib-te08-10",
   "tema": "te-08",
   "libro": "B",
   "ref": "Tarea, ej. 114",
   "pagina": 123,
   "origen": "guia",
   "enunciado": "<p><b>114.</b> Tres estudiantes solicitaban el ingreso en la misma escuela de posgrado. Venían de escuelas con sistemas de calificación diferentes. ¿Cuál estudiante tiene el mejor GPA en comparación con otros estudiantes de su escuela? Explique cómo ha determinado su respuesta.</p><table><tr><th>Estudiante</th><th>GPA</th><th>GPA de la escuela</th><th>Desviación típica de la escuela</th></tr><tr><td>Thuy</td><td>2,7</td><td>3,2</td><td>0,8</td></tr><tr><td>Vichet</td><td>87</td><td>75</td><td>20</td></tr><tr><td>Kamala</td><td>8,6</td><td>8</td><td>0,4</td></tr></table><p>Tabla 2.78</p>",
   "solucion": "<p>Las escalas son distintas, así que comparamos con z = (GPA − media de la escuela) / desviación típica de la escuela:</p><ul><li>Thuy: z = (2,7 − 3,2) / 0,8 = −0,5 / 0,8 = −0,625</li><li>Vichet: z = (87 − 75) / 20 = 12 / 20 = 0,6</li><li>Kamala: z = (8,6 − 8) / 0,4 = 0,6 / 0,4 = 1,5</li></ul><p>En GPA, más alto es mejor. <b>Kamala tiene el mejor GPA en comparación con su escuela</b>: está 1,5 desviaciones típicas por encima de la media (Vichet 0,6 por encima; Thuy 0,625 por debajo).</p>"
  },
  {
   "id": "lib-te08-11",
   "tema": "te-08",
   "libro": "B",
   "ref": "Tarea, ej. 116",
   "pagina": 123,
   "origen": "guia",
   "enunciado": "<p><b>116.</b> Una clase de escuela primaria corrió una milla con una media de 11 minutos y una desviación típica de tres minutos. Rachel, una estudiante de la clase, corrió una milla en ocho minutos. Una clase de escuela secundaria júnior corrió una milla con una media de nueve minutos y una desviación típica de dos minutos. Kenji, un estudiante de la clase, corrió 1 milla en 8,5 minutos. Una clase de escuela secundaria corrió una milla con una media de siete minutos y una desviación típica de cuatro minutos. Nedda, una estudiante de la clase, corrió una milla en ocho minutos.</p><ol><li>¿Por qué se considera a Kenji mejor corredor que Nedda, a pesar de que esta corría más rápido que él?</li><li>¿Quién es el corredor más rápido con respecto a su clase? Explique por qué.</li></ol>",
   "solucion": "<p>Puntuación z de cada tiempo respecto de su clase, z = (x − media) / desviación típica. Ojo: en tiempos, <b>menos es mejor</b>, así que el z más negativo es el mejor.</p><ul><li>Rachel: z = (8 − 11) / 3 = −3 / 3 = −1</li><li>Kenji: z = (8,5 − 9) / 2 = −0,5 / 2 = −0,25</li><li>Nedda: z = (8 − 7) / 4 = 1 / 4 = 0,25</li></ul><p><b>a)</b> Kenji corrió 0,25 desviaciones típicas <i>más rápido</i> que el promedio de su clase, mientras que Nedda corrió 0,25 desviaciones típicas <i>más lento</i> que el promedio de la suya. <b>Comparado con su grupo, Kenji es mejor</b>, aunque Nedda haya hecho menos minutos.</p><p><b>b)</b> <b>Rachel</b>, con z = −1: corrió una desviación típica completa por debajo (más rápido) del tiempo medio de su clase, el z más bajo de los tres.</p>"
  },
  {
   "id": "lib-te08-12",
   "tema": "te-08",
   "libro": "B",
   "ref": "Tarea, ej. 118",
   "pagina": 124,
   "origen": "guia",
   "enunciado": "<p><b>118.</b> La Tabla 2.80 da el porcentaje de niños menores de cinco años considerados con bajo peso.</p><table><tr><th>Porcentaje de niños con bajo peso</th><th>Número de países</th></tr><tr><td>16-21,45</td><td>23</td></tr><tr><td>21,45-26,9</td><td>4</td></tr><tr><td>26,9-32,35</td><td>9</td></tr><tr><td>32,35-37,8</td><td>7</td></tr><tr><td>37,8-43,25</td><td>6</td></tr><tr><td>43,25-48,7</td><td>1</td></tr></table><p>Tabla 2.80</p><p>¿Cuál es la mejor estimación del porcentaje medio de niños con bajo peso? ¿Cuál es la desviación típica? ¿Cuáles intervalos podrían considerarse inusuales? Explique.</p>",
   "solucion": "<p>Datos agrupados: trabajamos con los puntos medios m. Usamos la desviación muestral (÷ n − 1), como en el ejercicio análogo de obesidad que resuelve el libro con la TI.</p><table><tr><th>Intervalo</th><th>m</th><th>f</th><th>f·m</th><th>f(m − x̄)<sup>2</sup></th></tr><tr><td>16-21,45</td><td>18,725</td><td>23</td><td>430,675</td><td>1.416,5954</td></tr><tr><td>21,45-26,9</td><td>24,175</td><td>4</td><td>96,700</td><td>23,0016</td></tr><tr><td>26,9-32,35</td><td>29,625</td><td>9</td><td>266,625</td><td>83,8323</td></tr><tr><td>32,35-37,8</td><td>35,075</td><td>7</td><td>245,525</td><td>505,9880</td></tr><tr><td>37,8-43,25</td><td>40,525</td><td>6</td><td>243,150</td><td>1.167,9498</td></tr><tr><td>43,25-48,7</td><td>45,975</td><td>1</td><td>45,975</td><td>376,4376</td></tr></table><p><b>Media:</b> n = 50; Σ(f·m) = 1.328,650 → x̄ = 1.328,650 / 50 = 26,573 ≈ <b>26,57 %</b></p><p><b>Desviación típica:</b> Σ f(m − x̄)<sup>2</sup> = 3.573,8048; s<sup>2</sup> = 3.573,8048 / 49 = 72,9348; s ≈ <b>8,54 %</b> (poblacional: σ ≈ 8,45).</p><p><b>Valores inusuales:</b> usamos el criterio de más de dos desviaciones típicas de la media: x̄ ± 2s = 26,57 ± 17,08 → de 9,49 a 43,65. El intervalo <b>43,25-48,7</b> (punto medio 45,975, z = (45,975 − 26,573) / 8,54 ≈ 2,27) queda por encima de 43,65, así que es el que puede considerarse inusual. Por debajo no hay ninguno, porque 9,49 está fuera del rango de datos (el mínimo es 16). El intervalo 37,8-43,25 queda cerca del límite (punto medio 40,525, z ≈ 1,63).</p><p><i>Con la CASIO fx-82ES PLUS:</i> frecuencias activadas (SHIFT MODE ▼ → 4:STAT → 1:ON); MODE 3 → 1; puntos medios en X, número de países en FREQ; AC; SHIFT 1 → 4:Var → 2:x̄ y 3:sx.</p>"
  },
  {
   "id": "lib-te10-01",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 2",
   "pagina": 217,
   "origen": "guia",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos cuatro ejercicios.</i> Una caja está llena de varios regalos de fiesta. Contiene 12 sombreros, 15 pitos, diez trampas para dedos y cinco bolsas de confeti. Se elegirá al azar un regalo de fiesta de la caja.</p><ul><li>H = el evento de sacar un sombrero.</li><li>N = el evento de sacar un pito.</li><li>F = el evento de sacar una trampa para dedos.</li><li>C = el evento de sacar una bolsa de confeti.</li></ul><p><b>2.</b> Calcule P(H).</p>",
   "solucion": "<p><b>1.</b> Casos posibles: el total de regalos de la caja es 12 + 15 + 10 + 5 = 42. Cada regalo tiene la misma chance de salir, así que usamos la regla clásica P = favorables / posibles.</p><p><b>2.</b> Casos favorables: sombreros = 12.</p><p><b>3.</b> P(H) = 12/42. Simplificá dividiendo por 6: 12/42 = 2/7.</p><p><b>4.</b> 2/7 ≈ 0,2857 ≈ 28,6 %.</p><p><b>P(H) = 12/42 = 2/7 ≈ 0,29</b></p>"
  },
  {
   "id": "lib-te10-02",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 3",
   "pagina": 217,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos cuatro ejercicios.</i> Una caja está llena de varios regalos de fiesta. Contiene 12 sombreros, 15 pitos, diez trampas para dedos y cinco bolsas de confeti. Se elegirá al azar un regalo de fiesta de la caja.</p><ul><li>H = el evento de sacar un sombrero.</li><li>N = el evento de sacar un pito.</li><li>F = el evento de sacar una trampa para dedos.</li><li>C = el evento de sacar una bolsa de confeti.</li></ul><p><b>3.</b> Calcule P(N).</p>",
   "solucion": "<p><b>1.</b> Casos posibles: el total de regalos de la caja es 12 + 15 + 10 + 5 = 42. Cada regalo tiene la misma chance de salir, así que usamos la regla clásica P = favorables / posibles.</p><p><b>2.</b> Casos favorables: pitos = 15.</p><p><b>3.</b> P(N) = 15/42 = 5/14 (dividiendo por 3).</p><p><b>4.</b> 5/14 ≈ 0,357 ≈ 35,7 %; redondeado, 0,36.</p><p><b>P(N) = 15/42 = 5/14 ≈ 0,36</b></p><p><i>Respuesta del libro:</i> P(N) = 15/42 = 0,36.</p>"
  },
  {
   "id": "lib-te10-03",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 5",
   "pagina": 217,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos cuatro ejercicios.</i> Una caja está llena de varios regalos de fiesta. Contiene 12 sombreros, 15 pitos, diez trampas para dedos y cinco bolsas de confeti. Se elegirá al azar un regalo de fiesta de la caja.</p><ul><li>H = el evento de sacar un sombrero.</li><li>N = el evento de sacar un pito.</li><li>F = el evento de sacar una trampa para dedos.</li><li>C = el evento de sacar una bolsa de confeti.</li></ul><p><b>5.</b> Calcule P(C).</p>",
   "solucion": "<p><b>1.</b> Casos posibles: el total de regalos de la caja es 12 + 15 + 10 + 5 = 42. Cada regalo tiene la misma chance de salir, así que usamos la regla clásica P = favorables / posibles.</p><p><b>2.</b> Casos favorables: bolsas de confeti = 5.</p><p><b>3.</b> P(C) = 5/42 (ya es irreducible: 5 no divide a 42).</p><p><b>4.</b> 5/42 ≈ 0,119 ≈ 11,9 %; redondeado, 0,12.</p><p>Fijate que P(H) + P(N) + P(F) + P(C) = (12 + 15 + 10 + 5)/42 = 42/42 = 1: los cuatro eventos cubren todo el espacio muestral.</p><p><b>P(C) = 5/42 ≈ 0,12</b></p><p><i>Respuesta del libro:</i> P(C) = 5/42 = 0,12.</p>"
  },
  {
   "id": "lib-te10-04",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 7",
   "pagina": 217,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos seis ejercicios.</i> Una jarra de 150 gominolas contiene 22 rojas, 38 amarillas, 20 verdes, 28 moradas, 26 azules y el resto son anaranjadas. Se saca de la caja una gominola al azar.</p><ul><li>B = sacar una gominola azul.</li><li>G = sacar una gominola verde.</li><li>O = sacar una gominola anaranjada.</li><li>P = sacar una gominola morada.</li><li>R = sacar una gominola roja.</li><li>Y = sacar una gominola amarilla.</li></ul><p><b>7.</b> Calcule P(G).</p>",
   "solucion": "<p><b>1.</b> Casos posibles: 150 gominolas.</p><p><b>2.</b> Casos favorables: verdes = 20.</p><p><b>3.</b> P(G) = 20/150 = 2/15 (dividiendo por 10).</p><p><b>4.</b> 2/15 ≈ 0,1333 ≈ 13,3 %.</p><p><b>P(G) = 20/150 = 2/15 ≈ 0,13</b></p><p><i>Respuesta del libro:</i> P(G) = 20/150 = 0,13.</p>"
  },
  {
   "id": "lib-te10-05",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 11",
   "pagina": 218,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos seis ejercicios.</i> Una jarra de 150 gominolas contiene 22 rojas, 38 amarillas, 20 verdes, 28 moradas, 26 azules y el resto son anaranjadas. Se saca de la caja una gominola al azar.</p><ul><li>B = sacar una gominola azul.</li><li>G = sacar una gominola verde.</li><li>O = sacar una gominola anaranjada.</li><li>P = sacar una gominola morada.</li><li>R = sacar una gominola roja.</li><li>Y = sacar una gominola amarilla.</li></ul><p><b>11.</b> Calcule P(O).</p>",
   "solucion": "<p><b>1.</b> Casos posibles: 150 gominolas.</p><p><b>2.</b> Las anaranjadas no se dan directamente: son \"el resto\". Calculá primero las que no son anaranjadas: 22 + 38 + 20 + 28 + 26 = 134. Entonces anaranjadas = 150 − 134 = 16 (casos favorables).</p><p><b>3.</b> P(O) = 16/150 = 8/75 (dividiendo por 2).</p><p><b>4.</b> 8/75 ≈ 0,1067 ≈ 10,7 %.</p><p>Otra forma, con el complemento: P(O) = 1 − P(no anaranjada) = 1 − 134/150 = 16/150.</p><p><b>P(O) = 16/150 = 8/75 ≈ 0,11</b></p><p><i>Respuesta del libro:</i> P(O) = (150 − 22 − 38 − 20 − 28 − 26)/150 = 16/150 = 0,11.</p>"
  },
  {
   "id": "lib-te10-06",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 13",
   "pagina": 218,
   "origen": "libro",
   "enunciado": "<p><i>Use la siguiente información para responder los próximos seis ejercicios.</i> Hay 23 países en América del Norte, 12 en América del Sur, 47 en Europa, 44 en Asia, 54 en África y 14 en Oceanía (región del Océano Pacífico).</p><ul><li>A = el país está en Asia.</li><li>E = el país está en Europa.</li><li>F = el país está en África.</li><li>N = el país está en América del Norte.</li><li>O = el país está en Oceanía.</li><li>S = el país está en América del Sur.</li></ul><p><b>13.</b> Calcule P(E).</p>",
   "solucion": "<p><b>1.</b> Casos posibles: total de países = 23 + 12 + 47 + 44 + 54 + 14 = 194 (se elige un país al azar, todos igualmente probables).</p><p><b>2.</b> Casos favorables: países de Europa = 47.</p><p><b>3.</b> P(E) = 47/194 (irreducible: 47 es primo y no divide a 194).</p><p><b>4.</b> 47/194 ≈ 0,2423 ≈ 24,2 %.</p><p><b>P(E) = 47/194 ≈ 0,24</b></p><p><i>Respuesta del libro:</i> P(E) = 47/194 = 0,24.</p>"
  },
  {
   "id": "lib-te10-07",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 18",
   "pagina": 218,
   "origen": "guia",
   "enunciado": "<p><b>18.</b> ¿Cuál es la probabilidad de sacar una carta roja en un mazo estándar de 52 cartas?</p>",
   "solucion": "<p><b>1.</b> Espacio muestral: las 52 cartas del mazo (4 palos de 13 cartas: corazones y diamantes son rojos; tréboles y picas, negros).</p><p><b>2.</b> Casos favorables: cartas rojas = 13 corazones + 13 diamantes = 26.</p><p><b>3.</b> P(roja) = 26/52 = 1/2.</p><p><b>4.</b> 1/2 = 0,5 = 50 %.</p><p><b>P(roja) = 26/52 = 1/2 = 0,5</b></p>"
  },
  {
   "id": "lib-te10-08",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 19",
   "pagina": 218,
   "origen": "libro",
   "enunciado": "<p><b>19.</b> ¿Cuál es la probabilidad de sacar un trébol en un mazo estándar de 52 cartas?</p>",
   "solucion": "<p><b>1.</b> Casos posibles: 52 cartas.</p><p><b>2.</b> Casos favorables: un palo completo de tréboles = 13 cartas.</p><p><b>3.</b> P(trébol) = 13/52 = 1/4.</p><p><b>4.</b> 1/4 = 0,25 = 25 %.</p><p>Complemento: P(no trébol) = 1 − 1/4 = 3/4 = 39/52.</p><p><b>P(trébol) = 13/52 = 1/4 = 0,25</b></p><p><i>Respuesta del libro:</i> 13/52 = 0,25.</p>"
  },
  {
   "id": "lib-te10-09",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 20",
   "pagina": 218,
   "origen": "guia",
   "enunciado": "<p><b>20.</b> ¿Cuál es la probabilidad de sacar un número par de puntos con un dado imparcial de seis lados numerados del uno al seis?</p>",
   "solucion": "<p><b>1.</b> Espacio muestral: S = {1, 2, 3, 4, 5, 6}; 6 resultados igualmente probables (el dado es imparcial).</p><p><b>2.</b> Evento par: {2, 4, 6} → 3 casos favorables.</p><p><b>3.</b> P(par) = 3/6 = 1/2.</p><p><b>4.</b> 1/2 = 0,5 = 50 %. El complemento (impar = {1, 3, 5}) también tiene probabilidad 1 − 1/2 = 1/2.</p><p><b>P(par) = 3/6 = 1/2 = 0,5</b></p>"
  },
  {
   "id": "lib-te10-10",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 21",
   "pagina": 218,
   "origen": "libro",
   "enunciado": "<p><b>21.</b> ¿Cuál es la probabilidad de sacar un número primo de puntos con un dado imparcial de seis lados numerados del uno al seis?</p>",
   "solucion": "<p><b>1.</b> Espacio muestral: S = {1, 2, 3, 4, 5, 6}; 6 casos posibles.</p><p><b>2.</b> Primos entre 1 y 6: {2, 3, 5} → 3 casos favorables. Ojo: el 1 <i>no</i> es primo (un primo tiene exactamente dos divisores).</p><p><b>3.</b> P(primo) = 3/6 = 1/2.</p><p><b>4.</b> 1/2 = 0,5 = 50 %.</p><p><b>P(primo) = 3/6 = 1/2 = 0,5</b></p><p><i>Respuesta del libro:</i> 3/6 = 0,5.</p>"
  },
  {
   "id": "lib-te10-11",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 36",
   "pagina": 220,
   "origen": "guia",
   "enunciado": "<p><b>36.</b> En una estantería caben 12 libros. Ocho son de ficción y el resto no lo son. Cada uno es un libro diferente con un título único. Los libros de ficción están numerados del uno al ocho. Los libros que no son de ficción están numerados del uno al cuatro. Seleccione al azar un libro.</p><ul><li>F = evento en el que el libro es de ficción</li><li>N = evento en el que el libro no es de ficción</li></ul><p>¿Cuál es el espacio muestral?</p>",
   "solucion": "<p><b>1.</b> El espacio muestral es el conjunto de <i>todos</i> los resultados posibles del experimento \"elegir un libro al azar\". Como hay dos libros con el número 1 (uno de ficción y otro no), conviene etiquetarlos con la letra del tipo: F1, …, F8 para ficción y N1, …, N4 para no ficción.</p><p><b>2.</b> Cantidad de resultados: 8 + 4 = 12 (coincide con los 12 libros).</p><p><b>3.</b> Fijate que N es el complemento de F (N = F′): todo libro que no es de ficción está en N. Con la regla clásica: P(F) = 8/12 = 2/3 ≈ 0,67 y P(N) = 4/12 = 1/3 ≈ 0,33; suman 1.</p><p><b>S = {F1, F2, F3, F4, F5, F6, F7, F8, N1, N2, N3, N4}</b> (12 resultados)</p>"
  },
  {
   "id": "lib-te10-12",
   "tema": "te-10",
   "libro": "A",
   "ref": "Práctica, ej. 37",
   "pagina": 220,
   "origen": "libro",
   "enunciado": "<p><b>37.</b> ¿Cuál es la suma de las probabilidades de un evento y su complemento?</p>",
   "solucion": "<p><b>1.</b> El complemento de A, A′, son todos los resultados del espacio muestral que <i>no</i> están en A. A y A′ no se superponen y juntos forman todo S.</p><p><b>2.</b> Contando casos: si S tiene n resultados y A tiene k, A′ tiene n − k. Entonces P(A) + P(A′) = k/n + (n − k)/n = n/n = 1.</p><p><b>3.</b> Ejemplo (dado): P(par) = 3/6 y P(impar) = 3/6; suman 1. Por eso P(A′) = 1 − P(A).</p><p><b>P(A) + P(A′) = 1</b></p><p><i>Respuesta del libro:</i> 1.</p>"
  },
  {
   "id": "gui-te16-01",
   "tema": "te-16",
   "libro": "G",
   "ref": "Porcentajes 1",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>a) ¿Cuánto es el 18 % de 2.450.000 Gs.? b) En un concurso hubo 95 postulantes y 68 fueron admitidos. ¿Qué porcentaje fue admitido?</p>",
   "solucion": "<p>a) Parte = total × porcentaje / 100 = 2.450.000 × 0,18 = <b>441.000 Gs.</b></p><p>b) Porcentaje = parte / total × 100 = 68 / 95 × 100 = <b>71,6 %</b></p>"
  },
  {
   "id": "gui-te16-06",
   "tema": "te-16",
   "libro": "G",
   "ref": "Tasas 1",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>a) En una empresa de 480 trabajadores hubo 12 accidentes en el año. Expresá la tasa de accidentes por cada 1.000 trabajadores. b) La demanda de una ciudad pasó de 2.000 MW a 2.420 MW en 2 años. ¿Cuál fue la tasa de crecimiento anual promedio?</p>",
   "solucion": "<p>a) Tasa = casos / población × base = 12 / 480 × 1.000 = <b>25 accidentes por cada 1.000 trabajadores</b>.</p><p>b) Crecimiento compuesto: tasa = (final / inicial)<sup>1/n</sup> − 1 = (2.420 / 2.000)<sup>1/2</sup> − 1 = √1,21 − 1 = 1,10 − 1 = <b>10 % anual</b>.</p><p>Comprobación: 2.000 × 1,10 = 2.200 el primer año; 2.200 × 1,10 = 2.420 el segundo. ✓ (Dividir 21 % entre 2 años daría 10,5 %, que es incorrecto.)</p>"
  },
  {
   "id": "gui-te16-02",
   "tema": "te-16",
   "libro": "G",
   "ref": "Porcentajes 2",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>El consumo de un cliente pasó de 320 kWh a 368 kWh. ¿Cuál fue la variación porcentual?</p>",
   "solucion": "<p>Variación % = (final − inicial) / inicial × 100 = (368 − 320) / 320 × 100 = 48 / 320 × 100</p><p><b>+15 %</b> (aumentó un 15 %).</p>"
  },
  {
   "id": "gui-te16-03",
   "tema": "te-16",
   "libro": "G",
   "ref": "Porcentajes 3",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>Las pérdidas de energía de una distribuidora bajaron del 18,5 % al 15,2 %. Expresá la reducción en puntos porcentuales y como variación porcentual.</p>",
   "solucion": "<p><b>En puntos porcentuales:</b> 15,2 − 18,5 = <b>−3,3 puntos</b>.</p><p><b>Como variación porcentual:</b> (15,2 − 18,5) / 18,5 × 100 = −3,3 / 18,5 × 100 = <b>−17,8 %</b>.</p><p>No es lo mismo: los puntos porcentuales son la resta directa; la variación porcentual compara con el valor inicial.</p>"
  },
  {
   "id": "gui-te16-04",
   "tema": "te-16",
   "libro": "G",
   "ref": "Porcentajes 4",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>Después de un aumento del 10 %, una factura quedó en 693.000 Gs. ¿Cuánto era antes del aumento?</p>",
   "solucion": "<p>El valor nuevo es el anterior × 1,10. Entonces anterior = 693.000 / 1,10 = <b>630.000 Gs.</b></p><p>Error típico: restar el 10 % de 693.000 (da 623.700), que es incorrecto porque el 10 % se calculó sobre el valor anterior, no sobre el nuevo.</p>"
  },
  {
   "id": "gui-te16-05",
   "tema": "te-16",
   "libro": "G",
   "ref": "Porcentajes 5",
   "pagina": 0,
   "origen": "guia",
   "enunciado": "<p>a) Un precio sube 10 % y luego 20 %. ¿Cuál es el aumento total? b) Otro precio sube 20 % y luego baja 20 %. ¿Volvió al valor inicial?</p>",
   "solucion": "<p>Los porcentajes sucesivos se <b>multiplican</b> como factores:</p><p>a) 1,10 × 1,20 = 1,32 → <b>aumento total del 32 %</b> (no 30 %).</p><p>b) 1,20 × 0,80 = 0,96 → <b>queda 4 % por debajo</b> del valor inicial; no vuelve al mismo valor.</p>"
  }
 ]
};
