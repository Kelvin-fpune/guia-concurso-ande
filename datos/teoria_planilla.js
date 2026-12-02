TEORIA.push({
id: "t-xls", titulo: "Planilla electrónica", color: "#1f8a4c", ejercicios: "xls",
intro: `Teoría para la prueba de <b>planilla electrónica (hasta 10 puntos)</b>, siguiendo el temario oficial de "Excel básico" del <b>Acta N° 02/2026 – GT</b>: entorno de trabajo, ingreso y formato de datos, fórmulas, referencias, funciones SUMA, PROMEDIO, MAX, MIN, CONTAR y SI, ordenar, filtrar y gráficos. El Acta N° 04/2026 pide <b>tener una cuenta de Gmail para el examen de Excel</b>: es probable que se rinda en <b>Google Sheets</b> (Hojas de cálculo de Google) o con un formulario de Google, así que cada tema indica también cómo se hace en Sheets. Las fórmulas se escriben como en la configuración en español: <b>punto y coma (;)</b> entre argumentos y coma decimal.`,
temas: [

{id:"tx-01", titulo:"1. Entorno de trabajo: libro, hoja, celda, fila, columna y rango", html:`
<table><tr><th>Elemento</th><th>Qué es</th><th>Ejemplo</th></tr>
<tr><td><b>Libro</b></td><td>El archivo completo. En Excel es un .xlsx; en Google Sheets es una "hoja de cálculo" guardada en Drive.</td><td>Consumo 2026.xlsx</td></tr>
<tr><td><b>Hoja</b></td><td>Cada pestaña del libro (abajo a la izquierda). Un libro puede tener varias.</td><td>Hoja1, Enero, Resumen</td></tr>
<tr><td><b>Columna</b></td><td>Vertical, identificada con <b>letras</b>.</td><td>A, B, … Z, AA, AB…</td></tr>
<tr><td><b>Fila</b></td><td>Horizontal, identificada con <b>números</b>.</td><td>1, 2, 3…</td></tr>
<tr><td><b>Celda</b></td><td>Intersección de una columna y una fila. Se nombra <b>columna + fila</b>.</td><td>B3 (columna B, fila 3)</td></tr>
<tr><td><b>Celda activa</b></td><td>La seleccionada (borde resaltado); su dirección aparece en el <b>cuadro de nombres</b>.</td><td></td></tr>
<tr><td><b>Rango</b></td><td>Grupo rectangular de celdas: celda superior izquierda <b>:</b> celda inferior derecha.</td><td>A1:C10 (30 celdas)</td></tr></table>
<p>Otras partes de la pantalla: <b>barra de fórmulas</b> (muestra el contenido real de la celda, por ejemplo la fórmula, mientras la celda muestra el resultado), <b>cinta de opciones</b> en Excel (Inicio, Insertar, Datos…) o <b>menús</b> en Sheets (Archivo, Editar, Ver, Insertar, Formato, Datos…), y la <b>barra de estado</b> (en Excel muestra suma y promedio de lo seleccionado).</p>
<div class="ej"><b>¿Cuántas celdas tiene el rango B2:D6?</b> Columnas B, C, D = 3; filas 2 a 6 = 5 → 3 × 5 = <b>15 celdas</b>.<br>Otras formas: columna entera <code>A:A</code>, fila entera <code>3:3</code>, celda de otra hoja <code>Hoja2!A1</code>.</div>
<h4>Abrir, guardar e imprimir</h4>
<table><tr><th>Acción</th><th>Excel</th><th>Google Sheets</th></tr>
<tr><td>Abrir</td><td>Archivo → Abrir (Ctrl+A en español, Ctrl+O en inglés)</td><td>Archivo → Abrir (o desde Google Drive); también se puede subir un .xlsx</td></tr>
<tr><td>Guardar</td><td>Archivo → Guardar / Guardar como (<b>Ctrl+G</b> en español)</td><td><b>Se guarda solo</b> en Drive; para bajar una copia: Archivo → Descargar → Microsoft Excel (.xlsx) o PDF</td></tr>
<tr><td>Imprimir</td><td>Archivo → Imprimir (<b>Ctrl+P</b>); se elige área, orientación y escala</td><td>Archivo → Imprimir (<b>Ctrl+P</b>)</td></tr>
<tr><td>Nueva hoja</td><td>Botón + junto a las pestañas</td><td>Botón + abajo a la izquierda</td></tr></table>`},

{id:"tx-02", titulo:"2. Ingreso y formato de datos", html:`
<h4>Tipos de datos</h4>
<ul><li><b>Texto</b>: se alinea a la <b>izquierda</b> por defecto.</li>
<li><b>Números</b>: se alinean a la <b>derecha</b>. Con configuración en español, el decimal es la <b>coma</b> (3,5).</li>
<li><b>Fechas</b>: se escriben como dd/mm/aaaa (05/12/2026). Internamente son números de serie, por eso se pueden restar y también se alinean a la derecha.</li>
<li><b>Fórmulas</b>: empiezan con <b>=</b>.</li></ul>
<div class="tip"><b>Pista útil en el examen:</b> si un número quedó alineado a la izquierda, probablemente se guardó como <b>texto</b> y no entra en SUMA ni en CONTAR.</div>
<h4>Formato de celdas</h4>
<p>El formato cambia <b>cómo se ve</b> el valor, no el valor guardado.</p>
<table><tr><th>Formato</th><th>Ejemplo del valor 1234,5</th><th>Dónde está</th></tr>
<tr><td>Número (2 decimales, separador de miles)</td><td>1.234,50</td><td>Excel: Inicio → Número (o Ctrl+1). Sheets: Formato → Número</td></tr>
<tr><td>Moneda</td><td>₲ 1.235 / $ 1.234,50</td><td>Excel: Inicio → Formato de número de contabilidad o Moneda. Sheets: Formato → Número → Moneda</td></tr>
<tr><td>Porcentaje</td><td>0,15 se ve como 15 %</td><td>Botón % en ambos</td></tr>
<tr><td>Fecha</td><td>05/12/2026</td><td>Formato → Número → Fecha</td></tr></table>
<div class="ej"><b>Porcentaje:</b> si escribís <code>0,15</code> y aplicás formato %, se ve <b>15 %</b>. Si escribís <code>15</code> y aplicás %, se ve <b>1500 %</b>. Para un porcentaje, el valor guardado debe ser la fracción (0,15) o escribirse directamente "15%".<br><b>Decimales:</b> una celda con 2,346 mostrada con 2 decimales se ve 2,35, pero en los cálculos sigue valiendo 2,346.</div>
<h4>Alineación y bordes</h4>
<ul><li><b>Alineación</b> horizontal (izquierda, centro, derecha) y vertical; <b>ajustar texto</b> (varias líneas en una celda); <b>combinar y centrar</b> (para títulos).</li>
<li><b>Bordes</b>: Excel: Inicio → Bordes (todos los bordes, borde exterior, etc.). Sheets: ícono de bordes en la barra.</li>
<li>Otros: negrita (Ctrl+N en Excel en español; Ctrl+B en Sheets), color de relleno, tamaño de letra, ancho de columna (doble clic en el borde del encabezado lo autoajusta).</li></ul>
<p><b>#####</b> en una celda no es un error: la columna es angosta para mostrar el número; se arregla ensanchándola.</p>`},

{id:"tx-03", titulo:"3. Fórmulas: operadores y orden de cálculo", html:`
<div class="def">Una <b>fórmula</b> es una instrucción de cálculo que empieza con <b>=</b>. Puede contener números, referencias a celdas, operadores y funciones. La celda muestra el <b>resultado</b>; la barra de fórmulas muestra la <b>fórmula</b>.</div>
<h4>Operadores aritméticos</h4>
<table><tr><th>Operador</th><th>Operación</th><th>Ejemplo</th><th>Resultado (A1 = 10, B1 = 4)</th></tr>
<tr><td>+</td><td>Suma</td><td>=A1+B1</td><td>14</td></tr>
<tr><td>−</td><td>Resta</td><td>=A1-B1</td><td>6</td></tr>
<tr><td>*</td><td>Multiplicación</td><td>=A1*B1</td><td>40</td></tr>
<tr><td>/</td><td>División</td><td>=A1/B1</td><td>2,5</td></tr>
<tr><td>^</td><td>Potencia</td><td>=A1^2</td><td>100</td></tr>
<tr><td>%</td><td>Porcentaje</td><td>=A1*20%</td><td>2</td></tr></table>
<h4>Orden de cálculo (prioridad)</h4>
<ol><li><b>Paréntesis</b> ( )</li><li>Negación (−) y porcentaje (%)</li><li><b>Potencia</b> ^</li><li><b>Multiplicación y división</b> (* /), de izquierda a derecha</li><li><b>Suma y resta</b> (+ −), de izquierda a derecha</li><li>Concatenación (&amp;) y luego comparaciones (=, &lt;, &gt;, &lt;=, &gt;=, &lt;&gt;)</li></ol>
<div class="ej"><b>Con A1 = 10, A2 = 20, A3 = 30:</b><br>
<code>=A1+A2*A3</code> → primero 20 × 30 = 600 → 10 + 600 = <b>610</b><br>
<code>=(A1+A2)*A3</code> → 30 × 30 = <b>900</b><br>
<code>=A3/A1^2</code> → 10² = 100 → 30 / 100 = <b>0,3</b><br>
<code>=A1+A2/2</code> → <b>20</b>, pero el promedio de A1 y A2 se escribe <code>=(A1+A2)/2</code> → <b>15</b> (error típico).</div>
<p><b>Errores frecuentes:</b> <code>#¡DIV/0!</code> (división entre cero o celda vacía), <code>#¿NOMBRE?</code> (función mal escrita), <code>#¡VALOR!</code> (operar con texto), <code>#¡REF!</code> (referencia a una celda borrada).</p>`},

{id:"tx-04", titulo:"4. Copiar fórmulas: referencias relativas y absolutas ($)", html:`
<p>Cuando una fórmula se copia o se arrastra con el <b>controlador de relleno</b> (el cuadradito de la esquina inferior derecha de la celda), sus referencias se ajustan según su tipo.</p>
<table><tr><th>Tipo</th><th>Se escribe</th><th>Al copiar…</th></tr>
<tr><td><b>Relativa</b></td><td>A1</td><td>cambian la columna y la fila (se "mueve" con la fórmula)</td></tr>
<tr><td><b>Absoluta</b></td><td>$A$1</td><td><b>no cambia</b> nunca</td></tr>
<tr><td>Mixta</td><td>$A1 / A$1</td><td>se fija solo la columna / solo la fila</td></tr></table>
<p>La tecla <b>F4</b> (con el cursor en la referencia) alterna A1 → $A$1 → A$1 → $A1, en Excel y en Google Sheets.</p>
<div class="ej"><b>Caso típico: multiplicar una columna por un valor fijo.</b> En B1 está la tarifa (850 Gs./kWh) y en A3:A6 los consumos.<br>
En B3: <code>=A3*$B$1</code> y se copia hacia abajo → B4 queda <code>=A4*$B$1</code>, B5 <code>=A5*$B$1</code>…<br>
Si se escribiera <code>=A3*B1</code> sin $, al copiar B4 quedaría <code>=A4*B2</code> (celda vacía) y daría <b>0</b>: es el error que el examen suele buscar.</div>
<div class="ej"><b>Porcentaje sobre un total:</b> totales en B2:B9 y el total general en B10. En C2: <code>=B2/$B$10</code>, formato %, y copiar hacia abajo.</div>
<p><b>Copiar vs. mover:</b> copiar (Ctrl+C / Ctrl+V) ajusta las referencias relativas; cortar y pegar (Ctrl+X / Ctrl+V) mueve la fórmula <b>sin</b> cambiar sus referencias.</p>`},

{id:"tx-05", titulo:"5. Funciones básicas: SUMA, PROMEDIO, MAX, MIN y CONTAR", html:`
<div class="def">Una <b>función</b> es una fórmula predefinida: <code>=NOMBRE(argumentos)</code>. Los argumentos van entre paréntesis y se separan con <b>;</b> (configuración en español).</div>
<table><tr><th>Función</th><th>Qué hace</th><th>Ejemplo</th></tr>
<tr><td><b>SUMA</b></td><td>Suma números</td><td>=SUMA(A1:A5)</td></tr>
<tr><td><b>PROMEDIO</b></td><td>Media aritmética</td><td>=PROMEDIO(A1:A5)</td></tr>
<tr><td><b>MAX</b></td><td>Valor máximo</td><td>=MAX(A1:A5)</td></tr>
<tr><td><b>MIN</b></td><td>Valor mínimo</td><td>=MIN(A1:A5)</td></tr>
<tr><td><b>CONTAR</b></td><td>Cuenta las celdas que tienen <b>números</b></td><td>=CONTAR(A1:A5)</td></tr></table>
<div class="ej"><b>Con A1:A5 = 10, 20, 30, 40, 50:</b> SUMA = <b>150</b> · PROMEDIO = <b>30</b> · MAX = <b>50</b> · MIN = <b>10</b> · CONTAR = <b>5</b>.<br>
Se pueden combinar rangos y celdas: <code>=SUMA(A1:A5;C1;100)</code>. Y anidar: <code>=MAX(A1:A5)-MIN(A1:A5)</code> da el <b>rango</b> estadístico (40).</div>
<h4>Cómo tratan las celdas vacías y el texto</h4>
<table><tr><th>Rango A1:A5</th><th>10 · (vacía) · "s/d" · 0 · 20</th></tr>
<tr><td>SUMA</td><td>30 (ignora vacía y texto)</td></tr>
<tr><td>PROMEDIO</td><td>30/3 = <b>10</b> (cuenta el 0, ignora vacía y texto)</td></tr>
<tr><td>CONTAR</td><td><b>3</b> (10, 0 y 20)</td></tr>
<tr><td>CONTARA</td><td>4 (todo lo que no está vacío)</td></tr></table>
<p><b>Autosuma</b>: el botón Σ (Excel: Inicio → Autosuma, o Alt+=; Sheets: ícono Σ Funciones) propone el rango automáticamente.</p>
<div class="tip"><b>Relación con estadística:</b> PROMEDIO es la media; MAX−MIN es el rango; CONTAR da n. Para el resto: MEDIANA, MODA.UNO, DESVEST.M (muestral) y DESVEST.P (poblacional).</div>`},

{id:"tx-06", titulo:"6. La función SI", html:`
<div class="form">=SI(prueba_lógica ; valor_si_verdadero ; valor_si_falso)</div>
<ul><li><b>Prueba lógica</b>: una comparación que da VERDADERO o FALSO, con los operadores <code>=  &lt;&gt;  &gt;  &lt;  &gt;=  &lt;=</code>.</li>
<li>Los <b>textos</b> van entre comillas; los números y referencias, sin comillas.</li></ul>
<div class="ej"><b>Aprobado o reprobado</b> (60 % mínimo, puntaje en B2): <code>=SI(B2&gt;=60;"Aprobado";"Reprobado")</code><br>
<b>Con un cálculo en el resultado:</b> recargo del 10 % si el consumo C2 supera 500: <code>=SI(C2&gt;500;C2*1,1;C2)</code><br>
<b>Comparar con texto:</b> <code>=SI(D2="Industrial";"Tarifa A";"Tarifa B")</code></div>
<h4>SI anidado (más de dos resultados)</h4>
<div class="ej"><code>=SI(B2&gt;=90;"Distinguido";SI(B2&gt;=60;"Bueno";"Reprobado"))</code><br>
Se evalúa de izquierda a derecha: primero la condición más exigente. Con B2 = 75 → no es ≥ 90 → es ≥ 60 → <b>"Bueno"</b>.</div>
<h4>SI con Y / O</h4>
<p><code>=SI(Y(B2&gt;=60;C2="Sí");"Cumple";"No cumple")</code> → exige las dos condiciones. Con <b>O</b> alcanza con una.</p>
<div class="tip"><b>Errores típicos:</b> olvidar las comillas en el texto (<code>=SI(B2&gt;=60;Aprobado;…)</code> da #¿NOMBRE?), usar coma en lugar de punto y coma en configuración en español, o cerrar mal los paréntesis en un SI anidado (debe haber tantos ")" como "SI(").</div>`},

{id:"tx-07", titulo:"7. Organización de datos: ordenar y filtrar (autofiltro)", html:`
<p>Para ordenar y filtrar, los datos deben estar como <b>lista</b>: una fila de encabezados, una fila por registro, sin filas ni columnas vacías en el medio.</p>
<h4>Ordenar</h4>
<table><tr><th></th><th>Excel</th><th>Google Sheets</th></tr>
<tr><td>Orden simple</td><td>Datos → Ordenar de A a Z / de Z a A (o de menor a mayor)</td><td>Datos → Ordenar hoja / Ordenar rango por columna, A→Z o Z→A</td></tr>
<tr><td>Por varios criterios</td><td>Datos → Ordenar → Agregar nivel (ej.: por Zona y luego por Consumo descendente)</td><td>Datos → Ordenar rango → Opciones avanzadas → "Añadir otra columna"</td></tr></table>
<div class="tip"><b>Cuidado:</b> seleccioná <b>toda la tabla</b> (o una celda dentro de ella) antes de ordenar. Si se ordena una sola columna, los datos de cada fila se mezclan y se pierde la correspondencia. En Sheets marcá "Los datos tienen una fila de encabezado".</div>
<h4>Filtrar (autofiltro)</h4>
<ul><li><b>Excel</b>: Datos → <b>Filtro</b> (Ctrl+Shift+L). Aparecen flechas en los encabezados; se marcan los valores a mostrar o se usan filtros de número (mayor que, entre…) o de texto.</li>
<li><b>Google Sheets</b>: Datos → <b>Crear un filtro</b> (ícono de embudo). También hay "vistas de filtro" que no afectan a otros usuarios.</li></ul>
<p>Filtrar <b>oculta</b> las filas que no cumplen, no las borra. Para volver a ver todo: quitar el filtro o "Seleccionar todo".</p>
<div class="ej"><b>Ejemplo:</b> en una lista de clientes (Zona, Tipo, Consumo) se quiere ver solo los de la zona "Este" con consumo mayor a 500: filtro en Zona = "Este" y en Consumo → Filtros de número → Mayor que 500 (en Sheets: Filtrar por condición → Mayor que).</div>
<p>Dato extra: la función <code>SUBTOTALES(9;rango)</code> suma solo las filas visibles de un filtro; SUMA suma todas.</p>`},

{id:"tx-08", titulo:"8. Gráficos: columnas, barras, líneas y circular", html:`
<table><tr><th>Gráfico</th><th>Para qué</th><th>Ejemplo</th></tr>
<tr><td><b>Columnas</b> (barras verticales)</td><td>Comparar valores entre categorías o períodos</td><td>Consumo por mes</td></tr>
<tr><td><b>Barras</b> (horizontales)</td><td>Comparar categorías con nombres largos o muchas categorías</td><td>Reclamos por barrio</td></tr>
<tr><td><b>Líneas</b></td><td>Mostrar la <b>evolución en el tiempo</b> o tendencias</td><td>Demanda máxima mensual</td></tr>
<tr><td><b>Circular</b> (torta)</td><td>Mostrar la <b>participación de cada parte en un total</b>; una sola serie y pocas categorías</td><td>Clientes por tipo</td></tr></table>
<h4>Cómo crearlo</h4>
<ol><li>Seleccionar los datos <b>incluyendo los encabezados</b> (rótulos de categoría y valores).</li>
<li><b>Excel:</b> Insertar → Gráficos → elegir tipo. <b>Sheets:</b> Insertar → Gráfico; en el editor de gráficos, pestaña <b>Configuración</b> se elige el tipo y el rango.</li>
<li>Agregar o modificar elementos.</li></ol>
<h4>Elementos del gráfico</h4>
<ul><li><b>Título del gráfico</b>: describe qué muestra.</li>
<li><b>Leyenda</b>: identifica cada serie (color ↔ dato).</li>
<li><b>Etiquetas de datos</b>: muestran el valor (o el porcentaje en un circular) sobre cada barra o sector.</li>
<li>Ejes y sus títulos, líneas de cuadrícula, series de datos.</li></ul>
<p><b>Excel:</b> botón <b>+</b> (Elementos de gráfico) junto al gráfico, o la ficha Diseño de gráfico. <b>Sheets:</b> editor de gráficos → pestaña <b>Personalizar</b> → Títulos de gráficos y ejes, Leyenda, Series → Etiquetas de datos.</p>
<div class="ej"><b>Qué gráfico elegir:</b> "Mostrar cómo varió la demanda de enero a diciembre" → <b>líneas</b>. "Comparar las ventas de 4 sucursales" → <b>columnas</b>. "Qué parte del total consume cada tipo de cliente" → <b>circular</b>. "Comparar 15 departamentos con nombres largos" → <b>barras</b>.</div>`},

{id:"tx-09", titulo:"9. Google Sheets: lo que conviene saber antes del examen", html:`
<p>El Acta N° 04/2026 pide "<b>contar con una cuenta de correo electrónico Gmail para el examen de Excel</b>". Una cuenta de Gmail da acceso a <b>Google Drive y Google Sheets</b>, por eso es probable que el examen se haga en Sheets o con un formulario de Google. Practicá los ejercicios de la guía en <b>sheets.google.com</b> con tu cuenta.</p>
<h4>Antes del 5 de diciembre</h4>
<ul><li>Verificá que <b>recordás la contraseña</b> de tu Gmail y que podés entrar desde otra computadora (si tenés verificación en dos pasos, llevá el celular).</li>
<li>Abrí una hoja nueva y revisá la configuración regional: <b>Archivo → Configuración → Configuración regional</b>. Con "Paraguay" o "España" las funciones están en español (SUMA, PROMEDIO, SI) y el separador es <b>;</b>. Con "Estados Unidos" son SUM, AVERAGE, IF y el separador es <b>,</b>.</li></ul>
<h4>Equivalencias Excel ↔ Sheets</h4>
<table><tr><th>Tarea</th><th>Excel</th><th>Google Sheets</th></tr>
<tr><td>Guardar</td><td>Ctrl+G / Guardar como</td><td>Automático (aparece "Se guardaron todos los cambios en Drive")</td></tr>
<tr><td>Formato de número</td><td>Inicio → Número / Ctrl+1</td><td>Formato → Número</td></tr>
<tr><td>Bordes y alineación</td><td>Inicio → Fuente / Alineación</td><td>Íconos de la barra de herramientas</td></tr>
<tr><td>Ordenar</td><td>Datos → Ordenar</td><td>Datos → Ordenar rango</td></tr>
<tr><td>Autofiltro</td><td>Datos → Filtro</td><td>Datos → Crear un filtro</td></tr>
<tr><td>Gráfico</td><td>Insertar → Gráficos</td><td>Insertar → Gráfico (editor a la derecha)</td></tr>
<tr><td>Fijar referencia</td><td>F4</td><td>F4</td></tr>
<tr><td>Imprimir / PDF</td><td>Ctrl+P</td><td>Ctrl+P o Archivo → Descargar → PDF</td></tr>
<tr><td>Compartir</td><td>Archivo → Compartir</td><td>Botón <b>Compartir</b> (arriba a la derecha)</td></tr></table>
<div class="tip"><b>Si te piden entregar el archivo:</b> en Sheets se suele compartir el enlace (botón Compartir → "Cualquier persona con el enlace" o el correo indicado) o descargarlo como .xlsx. Leé con atención la consigna del examen.</div>`}
]});
