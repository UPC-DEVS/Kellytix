# <img src="src/frontend/public/favicon.png" alt="" width="32" height="32"> Kellytix

Kellytix es un proyecto académico de análisis de fútbol europeo. Combina resultados históricos y cuotas del mercado 1X2 (victoria local, empate o victoria visitante) para estudiar oportunidades de valor. El flujo previsto estima probabilidades con aprendizaje automático, las compara con las cuotas y aplica el criterio de Kelly para expresar una sugerencia en unidades del capital disponible. El análisis es informativo y la aplicación no ejecuta apuestas.

## Estado del proyecto

- **Frontend.** Dashboard adaptable con navegación, indicadores y estados vacíos para rentabilidad y oportunidades.
- **Datos.** Scripts de Python para combinar y limpiar resultados y cuotas, calcular Elo y otras variables previas a cada partido, y guardar los datos en SQLite con SQLAlchemy. El histórico cubre las primeras divisiones de Inglaterra, España, Italia, Alemania y Francia.
- **En desarrollo.** La arquitectura prevé una API en FastAPI, un modelo predictivo, el cálculo de valor esperado (EV) y la evaluación sobre datos históricos (_backtesting_). El Dashboard actual funciona de manera independiente.

## Dashboard

### Escritorio

![Dashboard con navegación lateral, indicadores y estados vacíos de rentabilidad y oportunidades](docs/assets/readme/dashboard-escritorio.png)

### Móvil

<img src="docs/assets/readme/dashboard-movil.png" alt="Dashboard móvil con el resumen, los estados vacíos y la navegación inferior" width="340">

## Ejecutar en local

### Frontend

Necesitas Git, pnpm y una versión de Node.js compatible con Vite 8 (20.19 o superior dentro de la rama 20, o 22.12 en adelante).

```bash
git clone https://github.com/UPC-DEVS/Kellytix.git
cd Kellytix/src/frontend
pnpm install --frozen-lockfile
pnpm dev
```

Abre [http://localhost:5173](http://localhost:5173) o la dirección que imprima Vite. Desde la misma carpeta puedes ejecutar `pnpm build` para compilar y `pnpm lint` para revisar el código.

### Datos históricos y SQLite

Desde la raíz del repositorio, crea un entorno virtual de Python e instala las dependencias.

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

En PowerShell, el comando de activación es `.\.venv\Scripts\Activate.ps1`.

Descarga manualmente `matches.csv` en `data/raw/` y guarda las cuotas en `data/raw/odds/<temporada>/<liga>.csv`. Los archivos de origen y procesados, así como `kellytix.db`, se mantienen en el entorno local. [Fuentes de datos](guides/fuente-de-datos.md)

```bash
python scripts/crear-dataset.py
python scripts/clean-data.py
python scripts/verificar-dataset.py
python scripts/build-features.py
python scripts/calcular-elo.py
python database/connection.py
python scripts/load-db.py
python scripts/load-features.py
```

La base incluye los partidos históricos y las variables versionadas para preparar el entrenamiento. Los pasos de descarga, configuración y comprobación están en la [guía de inicialización de la base de datos](guides/GUIA_INICIALIZACION_BASE_DATOS.md).

## Estructura y documentación

| Ruta                             | Contenido                                                                                                                                                                                                                                                                         |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`src/frontend/`](src/frontend/) | Interfaz web con React, TypeScript, Vite y shadcn/ui.                                                                                                                                                                                                                             |
| [`scripts/`](scripts/)           | Preparación, validación y carga de los datos históricos.                                                                                                                                                                                                                          |
| [`database/`](database/)         | Modelos de SQLAlchemy y conexión a SQLite.                                                                                                                                                                                                                                        |
| [`docs/`](docs/)                 | [Descripción del proyecto](docs/01-project/01-project_overview.md), [requisitos](docs/02-requirements/requirements.csv), [arquitectura](docs/03-architecture/deployment-and-component-diagram/deployment-and-component-diagram.md) y [mockups](docs/03-architecture/ui-mockups/). |
| [`guides/`](guides/)             | Guías de preparación de datos y colaboración.                                                                                                                                                                                                                                     |
