# Rocío Delgado Crespo · Desarrollo Full Stack

[LinkedIn](https://www.linkedin.com/in/rociodelgadocrespo/) · [GitHub](https://github.com/RocioSDelgado)

La selección conecta tres áreas de mi trayectoria. En la producción audiovisual reviso tiempos de lectura y sincronización. En el desarrollo de software me interesa cómo detectar fallos y tomar decisiones con evidencias. De la formación digital y los videojuegos me atrae la posibilidad de practicar, equivocarse y volver a intentarlo.

## Tres proyectos personales

| Aplicación | Punto de partida | Demostración |
| --- | --- | --- |
| [FrameFlow](docs/frameflow/index.html) | Control de calidad audiovisual | Carga `ejemplos/revision.srt`, cambia el segundo inicio a 00:00:03.000 y amplía el tercer final a 00:00:09.000. Descarga el VTT y vuelve a importarlo. |
| [CyberCase](docs/cybercase/index.html) | Formación interactiva y seguridad | Selecciona una evidencia, decide y compara la explicación con tu respuesta. El informe final recoge los siete incidentes. |
| [Questline](docs/questline/index.html) | Aprendizaje mediante juego | Crea una ruta con el contenido de `ejemplos/ruta-accesibilidad.txt`, supera una isla y repasa los errores. |

Se mantienen Checkpoint, UNFORGIVEN, SamsungDevES y Black Heart Festival. Las versiones de demostración no incluyen datos reales de usuarios ni servidores PHP.

## Cómo probar el porfolio

Abre `docs/index.html`. Cada una de las tres nuevas aplicaciones también funciona abriendo su propio archivo index.html. Para probar las funciones de persistencia en un origen estable, sirve la carpeta con `python -m http.server 8000 --directory docs` y abre http://localhost:8000/. Las rutas de los recursos son relativas.

## Desarrollo y pruebas

El código de los tres proyectos está en `src/`. Cada carpeta separa el modelo, la interfaz, el marcado y los estilos. El código común reúne la descarga de archivos, el tratamiento de texto y la persistencia. Se utiliza TypeScript con sintaxis de tipos eliminable y las API nativas del navegador. La compilación genera un único HTML por aplicación, lo que permite compartir cada una sin instalar dependencias.

Con Node.js 24 o posterior, ejecuta desde la raíz:

```sh
node build.mjs
node --test tests/*.test.mjs
```

El empaquetador elimina los tipos sin verificar estáticamente el proyecto. Las pruebas ejercitan la lógica y simulan recorridos con un DOM mínimo. Para comprobar vídeo, sonido, teclado y diseños móviles hay que revisar las aplicaciones en navegador. Edita los archivos de src y vuelve a generar los HTML antes de publicar cambios.

### Decisiones y límites

- **FrameFlow** calcula los tiempos en milisegundos enteros. Lee subtítulos sencillos en UTF-8 y exporta texto y tiempos. No conserva notas, estilos, identificadores ni posiciones de WebVTT. Procesa hasta 5000 entradas. Los umbrales de velocidad, líneas y longitud son avisos de edición, no una certificación de accesibilidad. El vídeo se abre con una URL de objeto local y depende de los códecs del navegador. Guarda los resultados antes de cerrar.
- **CyberCase** otorga hasta 4 puntos a la evidencia y 6 a la decisión. Pedir una pista reduce a 3 el máximo por evidencia. Una puntuación de 60 sobre 70 con la última acción correcta permite el mejor final. Desde 38 se obtiene una revisión y por debajo se necesita una segunda guardia. Los casos son ficticios. El progreso se guarda tras confirmar una decisión.
- **Questline** divide de 4 a 40 preguntas en cuatro misiones y reúne el temario en la quinta. Cada mejor acierto suma 10 XP y cada isla nueva, 30 XP. El repaso y el reto diario sirven para practicar. La ruta de estudio se crea manualmente y queda en el navegador.
- CyberCase y Questline guardan progreso en localStorage, sin cuentas ni sincronización. No se envían materiales a servicios de IA. Evita introducir datos personales o de clientes en las rutas. No hay analítica externa.
- Para reproducir la versión completa, comparte el ZIP o publica la carpeta docs. Las fotografías, música y portadas de los trabajos anteriores pertenecen a sus titulares. Black Heart Festival se realizó en colaboración con Laura Mateos del Pozo. Revisa los permisos de difusión antes de publicar.
