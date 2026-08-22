# Peruvian Stamps — Dirección de diseño

## Tres enfoques explorados

### 1. Archivo de Expedición
**Very Brief Intro:** Un diario de viaje editorial, sobrio y táctil, inspirado en las fichas de archivo de un explorador y los pasaportes sellados. Hace que cada sello se sienta como una pequeña prueba de haber estado allí.

**Probability:** 0.07

### 2. Perú en Tinta Viva
**Very Brief Intro:** Una celebración gráfica de colores minerales, tramas de serigrafía y formas de la costa, sierra y selva. Más pop, coleccionable y directo para una activación de aeropuerto.

**Probability:** 0.04

### 3. Terminal de Postales
**Very Brief Intro:** Una experiencia de viaje contemporánea que combina los paneles de salida de un aeropuerto con la intimidad de una postal escrita a mano. Es ágil, internacional y diseñada para el instante de espera antes de abordar.

**Probability:** 0.09

---

## Enfoque elegido: Archivo de Expedición

### Design Movement
**Neoeditorialismo documental con estética de papelería de viaje.** La web toma referencias de los pasaportes, atlas de museo, sellos postales y fichas de colección, pero las traduce a una interfaz contemporánea y móvil.

### Core Principles
1. **La huella antes que el adorno:** cada detalle debe reforzar la sensación de descubrimiento y registro.
2. **Coleccionabilidad tangible:** marcos, perforaciones, sellos de tinta y numeración convierten cada sección en una pieza de archivo.
3. **Jerarquía editorial:** titulares monumentales, datos breves y lectura por capas; nada se organiza como una cuadrícula genérica de tarjetas.
4. **Movimiento con propósito:** el contenido aparece como si se registrara en una libreta de viaje, sin distracciones ni efectos ostentosos.

### Color Philosophy
El fondo será **papel hueso cálido**, para que la web se perciba como un objeto que puede guardarse. La tinta será un **azul andino profundo**, serio y legible. Los acentos alternarán entre **rojo lacre** y un **oro de quinua**: el primero expresa validación y ritual; el segundo introduce la calidez de un recuerdo excepcional sin recurrir a gradientes genéricos.

### Layout Paradigm
La página se construye como una **secuencia de láminas de un pasaporte desplegado**. El hero ocupa un plano asimétrico, con un panel editorial a la izquierda y una pieza visual de gran escala a la derecha. Después, las secciones se encadenan con una línea de ruta vertical, fichas horadadas y zonas de lectura alternadas, en lugar de bloques centrados repetitivos.

### Signature Elements
1. **Sello de tinta circular irregular** para estados, hitos y llamadas a la acción.
2. **Perforación postal y bordes dentados** en módulos de colección y detalles de separación.
3. **Coordenadas y números de serie** como microtipografía funcional, no decorativa.

### Interaction Philosophy
Los elementos interactivos deben sentirse como un documento físico que se consulta: al pasar por una lámina, se eleva apenas; al pulsar, la respuesta es firme y breve. Las llamadas a la acción llevan al usuario a reservar interés o descubrir la próxima ubicación, nunca a un callejón sin salida.

### Animation
Las entradas se realizarán con una subida de 12–18 px y opacidad, con una curva `cubic-bezier(0.23, 1, 0.32, 1)` y duraciones de 180–280 ms. La estampación de sellos se sugerirá mediante una rotación mínima y una escala de 0.96 a 1, solo una vez por bloque y respetando `prefers-reduced-motion`. Los botones reducirán a escala `0.97` al pulsarse.

### Typography System
**DM Serif Display** para la voz editorial: titulares grandes, en mayúscula/minúscula y con un ritmo de revista. **DM Mono** para coordenadas, etiquetas, números de edición y elementos funcionales. **Manrope** para el texto de lectura, a fin de asegurar claridad multilingüe. El título no utiliza Inter ni una sans genérica.

### Brand Essence
**Peruvian Stamps convierte el tránsito del viajero en una colección física y digital de recuerdos auténticamente peruanos.**

Personalidad: **curiosa, culta, acogedora**.

### Brand Voice
La voz es breve, evocadora y precisa; habla de descubrimiento sin caer en clichés turísticos. Los CTA invitan a actuar con una promesa concreta.

Ejemplos:

> “Tu llegada merece una primera marca.”

> “Encuentra la próxima estación de sellado.”

### Wordmark & Logo
El símbolo será un **sol geométrico incompleto inscrito en un marco de sello**, con cuatro muescas que evocan tanto los dientes de un sello postal como las coordenadas de una rosa de los vientos. El nombre se compondrá como logotipo editorial, nunca como texto por defecto. Para la primera versión se usará el símbolo en la cabecera y un monograma `PS` como respaldo tipográfico.

### Signature Brand Color
**Azul Expedición — #163A52**. Un azul tinta, casi mineral, que es reconocible en campos amplios y conserva contraste sobre papel cálido.

---

## Estructura de conversión — Versión 1

1. **Hero:** presentar el concepto en un instante y dirigir a “Conoce la colección”.
2. **Cómo funciona:** explicar el flujo ubicación → sello → recuerdo en tres gestos.
3. **La primera edición:** situar la propuesta como una colección cultural limitada, no como un souvenir genérico.
4. **Encuentra la estación:** capturar interés mediante un formulario simulado de aviso y explicar la futura activación en aeropuertos y puntos turísticos.
5. **Propuesta para aliados:** reforzar que la iniciativa puede integrarse a experiencias de viaje y alianzas institucionales.

## Decisiones de contenido para el prototipo

La página no afirmará que ya opera en un aeropuerto ni atribuirá una alianza a una aerolínea. En su lugar, presentará el proyecto como una **primera edición en preparación** y solicitará interés de viajeros y posibles aliados. Los controles de formulario serán demostrativos mientras no haya un sistema de captura de datos configurado.

## Style Decisions

- La PWA prioriza siempre el símbolo y wordmark de **Peruvian Stamps**; “pasaporte” describe el módulo, no reemplaza la marca.
- Las estampas digitales se presentan como **fichas de archivo**: cada una combina pista geográfica, edición/serie, coordenadas y marca de validación.
- Las llamadas principales deben sonar a ritual de descubrimiento: por ejemplo, “Marca tu próxima ruta”, no etiquetas genéricas de aplicación.
