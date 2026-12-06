# Práctica de Entrega Continua - DevOps

## Descripción

Este proyecto consiste en una aplicación web sencilla que muestra un mensaje de "Hola Mundo", desarrollada con Node.js y utilizada para poner en práctica el ciclo de DevOps.

Se utiliza Docker para crear y publicar una imagen de la aplicación, mientras que GitHub Actions permite automatizar la construcción, publicación y despliegue de la aplicación en producción mediante Render.

## Tecnologías utilizadas

- **Node.js:** desarrollo del servidor web.
- **Docker:** creación y ejecución de contenedores.
- **Docker Hub:** almacenamiento y publicación de la imagen Docker.
- **GitHub:** almacenamiento del código fuente.
- **GitHub Actions:** automatización del proceso CI/CD.
- **Render:** despliegue de la aplicación en producción.

## Ejecución local

Para ejecutar la aplicación localmente es necesario tener Node.js instalado.

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/29-Robert/Practica-Entrega-Continua.git
   ```

2. Entrar en la carpeta del proyecto:

   ```bash
   cd Practica-Entrega-Continua
   ```

3. Ejecutar la aplicación:

   ```bash
   node app.js
   ```

4. Abrir en el navegador:

   http://localhost:3000

## Ejecución con Docker

Para construir la imagen Docker desde el proyecto:

```bash
docker build -t practica-entrega-continua .
```

Para ejecutar el contenedor:

```bash
docker run -d -p 3000:3000 --name practica-app practica-entrega-continua
```

La aplicación estará disponible en:

http://localhost:3000

## Imagen en Docker Hub

La imagen de la aplicación se encuentra publicada en Docker Hub:

https://hub.docker.com/r/trebors/practica-entrega-continua

Para descargarla:

```bash
docker pull trebors/practica-entrega-continua:latest
```

## Automatización con GitHub Actions

Se utiliza GitHub Actions para automatizar el proceso de integración y despliegue continuo (CI/CD).

Cuando se realizan cambios y se suben a la rama `main`, el workflow ejecuta automáticamente las siguientes tareas:

1. Descarga el código del repositorio.
2. Configura Docker Buildx.
3. Inicia sesión en Docker Hub.
4. Construye la imagen Docker.
5. Publica la imagen en Docker Hub.
6. Solicita a Render el despliegue de la nueva imagen.

También se puede ejecutar manualmente desde la sección Actions de GitHub.

Para la autenticación se utilizan secretos configurados en GitHub:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
- `RENDER_API_KEY`
- `RENDER_SERVICE_ID`

Las credenciales se almacenan como secretos y no se incluyen directamente en el código.

## Aplicación desplegada

La aplicación se encuentra desplegada en Render y puede consultarse desde el siguiente enlace:

https://practica-entrega-continua-latest-6c9d.onrender.com

## Repositorio del proyecto

https://github.com/29-Robert/Practica-Entrega-Continua
