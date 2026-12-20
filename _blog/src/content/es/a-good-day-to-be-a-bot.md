---
title: "Un buen día para ser un bot"
seoTitle: "Un buen día para ser un bot · Agentes de IA y comercio online"
seoDescription: "Cómo cambia la venta online cuando los agentes de IA comparan viajes, compran entradas y multiplican las consultas de disponibilidad."
subtitle: "Cómo la popularización de los agentes autónomos puede transformar la arquitectura de Internet y los modelos de negocio que hemos construido sobre ella."
description: "Una agencia de viajes puede perder una venta por un CAPTCHA. Una web de entradas puede recibir 1.700 millones de consultas sin vender una sola localidad."
published: "2026-12-20"
date: "2026-09-29"
category: "Inteligencia artificial"
cover: "/a-good-day-to-be-a-bot.webp"
---

> **Nota sobre el uso de IA:** He utilizado inteligencia artificial para revisar y mejorar la redacción y la estructura de este artículo. No tengo la costumbre de escribir artículos y la IA me ayuda a ordenar mis ideas y facilitar la lectura, evitando la habitual verborrea de ideas inconexas a la que tiendo. He revisado personalmente el texto final y todas las ideas, líneas argumentales e hipótesis que se presentan son mías.

Durante los últimos años, buena parte de las empresas que ofrecen sus servicios a través de Internet han dedicado una cantidad considerable de recursos a evitar que los bots accedan a sus páginas web.

Hemos desarrollado mecanismos de detección de comportamientos automatizados, sistemas de reputación de direcciones IP, CAPTCHAs, técnicas de análisis del comportamiento de los usuarios y todo tipo de soluciones destinadas a determinar si quien está al otro lado de una petición HTTP es un ser humano.

Creo que durante los próximos años muchas de estas mismas empresas se van a ver obligadas a dedicar una cantidad igualmente considerable de recursos a facilitar que los bots accedan a sus páginas web.

La popularización de los agentes autónomos va a provocar que una parte cada vez mayor de nuestra actividad en Internet sea ejecutada por aplicaciones que actuarán en nuestra representación. Estos agentes buscarán información, compararán productos, consultarán disponibilidades, realizarán reservas y acabarán ejecutando transacciones económicas con diferentes grados de autonomía.

Como consecuencia, las empresas tendrán que adaptar sus servicios para que estos agentes puedan interactuar con ellos de la forma más eficiente posible.

Dicho de otra manera, cuanto más *agent friendly* tenga que ser Internet, más *bot friendly* tendrá que ser como contrapartida.

## La experiencia de usuario de un bot

Imaginemos que quiero pasar cuatro días en Berlín y le pido a mi agente personal que me busque una combinación de vuelos y alojamiento para unas fechas determinadas, con un presupuesto máximo de 1.500 euros, un hotel relativamente céntrico y una valoración mínima de 8,5.

Realizar esta búsqueda manualmente podría implicar consultar algún comparador de vuelos, un par de plataformas de reserva de hoteles y, en función de los resultados, las páginas web de las propias compañías aéreas y establecimientos hoteleros.

Mi agente podría realizar estas mismas consultas de forma concurrente, ampliar considerablemente el número de proveedores consultados e incluso evaluar combinaciones que yo habría descartado por el tiempo que me supondría analizarlas.

Supongamos que dos agencias de viajes ofrecen exactamente el mismo producto a un precio similar.

La primera dispone de una página web que permite a mi agente consultar fácilmente la disponibilidad, obtener los precios finales, interpretar las condiciones de cancelación y realizar una reserva.

La segunda requiere superar un CAPTCHA, iniciar sesión, navegar por diferentes formularios y resolver un nuevo mecanismo de detección de bots durante el proceso de compra.

Si mi agente dispone de un tiempo limitado para realizar la búsqueda y tiene un coste asociado a cada interacción, probablemente acabará comprando en la primera.

Evidentemente, si la segunda agencia ofrece el mismo viaje por 500 euros menos, es posible que merezca la pena dedicar recursos adicionales a completar la transacción. Siempre que mi agente haya conseguido acceder previamente a esa información.

