# Proyecto CRUD Autos - Spring Boot 3.5.14 (Java 25)

Este proyecto es una API REST funcional para la gestión de vehículos, desarrollada como trabajo práctico de programación III. Se destaca por utilizar tecnologías de vanguardia y una arquitectura profesional de 4 capas.

## Tecnologías Utilizadas

- **Java 25** (JDK Oracle).
- **Spring Boot 3.5.14** (Jakarta EE).
- **Maven 3.9** (Gestión de dependencias).
- **PostgreSQL 16** (Base de datos vía Laragon).
- **Spring Data JPA** (Persistencia).

## Guía de Inicio (Paso a Paso)

### 1. Base de Datos

Se utilizó **Laragon** para gestionar el motor de PostgreSQL.

1. Habilitar PostgreSQL en el panel de Laragon.
2. Abrir la terminal de PostgreSQL (`psql -U postgres`).
3. Crear la base de datos necesaria:
   ```sql
   CREATE DATABASE auto;
   ```

### 2. Configuración del Proyecto

Se creó un proyecto de cero con Spring Boot 3.5.14, compatible con Java 21+ para garantizar estabilidad en entornos modernos (Java 25).

La estructura de carpetas sigue el siguiente estándar:

- `entities`: representación de la tabla.
- `repository`: interfaz de comunicación con la base de datos.
- `service`: capa de lógica de negocio e implementación.
- `web`: controladores (endpoints REST).

### 3. Compilación y Ejecución

Para compilar y descargar dependencias:

```powershell
mvn clean install
```

Para ejecutar el servidor en el puerto `8100`:

```powershell
mvn spring-boot:run
```

La aplicación quedará disponible en `http://localhost:8100`.

## Configuración de Conexión

Asegúrate de revisar `src/main/resources/application.properties` y ajustar los datos de conexión según tu entorno local.

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/auto
spring.datasource.username=postgres
spring.datasource.password= # Tu contraseña (dejar vacío si no pusiste ninguna)
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=8100
```

> No subas este archivo con credenciales a Git. Usa `.gitignore` para ignorar `application.properties`.

## Pruebas con Postman

### 1. Crear un Auto (POST)

Se envía un objeto JSON a `/api/v1/autos`. Spring Data JPA genera automáticamente el ID y lo persiste en PostgreSQL.

![Crear Auto](./assets/post_auto.png)

### 2. Listar todos los Autos (GET)

Muestra la lista de vehículos almacenados en la base de datos en formato JSON.

![Listar Autos](./assets/get_autos.png)

### 3. Actualizar solo el precio (PUT)

Prueba del endpoint especial que actualiza exclusivamente el atributo `precio` mediante parámetros de ruta.

![Actualizar Precio](./assets/put_precio.png)

## Interfaz Web (HTML + JavaScript)

Adicionalmente a la API, se implementó una interfaz de usuario mínima en la ruta `http://localhost:8100/index.html`. Esta página permite:

- listar los autos consumiendo el endpoint `GET /api/v1/autos`.
- crear nuevos registros mediante un formulario y `fetch` API de JavaScript.

Se configuró el acceso a través de la anotación `@CrossOrigin(origins = "*")` en el controlador para permitir la comunicación del navegador con el backend.

## Estructura del Proyecto

- `src/main/java/com/ejemplo/crudauto/CrudAutoApplication.java` - clase principal que inicia Spring Boot.
- `src/main/java/com/ejemplo/crudauto/entities/Auto.java` - entidad que representa un registro de auto.
- `src/main/java/com/ejemplo/crudauto/repository/AutoRepository.java` - repositorio JPA para operaciones CRUD.
- `src/main/java/com/ejemplo/crudauto/service/IAutoService.java` - definición de la lógica de negocio.
- `src/main/java/com/ejemplo/crudauto/service/IAutoServiceImpl.java` - implementación de la lógica de negocio.
- `src/main/java/com/ejemplo/crudauto/web/AutoResource.java` - controlador REST que expone los endpoints.
- `src/main/resources/static/index.html` - interfaz web estática.
- `pom.xml` - configuración de Maven y dependencias.

## Endpoints Principales

