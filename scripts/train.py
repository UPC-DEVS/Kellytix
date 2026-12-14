"""Tareas 2.1, 2.2 y 2.3: separar los datos, entrenar el modelo base y calcular probabilidades."""

import argparse
import sqlite3
from contextlib import closing
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, log_loss
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

BASE_DE_DATOS = Path(__file__).resolve().parents[1] / "kellytix.db"

# Variables que el modelo puede ver: todas se conocen ANTES del partido
VARIABLES = [
    "puntos_ult5_local", "puntos_ult5_visitante",
    "goles_favor_ult5_local", "goles_favor_ult5_visitante",
    "goles_contra_ult5_local", "goles_contra_ult5_visitante",
    "dias_descanso_local", "dias_descanso_visitante",
    "elo_propio_local", "elo_propio_visitante",
]
CUOTAS_B365 = ["cuota_b365_local", "cuota_b365_empate", "cuota_b365_visitante"]
ORDEN = ["H", "D", "A"]  # local, empate, visitante
NOMBRES = ["prob_local", "prob_empate", "prob_visitante"]


def cargar_datos(ruta, version):
    """2.1 (parte 1): lee de la base de datos los partidos con sus variables."""
    columnas = ", ".join(f"f.{v}" for v in VARIABLES)
    cuotas = ", ".join(f"p.{c}" for c in CUOTAS_B365)
    consulta = f"""
        SELECT p.id_partido, p.fecha, p.liga, p.equipo_local, p.equipo_visitante,
               p.resultado_final, {cuotas}, {columnas}
        FROM partidos_historico p
        JOIN partidos_features f ON f.id_partido = p.id_partido
        WHERE f.version = ?
        ORDER BY p.fecha, p.id_partido
    """
    with closing(sqlite3.connect(ruta)) as conexion:
        return pd.read_sql_query(consulta, conexion, params=(version,), parse_dates=["fecha"])


def perdida(y, probabilidades):
    """Log loss (menor es mejor). scikit-learn exige las columnas en orden alfabético: A, D, H."""
    alfabetico = np.asarray(probabilidades)[:, ::-1]  # de [H, D, A] a [A, D, H]
    return log_loss(y, alfabetico, labels=["A", "D", "H"])


def separar(datos, corte):
    """2.1 (parte 2): separa X (variables) e y (resultado) en entrenamiento y prueba."""
    X = datos[VARIABLES]
    y = datos["resultado_final"]
    if corte:
        es_prueba = datos["fecha"] >= pd.Timestamp(corte)
        return X[~es_prueba], X[es_prueba], y[~es_prueba], y[es_prueba]
    # 80% / 20% en orden cronológico: lo más reciente queda para probar
    return train_test_split(X, y, test_size=0.2, shuffle=False)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--database", type=Path, default=BASE_DE_DATOS, help="Archivo SQLite.")
    parser.add_argument("--version", default="v1", help="Versión de las variables en partidos_features.")
    parser.add_argument("--corte", help="Fecha AAAA-MM-DD: antes entrena, desde esa fecha prueba.")
    args = parser.parse_args()

    # ---- 2.1 Separación de datos ----
    datos = cargar_datos(args.database, args.version)
    assert len(datos) > 0, "No hay filas: ejecuta load-db.py y load-features.py"
    assert not datos[VARIABLES].isna().any().any(), "Hay variables vacías"
    X_train, X_test, y_train, y_test = separar(datos, args.corte)
    f_train, f_test = datos.loc[X_train.index, "fecha"], datos.loc[X_test.index, "fecha"]
    assert f_train.max() <= f_test.min(), "El entrenamiento no puede ser posterior a la prueba"

    print("2.1 SEPARACIÓN DE DATOS")
    print(f"Partidos en la base: {len(datos)} | variables (X): {len(VARIABLES)}")
    print(f"Entrenamiento: {len(X_train)} partidos ({f_train.min().date()} a {f_train.max().date()})")
    print(f"Prueba:        {len(X_test)} partidos ({f_test.min().date()} a {f_test.max().date()})")
    reparto = pd.DataFrame({
        "entrenamiento": y_train.value_counts(normalize=True),
        "prueba": y_test.value_counts(normalize=True),
    }).reindex(ORDEN).mul(100).round(1)
    print("Resultados (%) [H local, D empate, A visitante]:")
    print(reparto.to_string())

    # ---- 2.2 Modelo base ----
    modelo = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
    modelo.fit(X_train, y_train)
    prediccion = modelo.predict(X_test)
    mas_frecuente = y_train.mode()[0]

    print("\n2.2 MODELO BASE (regresión logística)")
    print(f"Accuracy del modelo: {accuracy_score(y_test, prediccion):.4f}")
    print(f"Accuracy de referencia (siempre '{mas_frecuente}'): {np.mean(y_test == mas_frecuente):.4f}")
    matriz = pd.DataFrame(
        confusion_matrix(y_test, prediccion, labels=ORDEN),
        index=[f"real_{n}" for n in ("local", "empate", "visitante")],
        columns=[f"pred_{n}" for n in ("local", "empate", "visitante")],
    )
    print("Matriz de confusión (filas = lo que pasó, columnas = lo que predijo):")
    print(matriz.to_string())

    # ---- 2.3 Probabilidades ----
    crudas = modelo.predict_proba(X_test)
    probabilidades = pd.DataFrame(crudas, columns=list(modelo.classes_))[ORDEN]
    probabilidades.columns = NOMBRES
    probabilidades.index = X_test.index
    assert np.allclose(probabilidades.sum(axis=1), 1.0), "Las probabilidades no suman 1"

    print("\n2.3 PROBABILIDADES (predict_proba)")
    print(f"Orden interno del modelo: {list(modelo.classes_)} -> se reordena a {ORDEN}")
    ejemplo = datos.loc[X_test.index[-3:], ["fecha", "equipo_local", "equipo_visitante", "resultado_final"]]
    print(pd.concat([ejemplo, probabilidades.loc[ejemplo.index].round(3)], axis=1).to_string(index=False))
    print("Promedio de probabilidad vs frecuencia real en la prueba (%):")
    medias = probabilidades.mean().mul(100).round(1).tolist()
    reales = y_test.value_counts(normalize=True).reindex(ORDEN).mul(100).round(1).tolist()
    print(pd.DataFrame({"modelo": medias, "real": reales}, index=NOMBRES).to_string())

    # Error de las probabilidades (log loss, menor es mejor)
    frecuencias = y_train.value_counts(normalize=True).reindex(ORDEN).to_numpy()
    sin_info = np.tile(frecuencias, (len(y_test), 1))
    print(f"\nLog loss del modelo: {perdida(y_test, probabilidades):.4f}")
    print(f"Log loss sin información (frecuencias de entrenamiento): {perdida(y_test, sin_info):.4f}")
    cuotas = datos.loc[X_test.index, CUOTAS_B365].dropna()
    if len(cuotas):
        inversas = 1 / cuotas
        mercado = inversas.div(inversas.sum(axis=1), axis=0).to_numpy()
        print(f"Log loss del mercado (Bet365 sin margen, {len(cuotas)} partidos): "
              f"{perdida(y_test.loc[cuotas.index], mercado):.4f} "
              f"| modelo en esos mismos partidos: "
              f"{perdida(y_test.loc[cuotas.index], probabilidades.loc[cuotas.index]):.4f}")


if __name__ == "__main__":
    main()
