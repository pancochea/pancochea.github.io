---
title: "Beyond LLMs: The Artificial Intelligence of Things"
seoTitle: "Beyond LLMs · IA en dispositivos y coste de inferencia"
seoDescription: "Cuándo compensa ejecutar modelos especializados en la propia máquina y cómo influyen la latencia, el coste y la autonomía en el AIoT."
subtitle: "El próximo gran ciclo de la inteligencia artificial: velocidad, latencia, coste e inteligencia distribuida."
description: "Cuando un modelo ya resuelve la tarea, ¿qué cambia si puede hacerlo en el propio dispositivo? De la economía de la inferencia a la robótica."
date: "2026-12-19"
category: "Inteligencia artificial"
cover: "/beyond-llms.webp"
---

> **Nota sobre el uso de IA:** He utilizado inteligencia artificial para revisar y mejorar la redacción y la estructura de este artículo. No tengo la costumbre de escribir artículos y la IA me ayuda a ordenar mis ideas y facilitar la lectura, evitando la habitual verborrea de ideas inconexas a la que tiendo. He revisado personalmente el texto final y todas las ideas, líneas argumentales e hipótesis que se presentan son mías.

Creo que estamos llegando a un punto de suficiencia intelectual de los grandes modelos fundacionales. Modelos como Opus o Astra tienen capacidad para resolver la inmensa mayoría de las tareas que les planteamos, siempre que dispongan del contexto y las herramientas adecuadas.

Su inteligencia seguirá aumentando, probablemente a un ritmo progresivamente menor y con un impacto marginal decreciente sobre buena parte de sus aplicaciones.

Durante los próximos años, creo que los avances más relevantes se producirán en tres dimensiones: velocidad de inferencia, latencia y coste.

El impacto de la latencia se aprecia especialmente bien cuando utilizamos agentes para interactuar con aplicaciones de escritorio. Para completar una tarea, el agente tiene que interpretar lo que aparece en pantalla, ejecutar una acción y evaluar el resultado antes de continuar. Por pequeña que sea la espera entre una acción y la siguiente, acaba siendo significativa cuando repetimos este proceso decenas de veces.

