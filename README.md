# Kellytix

Motor cuantitativo de análisis deportivo y **Value Betting (EV+)** desarrollado en Python. Integra pipelines ETL sobre históricos de las principales ligas europeas de fútbol, ingeniería de características (*feature engineering*), modelado predictivo con Machine Learning y gestión matemática de bankroll mediante el **Criterio de Kelly**.

---

## Arquitectura y Estructura del Repositorio

El proyecto sigue una arquitectura modular separando la documentación de diseño, los pipelines de datos, el modelado ORM y la capa de aplicación:

```text
Kellytix/
├── database/          # Modelos ORM (SQLAlchemy), conexión y esquema SQLite
├── docs/              # Especificación de requisitos, diagramas UML y manual Scrum
├── guides/            # Guías metodológicas y convenciones del proyecto
├── scripts/           # Scripts ETL de extracción, limpieza, carga y build_features.py
├── src/               # Código fuente de la API backend (FastAPI) y frontend
├── tests/             # Pruebas unitarias y validación de integridad de datos
├── .gitignore
└── requirements.txt   # Dependencias del entorno Python
```

---

## Stack Tecnológico

* **Lenguaje:** Python 3.11+
* **Ingeniería de Datos (ETL):** Pandas, NumPy
* **Persistencia y ORM:** SQLite, SQLAlchemy
* **Modelado Predictivo y Matemático:** Regresión Logística / Random Forest, Valor Esperado ($EV+$) y Criterio de Kelly
* **Backend (en planificación):** FastAPI
* **Control de Versiones y Metodología:** Git/GitHub (flujo por ramas `feature/*` y revisión por Pull Request) bajo marco ágil **Scrum**

---

## Estado del Proyecto (Roadmap por Sprints)

### Sprint 0: Preparación, Entorno y Documentación (Completado)
* Configuración de organización y protección de rama `main` mediante Pull Requests.
* Definición de requisitos funcionales y no funcionales (`/docs`).
* Modelado UML de casos de uso, flujo, despliegue y modelo lógico de base de datos (`usuarios`, `partidos_historico`, `modelos_predictivos`, `predicciones_log`).

### Sprint 1: Pipeline de Datos e Ingeniería ETL (En curso)
* **Extracción y limpieza:** Unificación de datasets históricos de partidos y cuotas, normalización de encabezados y eliminación de registros incompletos.
* **Base de datos relacional:** Implementación de modelos en SQLAlchemy y carga estructurada en base de datos local SQLite.
* **Ingeniería de variables (`scripts/build_features.py`):** Construcción de variables históricas previas al partido (*rolling features* sin fuga de datos / *data leakage*), incluyendo rachas de resultados, promedios de goles anotados/recibidos y días de descanso por equipo.
* **Control de calidad:** Validación de esquemas mediante aserciones y revisión de código entre pares antes de fusionar a `main`.

### Próximos Sprints
* **Sprint 2:** Entrenamiento, calibración probabilística y evaluación de modelos de Machine Learning.
* **Sprint 3:** Motor de detección de *Value Bets* ($P_{\text{modelo}} \times \text{Cuota} > 1$) y cálculo de *stake* fraccional con Criterio de Kelly.
* **Sprint 4:** Exposición de endpoints en FastAPI e integración con el panel web de visualización.

---

## Instalación y Configuración Local

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/UPC-DEVS/Kellytix.git](https://github.com/UPC-DEVS/Kellytix.git)
   cd Kellytix
   ```

2. **Crear y activar el entorno virtual:**
   ```bash
   python -m venv venv
   source venv/bin/activate      # Linux / macOS
   # venv\Scripts\activate       # Windows
   ```

3. **Instalar dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

---

## Flujo de Contribución (Git Workflow)

* La rama `main` está protegida; no se permiten *commits* directos.
* Todo desarrollo nuevo se trabaja en una rama dedicada (`feature/<nombre-tarea>` o `fix/<nombre-tarea>`).
* Al finalizar, se abre un **Pull Request** hacia `main` siguiendo las convenciones de *commits* del repositorio (`.agents/skills/commit-conventions`) y requiere revisión de código antes del *merge*.

---

## Equipo de Desarrollo

* **Daniel Seguanes** (`@Jesusdanielseg`)
* **Santiago Fonseca** (`@SAFB76`)
* **Carlos Acosta** (`@Carlosaac23`)
