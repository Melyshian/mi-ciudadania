# Mi Ciudadanía 💖

Website para practicar el examen de cívica de ciudadanía de EE. UU. (USCIS 2025),
pensada para estudiar poquito a poco, sin prisa y con cariño.

## Qué hace

- **Arriba eliges tu estado** (los 50) y las respuestas que dependen del estado
  se actualizan solas: capital, gobernador y senador.
- **📚 Practicar las 128**: las 128 preguntas oficiales en 16 lecciones de 8.
  Te lee la pregunta en inglés (botón 🔊), escribes la respuesta en rayitas
  por palabra —una rayita por letra, sin poder escribir de más— y te aprueba
  cada respuesta. Con pista de una letra y botón para ver la respuesta.
- **📝 Examen**: como el real pero escrito. Hasta 20 preguntas al azar, sin
  pistas; se detiene al llegar a 12 buenas (aprobada 🎉) o 9 malas, con
  veredicto y repaso de las que fallaste.
- Tu progreso (preguntas aprobadas, mejor examen, estado y representante)
  se guarda en el navegador de tu teléfono. Sin cuentas y sin backend.
- La pregunta del representante depende de tu distrito: escríbelo arriba
  (búscalo gratis en [house.gov](https://www.house.gov/representatives/find-your-representative)
  con tu código postal). Si está vacío, esa pregunta se salta en el examen.

## Archivos

- `index.html` — la página completa (diseño y lógica).
- `preguntas.js` — las 128 preguntas oficiales USCIS 2025 (lista M-1778) con
  una respuesta corta para memorizar, y los cargos federales
  (`CARGOS_FEDERALES`: presidente, vicepresidente, Speaker, Chief Justice).
- `estados.js` — capital, gobernador y los 2 senadores de cada estado.

## Cómo actualizar los datos

Los nombres de cargos cambian (por ejemplo en **enero de 2027**, tras las
elecciones). Para actualizar:

1. Abre `preguntas.js` o `estados.js` en GitHub y toca el lápiz ✏️.
2. Cambia solo el nombre entre comillas del cargo que cambió.
3. Actualiza la fecha en el comentario de arriba del archivo.
4. Guarda con **Commit changes**. La página se actualiza sola en unos minutos.

Fuentes oficiales para verificar nombres:
[senate.gov](https://www.senate.gov/senators/index.htm) (senadores),
[nga.org/governors](https://www.nga.org/governors/) (gobernadores) y
[uscis.gov/citizenship](https://www.uscis.gov/citizenship) (preguntas).

Datos al 18 de diciembre de 2026. En el examen debes decir quién ocupa el
cargo **ese día**, así que confirma los nombres antes de tu entrevista. 💖
