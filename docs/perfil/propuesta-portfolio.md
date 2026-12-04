# Propuesta de actualización del portfolio (mati-dev.cl)
Preparada por Vega el 2026-11-17 a partir de `src/i18n/es.json` y de los commits de 2026. Vega no edita `src/`: estos cambios los aplica quien tenga el repo, con preview y aprobación de Mati.

## Cómo se calculan las barras
Los componentes `BarSectionContent*.jsx` convierten `experience_time` en meses y dibujan cada barra relativa a la tecnología con más meses (mínimo 8 %). Hoy el máximo es Linux con 36 meses. Basta con actualizar `experience_time`; los porcentajes salen solos.

| Tecnología | experience_time actual | Propuesto | Barra resultante |
|---|---|---|---|
| Linux | 3 AÑOS | sin cambio | 100 % |
| React, NodeJs, ExpressJs | 2 AÑOS | sin cambio | 67 % |
| Tailwind, MongoDB, Docker, PostgreSQL, ML | 1 AÑO | sin cambio | 33 % |
| FastAPI, SQLAlchemy | 8 MESES | 9 MESES | 25 % |
| OracleSQL | 8 MESES | sin cambio | 22 % |
| Cloudflare | 6 MESES | sin cambio | 17 % |
| NextJs, Prisma, AWS, Informatica PowerCenter, Power BI | 4 MESES | sin cambio | 11 % |
| TypeScript (nuevo) | — | 9 MESES | 25 % |
| Zustand (nuevo) | — | 9 MESES (inicio sin confirmar) | 25 % |
| Alembic, Pytest, Vitest (nuevos) | — | meses por confirmar con Mati | — |

Meses contados desde febrero de 2026 (Apiux), a noviembre de 2026.

## Experiencia de Anticipa (`job_experiences[0]`)
- `description` (es): "Desarrollo full stack para el sector salud público (FONASA). Construyo interfaces con React, TypeScript, Tailwind y Zustand, y APIs con Python, FastAPI y SQLAlchemy sobre PostgreSQL, con migraciones en Alembic, sesión JWT con acceso por rol y almacenamiento en S3. Participo en SAFED, Fonasa Tasks e inscripción de prestadores, y aporto a la librería de componentes compartida. Pruebas con Pytest y Vitest."
- `description` (en): "Full-stack development for Chile's public health sector (FONASA). I build interfaces with React, TypeScript, Tailwind and Zustand, and APIs with Python, FastAPI and SQLAlchemy on PostgreSQL, with Alembic migrations, JWT sessions with role-based access and S3 storage. I work on SAFED, Fonasa Tasks and provider enrollment, and contribute to the shared component library. Tests with Pytest and Vitest."
- `duration`: "6 MESES" → "8 MESES".
- `frameworks`: ["FastAPI", "SQLAlchemy", "PostgreSQL", "React", "TypeScript", "Tailwind", "Zustand", "Alembic"].

## Resumen (`body.resume`, el `about_me_es.txt`)
- es: "Ingeniero Civil Informático y Desarrollador Full-Stack en Anticipa S.A., donde desarrollo sistemas para Fonasa con React, TypeScript, Tailwind y Zustand en el front, y Python, FastAPI, SQLAlchemy y PostgreSQL en el back, con migraciones en Alembic y pruebas con Pytest y Vitest. Antes trabajé con el stack MERN, Node.js, Docker, CI/CD, ETL (Informatica PowerCenter), SQL, Power BI y AWS, e integré tecnologías distribuidas como Stellar y Soroban. Incorporo agentes de IA en mi flujo de desarrollo y me formo en ciberseguridad. Me motivan la mejora continua, la eficiencia de los procesos y la adopción de nuevas tecnologías."
- en: "Computer Science Engineer and Full-Stack Developer at Anticipa S.A., building systems for Fonasa with React, TypeScript, Tailwind and Zustand on the front end, and Python, FastAPI, SQLAlchemy and PostgreSQL on the back end, with Alembic migrations and tests in Pytest and Vitest. Previously I worked with the MERN stack, Node.js, Docker, CI/CD, ETL (Informatica PowerCenter), SQL, Power BI and AWS, and integrated distributed technologies such as Stellar and Soroban. I use AI agents in my development workflow and I am training in cybersecurity. I am driven by continuous improvement, efficient processes and adopting new technologies."

## Diferencias de fechas entre el portfolio y LinkedIn
El portfolio es la fuente más reciente, así que los CV usan sus fechas. LinkedIn queda por corregir:
- Forcast: portfolio julio a noviembre 2025; LinkedIn dice diciembre.
- Psys: portfolio marzo a junio 2023; LinkedIn dice julio.
- Universidad: portfolio enero 2020 a enero 2026; LinkedIn marzo 2020 a diciembre 2025. Los CV dicen 2020 a 2025.

## Nueva pestaña "Documentos" en el ranger (pedido de Mati, 2026-11-17 23:27, ajustado 23:31)
Idea: una cuarta opción en la columna izquierda del ranger, junto a "Experiencia laboral", "Formación" y "Proyectos personales".
- Columna del medio: lista de documentos por nombre (CV profesional, CV de presentación).
- Columna derecha: descripción corta, botón "Descargar" (enlace con `download`) y, para el CV de presentación, una vista previa del SVG dentro de la plataforma (por ejemplo `<img src="/docs/cv_presentacion_2026.svg">` con zoom o un modal). Se ofrecen las dos versiones: SVG (vista previa) y PDF (descarga).
- Flujo del CV de presentación: Vega entrega el texto en `docs/perfil/cv_presentacion_<año>.txt` → Mati lo rellena en Figma y exporta el SVG → Mati se lo pasa a Vega, que lo deja en `docs/perfil/` → el script lo convierte a PDF → se publican SVG y PDF en `public/docs/`.
- El SVG `docs/perfil/cv_presentacion_2026.svg` que hizo Vega era solo un borrador y no se sube: lo reemplaza el que exporte Mati.
- Archivos servidos desde `public/docs/`. El PDF del CV Harvard requiere compilar antes (`pdflatex` o `tectonic`, hoy no instalados).
- Textos en `es.json` y `en.json`: `ranger.options` suma "Documentos" / "Documents", y una lista nueva `documents` con `name`, `description`, `file`.
- Probar en local con `npm run dev` en un pane visible y revisar en el navegador, antes del commit.
Lo implementa el agente del repo (edita `src/` y `public/`), con preview y aprobación de Mati. Vega no edita código.