Un ejemplo reciente de esta evolución es [Skydive](https://openai.com/index/meet-skydive/), presentado por OpenAI en diciembre de 2026. Utilizando el mismo modelo, GPT-6.1 Terra, OpenAI ha conseguido que su sistema de computer use responda 17 veces más rápido y hasta 26 veces más rápido en su modalidad de mayor rendimiento.

En el benchmark OSWorld 2.1, esta mejora se traduce en una reducción del tiempo medio de ejecución de una tarea de once minutos a aproximadamente dos, manteniendo un nivel de precisión similar.

Por ejemplo, si un agente hace 20 peticiones consecutivas y la red añade 100 milisegundos de ida y vuelta a cada una, acumula dos segundos de espera solo en comunicaciones. A eso hay que sumarle el tiempo de inferencia.

Lo que me parece especialmente interesante de Skydive es hasta qué punto cambia la experiencia de trabajar con un agente cuando podemos darle instrucciones, observar cómo las ejecuta e intervenir sobre la marcha. En este caso, la mejora se ha conseguido optimizando la arquitectura de ejecución de un modelo que ya era capaz de resolver esas tareas.

## La economía de la inferencia

Cuando un modelo dispone de capacidad suficiente para resolver correctamente una tarea, conseguir que la ejecute diez veces más rápido y por una décima parte del coste puede tener implicaciones prácticas mucho mayores que incrementar su capacidad de razonamiento.

Evidentemente, ambas mejoras pueden seguir caminos distintos. Podemos reducir el tiempo de ejecución de una tarea dedicándole más recursos computacionales y acabar pagando más por cada inferencia. El coste adquiere una dimensión especialmente relevante cuando trasladamos estas capacidades a dispositivos que tienen que evaluar su entorno de forma continua.

Un dispositivo que realiza una inferencia por segundo ejecuta más de 31 millones de inferencias al año. Si extrapolamos este escenario a un fabricante con un millón de dispositivos desplegados, incluso una pequeña variación en el coste por inferencia tiene un impacto considerable a lo largo de la vida útil del producto.

En este escenario, una de las ventajas de trabajar con un dominio muy acotado es que podemos desarrollar modelos especializados con unos requisitos de hardware considerablemente menores. A partir de ahí, tiene sentido comparar el coste de mantener un servicio de inferencia en el cloud durante años con el de incorporar al dispositivo el hardware necesario para ejecutar el modelo localmente, incluido su consumo energético.

Creo que la combinación de estas dos tendencias, la mejora de la eficiencia de la inferencia y la especialización de los modelos por dominio, dará lugar al siguiente gran ciclo tecnológico de la inteligencia artificial: el Artificial Intelligence of Things (AIoT).

## Del IoT al AIoT

El Internet of Things ha permitido conectar dispositivos físicos, recopilar información sobre su funcionamiento y actuar sobre ellos. Buena parte de su comportamiento sigue determinado por reglas predefinidas o por sistemas de procesamiento externos.

La incorporación de modelos de inteligencia artificial especializados directamente en estos dispositivos permitiría que parte de las decisiones que hoy delegamos en esos sistemas se tomaran en el propio dispositivo.

Tomemos como ejemplo una máquina industrial. Podríamos desarrollar un modelo especializado a partir de su documentación técnica, su diseño mecánico, su histórico de averías y los patrones de funcionamiento de miles de máquinas del mismo fabricante.

Este modelo podría interpretar los datos de sus sensores, identificar patrones de vibración que anticipen el fallo de un componente y modificar determinados parámetros de funcionamiento dentro de unos guardrails previamente establecidos.

Para mí, es fundamental que la máquina sea capaz de realizar estas evaluaciones y tomar decisiones de forma autónoma, sin depender de una conexión estable a Internet ni de la disponibilidad de un servicio de inferencia externo. Si una máquina está diseñada para funcionar durante quince años, su capacidad para detectar una avería debería estar disponible durante esos mismos quince años.

La robótica es probablemente uno de los ámbitos en los que esta autonomía tendrá mayor impacto, porque a la disponibilidad del servicio se suma la necesidad de reaccionar continuamente a los cambios del entorno.

Un robot diseñado para operar en un almacén podría ejecutar localmente varios modelos pequeños, especializados en el reconocimiento de mercancías, la interpretación de instrucciones o la planificación de rutas. Si encuentra un palé bloqueando un pasillo, podría identificar el obstáculo y calcular un recorrido alternativo. Los sistemas deterministas de control y seguridad seguirían limitando los movimientos que puede ejecutar.

En este ejemplo, el robot dispone de toda la información necesaria para resolver su problema inmediato. Sin embargo, es probable que por ese mismo pasillo tengan que circular otros robots durante los próximos minutos. Es aquí donde la conectividad entre dispositivos adquiere especial interés.

## Una arquitectura de inteligencia distribuida

Si el robot comunica la incidencia al sistema que coordina el almacén, este puede reorganizar las rutas antes de que el resto de la flota llegue al pasillo. El alcance de la decisión cambia en función de la información de la que dispone cada uno de los componentes. En [The Amazon Hypothesis](/the-amazon-hypothesis/) analizo las implicaciones para el empleo del despliegue de la robótica a esta escala en Amazon.

Desde una perspectiva arquitectónica, me imagino un ecosistema organizado en tres niveles.

- **Cloud.** Los modelos fundacionales y la infraestructura de entrenamiento permitirían al fabricante aprovechar el conocimiento adquirido en múltiples instalaciones para desarrollar, validar y distribuir modelos especializados.
- **Edge.** Los sistemas desplegados en el propio almacén tendrían una visión conjunta del entorno y podrían coordinar la flota en función de la carga de trabajo y la disponibilidad de cada robot.
- **Device.** Cada robot ejecutaría los modelos necesarios para interpretar su entorno y realizar de forma autónoma las tareas asignadas.

Lo que me parece más interesante de esta arquitectura es que permite decidir qué información merece la pena compartir. Al resto de la flota le basta con conocer qué pasillo está bloqueado. Al fabricante, en cambio, puede interesarle analizar en qué circunstancias sus robots tienen dificultades para reconocer determinados obstáculos.

## El valor del conocimiento de dominio

La posibilidad de aprovechar esa experiencia para mejorar el funcionamiento de todos los dispositivos tiene implicaciones interesantes para los fabricantes y, en general, para la distribución del valor en la industria de la inteligencia artificial.

Actualmente, buena parte de la inversión se concentra en el desarrollo de modelos fundacionales y en la infraestructura necesaria para entrenarlos y ejecutarlos. A medida que estos modelos alcancen un nivel de suficiencia para un número creciente de aplicaciones, creo que parte del valor se desplazará hacia el conocimiento específico de cada dominio y la capacidad de convertirlo en modelos eficientes y especializados.

Volviendo al ejemplo de la máquina industrial, un fabricante con décadas de experiencia y miles de máquinas desplegadas puede relacionar los datos que registraron sus sensores antes de una avería con el diagnóstico del técnico y la reparación que finalmente resolvió el problema.

Si consigue trasladar ese conocimiento a un modelo especializado, una máquina que lleva diez años en funcionamiento podría mejorar su capacidad para anticipar averías gracias a lo aprendido en otras instalaciones, incluidas las que entraron en servicio mucho después de su fabricación.

Esto abre posibilidades interesantes respecto al modelo de negocio de muchos fabricantes. También plantea un problema técnico que me parece especialmente relevante. Cada nueva versión del modelo tendrá que funcionar dentro de los límites de memoria, capacidad de procesamiento y consumo energético del hardware que el cliente adquirió años atrás.

## Un paralelismo con la evolución de la informática

Precisamente estas limitaciones de hardware me recuerdan a la evolución de la informática. Inicialmente, la capacidad de computación estaba concentrada en grandes mainframes. La aparición de los ordenadores personales permitió distribuir esa capacidad y, posteriormente, la evolución de la electrónica facilitó su integración en vehículos, electrodomésticos y maquinaria industrial.

Para un fabricante de electrodomésticos, la posibilidad de integrar un procesador en una lavadora dependía de que su tamaño, consumo y coste fueran compatibles con el producto y de que tuviera capacidad suficiente para gestionar sus funciones.

Creo que la inteligencia artificial podría seguir una trayectoria similar. Las técnicas de destilación y cuantización permiten reducir los recursos necesarios para ejecutar determinados modelos. Combinadas con la especialización por dominio y la evolución del hardware de inferencia de bajo consumo, podrían hacer viable su integración en dispositivos que hoy dependen de un servicio externo.

## Conclusión

No sabemos hacia dónde va la tecnología, pero los ciclos tecnológicos tienden a repetir ciertos patrones. Si la inteligencia artificial sigue una trayectoria similar a la de la informática, creo que, después de décadas distribuyendo capacidad de computación, empezaremos a distribuir también capacidad de razonamiento.

---

Referencia: OpenAI, [*Meet Skydive*](https://openai.com/index/meet-skydive/), 14 de diciembre de 2026.
