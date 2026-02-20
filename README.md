# Lab 1 - Primer React

Proyecto educativo que demuestra los conceptos básicos de React con tres componentes separados.

## Descripción

Este proyecto contiene tres componentes React que ilustran diferentes conceptos:

1. **HolaMundo** - Componente básico que renderiza un saludo simple
2. **ComponenteVariables** - Componente que utiliza variables JavaScript dentro de JSX
3. **ComponenteBancos** - Componente que importa y utiliza datos desde un archivo externo (bancos.js)

## Estructura del Proyecto

```
Lab1/
├── src/
│   ├── components/
│   │   ├── HolaMundo.jsx              # Componente 1: Hola Mundo
│   │   ├── ComponenteVariables.jsx    # Componente 2: Con variables
│   │   └── ComponenteBancos.jsx       # Componente 3: Con importación
│   ├── data/
│   │   └── bancos.js                  # Datos de bancos
│   ├── App.jsx                        # Componente principal
│   ├── App.css                        # Estilos de la aplicación
│   ├── index.jsx                      # Punto de entrada
│   └── index.css                      # Estilos globales
├── index.html                         # HTML principal
├── package.json                       # Dependencias y scripts
├── vite.config.js                     # Configuración de Vite
├── .gitignore                         # Archivos ignorados por Git
└── README.md                          # Este archivo
```

## Cómo Ejecutar

### Requisitos Previos
- **Node.js** (versión 14 o superior) - [Descargar](https://nodejs.org/)
- **npm** (incluido con Node.js)

### Pasos de Instalación

1. Abre la terminal y navega a la carpeta del proyecto:
   ```bash
   cd d:\Lab1
   ```

2. Instala todas las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre tu navegador y accede a la dirección que aparece en la terminal (generalmente http://localhost:5173)

## Dependencias

- **React** ^18.2.0 - Librería para construir interfaces de usuario
- **React-DOM** ^18.2.0 - Librería para renderizar React en el navegador

### Dependencias de Desarrollo
- **Vite** - Constructor y servidor de desarrollo rápido
- **@vitejs/plugin-react** - Plugin de React para Vite

## Scripts Disponibles

### npm run dev
Inicia el servidor de desarrollo con recarga automática. Cualquier cambio que hagas se verá reflejado inmediatamente en el navegador.

### npm run build
Crea una versión optimizada del proyecto listo para producción en la carpeta dist.

### npm run preview
Permite ver cómo se vería la versión de producción en tu computadora antes de subirla a un servidor.

## Componentes Explicados

### 1. HolaMundo
Este es el componente más simple. Solo contiene un saludo estático sin lógica adicional. Es un buen punto de partida para entender cómo funciona un componente básico en React.

### 2. ComponenteVariables
Aquí se demuestran conceptos importantes como el uso de variables dentro de JSX. Define variables como nombre, apellido y edad, y luego las utiliza dentro del elemento que retorna. Esto muestra cómo React permite insertar datos dinámicos.

### 3. ComponenteBancos
Este es el más complejo. Importa un archivo de datos externo (bancos.js) y utiliza la función map() para iterar sobre el array de bancos. Muestra los datos en dos formatos diferentes: una tabla HTML y una lista con viñetas. Es un ejemplo práctico de cómo trabajar con datos externos en React.

## Datos de Bancos

El archivo src/data/bancos.js contiene información de 8 instituciones bancarias de diferentes países:
- Banorte de México
- BBVA de España
- Scotiabank de Canadá
- Citibank de Estados Unidos
- Santander de España
- Nu Bank de Brasil
- Galicia Bank de Argentina
- Sabadell de Catalunya

## Estilos

El proyecto incluye estilos CSS personalizados que organizan visualmente los componentes. Los estilos incluyen:
- Un encabezado principal con fondo oscuro
- Secciones separadas para cada componente
- Una tabla con colores alternados y efectos al pasar el ratón
- Diseño responsive que se adapta a dispositivos móviles

## Tecnologías Utilizadas

- React 18 - Librería JavaScript de Facebook
- Vite - Herramienta moderna de construcción
- JSX - Sintaxis que combina JavaScript y HTML
- CSS3 - Para estilos y diseño responsive

## Cómo Agregar Más Componentes

Si quieres crear un nuovo componente, sigue estos pasos:

1. Crea un nuevo archivo en la carpeta src/components/ con nombre descriptivo, por ejemplo MiComponente.jsx

2. Escribe el código de tu componente:
   ```jsx
   function MiComponente() {
     return <div>Mi componente</div>;
   }
   export default MiComponente;
   ```

3. Importa el componente en App.jsx:
   ```jsx
   import MiComponente from './components/MiComponente';
   ```

4. Úsalo dentro del JSX del componente App como haría con cualquier etiqueta HTML

## Notas Importantes

- Los archivos con extensión .jsx son archivos que contienen código React con sintaxis JSX
- React siempre necesita que un componente retorne un único elemento padre
- El archivo vite.config.js contiene la configuración que hace que React funcione automáticamente
- Durante el desarrollo, cualquier cambio que hagas en los archivos se reflejará inmediatamente gracias a la recarga automática

## Recursos Útiles

Si quieres aprender más sobre React y las tecnologías usadas en este proyecto, consulta:
- Documentación oficial de React: https://react.dev
- Documentación de Vite: https://vitejs.dev
- Documentación de JSX: https://react.dev/learn/writing-markup-with-jsx

## Autor

**Luis Eduardo Cantu Leyva A00840016**

---

Listo para aprender React
