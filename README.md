# Prueba: Conversor de Monedas Nacional 💵📊

Este es mi proyecto para la prueba práctica final del módulo de JavaScript en **Desafío Latam**, enfocado en la integración de servicios web mediante `fetch`, control de flujo con bloques `try...catch`, procesamiento de series de datos y renderizado dinámico de gráficos interactivos.

Todo el diseño visual y la arquitectura del código responden fielmente a los requerimientos técnicos y funcionales planteados en la pauta oficial.

---

## 🚀 ¿Qué hace este proyecto?

En esta prueba desarrollamos una herramienta completa de conversión de divisas en tiempo real que consume los datos oficiales de la API de **mindicador.cl** y muestra el comportamiento histórico de las monedas mediante las siguientes funcionalidades:

### 1. Consumo de API en Tiempo Real (`fetch` + `async/await`)
* **Lo que hace:** Obtiene el valor oficial actualizado de divisas como el Dólar (USD), Euro (EUR), UF y UTM directo desde el servicio web de `mindicador.cl`.
* **La lógica detrás:** Implementamos una función asíncrona que realiza la petición HTTP con el método `fetch()`. Mediante `await` procesamos la respuesta en formato JSON para extraer las tasas de cambio activas.

### 2. Conversión de Divisas Dinámica
* **Lo que hace:** Calcula de forma instantánea la equivalencia desde un monto ingresado en pesos chilenos (CLP) hacia la moneda seleccionada.
* **La lógica detrás:** Capturamos el valor del `input` numérico y la opción del selector `<select>`. Al accionar el botón **Buscar**, dividimos el monto ingresado entre el valor de la moneda elegida obtenido de la API y formateamos el resultado decimal visible en el DOM.

### 3. Control de Errores Robust `try...catch`
* **Lo que hace:** Captura cualquier fallo de conectividad o error en la respuesta del servidor, informando de manera clara al usuario en pantalla sin romper la aplicación.
* **La lógica detrás:** Envolvemos la petición `fetch()` dentro de un bloque `try...catch`. Si la respuesta no es satisfactoria (`!res.ok`) o falla la red, la excepción es atrapada por el `catch`, inyectando un mensaje de alerta personalizado directo en un contenedor del DOM.

### 4. Gráfico Histórico Interactivo (Chart.js)
* **Lo que hace:** Genera un gráfico de líneas dinámico que representa la variación del precio de la moneda seleccionada durante los últimos 10 días de registro.
* **La lógica detrás:** Extraemos el arreglo `serie` retornado por la API, tomamos los primeros 10 elementos con `.slice(0, 10)` y los invertimos con `.reverse()` para mostrar un orden cronológico. Luego, mapeamos las fechas y valores con `.map()` e instanciamos un gráfico dinámico mediante **Chart.js** sobre un elemento `<canvas>`.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica, formularios interactivos y lienzo `<canvas>` para gráficos.
* **CSS3:** Maquetación responsiva con Flexbox, sombras elevadas, tipografía moderna y una paleta visual en tonos azul, verde y oscuro.
* **JavaScript (ES6+):** Programación asíncrona (`async/await`), consumo de APIs con `fetch()`, manejo de errores (`try...catch`), manipulación del DOM y métodos de arreglos (`map`, `slice`, `reverse`).
* **Chart.js:** Librería externa integradora para el renderizado y animación de gráficos estadísticos.

---

## 👨‍💻 Hecho por

**Marlon Encalada Ramírez** 😎