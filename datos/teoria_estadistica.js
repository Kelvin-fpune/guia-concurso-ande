TEORIA.push({
id: "t-est", titulo: "Estadística básica", color: "#2f6fde", ejercicios: "est",
intro: `Teoría para la prueba de <b>estadística básica (hasta 10 puntos)</b>. Cada tema tiene definiciones, explicación, fórmulas y ejemplos resueltos paso a paso. Leé los temas en orden: cada uno usa lo anterior. Al terminar un tema, marcalo como leído. Los ejercicios para practicar están en la sección <b>Ejercicios → Estadística básica</b>. El <b>temario oficial</b> (Acta N° 02/2026) cubre los temas 1 a 8, 10 (solo probabilidad clásica) y 16; los temas marcados como <b>complementarios</b> van más allá. En el examen se permite calculadora: ver el tema 18.`,
temas: [

{id:"te-01", titulo:"1. Qué es la estadística: conceptos fundamentales", html:`
<div class="def"><b>Estadística</b>: ciencia que se ocupa de <b>recolectar, organizar, presentar, analizar e interpretar datos</b> para describir fenómenos y tomar decisiones en condiciones de incertidumbre.</div>
<h4>Las dos ramas</h4>
<ul>
<li><b>Estadística descriptiva</b>: resume y describe un conjunto de datos con tablas, gráficos y medidas (promedio, porcentajes, desviación). No va más allá de los datos que se tienen.<br><i>Ejemplo:</i> "El consumo promedio de los 50 clientes medidos fue de 290 kWh."</li>
<li><b>Estadística inferencial</b>: a partir de una <b>muestra</b> saca conclusiones sobre toda la <b>población</b>, indicando el margen de error o la confianza.<br><i>Ejemplo:</i> "Con 95 % de confianza, el consumo promedio de todos los clientes de la zona está entre 270 y 310 kWh."</li>
</ul>
<h4>Conceptos básicos</h4>
<table><tr><th>Concepto</th><th>Definición</th><th>Ejemplo</th></tr>
<tr><td><b>Población</b> (o universo)</td><td>Conjunto completo de elementos que tienen la característica que se estudia. Su tamaño se escribe <b>N</b>.</td><td>Todos los transformadores de distribución de Alto Paraná.</td></tr>
<tr><td><b>Muestra</b></td><td>Subconjunto de la población que se observa realmente. Su tamaño se escribe <b>n</b>. Debe ser <b>representativa</b>.</td><td>80 transformadores elegidos al azar.</td></tr>
<tr><td><b>Unidad estadística</b> (individuo, elemento)</td><td>Cada elemento sobre el que se mide algo.</td><td>Un transformador.</td></tr>
<tr><td><b>Variable</b></td><td>Característica que se mide en cada unidad y que puede tomar distintos valores.</td><td>Potencia, marca, años de servicio.</td></tr>
<tr><td><b>Dato</b></td><td>Valor concreto que toma la variable en una unidad.</td><td>"100 kVA".</td></tr>
<tr><td><b>Censo</b></td><td>Estudio de <b>todos</b> los elementos de la población.</td><td>Relevar los 2.000 transformadores.</td></tr>
<tr><td><b>Muestreo</b></td><td>Estudio de una parte de la población (más barato y rápido).</td><td>Relevar 80.</td></tr>
<tr><td><b>Parámetro</b></td><td>Medida que describe a la <b>población</b>. Es un valor fijo, generalmente desconocido.</td><td>Edad media de todos los transformadores, μ.</td></tr>
<tr><td><b>Estadístico</b> (o estimador)</td><td>Medida calculada con los datos de la <b>muestra</b>. Varía de muestra en muestra y sirve para estimar el parámetro.</td><td>Edad media de los 80 de la muestra, x̄.</td></tr>
</table>
<h4>Notación que conviene reconocer</h4>
<table><tr><th>Medida</th><th>Población (parámetro)</th><th>Muestra (estadístico)</th></tr>
<tr><td>Tamaño</td><td>N</td><td>n</td></tr>
<tr><td>Media</td><td>μ (mu)</td><td>x̄ (x barra)</td></tr>
<tr><td>Varianza</td><td>σ² (sigma cuadrado)</td><td>s²</td></tr>
<tr><td>Desviación estándar</td><td>σ</td><td>s</td></tr>
<tr><td>Proporción</td><td>p (o π)</td><td>p̂ (p sombrero)</td></tr>
<tr><td>Correlación</td><td>ρ (rho)</td><td>r</td></tr></table>
<div class="tip"><b>Truco para recordar:</b> <b>P</b>oblación → <b>P</b>arámetro (letras griegas); <b>M</b>uestra → estadístico (letras latinas).</div>
<h4>Etapas de un estudio estadístico</h4>
<ol><li>Planteo del problema y de los objetivos.</li><li>Definición de la población, la muestra y las variables.</li><li>Recolección de datos (encuestas, mediciones, registros).</li><li>Organización: depuración, tablas de frecuencias.</li><li>Presentación: gráficos.</li><li>Análisis: cálculo de medidas.</li><li>Interpretación y conclusiones.</li></ol>`},

{id:"te-02", titulo:"2. Variables y escalas de medición", html:`
<div class="def"><b>Variable estadística</b>: característica de las unidades que puede variar de una a otra.</div>
<h4>Clasificación</h4>
<table><tr><th>Tipo</th><th>Subtipo</th><th>Qué la distingue</th><th>Ejemplos</th></tr>
<tr><td rowspan="2"><b>Cualitativa</b> (categórica): expresa una cualidad, no un número</td><td><b>Nominal</b></td><td>Categorías sin orden.</td><td>Tipo de cliente (residencial, comercial, industrial), marca, sexo, departamento.</td></tr>
<tr><td><b>Ordinal</b></td><td>Categorías con un orden natural.</td><td>Nivel de tensión (baja, media, alta); calificación (reprobado, regular, bueno, distinguido); grado de satisfacción.</td></tr>
<tr><td rowspan="2"><b>Cuantitativa</b> (numérica): se expresa con números</td><td><b>Discreta</b></td><td>Valores aislados, se obtienen <b>contando</b>; entre dos valores hay un número finito de posibilidades.</td><td>Cantidad de fallas por día, número de hijos, clientes atendidos.</td></tr>
<tr><td><b>Continua</b></td><td>Puede tomar cualquier valor en un intervalo; se obtiene <b>midiendo</b>.</td><td>Tensión (V), corriente (A), temperatura, tiempo de reparación, consumo (kWh).</td></tr>
</table>
<div class="tip"><b>Pregunta clave:</b> ¿el valor se cuenta o se mide? Contar → discreta. Medir → continua.<br><b>Ojo con los códigos:</b> un número de cédula o un código postal son números, pero la variable es <b>cualitativa nominal</b>: no tiene sentido sumarlos ni promediarlos.</div>
<h4>Escalas de medición</h4>
<table><tr><th>Escala</th><th>Qué permite</th><th>Ejemplo</th></tr>
<tr><td><b>Nominal</b></td><td>Solo clasificar (=, ≠).</td><td>Color del cable de fase: rojo, blanco, azul.</td></tr>
<tr><td><b>Ordinal</b></td><td>Clasificar y ordenar (&lt;, &gt;), pero las distancias no son iguales.</td><td>Puesto en un concurso: 1.º, 2.º, 3.º.</td></tr>
<tr><td><b>De intervalo</b></td><td>Ordenar y medir diferencias; el cero es <b>arbitrario</b> (no significa ausencia).</td><td>Temperatura en °C: 20 °C no es "el doble de calor" que 10 °C.</td></tr>
<tr><td><b>De razón</b> (o de cociente)</td><td>Todo lo anterior y además cocientes; el cero es <b>absoluto</b>.</td><td>Potencia, corriente, peso, edad, ingreso: 200 kW es el doble de 100 kW.</td></tr></table>
<p>Cada escala admite las operaciones de las anteriores. La escala determina qué medida se puede usar: con datos nominales solo la <b>moda</b>; con ordinales también la <b>mediana</b>; con intervalo y razón también la <b>media</b> y la desviación estándar.</p>
<div class="ej"><b>Ejemplo — clasificá cada variable:</b><br>
a) Marca del interruptor → cualitativa nominal.<br>
b) Número de operaciones del interruptor en un año → cuantitativa discreta (de razón).<br>
c) Tiempo de apertura del interruptor (ms) → cuantitativa continua (de razón).<br>
d) Estado del aceite (bueno, aceptable, malo) → cualitativa ordinal.<br>
e) Temperatura del aceite en °C → cuantitativa continua (de intervalo).</div>`},

{id:"te-03", titulo:"3. Tablas de frecuencias (datos sin agrupar)", html:`
<p>Cuando hay muchos datos, el primer paso es contar cuántas veces aparece cada valor. Eso se ordena en una <b>tabla de distribución de frecuencias</b>.</p>
<h4>Tipos de frecuencia</h4>
<table><tr><th>Símbolo</th><th>Nombre</th><th>Qué es</th><th>Cómo se calcula</th></tr>
<tr><td>f<sub>i</sub></td><td><b>Frecuencia absoluta</b></td><td>Cuántas veces aparece el valor x<sub>i</sub>.</td><td>Contando.</td></tr>
<tr><td>h<sub>i</sub></td><td><b>Frecuencia relativa</b></td><td>Qué fracción del total representa.</td><td>h<sub>i</sub> = f<sub>i</sub> / n</td></tr>
<tr><td>%</td><td><b>Frecuencia porcentual</b></td><td>La relativa en porcentaje.</td><td>h<sub>i</sub> × 100</td></tr>
<tr><td>F<sub>i</sub></td><td><b>Frecuencia absoluta acumulada</b></td><td>Cuántos datos son menores o iguales a x<sub>i</sub>.</td><td>Suma de f desde el primero hasta el actual.</td></tr>
<tr><td>H<sub>i</sub></td><td><b>Frecuencia relativa acumulada</b></td><td>Qué fracción de datos es ≤ x<sub>i</sub>.</td><td>H<sub>i</sub> = F<sub>i</sub> / n</td></tr></table>
<div class="form">Propiedades de control: Σf<sub>i</sub> = n · Σh<sub>i</sub> = 1 (100 %) · la última F<sub>i</sub> = n · la última H<sub>i</sub> = 1</div>
<div class="ej"><b>Ejemplo.</b> Número de fallas por día registradas en un alimentador durante 20 días:<br>
<code>0, 1, 2, 1, 0, 3, 1, 2, 1, 0, 1, 2, 4, 1, 0, 2, 1, 3, 1, 2</code>
<table><tr><th>Fallas x<sub>i</sub></th><th>f<sub>i</sub></th><th>h<sub>i</sub></th><th>%</th><th>F<sub>i</sub></th><th>H<sub>i</sub></th></tr>
<tr><td>0</td><td>4</td><td>0,20</td><td>20 %</td><td>4</td><td>0,20</td></tr>
<tr><td>1</td><td>8</td><td>0,40</td><td>40 %</td><td>12</td><td>0,60</td></tr>
<tr><td>2</td><td>5</td><td>0,25</td><td>25 %</td><td>17</td><td>0,85</td></tr>
<tr><td>3</td><td>2</td><td>0,10</td><td>10 %</td><td>19</td><td>0,95</td></tr>
<tr><td>4</td><td>1</td><td>0,05</td><td>5 %</td><td>20</td><td>1,00</td></tr>
<tr><td><b>Total</b></td><td><b>20</b></td><td><b>1,00</b></td><td><b>100 %</b></td><td></td><td></td></tr></table>
<b>Cómo se lee:</b><br>
• f<sub>2</sub> = 8: en 8 días hubo exactamente 1 falla.<br>
• h<sub>3</sub> = 0,25: el 25 % de los días hubo 2 fallas.<br>
• F<sub>2</sub> = 12: en 12 días hubo 1 falla o menos.<br>
• H<sub>3</sub> = 0,85: el 85 % de los días hubo como máximo 2 fallas; por lo tanto el 15 % tuvo 3 o más (1 − 0,85).</div>
<p>Con variables cualitativas se hace igual (sin las acumuladas si son nominales, porque no tienen orden).</p>`},

{id:"te-04", titulo:"4. Datos agrupados en intervalos de clase", html:`
<p>Cuando la variable es continua o tiene muchos valores distintos, se agrupan los datos en <b>intervalos de clase</b>.</p>
<h4>Vocabulario</h4>
<ul>
<li><b>Rango o recorrido</b> (R): R = valor máximo − valor mínimo.</li>
<li><b>Número de intervalos</b> (k): suele estar entre 5 y 15. La <b>regla de Sturges</b> da una guía: <span class="form-in">k = 1 + 3,322 · log₁₀(n)</span>, redondeado. Otra guía: k ≈ √n.</li>
<li><b>Amplitud o ancho de clase</b> (c): c = R / k, redondeado hacia arriba a un valor cómodo.</li>
<li><b>Límites de clase</b>: inferior (L<sub>i</sub>) y superior (L<sub>s</sub>). Convención habitual: intervalo cerrado a la izquierda y abierto a la derecha, <b>[L<sub>i</sub> ; L<sub>s</sub>)</b>: el límite superior pertenece a la clase siguiente.</li>
<li><b>Marca de clase</b> (x<sub>i</sub>): punto medio del intervalo, x<sub>i</sub> = (L<sub>i</sub> + L<sub>s</sub>)/2. Es el valor que <b>representa</b> a toda la clase en los cálculos.</li>
</ul>
<div class="ej"><b>Ejemplo — armar los intervalos.</b> Se midieron 40 tiempos de reparación (minutos); el mínimo fue 12 y el máximo 71.<br>
1) R = 71 − 12 = <b>59</b>.<br>
2) k = 1 + 3,322 · log(40) = 1 + 3,322 × 1,602 = 6,32 → <b>6 clases</b>.<br>
3) c = 59 / 6 = 9,83 → <b>10</b>.<br>
4) Desde el mínimo: [12;22) [22;32) [32;42) [42;52) [52;62) [62;72). El último incluye al 71. ✔<br>
5) Marcas de clase: 17, 27, 37, 47, 57, 67.</div>
<div class="ej"><b>Ejemplo — tabla agrupada completa.</b> Consumo mensual de 20 clientes:
<table><tr><th>Clase (kWh)</th><th>x<sub>i</sub></th><th>f<sub>i</sub></th><th>h<sub>i</sub></th><th>F<sub>i</sub></th><th>H<sub>i</sub></th></tr>
<tr><td>[100;200)</td><td>150</td><td>4</td><td>0,20</td><td>4</td><td>0,20</td></tr>
<tr><td>[200;300)</td><td>250</td><td>7</td><td>0,35</td><td>11</td><td>0,55</td></tr>
<tr><td>[300;400)</td><td>350</td><td>6</td><td>0,30</td><td>17</td><td>0,85</td></tr>
<tr><td>[400;500)</td><td>450</td><td>3</td><td>0,15</td><td>20</td><td>1,00</td></tr></table>
Esta tabla se usa en los ejemplos de los temas siguientes.</div>
<div class="tip"><b>Ventaja y costo:</b> agrupar facilita ver la forma de la distribución, pero se <b>pierde información</b>: ya no se conoce cada valor, y las medidas calculadas con las marcas de clase son <b>aproximadas</b>.</div>`},

{id:"te-05", titulo:"5. Gráficos estadísticos", html:`
<p>El gráfico correcto depende del <b>tipo de variable</b> y de lo que se quiere mostrar.</p>
<table><tr><th>Gráfico</th><th>Para qué sirve</th><th>Tipo de dato</th></tr>
<tr><td><b>Barras</b> (verticales u horizontales)</td><td>Comparar frecuencias entre categorías. Barras <b>separadas</b>.</td><td>Cualitativa o cuantitativa discreta.</td></tr>
<tr><td><b>Circular</b> (torta, sectores)</td><td>Mostrar la participación de cada parte en un total (100 %). Pocas categorías (hasta 5–6).</td><td>Cualitativa.</td></tr>
<tr><td><b>Histograma</b></td><td>Mostrar la distribución de datos agrupados en intervalos. Barras <b>contiguas</b> (sin espacio), el área es proporcional a la frecuencia.</td><td>Cuantitativa continua.</td></tr>
<tr><td><b>Polígono de frecuencias</b></td><td>Une con segmentos los puntos (marca de clase, frecuencia). Permite comparar dos distribuciones en un mismo gráfico.</td><td>Cuantitativa.</td></tr>
<tr><td><b>Ojiva</b></td><td>Polígono de frecuencias <b>acumuladas</b>; siempre creciente. Sirve para leer mediana y percentiles.</td><td>Cuantitativa.</td></tr>
<tr><td><b>Líneas</b> (serie temporal)</td><td>Evolución de una variable en el tiempo.</td><td>Cuantitativa en el tiempo (demanda mensual).</td></tr>
<tr><td><b>Dispersión</b> (XY, nube de puntos)</td><td>Relación entre dos variables cuantitativas.</td><td>Bivariada (temperatura vs. demanda).</td></tr>
<tr><td><b>Caja y bigotes</b> (boxplot)</td><td>Resume mínimo, Q1, mediana, Q3, máximo y muestra valores atípicos.</td><td>Cuantitativa.</td></tr>
<tr><td><b>Tallo y hojas</b></td><td>Ordena los datos mostrando cada valor (decenas = tallo, unidades = hoja).</td><td>Cuantitativa, pocos datos.</td></tr>
<tr><td><b>Pictograma</b></td><td>Usa dibujos proporcionales a la frecuencia. Divulgativo.</td><td>Cualitativa.</td></tr></table>
<h4>Cálculo del gráfico circular</h4>
<div class="form">Ángulo del sector = h<sub>i</sub> × 360° = (f<sub>i</sub> / n) × 360°</div>
<div class="ej"><b>Ejemplo.</b> De 200 reclamos: 90 por cortes, 60 por facturación, 50 por otros.<br>
Cortes: 90/200 = 0,45 → 0,45 × 360° = <b>162°</b>. Facturación: 0,30 × 360° = <b>108°</b>. Otros: 0,25 × 360° = <b>90°</b>. Suma: 360° ✔</div>
<h4>Diferencia clave: barras vs. histograma</h4>
<p>En el gráfico de barras las barras están <b>separadas</b> porque las categorías son independientes. En el histograma están <b>pegadas</b> porque los intervalos son contiguos (donde termina uno empieza el otro).</p>
<h4>Errores comunes que se suelen preguntar</h4>
<ul><li>Eje vertical que no empieza en cero: exagera las diferencias.</li><li>Torta con demasiadas categorías o porcentajes que no suman 100 %.</li><li>Usar líneas para unir categorías que no tienen orden.</li><li>Gráficos en 3D que deforman las proporciones.</li></ul>`},

{id:"te-06", titulo:"6. Medidas de tendencia central: media, mediana y moda", html:`
<div class="def"><b>Medidas de tendencia central</b>: valores que representan el "centro" o valor típico de un conjunto de datos.</div>
<h4>Media aritmética (promedio)</h4>
<p>Es la suma de todos los datos dividida entre la cantidad de datos. Es el "punto de equilibrio" de los datos.</p>
<div class="form">Población: μ = Σx<sub>i</sub> / N · Muestra: x̄ = Σx<sub>i</sub> / n</div>
<div class="ej"><b>Ejemplo.</b> Horas de interrupción de 10 alimentadores: 4, 8, 6, 5, 3, 8, 9, 5, 8, 4.<br>Σx = 60 → x̄ = 60 / 10 = <b>6 horas</b>.</div>
<p><b>Propiedades:</b></p>
<ul><li>La suma de las desviaciones respecto de la media es cero: Σ(x<sub>i</sub> − x̄) = 0.</li>
<li>Usa todos los datos, por eso es <b>sensible a los valores extremos</b> (atípicos).</li>
<li>Si a todos los datos se les suma una constante k, la media aumenta en k. Si se multiplican por k, la media se multiplica por k.</li>
<li>Solo se puede calcular para variables cuantitativas.</li></ul>
<h4>Media ponderada</h4>
<p>Se usa cuando cada dato tiene distinta importancia (peso w).</p>
<div class="form">x̄<sub>p</sub> = Σ(x<sub>i</sub> · w<sub>i</sub>) / Σw<sub>i</sub></div>
<div class="ej"><b>Ejemplo.</b> En el concurso: currículum 70 % y prueba 30 %. Un postulante saca 80 en currículum y 50 en la prueba (sobre 100).<br>x̄<sub>p</sub> = (80 × 70 + 50 × 30) / (70 + 30) = (5600 + 1500) / 100 = <b>71</b>. (El promedio simple, 65, sería incorrecto.)</div>
<h4>Media con tabla de frecuencias</h4>
<div class="form">x̄ = Σ(x<sub>i</sub> · f<sub>i</sub>) / n — en datos agrupados, x<sub>i</sub> es la marca de clase</div>
<div class="ej"><b>Ejemplo (fallas por día, tema 3).</b> x̄ = (0·4 + 1·8 + 2·5 + 3·2 + 4·1) / 20 = 28 / 20 = <b>1,4 fallas por día</b>.<br>
<b>Ejemplo (consumo agrupado, tema 4).</b> x̄ = (150·4 + 250·7 + 350·6 + 450·3) / 20 = 5800 / 20 = <b>290 kWh</b>.</div>
<h4>Mediana (Me)</h4>
<p>Es el valor que queda <b>en el centro</b> cuando los datos están <b>ordenados</b>: deja el 50 % de los datos por debajo y el 50 % por encima.</p>
<ul><li>Si n es <b>impar</b>: Me = dato en la posición (n + 1)/2.</li>
<li>Si n es <b>par</b>: Me = promedio de los dos datos centrales, posiciones n/2 y n/2 + 1.</li></ul>
<div class="ej"><b>Ejemplo impar.</b> 3, 7, 9, 12, 20 → n = 5, posición 3 → Me = <b>9</b>.<br>
<b>Ejemplo par.</b> 3, 4, 4, 5, 5, 6, 8, 8, 8, 9 (n = 10) → posiciones 5 y 6: (5 + 6)/2 = <b>5,5</b>.<br>
<b>Con tabla de frecuencias</b> (fallas): n = 20, posiciones 10 y 11. Mirando F<sub>i</sub>: hasta x = 0 hay 4 datos, hasta x = 1 hay 12 → los datos 10 y 11 valen 1 → Me = <b>1</b>.</div>
<p><b>Ventaja:</b> no la afectan los valores extremos (es <b>robusta</b>). Se puede usar con variables ordinales.</p>
<h4>Moda (Mo)</h4>
<p>Es el valor que <b>más se repite</b> (el de mayor frecuencia). Es la única medida de centro que sirve para variables <b>nominales</b>.</p>
<ul><li><b>Unimodal</b>: una sola moda. <b>Bimodal</b>: dos. <b>Multimodal</b>: más de dos. <b>Amodal</b>: ningún valor se repite.</li></ul>
<div class="ej"><b>Ejemplos.</b> 4, 8, 6, 5, 3, 8, 9, 5, 8, 4 → Mo = <b>8</b> (3 veces). Fallas por día → Mo = <b>1</b> (f = 8). Tipo de reclamo más frecuente → "cortes".</div>
<h4>Media, mediana y moda en datos agrupados</h4>
<div class="form">Me = L<sub>i</sub> + [(n/2 − F<sub>i−1</sub>) / f<sub>i</sub>] · c<br>Mo = L<sub>i</sub> + [d<sub>1</sub> / (d<sub>1</sub> + d<sub>2</sub>)] · c</div>
<p>L<sub>i</sub>: límite inferior de la clase que contiene a la mediana (o la clase modal); F<sub>i−1</sub>: frecuencia acumulada de la clase anterior; f<sub>i</sub>: frecuencia de esa clase; c: amplitud; d<sub>1</sub> = f<sub>modal</sub> − f<sub>anterior</sub>; d<sub>2</sub> = f<sub>modal</sub> − f<sub>siguiente</sub>.</p>
<div class="ej"><b>Ejemplo (consumo agrupado).</b><br>
<b>Mediana:</b> n/2 = 10. La primera F<sub>i</sub> que llega a 10 es 11 → clase [200;300). L<sub>i</sub> = 200, F<sub>i−1</sub> = 4, f<sub>i</sub> = 7, c = 100.<br>Me = 200 + [(10 − 4)/7] · 100 = 200 + 85,7 = <b>285,7 kWh</b>.<br>
<b>Moda:</b> clase modal [200;300) (f = 7). d<sub>1</sub> = 7 − 4 = 3; d<sub>2</sub> = 7 − 6 = 1.<br>Mo = 200 + [3/(3 + 1)] · 100 = <b>275 kWh</b>.</div>
<h4>Media geométrica y media armónica</h4>
<ul><li><b>Geométrica</b>: G = ⁿ√(x<sub>1</sub> · x<sub>2</sub> · … · x<sub>n</sub>). Se usa para promediar <b>tasas de crecimiento, porcentajes de variación e índices</b>.<br><i>Ejemplo:</i> la demanda creció 10 % y luego 21 % → factores 1,10 y 1,21 → G = √(1,10 × 1,21) = 1,1537 → crecimiento promedio <b>15,4 % anual</b>.</li>
<li><b>Armónica</b>: H = n / Σ(1/x<sub>i</sub>). Se usa para promediar <b>razones</b> (velocidades, rendimientos) sobre una misma cantidad.<br><i>Ejemplo:</i> ida a 60 km/h y vuelta a 40 km/h → H = 2 / (1/60 + 1/40) = <b>48 km/h</b>.</li></ul>
<p>Para datos positivos se cumple siempre: <b>H ≤ G ≤ x̄</b>.</p>
<h4>¿Cuál usar?</h4>
<table><tr><th>Situación</th><th>Medida recomendada</th></tr>
<tr><td>Datos simétricos, sin atípicos</td><td>Media</td></tr>
<tr><td>Datos con valores extremos o muy asimétricos (sueldos, consumos)</td><td>Mediana</td></tr>
<tr><td>Variable nominal o "valor más frecuente"</td><td>Moda</td></tr>
<tr><td>Variable ordinal</td><td>Mediana (o moda)</td></tr>
<tr><td>Tasas de crecimiento</td><td>Media geométrica</td></tr>
<tr><td>Velocidades o razones</td><td>Media armónica</td></tr></table>
<div class="ej"><b>Ejemplo del efecto de un atípico.</b> Sueldos (millones de Gs.): 3, 3, 4, 4, 26. Media = 8; mediana = 4. La mediana representa mejor al grupo: 4 de 5 personas ganan menos que la media.</div>`},

{id:"te-07", titulo:"7. Medidas de posición: cuartiles, deciles y percentiles", html:`
<div class="def"><b>Medidas de posición</b> (cuantiles): valores que dividen los datos <b>ordenados</b> en partes iguales.</div>
<ul><li><b>Cuartiles</b> (Q<sub>1</sub>, Q<sub>2</sub>, Q<sub>3</sub>): dividen en 4 partes de 25 %.</li>
<li><b>Deciles</b> (D<sub>1</sub> … D<sub>9</sub>): en 10 partes de 10 %.</li>
<li><b>Percentiles</b> (P<sub>1</sub> … P<sub>99</sub>): en 100 partes de 1 %.</li></ul>
<div class="form">Equivalencias: Q<sub>1</sub> = P<sub>25</sub> · Q<sub>2</sub> = D<sub>5</sub> = P<sub>50</sub> = <b>Mediana</b> · Q<sub>3</sub> = P<sub>75</sub></div>
<p><b>Interpretación:</b> "P<sub>90</sub> = 420 kWh" significa que el 90 % de los clientes consume 420 kWh o menos y el 10 % consume más.</p>
<h4>Cálculo con datos sin agrupar</h4>
<p>Hay varios métodos que dan resultados levemente distintos. El más usado en los libros:</p>
<div class="form">Posición de Q<sub>k</sub> = k · (n + 1) / 4 · Posición de P<sub>k</sub> = k · (n + 1) / 100</div>
<p>Si la posición no es entera, se interpola entre los dos datos vecinos.</p>
<div class="ej"><b>Ejemplo.</b> Datos ordenados: 2, 4, 5, 7, 8, 10, 12, 13, 15 (n = 9).<br>
Q<sub>1</sub>: posición 1 × 10/4 = 2,5 → entre el 2.º (4) y el 3.º (5) → <b>4,5</b>.<br>
Q<sub>2</sub>: posición 5 → <b>8</b> (la mediana).<br>
Q<sub>3</sub>: posición 7,5 → entre 12 y 13 → <b>12,5</b>.<br>
En planilla, <code>CUARTIL.EXC</code> da este mismo resultado; <code>CUARTIL.INC</code> usa otro método y da 5 y 12.</div>
<h4>Cálculo con datos agrupados</h4>
<div class="form">Q<sub>k</sub> = L<sub>i</sub> + [(k·n/4 − F<sub>i−1</sub>) / f<sub>i</sub>] · c · P<sub>k</sub> = L<sub>i</sub> + [(k·n/100 − F<sub>i−1</sub>) / f<sub>i</sub>] · c</div>
<div class="ej"><b>Ejemplo (consumo agrupado).</b> Q<sub>3</sub>: 3·20/4 = 15 → la primera F<sub>i</sub> ≥ 15 es 17 → clase [300;400), F<sub>i−1</sub> = 11, f<sub>i</sub> = 6.<br>Q<sub>3</sub> = 300 + [(15 − 11)/6] · 100 = <b>366,7 kWh</b>. El 75 % de los clientes consume como máximo 366,7 kWh.</div>
<h4>Rango intercuartílico y diagrama de caja</h4>
<div class="form">RIC = Q<sub>3</sub> − Q<sub>1</sub> (contiene el 50 % central de los datos)</div>
<p><b>Resumen de cinco números:</b> mínimo, Q<sub>1</sub>, mediana, Q<sub>3</sub>, máximo. Con él se dibuja el <b>diagrama de caja y bigotes</b>: la caja va de Q<sub>1</sub> a Q<sub>3</sub>, una línea marca la mediana y los bigotes llegan hasta los datos extremos que no son atípicos.</p>
<p><b>Valores atípicos (outliers):</b> datos fuera de las vallas</p>
<div class="form">Valla inferior = Q<sub>1</sub> − 1,5·RIC · Valla superior = Q<sub>3</sub> + 1,5·RIC</div>
<div class="ej"><b>Ejemplo.</b> Con Q<sub>1</sub> = 4,5 y Q<sub>3</sub> = 12,5: RIC = 8. Vallas: 4,5 − 12 = −7,5 y 12,5 + 12 = 24,5. Ningún dato (2 a 15) queda afuera → no hay atípicos. Si hubiera un dato de 30, sería atípico.</div>
<p>Si la mediana está más cerca de Q<sub>1</sub> que de Q<sub>3</sub>, la distribución tiene asimetría positiva (cola a la derecha).</p>`},

{id:"te-08", titulo:"8. Medidas de dispersión: rango, varianza, desviación estándar y coeficiente de variación", html:`
<div class="def"><b>Medidas de dispersión</b> (de variabilidad): indican cuánto se <b>alejan</b> los datos entre sí o respecto del centro. Complementan a la media: dos conjuntos pueden tener la misma media y ser muy distintos.</div>
<div class="ej"><b>Motivación.</b> A: 5, 5, 5, 5, 5 · B: 1, 3, 5, 7, 9. Ambos tienen media 5, pero en A no hay variación y en B los datos están muy dispersos.</div>
<h4>Rango (recorrido)</h4>
<div class="form">R = máximo − mínimo</div>
<p>Es fácil de calcular, pero solo usa dos datos y lo afecta mucho un atípico. En B: R = 9 − 1 = <b>8</b>.</p>
<h4>Desviación media</h4>
<div class="form">DM = Σ|x<sub>i</sub> − x̄| / n</div>
<p>Promedio de las distancias (en valor absoluto) a la media. En B: (4 + 2 + 0 + 2 + 4)/5 = <b>2,4</b>.</p>
<h4>Varianza</h4>
<p>Promedio de los <b>cuadrados</b> de las desviaciones respecto de la media. Se elevan al cuadrado para que los desvíos positivos y negativos no se anulen.</p>
<div class="form">Poblacional: σ² = Σ(x<sub>i</sub> − μ)² / N · Muestral: s² = Σ(x<sub>i</sub> − x̄)² / (n − 1)</div>
<p><b>¿Por qué n − 1?</b> Al usar la media de la propia muestra, la suma de cuadrados sale algo más chica de lo que sería con la media real; dividir entre n − 1 (los <b>grados de libertad</b>) corrige ese sesgo. Regla práctica: si los datos son <b>toda la población</b>, dividí entre N; si son <b>una muestra</b>, entre n − 1.</p>
<p><b>Fórmula abreviada</b> (más rápida a mano):</p>
<div class="form">σ² = (Σx<sub>i</sub>² / N) − μ²</div>
<div class="ej"><b>Ejemplo con B (1, 3, 5, 7, 9), media 5.</b><br>
Desvíos: −4, −2, 0, 2, 4 → cuadrados: 16, 4, 0, 4, 16 → suma = 40.<br>
σ² = 40/5 = <b>8</b> · s² = 40/4 = <b>10</b>.<br>
Con la abreviada: Σx² = 1 + 9 + 25 + 49 + 81 = 165 → 165/5 − 5² = 33 − 25 = <b>8</b> ✔</div>
<p>La varianza está en <b>unidades al cuadrado</b> (V², kWh²), por eso es difícil de interpretar directamente.</p>
<h4>Desviación estándar (o típica)</h4>
<div class="form">σ = √σ² · s = √s²</div>
<p>Es la raíz de la varianza: vuelve a las <b>mismas unidades que los datos</b>. Indica cuánto se aleja, en promedio, un dato típico de la media. En B: σ = √8 = <b>2,83</b>; s = √10 = <b>3,16</b>.</p>
<div class="ej"><b>Ejemplo con tabla de frecuencias</b> (fallas por día, media 1,4):<br>σ² = Σf<sub>i</sub>(x<sub>i</sub> − x̄)²/n = [4(1,96) + 8(0,16) + 5(0,36) + 2(2,56) + 1(6,76)]/20 = 22,8/20 = <b>1,14</b> → σ = <b>1,07 fallas</b>.<br>
Con la abreviada: Σf·x² = 0 + 8 + 20 + 18 + 16 = 62 → 62/20 − 1,4² = 3,1 − 1,96 = 1,14 ✔</div>
<h4>Coeficiente de variación</h4>
<div class="form">CV = (s / x̄) × 100 %</div>
<p>Es la dispersión <b>relativa</b> a la media. No tiene unidades, así que permite <b>comparar la variabilidad de conjuntos con medias o unidades distintas</b>. Guía orientativa: CV &lt; 15 % datos homogéneos; 15–30 % dispersión moderada; &gt; 30 % datos heterogéneos (la media representa poco).</p>
<div class="ej"><b>Ejemplo.</b> Subestación X: demanda media 20 MW, s = 2 MW → CV = 10 %. Subestación Y: media 5 MW, s = 1 MW → CV = 20 %. Aunque X tiene mayor desviación absoluta, <b>Y es relativamente más variable</b>.</div>
<h4>Propiedades</h4>
<ul><li>Todas las medidas de dispersión son ≥ 0. Son 0 solo si todos los datos son iguales.</li>
<li>Sumar una constante a todos los datos <b>no cambia</b> la dispersión.</li>
<li>Multiplicar los datos por k multiplica s por |k| y s² por k².</li></ul>
<h4>Puntuación z (valor tipificado)</h4>
<div class="form">z = (x − x̄) / s</div>
<p>Indica a cuántas desviaciones estándar está un dato de la media (positivo: arriba; negativo: abajo). Sirve para comparar datos de distribuciones distintas.</p>
<div class="ej"><b>Ejemplo.</b> Ana sacó 80 en un examen con media 70 y s = 5 → z = 2. Luis sacó 85 en otro examen con media 75 y s = 10 → z = 1. Relativamente, <b>a Ana le fue mejor</b>.</div>
<h4>Teorema de Chebyshev</h4>
<p>Para <b>cualquier</b> distribución, al menos 1 − 1/k² de los datos está a menos de k desviaciones estándar de la media: al menos 75 % en x̄ ± 2s y al menos 88,9 % en x̄ ± 3s. (Si la distribución es normal se aplica la regla 68–95–99,7, que es más precisa: ver tema 13.)</p>`},

{id:"te-09", titulo:"9. Forma de la distribución: asimetría y curtosis", html:`
<h4>Asimetría (sesgo)</h4>
<p>Indica si los datos se reparten igual a ambos lados del centro.</p>
<table><tr><th>Tipo</th><th>Forma</th><th>Relación entre medidas</th><th>Ejemplo</th></tr>
<tr><td><b>Simétrica</b></td><td>Las dos mitades son espejo.</td><td>Media = Mediana = Moda</td><td>Estaturas, errores de medición.</td></tr>
<tr><td><b>Asimetría positiva</b> (a la derecha)</td><td>Cola larga hacia los valores altos.</td><td>Moda &lt; Mediana &lt; Media</td><td>Sueldos, consumos eléctricos, tiempos de reparación.</td></tr>
<tr><td><b>Asimetría negativa</b> (a la izquierda)</td><td>Cola larga hacia los valores bajos.</td><td>Media &lt; Mediana &lt; Moda</td><td>Notas de un examen fácil, vida útil de equipos que casi nunca fallan temprano.</td></tr></table>
<div class="tip"><b>Regla para recordar:</b> la media "se va hacia la cola", porque la arrastran los valores extremos.</div>
<div class="form">Coeficientes de Pearson: A<sub>s</sub> = (x̄ − Mo) / s · A<sub>s</sub> = 3(x̄ − Me) / s</div>
<p>A<sub>s</sub> = 0: simétrica; A<sub>s</sub> &gt; 0: asimetría positiva; A<sub>s</sub> &lt; 0: negativa.</p>
<div class="ej"><b>Ejemplo (consumo agrupado).</b> x̄ = 290; Me = 285,7; Mo = 275. Desviación estándar: Σf(x − x̄)² = 4(140²) + 7(40²) + 6(60²) + 3(160²) = 78.400 + 11.200 + 21.600 + 76.800 = 188.000 → σ² = 9.400 → σ = 96,95.<br>A<sub>s</sub> = 3(290 − 285,7)/96,95 = <b>0,13</b> → asimetría positiva leve (Mo &lt; Me &lt; x̄ ✔).</div>
<h4>Curtosis (apuntamiento)</h4>
<p>Indica qué tan concentrados están los datos alrededor del centro comparados con una distribución normal.</p>
<ul><li><b>Leptocúrtica</b>: más puntiaguda, datos muy concentrados en el centro y colas pesadas (curtosis en exceso &gt; 0).</li>
<li><b>Mesocúrtica</b>: como la normal (exceso = 0).</li>
<li><b>Platicúrtica</b>: más achatada, datos repartidos (exceso &lt; 0).</li></ul>
<p>En planilla: <code>COEFICIENTE.ASIMETRIA</code> y <code>CURTOSIS</code> (esta última devuelve el exceso respecto de la normal).</p>`},

{id:"te-10", titulo:"10. Probabilidad: conceptos y reglas", html:`
<h4>Conceptos</h4>
<ul><li><b>Experimento aleatorio</b>: aquel cuyo resultado no se puede predecir con certeza aunque se repita en las mismas condiciones (lanzar un dado, si un equipo falla en el mes). Lo contrario es un experimento <b>determinista</b>.</li>
<li><b>Espacio muestral</b> (S o Ω): conjunto de <b>todos</b> los resultados posibles. Dado: S = {1, 2, 3, 4, 5, 6}.</li>
<li><b>Suceso o evento</b>: cualquier subconjunto del espacio muestral. "Sale par" = {2, 4, 6}.
<ul><li><b>Elemental</b>: un solo resultado. <b>Compuesto</b>: varios.</li>
<li><b>Seguro</b>: siempre ocurre (S), probabilidad 1. <b>Imposible</b>: nunca ocurre (∅), probabilidad 0.</li>
<li><b>Complementario</b> (A' o Ā): ocurre cuando no ocurre A.</li></ul></li>
<li><b>Unión</b> A ∪ B: ocurre A <b>o</b> B (o ambos). <b>Intersección</b> A ∩ B: ocurren A <b>y</b> B a la vez.</li>
<li><b>Mutuamente excluyentes</b> (incompatibles): no pueden ocurrir juntos, A ∩ B = ∅. "Sale 2" y "sale 5".</li>
<li><b>Independientes</b>: que ocurra uno no cambia la probabilidad del otro. Dos lanzamientos de moneda.</li></ul>
<div class="tip"><b>No confundir:</b> excluyentes ≠ independientes. Si A y B son excluyentes (y posibles), son <b>dependientes</b>: si ocurre A, ya se sabe que B no ocurre.</div>
<h4>Tres enfoques de la probabilidad</h4>
<ul><li><b>Clásico (Laplace)</b>: con resultados igualmente probables, P(A) = casos favorables / casos posibles.</li>
<li><b>Frecuencial (empírico)</b>: P(A) ≈ veces que ocurrió A / veces que se repitió el experimento. Por la <b>ley de los grandes números</b>, al aumentar las repeticiones la frecuencia relativa se acerca a la probabilidad real. Ej.: si un interruptor falló 3 veces en 1.000 operaciones, P(falla) ≈ 0,003.</li>
<li><b>Subjetivo</b>: grado de creencia de un experto cuando no hay datos.</li></ul>
<h4>Axiomas y reglas</h4>
<div class="form">0 ≤ P(A) ≤ 1 · P(S) = 1 · P(∅) = 0<br>
Complemento: P(A') = 1 − P(A)<br>
Suma (regla general): P(A ∪ B) = P(A) + P(B) − P(A ∩ B)<br>
Suma, si son excluyentes: P(A ∪ B) = P(A) + P(B)<br>
Condicional: P(A | B) = P(A ∩ B) / P(B) — "probabilidad de A sabiendo que ocurrió B"<br>
Multiplicación (general): P(A ∩ B) = P(B) · P(A | B)<br>
Multiplicación, si son independientes: P(A ∩ B) = P(A) · P(B)</div>
<div class="ej"><b>Ejemplo con tabla de contingencia.</b> Se clasificaron 200 fallas:
<table><tr><th></th><th>Transitoria (T)</th><th>Permanente</th><th>Total</th></tr>
<tr><td>Zona urbana</td><td>90</td><td>30</td><td>120</td></tr>
<tr><td>Zona rural (R)</td><td>50</td><td>30</td><td>80</td></tr>
<tr><td>Total</td><td>140</td><td>60</td><td>200</td></tr></table>
P(T) = 140/200 = <b>0,70</b> · P(R) = 80/200 = <b>0,40</b> · P(T ∩ R) = 50/200 = <b>0,25</b><br>
P(T ∪ R) = 0,70 + 0,40 − 0,25 = <b>0,85</b><br>
P(T | R) = 50/80 = <b>0,625</b>: si la falla es rural, la probabilidad de que sea transitoria es 62,5 %.<br>
¿Independientes? P(T)·P(R) = 0,70 × 0,40 = 0,28 ≠ 0,25 → <b>no son independientes</b>.</div>
<div class="ej"><b>Ejemplo "al menos uno" (truco del complemento).</b> Un equipo falla en un año con probabilidad 0,1. Con 3 equipos independientes, P(al menos uno falla) = 1 − P(ninguno falla) = 1 − 0,9³ = 1 − 0,729 = <b>0,271</b>.</div>
<h4>Probabilidad total y teorema de Bayes</h4>
<p>Si los sucesos B<sub>1</sub>, B<sub>2</sub>, … forman una partición (no se superponen y cubren todo S):</p>
<div class="form">P(A) = Σ P(B<sub>i</sub>) · P(A | B<sub>i</sub>) · Bayes: P(B<sub>i</sub> | A) = P(B<sub>i</sub>) · P(A | B<sub>i</sub>) / P(A)</div>
<div class="ej"><b>Ejemplo.</b> El proveedor A entrega el 60 % de los medidores con 2 % defectuosos; el B el 40 % con 5 % defectuosos.<br>
P(defectuoso) = 0,6 × 0,02 + 0,4 × 0,05 = 0,012 + 0,020 = <b>0,032</b>.<br>
Si un medidor salió defectuoso, ¿probabilidad de que sea de B? P(B | D) = 0,020 / 0,032 = <b>0,625</b>.</div>`},

{id:"te-11", titulo:"11. Técnicas de conteo: permutaciones, variaciones y combinaciones", html:`
<p>Sirven para contar casos posibles y favorables sin tener que listarlos.</p>
<h4>Principio multiplicativo</h4>
<p>Si una tarea se hace en etapas, con m formas la primera y n la segunda, en total hay <b>m × n</b> formas.</p>
<div class="ej"><b>Ejemplo.</b> Una contraseña de 4 dígitos (0–9, se pueden repetir): 10 × 10 × 10 × 10 = <b>10.000</b>.<br>Un menú con 3 entradas, 4 platos y 2 postres: 3 × 4 × 2 = <b>24</b> menús.</div>
<h4>Factorial</h4>
<div class="form">n! = n × (n − 1) × … × 2 × 1 · 0! = 1 · 1! = 1</div>
<p>3! = 6 · 4! = 24 · 5! = 120 · 6! = 720 · 10! = 3.628.800.</p>
<h4>Las tres fórmulas</h4>
<table><tr><th>Técnica</th><th>¿Importa el orden?</th><th>¿Se usan todos?</th><th>Fórmula</th></tr>
<tr><td><b>Permutación</b></td><td>Sí</td><td>Sí (n de n)</td><td>P<sub>n</sub> = n!</td></tr>
<tr><td><b>Variación</b> (permutación de n en r)</td><td>Sí</td><td>No (r de n)</td><td>V(n, r) = n! / (n − r)!</td></tr>
<tr><td><b>Combinación</b></td><td>No</td><td>No (r de n)</td><td>C(n, r) = n! / [r! (n − r)!]</td></tr>
<tr><td>Permutación con repetición</td><td>Sí</td><td>Sí, con elementos repetidos</td><td>n! / (a! · b! · …)</td></tr>
<tr><td>Variación con repetición</td><td>Sí</td><td>Se pueden repetir</td><td>n<sup>r</sup></td></tr></table>
<div class="tip"><b>Pregunta clave:</b> si intercambio dos elementos, ¿obtengo un resultado distinto? Sí → importa el orden (permutación o variación). No → combinación (grupos, comisiones, manos de cartas).</div>
<div class="ej"><b>Ejemplos.</b><br>
• ¿De cuántas formas se ubican 5 personas en una fila? P<sub>5</sub> = 5! = <b>120</b>.<br>
• De 10 postulantes se eligen presidente, secretario y tesorero: V(10, 3) = 10 × 9 × 8 = <b>720</b>.<br>
• De 10 postulantes se elige una comisión de 3: C(10, 3) = 720 / 3! = <b>120</b>.<br>
• Anagramas de ITAIPU (6 letras, la I se repite 2 veces): 6!/2! = 720/2 = <b>360</b>.<br>
• Probabilidad de acertar la comisión de 3 entre 10 al azar: 1/120.</div>
<p>Relación útil: C(n, r) = V(n, r) / r!. Y C(n, r) = C(n, n − r): elegir 3 de 10 equivale a dejar afuera 7.</p>
<p>En planilla: <code>FACT(n)</code>, <code>PERMUTACIONES(n;r)</code>, <code>COMBINAT(n;r)</code>.</p>`},

{id:"te-12", titulo:"12. Variable aleatoria y distribuciones discretas: binomial y Poisson", html:`
<div class="def"><b>Variable aleatoria</b> (X): asigna un número a cada resultado de un experimento aleatorio. Es <b>discreta</b> si toma valores aislados (cantidad de fallas) y <b>continua</b> si toma cualquier valor de un intervalo (tensión medida).</div>
<p>La <b>función de probabilidad</b> de una variable discreta da P(X = x) para cada valor; las probabilidades suman 1.</p>
<div class="form">Esperanza (media): E(X) = μ = Σ x · P(x) · Varianza: Var(X) = Σ x² · P(x) − μ²</div>
<div class="ej"><b>Ejemplo.</b> X = interrupciones por semana: P(0) = 0,5; P(1) = 0,3; P(2) = 0,2.<br>
E(X) = 0(0,5) + 1(0,3) + 2(0,2) = <b>0,7</b> interrupciones por semana (en promedio a largo plazo).<br>
E(X²) = 0 + 0,3 + 0,8 = 1,1 → Var(X) = 1,1 − 0,49 = <b>0,61</b> → σ = 0,78.</div>
<h4>Distribución binomial</h4>
<p>Cuenta el número de <b>éxitos</b> en <b>n ensayos</b> cuando:</p>
<ul><li>cada ensayo tiene solo dos resultados (éxito / fracaso);</li><li>la probabilidad de éxito <b>p</b> es la misma en todos;</li><li>los ensayos son <b>independientes</b>;</li><li>n es fijo.</li></ul>
<div class="form">P(X = k) = C(n, k) · p<sup>k</sup> · (1 − p)<sup>n − k</sup> · Media = n·p · Varianza = n·p·(1 − p)</div>
<div class="ej"><b>Ejemplo.</b> El 10 % de los aisladores de un lote tiene fisuras. Se revisan 4 al azar.<br>
P(ninguno fisurado) = C(4,0) · 0,1⁰ · 0,9⁴ = <b>0,6561</b>.<br>
P(exactamente 1) = 4 · 0,1 · 0,9³ = 4 × 0,1 × 0,729 = <b>0,2916</b>.<br>
P(al menos 1) = 1 − 0,6561 = <b>0,3439</b>.<br>
Se esperan n·p = 4 × 0,1 = <b>0,4</b> aisladores fisurados.</div>
<h4>Distribución de Poisson</h4>
<p>Cuenta el número de veces que ocurre un evento <b>en un intervalo</b> (de tiempo, longitud, área) cuando los eventos ocurren al azar, de forma independiente y con una tasa promedio constante <b>λ</b> (lambda). Ejemplos: fallas por mes en una línea, llamadas por hora al centro de atención, defectos por km de cable.</p>
<div class="form">P(X = k) = e<sup>−λ</sup> · λ<sup>k</sup> / k! · Media = Varianza = λ · (e ≈ 2,71828)</div>
<div class="ej"><b>Ejemplo.</b> Una línea tiene en promedio λ = 2 fallas por mes.<br>
P(0 fallas) = e<sup>−2</sup> = <b>0,1353</b> · P(1) = 2e<sup>−2</sup> = <b>0,2707</b> · P(2) = 4e<sup>−2</sup>/2 = <b>0,2707</b>.<br>
P(3 o más) = 1 − (0,1353 + 0,2707 + 0,2707) = <b>0,3233</b>.</div>
<p>En planilla: <code>DISTR.BINOM.N(k;n;p;FALSO)</code> y <code>POISSON.DIST(k;λ;FALSO)</code> (con VERDADERO dan la probabilidad acumulada P(X ≤ k)).</p>`},

{id:"te-13", titulo:"13. Distribución normal", html:`
<div class="def"><b>Distribución normal</b> (de Gauss): distribución continua con forma de <b>campana</b>, la más importante de la estadística. Muchas variables naturales y de medición se comportan así.</div>
<h4>Características</h4>
<ul><li>Queda definida por dos parámetros: la media <b>μ</b> (centro) y la desviación estándar <b>σ</b> (ancho). Se escribe X ~ N(μ; σ).</li>
<li>Es <b>simétrica</b> respecto de μ: media = mediana = moda.</li>
<li>El área total bajo la curva es 1 (100 %); a cada lado de μ hay 0,5.</li>
<li>Las colas se acercan al eje pero nunca lo tocan.</li>
<li>Es una variable continua: la probabilidad es un <b>área</b> bajo la curva, y P(X = un valor exacto) = 0.</li></ul>
<h4>Regla empírica (68 – 95 – 99,7)</h4>
<table><tr><th>Intervalo</th><th>Porcentaje de datos</th></tr>
<tr><td>μ ± 1σ</td><td>≈ 68,3 %</td></tr><tr><td>μ ± 2σ</td><td>≈ 95,4 %</td></tr><tr><td>μ ± 3σ</td><td>≈ 99,7 %</td></tr></table>
<h4>Normal estándar y tipificación</h4>
<p>Cualquier normal se transforma en la <b>normal estándar Z ~ N(0; 1)</b> con:</p>
<div class="form">z = (x − μ) / σ</div>
<p>Luego se busca el área en la tabla de Z. Valores que conviene memorizar:</p>
<table><tr><th>z</th><th>P(Z ≤ z)</th><th>Uso</th></tr>
<tr><td>1,00</td><td>0,8413</td><td></td></tr>
<tr><td>1,645</td><td>0,9500</td><td>90 % central (5 % en cada cola)</td></tr>
<tr><td>1,96</td><td>0,9750</td><td>95 % central</td></tr>
<tr><td>2,00</td><td>0,9772</td><td></td></tr>
<tr><td>2,576</td><td>0,9950</td><td>99 % central</td></tr>
<tr><td>3,00</td><td>0,9987</td><td></td></tr></table>
<p>Reglas para usar la tabla: P(Z &gt; z) = 1 − P(Z ≤ z) · P(Z ≤ −z) = 1 − P(Z ≤ z) · P(a &lt; Z &lt; b) = P(Z ≤ b) − P(Z ≤ a).</p>
<div class="ej"><b>Ejemplo.</b> La tensión en un punto de la red es normal con μ = 220 V y σ = 5 V.<br>
a) P(X ≤ 228): z = (228 − 220)/5 = 1,6 → tabla: <b>0,9452</b>.<br>
b) P(X &gt; 228) = 1 − 0,9452 = <b>0,0548</b> (5,5 % del tiempo).<br>
c) P(210 ≤ X ≤ 230): z de −2 a +2 → <b>≈ 95,4 %</b>.<br>
d) ¿Qué tensión es superada solo el 5 % del tiempo? z = 1,645 → x = μ + z·σ = 220 + 1,645 × 5 = <b>228,2 V</b>.</div>
<h4>Teorema central del límite</h4>
<p>Si se toman muestras de tamaño n suficientemente grande (en la práctica n ≥ 30), la <b>media muestral x̄</b> tiene distribución aproximadamente normal, con media μ y desviación estándar σ/√n (el <b>error estándar</b>), <b>aunque la población no sea normal</b>. Es la base de los intervalos de confianza.</p>
<p>En planilla: <code>DISTR.NORM.N(x;μ;σ;VERDADERO)</code> da P(X ≤ x); <code>INV.NORM(p;μ;σ)</code> da el valor x para una probabilidad; <code>NORMALIZACION(x;μ;σ)</code> da z.</p>`},

{id:"te-14", titulo:"14. Muestreo y estimación (intervalos de confianza)", html:`
<h4>Tipos de muestreo</h4>
<table><tr><th>Tipo</th><th>Cómo se hace</th><th>Ejemplo</th></tr>
<tr><td colspan="3"><b>Probabilístico</b>: cada elemento tiene una probabilidad conocida de ser elegido. Permite calcular el error.</td></tr>
<tr><td>Aleatorio simple</td><td>Todos tienen la misma probabilidad (sorteo).</td><td>Sortear 100 números de cuenta entre todos los clientes.</td></tr>
<tr><td>Sistemático</td><td>Se elige uno cada k = N/n elementos, empezando al azar.</td><td>N = 5.000, n = 100 → k = 50: el 7.º, 57.º, 107.º…</td></tr>
<tr><td>Estratificado</td><td>Se divide la población en grupos homogéneos (estratos) y se sortea dentro de cada uno, normalmente en proporción a su tamaño.</td><td>Residenciales, comerciales e industriales por separado.</td></tr>
<tr><td>Por conglomerados</td><td>Se sortean grupos completos (heterogéneos por dentro) y se estudian todos sus elementos.</td><td>Sortear 5 barrios y encuestar a todos sus clientes.</td></tr>
<tr><td colspan="3"><b>No probabilístico</b>: por conveniencia, por cuotas, intencional (de juicio), bola de nieve. Más barato pero no permite medir el error y puede tener sesgo.</td></tr></table>
<h4>Errores</h4>
<ul><li><b>Error muestral</b>: diferencia natural entre el estadístico y el parámetro, porque se mira solo una parte. Disminuye al aumentar n.</li>
<li><b>Error no muestral (sesgo)</b>: errores de medición, de registro, preguntas mal hechas, muestra no representativa. No disminuye con más datos.</li></ul>
<h4>Estimación</h4>
<ul><li><b>Puntual</b>: un solo número (x̄ = 150 kWh estima μ).</li>
<li><b>Por intervalo</b>: un rango con un <b>nivel de confianza</b> (90 %, 95 %, 99 %).</li></ul>
<div class="form">Error estándar de la media: EE = s / √n<br>
IC para la media (n ≥ 30): x̄ ± z · s/√n<br>
IC para una proporción: p̂ ± z · √[p̂(1 − p̂)/n]<br>
z: 1,645 (90 %) · 1,96 (95 %) · 2,576 (99 %)</div>
<p>Con muestras chicas (n &lt; 30) y σ desconocida se usa la distribución <b>t de Student</b> con n − 1 grados de libertad en lugar de z.</p>
<div class="ej"><b>Ejemplo media.</b> 36 clientes: x̄ = 150 kWh, s = 12 kWh. EE = 12/6 = 2. IC 95 % = 150 ± 1,96 × 2 = 150 ± 3,92 → <b>[146,1 ; 153,9] kWh</b>.<br>
<b>Ejemplo proporción.</b> De 400 clientes encuestados, 320 están satisfechos: p̂ = 0,80. EE = √(0,8 × 0,2/400) = 0,02. IC 95 % = 0,80 ± 0,039 → <b>[76,1 % ; 83,9 %]</b>.</div>
<p><b>Interpretación correcta:</b> si se repitiera el muestreo muchas veces, el 95 % de los intervalos así construidos contendría al verdadero parámetro.</p>
<p><b>Qué hace más angosto el intervalo:</b> mayor n, menor dispersión, menor nivel de confianza.</p>
<h4>Tamaño de muestra</h4>
<div class="form">Para una proporción: n = z² · p(1 − p) / e² · Para una media: n = (z · σ / e)²</div>
<div class="ej"><b>Ejemplo.</b> Encuesta con 95 % de confianza y error máximo e = 5 %, sin dato previo (p = 0,5, el caso más desfavorable): n = 1,96² × 0,25 / 0,05² = 384,2 → <b>385 personas</b> (siempre se redondea hacia arriba).</div>
<h4>Prueba de hipótesis (idea general)</h4>
<p>Se plantea una <b>hipótesis nula H<sub>0</sub></b> (no hay efecto, "μ = 220 V") y una <b>alternativa H<sub>1</sub></b>. Con los datos se calcula un estadístico y su <b>valor p</b>. Si el valor p es menor que el <b>nivel de significancia α</b> (habitualmente 0,05), se rechaza H<sub>0</sub>. Error tipo I: rechazar H<sub>0</sub> siendo verdadera (probabilidad α). Error tipo II: no rechazarla siendo falsa.</p>`},

{id:"te-15", titulo:"15. Correlación y regresión lineal", html:`
<p>Estudian la relación entre <b>dos variables cuantitativas</b> (datos bivariados): X (independiente o explicativa) e Y (dependiente o respuesta).</p>
<h4>Diagrama de dispersión</h4>
<p>Cada par (x, y) es un punto. Permite ver si hay relación, si es directa (los puntos suben) o inversa (bajan), si es lineal o curva, y si hay atípicos.</p>
<h4>Covarianza</h4>
<div class="form">S<sub>xy</sub> = Σ(x<sub>i</sub> − x̄)(y<sub>i</sub> − ȳ) / n  (o / (n − 1) para muestra)</div>
<p>Positiva: relación directa; negativa: inversa; cerca de 0: sin relación lineal. Su valor depende de las unidades, por eso se prefiere el coeficiente de correlación.</p>
<h4>Coeficiente de correlación de Pearson (r)</h4>
<div class="form">r = S<sub>xy</sub> / (S<sub>x</sub> · S<sub>y</sub>)  →  −1 ≤ r ≤ +1</div>
<table><tr><th>Valor de r</th><th>Interpretación</th></tr>
<tr><td>r = +1</td><td>Relación lineal directa perfecta.</td></tr>
<tr><td>0,8 a 1</td><td>Fuerte directa.</td></tr>
<tr><td>0,5 a 0,8</td><td>Moderada.</td></tr>
<tr><td>0 a 0,5</td><td>Débil.</td></tr>
<tr><td>r = 0</td><td>Sin relación <b>lineal</b> (puede haber una relación curva).</td></tr>
<tr><td>Negativos</td><td>Igual, pero inversa (una sube y la otra baja).</td></tr></table>
<p><b>Coeficiente de determinación R² = r²</b>: porcentaje de la variación de Y que explica la recta. r = 0,9 → R² = 0,81: la recta explica el 81 % de la variación.</p>
<div class="tip"><b>Correlación no implica causalidad.</b> Dos variables pueden moverse juntas por una tercera variable (el calor aumenta a la vez la venta de helados y la demanda eléctrica) o por coincidencia.</div>
<h4>Recta de regresión (mínimos cuadrados)</h4>
<div class="form">ŷ = a + b·x · b = S<sub>xy</sub> / S<sub>x</sub>² = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² · a = ȳ − b·x̄</div>
<p>Es la recta que hace mínima la suma de los cuadrados de los errores (residuos y − ŷ). La <b>pendiente b</b> indica cuánto cambia Y, en promedio, por cada unidad que aumenta X. La <b>ordenada a</b> es el valor estimado de Y cuando X = 0. La recta siempre pasa por el punto (x̄, ȳ).</p>
<div class="ej"><b>Ejemplo.</b> Pares (x; y): (1;2), (2;4), (3;5), (4;4), (5;5).<br>
x̄ = 3; ȳ = 4. Desvíos de x: −2, −1, 0, 1, 2. Desvíos de y: −2, 0, 1, 0, 1.<br>
Σ(x − x̄)(y − ȳ) = 4 + 0 + 0 + 0 + 2 = <b>6</b> · Σ(x − x̄)² = <b>10</b> · Σ(y − ȳ)² = <b>6</b>.<br>
b = 6/10 = <b>0,6</b>; a = 4 − 0,6 × 3 = <b>2,2</b> → <b>ŷ = 2,2 + 0,6x</b>.<br>
r = 6/√(10 × 6) = <b>0,775</b> (directa, moderada-fuerte); R² = 0,60.<br>
Predicción para x = 6: ŷ = 2,2 + 3,6 = <b>5,8</b>.</div>
<p><b>Cuidado con extrapolar:</b> la recta solo es confiable dentro del rango de x observado.</p>
<p>En planilla: <code>COEF.DE.CORREL</code>, <code>PENDIENTE</code>, <code>INTERSECCION.EJE</code>, <code>COEFICIENTE.R2</code>, <code>PRONOSTICO.LINEAL</code>; o en un gráfico de dispersión, "agregar línea de tendencia" con ecuación y R².</p>`},

{id:"te-16", titulo:"16. Porcentajes, tasas de variación y números índice", html:`
<p>Son las herramientas más usadas en los informes de una empresa eléctrica (demanda, pérdidas, ventas) y aparecen seguido en las pruebas.</p>
<h4>Porcentaje y proporción</h4>
<div class="form">Porcentaje = (parte / total) × 100 · Parte = total × porcentaje / 100</div>
<div class="ej"><b>Ejemplo.</b> Se compraron 1.200 GWh y se facturaron 900 GWh. Pérdidas = 300 GWh → 300/1.200 × 100 = <b>25 %</b>.</div>
<h4>Variación porcentual</h4>
<div class="form">Variación % = (valor final − valor inicial) / valor inicial × 100</div>
<div class="ej"><b>Ejemplo.</b> La demanda máxima pasó de 3.200 a 3.520 MW: (3.520 − 3.200)/3.200 = <b>+10 %</b>. Si luego vuelve a 3.200: (3.200 − 3.520)/3.520 = <b>−9,09 %</b>. Subir 10 % y bajar 10 % no deja en el mismo lugar, porque cambia la base.</div>
<h4>Porcentajes sucesivos</h4>
<p>Se <b>multiplican los factores</b>, no se suman los porcentajes: subir 20 % y luego 10 % → 1,20 × 1,10 = 1,32 → <b>+32 %</b> (no 30 %). Un aumento del 10 % seguido de una baja del 10 % → 1,1 × 0,9 = 0,99 → <b>−1 %</b>.</p>
<h4>Puntos porcentuales vs. porcentaje</h4>
<p>Si las pérdidas bajan del 25 % al 20 %, bajaron <b>5 puntos porcentuales</b>, que equivalen a una reducción del <b>20 %</b> (5/25).</p>
<h4>Tasa de crecimiento anual compuesta</h4>
<div class="form">Tasa = (valor final / valor inicial)<sup>1/n</sup> − 1  (n = número de años)</div>
<div class="ej"><b>Ejemplo.</b> La demanda pasó de 2.000 a 2.928 MW en 4 años: (2.928/2.000)<sup>1/4</sup> − 1 = 1,464<sup>0,25</sup> − 1 = 1,10 − 1 = <b>10 % anual</b>. (Es la misma idea que la media geométrica del tema 6.)<br>
<b>Proyección:</b> valor futuro = valor actual × (1 + tasa)<sup>n</sup>. 2.928 MW creciendo al 10 % durante 2 años → 2.928 × 1,21 = <b>3.543 MW</b>.</div>
<h4>Números índice</h4>
<div class="form">Índice simple = (valor en el período t / valor en el período base) × 100</div>
<div class="ej"><b>Ejemplo.</b> Tarifa base 2020 = 500 Gs./kWh; 2026 = 650 Gs./kWh → índice = 650/500 × 100 = <b>130</b>: la tarifa subió 30 % respecto de 2020. El período base siempre vale 100.</div>
<h4>Razón y tasa</h4>
<ul><li><b>Razón</b>: cociente entre dos cantidades (clientes por transformador = 4.000/50 = 80).</li>
<li><b>Tasa</b>: frecuencia de un evento referida a una base (fallas por cada 100 km de línea por año).</li>
<li><b>Factor de carga</b> (un promedio estadístico del sector): demanda media / demanda máxima.</li></ul>`},

{id:"te-17", titulo:"17. Resumen de fórmulas y funciones de planilla", html:`
<table><tr><th>Medida</th><th>Fórmula</th><th>Función de planilla</th></tr>
<tr><td>Media</td><td>Σx / n</td><td><code>PROMEDIO</code></td></tr>
<tr><td>Media ponderada</td><td>Σ(x·w) / Σw</td><td><code>SUMAPRODUCTO(x;w)/SUMA(w)</code></td></tr>
<tr><td>Media geométrica</td><td>ⁿ√(x<sub>1</sub>·…·x<sub>n</sub>)</td><td><code>MEDIA.GEOM</code></td></tr>
<tr><td>Media armónica</td><td>n / Σ(1/x)</td><td><code>MEDIA.ARMO</code></td></tr>
<tr><td>Mediana</td><td>Dato central ordenado</td><td><code>MEDIANA</code></td></tr>
<tr><td>Moda</td><td>Valor más frecuente</td><td><code>MODA.UNO</code></td></tr>
<tr><td>Cuartil</td><td>Posición k(n+1)/4</td><td><code>CUARTIL.EXC</code> / <code>CUARTIL.INC</code></td></tr>
<tr><td>Percentil</td><td>Posición k(n+1)/100</td><td><code>PERCENTIL.EXC</code> / <code>PERCENTIL.INC</code></td></tr>
<tr><td>Rango</td><td>máx − mín</td><td><code>MAX(...)-MIN(...)</code></td></tr>
<tr><td>Varianza poblacional</td><td>Σ(x − μ)² / N</td><td><code>VAR.P</code></td></tr>
<tr><td>Varianza muestral</td><td>Σ(x − x̄)² / (n − 1)</td><td><code>VAR.S</code></td></tr>
<tr><td>Desviación estándar</td><td>√varianza</td><td><code>DESVEST.P</code> / <code>DESVEST.M</code></td></tr>
<tr><td>Coef. de variación</td><td>s / x̄ × 100</td><td><code>DESVEST.M(...)/PROMEDIO(...)</code></td></tr>
<tr><td>Puntuación z</td><td>(x − x̄)/s</td><td><code>NORMALIZACION</code></td></tr>
<tr><td>Correlación</td><td>S<sub>xy</sub>/(S<sub>x</sub>S<sub>y</sub>)</td><td><code>COEF.DE.CORREL</code></td></tr>
<tr><td>Recta de regresión</td><td>b = S<sub>xy</sub>/S<sub>x</sub>²; a = ȳ − b·x̄</td><td><code>PENDIENTE</code>, <code>INTERSECCION.EJE</code></td></tr>
<tr><td>Combinaciones</td><td>n!/[r!(n−r)!]</td><td><code>COMBINAT</code></td></tr>
<tr><td>Binomial</td><td>C(n,k)p<sup>k</sup>(1−p)<sup>n−k</sup></td><td><code>DISTR.BINOM.N</code></td></tr>
<tr><td>Poisson</td><td>e<sup>−λ</sup>λ<sup>k</sup>/k!</td><td><code>POISSON.DIST</code></td></tr>
<tr><td>Normal</td><td>z = (x − μ)/σ</td><td><code>DISTR.NORM.N</code>, <code>INV.NORM</code></td></tr>
<tr><td>Tabla de frecuencias</td><td>contar por valor o intervalo</td><td><code>CONTAR.SI</code>, <code>FRECUENCIA</code></td></tr></table>
<h4>Lista de control antes del examen</h4>
<ul><li>¿Distingo población/muestra y parámetro/estadístico?</li>
<li>¿Clasifico una variable en nominal, ordinal, discreta o continua?</li>
<li>¿Armo una tabla de frecuencias con f, h, F y H e interpreto cada columna?</li>
<li>¿Calculo media, mediana y moda, con datos sueltos, con tabla y agrupados?</li>
<li>¿Sé cuándo conviene la mediana en lugar de la media?</li>
<li>¿Calculo varianza y desviación estándar y sé cuándo dividir entre n o n − 1?</li>
<li>¿Uso el coeficiente de variación para comparar?</li>
<li>¿Aplico las reglas del complemento, de la suma y de la multiplicación?</li>
<li>¿Distingo permutación, variación y combinación?</li>
<li>¿Uso la regla 68–95–99,7 y la fórmula z?</li></ul>`},

{id:"te-18", titulo:"18. Usar la calculadora permitida en modo estadístico", html:`
<p>El Acta N° 04/2026 permite en el examen de estadística <b>solo</b> estas calculadoras: <b>CASIO</b> fx-82 TL, fx-82 MS, fx-82 ES, fx-82 ES PLUS, fx-82 LA PLUS, fx-82 SP XII (Iberia), fx-350 MS, fx-350 ES, fx-350 ES PLUS y fx-85 ES PLUS; y <b>RONADUO RD-82MS</b>. Todas tienen <b>modo estadístico</b>: cargás los datos una vez y obtenés n, la media y la desviación estándar sin hacer la cuenta a mano. Practicá con la tuya antes del examen: los menús cambian un poco según el modelo.</p>
<h4>Modelos "MS" (fx-82 MS, fx-350 MS, RD-82MS)</h4>
<ol><li><b>Entrar al modo estadístico:</b> <code>MODE</code> → <code>2</code> (SD). Aparece "SD" en la pantalla.</li>
<li><b>Borrar datos anteriores:</b> <code>SHIFT</code> <code>MODE</code> (CLR) → <code>1</code> (Scl) → <code>=</code>.</li>
<li><b>Cargar cada dato:</b> escribir el número y pulsar <code>M+</code> (DT). Con frecuencia: valor <code>SHIFT</code> <code>,</code> (;) frecuencia <code>M+</code>. Ej.: 8 que se repite 3 veces → <code>8 SHIFT , 3 M+</code>.</li>
<li><b>Resultados:</b> <code>SHIFT</code> <code>2</code> (S-VAR) → <code>1</code> x̄ (media) · <code>2</code> xσn (desviación <b>poblacional</b>, divide entre n) · <code>3</code> xσn−1 (desviación <b>muestral</b>, divide entre n−1). Con <code>SHIFT</code> <code>1</code> (S-SUM): Σx², Σx y n.</li></ol>
<h4>Modelos "ES / ES PLUS / LA PLUS" (fx-82 ES, ES PLUS, LA PLUS, fx-350 ES, fx-85 ES PLUS)</h4>
<ol><li><b>Modo estadístico:</b> <code>MODE</code> → <code>3</code> (STAT) → <code>1</code> (1-VAR). Aparece una tabla con la columna X.</li>
<li><b>Cargar datos:</b> escribir cada valor y pulsar <code>=</code>; bajan solos a la fila siguiente.</li>
<li><b>Columna de frecuencias (opcional):</b> <code>SHIFT</code> <code>MODE</code> (SETUP) → flecha abajo → <code>4</code> (STAT) → <code>1</code> (ON). Aparece la columna FREQ.</li>
<li><b>Resultados:</b> <code>AC</code> → <code>SHIFT</code> <code>1</code> (STAT) → <code>4</code> (Var) → <code>1</code> n · <code>2</code> x̄ · <code>3</code> σx (<b>poblacional</b>) · <code>4</code> sx (<b>muestral</b>) → <code>=</code>. En el menú <code>3</code> (Sum) están Σx y Σx².</li></ol>
<p>En otros modelos (fx-82 SP XII, fx-82 TL) la idea es la misma: buscar el menú <b>STAT / Estadística → 1 variable</b>, cargar la columna x y pedir la media y las desviaciones.</p>
<div class="ej"><b>Probalo con estos datos:</b> 4, 8, 6, 5, 3, 8, 9, 5, 8, 4.<br>
La calculadora debe dar: n = <b>10</b> · x̄ = <b>6</b> · σ (poblacional) = <b>2</b> · s (muestral) = <b>2,108</b> · Σx = 60 · Σx² = 400.<br>
A partir de ahí: varianza poblacional = σ² = <b>4</b>; varianza muestral = s² = <b>4,444</b>; coeficiente de variación = σ / x̄ = 2/6 = <b>33,3 %</b>.</div>
<div class="tip"><b>Qué desviación usar:</b> si los datos son <b>toda la población</b> (o el enunciado dice "poblacional"), usá <b>σx / xσn</b>; si son una <b>muestra</b> (o dice "muestral"), usá <b>sx / xσn−1</b>. Si el enunciado no aclara, escribí cuál usaste. Antes de entregar, volvé al modo normal con <code>MODE</code> <code>1</code> (COMP).</div>
<h4>Otras teclas útiles en el examen</h4>
<ul><li><b>Raíz cuadrada</b> √ y <b>potencia</b> x² o ^ (para varianza ↔ desviación).</li>
<li><b>Porcentaje:</b> mejor como multiplicación: 15 % de 3.200 → <code>3200 × 0,15</code>.</li>
<li><b>Combinaciones</b> nCr y <b>factorial</b> x! (SHIFT ÷ y SHIFT x⁻¹ en muchos modelos), por si aparece un conteo.</li>
<li><b>Memoria Ans</b>: usa el resultado anterior sin reescribirlo.</li></ul>`}
]});