- `POST /api/v1/autos` - crea un nuevo auto.
- `GET /api/v1/autos` - lista todos los autos.
- `GET /api/v1/autos/{id}` - obtiene un auto por su ID.
- `PUT /api/v1/autos/{id}` - actualiza todos los datos de un auto.
- `PUT /api/v1/autos/{id}/nuevoprecio/{precio}` - actualiza solo el precio.
- `DELETE /api/v1/autos/{id}` - elimina un auto.

## Desarrollado por

- **Luca Bazzani**
- **Materia:** Programación III
- **Fecha:** Mayo 2026

# 🏗️ Estructura del Proyecto

### Raíz del Proyecto

- **📁 assets/** → Almacena capturas de pantalla de pruebas (Postman/UI) para la documentación técnica.
- **⚙️ .gitignore** → Archivo esencial que indica a Git qué carpetas ignorar (como `node_modules` o `/target`), evitando subir archivos pesados o innecesarios al repositorio.
- **📝 README.md** → Documentación general del proyecto, guía de instalación y descripción del stack tecnológico.

---

### 📁 BACKEND (Spring Boot + Java 25)

- **⚙️ pom.xml** → **Corazón de Maven.** Define la versión de Java y descarga las dependencias (Spring Web, JPA, Driver de Postgres).
- **☕ CrudAutoApplication.java** → **Clase Principal.** Contiene el método `main` que arranca todo el ecosistema de Spring Boot y el servidor embebido.
- **📁 entities / ☕ Auto.java** → **Capa de Modelo (Entidad).** Representa la tabla `auto` en la base de datos. Mapea atributos a columnas mediante JPA (Java Persistence API).
- **📁 repository / ☕ AutoRepository.java** → **Capa de Acceso a Datos.** Interfaz que extiende de `JpaRepository`. Nos permite realizar operaciones CRUD (Guardar, Eliminar, Buscar) sin escribir SQL.
- **📁 service / ☕ IAutoService.java** → **Definición del Contrato.** Es una interfaz que lista los métodos (la lógica) que el servicio promete cumplir.
- **📁 service / ☕ IAutoServiceImpl.java** → **Lógica de Negocio.** Implementación real del servicio. Aquí se coordinan las operaciones antes de devolver los datos al controlador.
- **📁 web / ☕ AutoResource.java** → **Capa de Entrada (REST Controller).** Define los endpoints de la API (ej: `/api/v1/autos`). Recibe las peticiones HTTP y autoriza el acceso mediante `@CrossOrigin`.
- **📁 resources / application.properties** → **Configuración del sistema.** Aquí definimos el puerto (8100) y las credenciales de la base de datos PostgreSQL de Laragon.

---

### 📁 FRONTEND (React + Vite + TypeScript)

- **🌐 index.html** → **Contenedor único.** Es la base de la SPA (Single Page Application) donde se monta todo el árbol de componentes de React en el `div#root`.
- **📄 vite.config.ts** → **Configuración del compilador.** Gestiona la transformación del código. Aquí está integrada la **versión 4 de Tailwind CSS** como plugin.
- **⚙️ package.json** → Registro de librerías instaladas y definición de scripts (como `npm run dev` para levantar el front).
- **📁 src / 📄 main.tsx** → **Puente de React.** Punto donde el código TypeScript toma el control y renderiza la aplicación dentro del HTML.
- **📁 src / 📄 App.tsx** → **Orquestador Principal.** Maneja el **Estado Global** (`autos`), carga los datos al inicio con `useEffect` y distribuye la lógica a los componentes.
- **📁 src / 📁 components / 📄 AutoForm.tsx** → **Componente de Entrada.** Gestiona el formulario de creación de vehículos de forma aislada, manteniendo los estilos de Tailwind.
- **📁 src / 📁 services / 📄 autoService.ts** → **Abstracción de API.** Centraliza todas las peticiones `fetch` al backend. Si la URL cambia, solo se toca este archivo.
- **📁 src / 📁 types / 📄 Auto.ts** → **Contratos de TypeScript.** Define la forma del objeto Auto para que el compilador nos avise si cometemos un error de tipado al programar.
- **📁 src / 🎨 index.css** → **Estilos Globales.** Punto de importación de Tailwind CSS. Aquí se genera todo el diseño sin usar CSS tradicional.
- **📄 tsconfig.\*.json** → **Reglas de TypeScript.** Archivos que definen cómo se debe comportar el tipado estricto del proyecto.
- **📄 eslint.config.js** → **Herramienta de Calidad.** Reglas para mantener el código limpio y sin malas prácticas de programación.