Una empresa podría disponer del mejor producto del mercado, al mejor precio, y quedar excluida del proceso de decisión de compra por la dificultad que supone acceder a su oferta comercial.

Durante años hemos optimizado las páginas web para reducir el tiempo de carga, simplificar los procesos de compra y minimizar el número de interacciones necesarias para completar una transacción. Hemos dedicado equipos enteros a estudiar en qué punto del proceso nuestros usuarios abandonan una compra y qué modificaciones podemos introducir para mejorar la conversión.

Creo que acabaremos haciendo exactamente lo mismo con los agentes.

## Una segunda interfaz para Internet

Desde una perspectiva tecnológica, resulta bastante ineficiente que una aplicación tenga que interpretar una interfaz gráfica diseñada para un ser humano para poder comunicarse con otra aplicación.

En el ejemplo anterior, la agencia de viajes probablemente dispone de diferentes servicios que permiten consultar la disponibilidad de los vuelos, calcular sus tarifas, gestionar las reservas y procesar los pagos.

Su frontend consume estos servicios y transforma la información obtenida en una representación visual que permite interpretar los resultados y tomar una decisión.

Cuando un agente utiliza un navegador para realizar esta misma tarea, estamos dedicando recursos computacionales a generar una representación visual de unos datos estructurados para que, posteriormente, otra aplicación dedique recursos computacionales a interpretar esa representación y recuperar los datos originales.

Disponemos desde hace décadas de una forma considerablemente más eficiente de resolver este problema mediante el uso de APIs.

La particularidad de este escenario es que tradicionalmente hemos desarrollado APIs para que otras aplicaciones, previamente integradas con nuestros servicios, puedan consumirlos. Conocemos sus contratos, sus mecanismos de autenticación y, en muchos casos, incluso las empresas que van a utilizarlas.

En un escenario en el que millones de agentes autónomos puedan descubrir e interactuar con servicios que desconocían hasta ese momento, necesitaremos mecanismos estandarizados que permitan identificar qué operaciones ofrece una aplicación, qué información necesita para ejecutarlas, qué permisos requiere y cuáles son las consecuencias de cada operación.

