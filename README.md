# API Cripto Vue

Proyecto realizado en Vue.js para consultar y mostrar cotizaciones de criptomonedas en tiempo real utilizando una API externa. Este proyecto fue desarrollado como parte de mi formación y práctica en Vue.js, aplicando buenas prácticas de desarrollo frontend.

## Demo en línea

Puedes ver el sitio funcionando aquí:  
[https://api-cripto-vue-tredix360.netlify.app/](https://api-cripto-vue-tredix360.netlify.app/)

## Características principales

- Consulta de cotizaciones de criptomonedas en tiempo real.
- Selección de criptomonedas y monedas fiat.
- Componentes reutilizables (Spinner, Alerta, Cotización).
- Manejo de estados y composición con composables personalizados (`useCripto.js`).
- Estilos modernos y responsivos.
- Consumo de API externa.

## Tecnologías y herramientas utilizadas

- [Vue.js 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- CSS personalizado
- JavaScript moderno (ES6+)

## Instalación

1. Clona el repositorio o descarga los archivos del proyecto.

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/tu-repo.git

# O descarga y descomprime el ZIP
```

2. Ingresa a la carpeta del proyecto:

```bash
cd cripto-vue
```

3. Instala las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

Para iniciar el servidor de desarrollo y ver el proyecto en tu navegador:

```bash
npm run dev
```

El proyecto estará disponible en [http://localhost:5173](http://localhost:5173) (o el puerto que indique la terminal).

## Compilar para producción

Para generar la versión optimizada para producción:

```bash
npm run build
```

Los archivos generados estarán en la carpeta `dist/`.

## API utilizada

Se utiliza la API de [CryptoCompare](https://min-api.cryptocompare.com/) para obtener la información de las criptomonedas y sus cotizaciones en tiempo real.

Ejemplo de endpoint utilizado:

```
https://min-api.cryptocompare.com/data/pricemultifull?fsyms=BTC,ETH&tsyms=USD,EUR
```

## Estructura del proyecto

- `src/components/` — Componentes Vue reutilizables (Alerta, Cotizacion, Spinner)
- `src/composables/` — Composables personalizados para lógica reutilizable (`useCripto.js`)
- `src/App.vue` — Componente principal
- `src/main.js` — Punto de entrada de la aplicación
- `src/style.css` — Estilos globales

## Sobre el Autor

**Rafael Uzcategui**  
Email: rafaelg21@gmail.com  
Teléfono: +58 4145599527

Desarrollador Fullstack especializado en PHP, Laravel, Vue.js, Tailwind CSS y Bootstrap 5, JQuery. Bases de Datos, MySql, PostgreeSql. Apasionado por el aprendizaje y la creación de soluciones web modernas, tanto en frontend como en backend. Este proyecto forma parte de mi formación y práctica en Vue.js y buenas prácticas de desarrollo frontend.

---

¡Gracias por visitar este proyecto! Si tienes dudas, sugerencias o quieres contactarme, no dudes en escribirme.
