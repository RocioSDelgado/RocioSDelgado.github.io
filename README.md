# Rocío Delgado Crespo · Desarrollo Full Stack

**[Explorar el porfolio](https://rociosdelgado.github.io/)** · [LinkedIn](https://www.linkedin.com/in/rociodelgadocrespo/) · [GitHub](https://github.com/RocioSDelgado)

Soy desarrolladora Full Stack junior y técnica superior en Desarrollo de Aplicaciones Web. En Viewnext trabajé con Oracle JET, integración de servicios y pruebas de software. Mi experiencia en producción audiovisual y formación digital también influye en los proyectos que elijo, desde herramientas para revisar subtítulos hasta juegos para aprender a tomar decisiones.

## Cuatro proyectos destacados

| Proyecto | Qué permite hacer | Código |
| --- | --- | --- |
| [**Checkpoint**](https://rociosdelgado.github.io/checkpoint/) | Organizar una biblioteca de videojuegos, seguir el progreso y escribir reseñas. | [PHP y MySQL](https://github.com/RocioSDelgado/Checkpoint) |
| [**FrameFlow**](https://rociosdelgado.github.io/frameflow/) | Sincronizar subtítulos, detectar solapamientos y convertir pistas SRT y VTT. | [TypeScript](src/frameflow/) |
| [**CyberCase**](https://rociosdelgado.github.io/cybercase/) | Investigar siete incidentes ficticios y justificar cada decisión con una prueba. | [TypeScript](src/cybercase/) |
| [**Questline**](https://rociosdelgado.github.io/questline/) | Convertir preguntas propias en misiones y volver a practicar los fallos. | [TypeScript](src/questline/) |

### Checkpoint · Proyecto final de DAW

Quería poder marcar un juego como completado y mantenerlo en Favoritos sin que apareciera dos veces en mi colección. Esa necesidad me llevó a separar el estado de progreso de las listas personales.

En la aplicación original utilicé **PHP, PDO, MySQL y Bootstrap**. El modelo relacional vincula usuarios, videojuegos, plataformas, listas y reseñas. La demo para GitHub Pages reproduce el recorrido con un perfil ficticio, 100 videojuegos y 24 plataformas. Guarda los cambios en el navegador mediante `localStorage`.

**Pruébalo en un minuto.** Abre [Checkpoint](https://rociosdelgado.github.io/checkpoint/), entra en **Explorar** y busca *Hollow Knight*. Cambia su estado a **Completados**, marca **Favoritos** y guarda. En **Mi biblioteca** podrás encontrarlo en ambas listas y comprobar que en **Todos** aparece una sola vez.

### Tres recorridos para probar las demás aplicaciones

- **[FrameFlow](https://rociosdelgado.github.io/frameflow/)**. Importa [revision.srt](ejemplos/revision.srt), cambia el inicio del segundo subtítulo a `00:00:03.000` y el final del tercero a `00:00:09.000`. Comprueba los avisos y exporta la pista en VTT.
- **[CyberCase](https://rociosdelgado.github.io/cybercase/)**. Examina el chat y el manual del primer incidente. Marca la prueba que respalda tu decisión y compara tu respuesta con la explicación.
- **[Questline](https://rociosdelgado.github.io/questline/)**. En **Crear ruta**, pega el contenido de [ruta-accesibilidad.txt](ejemplos/ruta-accesibilidad.txt). Completa una isla y utiliza el repaso para practicar las preguntas que has fallado.

## Otros proyectos

[UNFORGIVEN](https://rociosdelgado.github.io/unforgiven/) · [SamsungDevES](https://rociosdelgado.github.io/samsung/) · [Black Heart Festival](https://rociosdelgado.github.io/festival/)

## Ejecución local

Abre `docs/index.html` o ejecuta el siguiente comando desde la raíz y visita [localhost:8000](http://localhost:8000/).

```sh
python -m http.server 8000 --directory docs
```

## Desarrollo y pruebas

El código de FrameFlow, CyberCase y Questline está en [src/](src/). Cada proyecto separa el modelo, la interfaz, el marcado y los estilos. El código compartido gestiona la descarga de archivos, el tratamiento de texto y la persistencia. El proceso de compilación genera un HTML autónomo por aplicación.

La [demo de Checkpoint](docs/checkpoint/) se mantiene por separado. Su [repositorio original](https://github.com/RocioSDelgado/Checkpoint) contiene la implementación con PHP y MySQL.

Con Node.js 24 o posterior, ejecuta desde la raíz los dos comandos siguientes.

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

## Créditos

Black Heart Festival se realizó en colaboración con Laura Mateos del Pozo. Las fotografías, la música, las marcas y las portadas de terceros pertenecen a sus respectivos titulares.
