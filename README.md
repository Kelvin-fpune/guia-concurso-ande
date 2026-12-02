# Guía de estudio · Concurso ANDE 2026

Guía para el concurso de **Ingeniero Electricista Junior** (ANDE, Gerencia Técnica, Sede Alto Paraná):
teoría con ejemplos (estadística y guaraní), ejercicios resueltos de las cinco materias, simulacros y registro del avance.

Es una página estática (HTML, CSS y JavaScript, sin instalar nada) con el estilo "vidrio" del Gestor de Mantenimiento
(`css/gm-estilo.css`, colores ANDE).

## Usarla en la computadora

Doble clic en **`Abrir guia.bat`**. Abre el navegador y deja una ventana negra abierta: mientras esté abierta,
el avance se guarda en **`progreso.json`**, en esta carpeta (además de en el navegador).

También se puede abrir `index.html` directamente; en ese caso el avance queda solo en el navegador.

## Publicarla en GitHub Pages

1. Crear un repositorio nuevo en github.com (por ejemplo `guia-concurso-ande`).
2. Desde esta carpeta:
   ```bash
   git init -b main
   git add .
   git commit -m "Guía de estudio Concurso ANDE"
   git remote add origin https://github.com/USUARIO/guia-concurso-ande.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   rama `main`, carpeta `/ (root)`. Guardar.
4. En uno o dos minutos queda en `https://USUARIO.github.io/guia-concurso-ande/`.

En GitHub Pages no hay servidor, así que el avance se guarda en el navegador de cada equipo, salvo que se active la
**sincronización con Google Drive** (Mi progreso → Sincronización entre equipos): la guía guarda el avance en un archivo
del Drive del usuario mediante un Google Apps Script propio, protegido con un código. El código y el script están fuera
de esta carpeta (`../sincronizacion/`) y no se publican. El archivo `progreso.json` tampoco se sube (está en `.gitignore`).

Con una cuenta gratuita, GitHub Pages exige que el repositorio sea **público**: cualquiera con el enlace puede ver la guía
(no el avance, que queda en tu navegador).

## Estructura

```
index.html          página única (navegación con #/…)
css/gm-estilo.css   estilo común del Gestor de Mantenimiento (no se modifica)
css/guia.css        estilos propios de la guía y modo oscuro
js/app.js           lógica: menú, teoría, ejercicios, simulacro, progreso, guardado
datos/*.js          contenido: teoria_*.js (temas) y 0N_*.js (ejercicios)
servidor.py         servidor local que guarda progreso.json (solo en la computadora)
```

Para agregar contenido, se editan los archivos de `datos/`: cada tema de teoría es `{id, titulo, html}` y cada
ejercicio `{id, t: "p"|"r"|"o", q, a, ops, ok}`.

## Usar tu propia copia (para compartir la guía)

La guía no trae avance de nadie: el avance de cada persona se guarda en **su** navegador (o en **su** Google Drive),
nunca en estos archivos. Hay dos formas de usarla:

1. **Sin instalar nada:** abrí el enlace de la página publicada. Empezás de cero; tu avance queda en tu navegador.
2. **Con tu propia copia:** en GitHub, botón verde **Code → Download ZIP** (o **Fork** si tenés cuenta).
   Descomprimí y abrí `Abrir guia.bat` (necesita Python) o directamente `index.html`. También empieza de cero.

**Para sincronizar tu avance entre tus equipos** (opcional): usá `sincronizacion/Codigo.gs` en tu propia cuenta de Google.
Antes de pegarlo en script.google.com, cambiá `CAMBIA-ESTE-CODIGO` por un código tuyo; las instrucciones están al
principio del archivo. Después, en la guía: **Mi progreso → Sincronización entre equipos**, con tu URL y tu código.
No uses el enlace de sincronización de otra persona: llevaría su código y verías (y cambiarías) su avance.