Ya existen varias iniciativas en esta dirección. El [*Universal Commerce Protocol* (UCP)](https://developers.google.com/universal-commerce-protocol), desarrollado por Google junto con diferentes empresas del sector, define un estándar abierto para facilitar la interacción entre plataformas, agentes y comercios durante el proceso de compra.

En octubre de 2026, Google lanzó en Estados Unidos [Universal Cart](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/), un carrito de la compra que permite agrupar productos de diferentes comercios, monitorizar variaciones de precio y completar determinadas compras utilizando UCP. En diciembre anunció también la [extensión de este mecanismo de compra a los anuncios de YouTube](https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/).

Una posible evolución de Internet es que buena parte de los servicios dispongan de dos interfaces de consumo. Una interfaz gráfica destinada a los humanos y otra, considerablemente más eficiente, destinada a los agentes.

Ambas compartirían buena parte de la lógica de negocio y podrían acabar teniendo una importancia comercial similar.

## El problema de la escala

Otra de las consecuencias de la popularización de los agentes autónomos es el incremento potencial del volumen de tráfico que tendrán que gestionar las aplicaciones.

Supongamos que quiero comprar dos entradas para un concierto y que, cuando accedo a la página web, están agotadas.

Es posible que durante los siguientes días consulte ocasionalmente la disponibilidad por si se produce alguna devolución o se ponen a la venta nuevas localidades. Dependiendo de las ganas que tenga de asistir al concierto, probablemente acabaré olvidándome del tema al cabo de unos días.

Si dispongo de un agente personal, puedo pedirle que monitorice la disponibilidad de entradas hasta el día del concierto y que compre automáticamente dos localidades si su precio individual es inferior a 120 euros.

El coste que tiene para mí realizar esta petición es prácticamente el mismo independientemente de que el concierto se celebre mañana o dentro de seis meses.

El problema es que probablemente haya otras 20.000 personas que hayan tenido exactamente la misma idea.

Si cada uno de estos agentes realiza una consulta de disponibilidad cada 30 segundos, estaremos generando aproximadamente 667 peticiones por segundo, 57,6 millones de peticiones diarias y más de 1.700 millones de peticiones mensuales para consultar la disponibilidad de entradas de un único concierto que lleva un mes agotado y que, durante todo este periodo, podría haber generado exactamente cero ventas adicionales.

Además, en este ejemplo estamos asumiendo que podemos resolver la consulta de disponibilidad mediante una única petición. Si estos agentes tienen que navegar por una aplicación web convencional, el número de peticiones necesarias para obtener esta información puede ser considerablemente superior.

Desde una perspectiva estrictamente técnica, gestionar 667 peticiones por segundo es un problema perfectamente asumible para multitud de arquitecturas actuales. Especialmente si podemos cachear la respuesta.

El problema adquiere otra dimensión cuando extrapolamos este comportamiento al resto de la actividad económica que realizamos a través de Internet.

Una misma persona podría tener un agente monitorizando los precios de los vuelos para sus próximas vacaciones, otro buscando una vivienda que cumpliese determinadas características, otro esperando una oferta de una tarjeta gráfica y otro comprobando la disponibilidad de una mesa en un restaurante.

Podría mantener todas estas búsquedas activas durante meses, incluso después de haber perdido parte del interés que tenía inicialmente en ellas.

La cantidad de tiempo que una persona puede dedicar a navegar por Internet constituye actualmente una limitación natural a la demanda de recursos que puede generar. La delegación de estas tareas en agentes autónomos reduce considerablemente esa limitación.

## De consultar disponibilidad a comunicar intenciones

Evidentemente, la arquitectura que hemos utilizado en el ejemplo anterior es bastante poco eficiente.

Si 20.000 agentes están interesados en conocer los cambios de disponibilidad de un mismo concierto, parece razonable que la plataforma permita registrar ese interés y notifique a los agentes cuando se produzca alguna modificación.

Podríamos incluso ir un poco más allá y permitir que cada agente comunicase directamente sus condiciones de compra.

En el ejemplo anterior, estaríamos interesados en adquirir dos entradas contiguas, en determinadas zonas del recinto, por un importe máximo de 120 euros cada una y hasta una fecha determinada.

La plataforma dispondría de toda la información necesaria para evaluar la petición cuando se produjese una devolución y podría gestionar directamente la asignación de las entradas siguiendo los criterios que considerase oportunos.

Desde una perspectiva arquitectónica, estaríamos sustituyendo buena parte del *polling* por un sistema basado en suscripciones y eventos.

Desde una perspectiva comercial, estaríamos proporcionando a la empresa una información extraordinariamente valiosa sobre su demanda potencial.

El organizador del concierto podría conocer cuántas personas siguen interesadas en asistir, cuánto están dispuestas a pagar, qué localidades prefieren y durante cuánto tiempo mantienen ese interés. Podría utilizar esta información para evaluar la viabilidad de organizar una segunda actuación, ampliar el aforo o modificar su estrategia de precios.

## La complicada relación con los bots

Volviendo al ejemplo de las entradas, existe una diferencia considerable entre un agente que intenta comprar dos localidades para asistir a un concierto en representación de una persona y una organización que utiliza miles de agentes para acaparar las entradas disponibles y revenderlas posteriormente.

Desde el punto de vista de la infraestructura que recibe las peticiones, ambos pueden tener un comportamiento prácticamente idéntico.

Esta circunstancia va a complicar considerablemente los mecanismos de protección que utilizamos actualmente.

Una de las funciones de un CAPTCHA es determinar si quien está interactuando con una aplicación es un humano. En el escenario que estamos planteando, conocemos perfectamente la respuesta a esa pregunta y, aun así, estamos interesados en que la transacción se produzca.

Necesitaremos identificar al agente, determinar en representación de quién está actuando, qué operaciones tiene autorizadas y qué límites se han establecido para cada una de ellas.

Cloudflare, por ejemplo, ya dispone de mecanismos como [*Web Bot Auth*](https://blog.cloudflare.com/signed-agents/), que permiten verificar mediante firmas criptográficas la identidad de determinados bots y agentes que acceden a una aplicación.

La identificación del agente resuelve una parte del problema. La autorización de las operaciones que puede realizar en nombre de un usuario introduce toda una serie de consideraciones adicionales.

Podemos autorizar a un agente a consultar el saldo de una cuenta bancaria, a realizar una compra inferior a 100 euros o a reservar un hotel con cancelación gratuita. Cada una de estas autorizaciones tiene implicaciones diferentes y debería poder limitarse, auditarse y revocarse de forma independiente.

Lo mismo ocurre con los mecanismos de *rate limiting*. Si un proveedor ejecuta los agentes personales de varios millones de usuarios sobre una infraestructura compartida, limitar el número de peticiones en función de su dirección IP puede acabar teniendo unas consecuencias comerciales bastante desagradables.

## El valor de controlar la decisión de compra

Actualmente, cuando accedemos a una tienda online para comprar un producto, la empresa dispone de múltiples mecanismos para influir en nuestra decisión. Puede destacar determinados artículos, mostrarnos productos relacionados, ofrecernos descuentos, modificar el orden de los resultados o intentar que acabemos comprando algo que inicialmente no teníamos ninguna intención de adquirir.

Si delegamos la compra en un agente que conoce nuestras preferencias, dispone de un presupuesto y tiene unas instrucciones relativamente precisas, la capacidad de la tienda para influir en nuestro comportamiento dependerá en buena medida de cómo esté diseñado ese agente.

Esto tiene implicaciones interesantes para la publicidad, los comparadores de precios, los marketplaces y el posicionamiento en buscadores.

Durante años, las empresas han invertido en SEO para conseguir que sus productos aparezcan entre los primeros resultados de una búsqueda. En un escenario de consumo agéntico, tendrán que preocuparse también de que sus productos formen parte del conjunto de alternativas que un agente decide evaluar y de las condiciones bajo las cuales acaba recomendándolos o comprándolos.

Amazon ya presentó en abril de 2025 una funcionalidad denominada [*Buy for Me*](https://www.aboutamazon.com/news/retail/amazon-shopping-app-buy-for-me-brands), que permite a sus usuarios adquirir determinados productos disponibles en las páginas web de otras marcas mediante un agente que realiza la compra en su representación.

La posición que ocupa Amazon en esta transacción resulta especialmente relevante. Puede participar en el proceso de descubrimiento y adquisición de un producto que ni siquiera comercializa directamente en su tienda.

Si un agente personal acaba gestionando una parte significativa de nuestras compras, conocerá nuestras preferencias, nuestra capacidad económica, nuestras necesidades recurrentes, los productos que ya tenemos y, probablemente, buena parte de nuestras intenciones de compra futuras.

La empresa que controle ese agente podría acabar ocupando una posición privilegiada dentro de la cadena de intermediación comercial.

Y, dependiendo de su modelo de negocio, puede que sus intereses coincidan en mayor o menor medida con los nuestros.

## Conclusión

El porcentaje de nuestra actividad en Internet que acabaremos delegando en agentes autónomos dependerá de factores como la confianza que seamos capaces de depositar en ellos, el coste de ejecución de estas tareas y la capacidad de las empresas para adaptar sus servicios a esta nueva forma de consumo.

En cualquier caso, después de tantos años dedicando recursos a conseguir que los bots no puedan comprar entradas para un concierto, es bastante probable que acabemos dedicando recursos a conseguir que puedan comprarlas.

## Referencias

- Google. [Universal Commerce Protocol](https://developers.google.com/universal-commerce-protocol).
- Google. [Google’s new Universal Cart launches today in the U.S.](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/), 15 de octubre de 2026.
- Google. [Bringing UCP direct checkout to YouTube Ads and beyond](https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/), 10 de diciembre de 2026.
- Cloudflare. [The age of agents: cryptographically recognizing agent traffic](https://blog.cloudflare.com/signed-agents/).
- Amazon. [Amazon’s new ‘Buy for Me’ feature helps customers find and buy products from other brands’ sites](https://www.aboutamazon.com/news/retail/amazon-shopping-app-buy-for-me-brands), 3 de abril de 2025.
