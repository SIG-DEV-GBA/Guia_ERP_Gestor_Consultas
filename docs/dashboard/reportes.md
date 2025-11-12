---
sidebar_position: 2
---

# Generar y Exportar Reportes

El sistema te permite **exportar todos los datos del Dashboard en formato Excel** para realizar análisis avanzados, crear presentaciones y compartir información con tu equipo.

![Botón Exportar Excel](/img/screenshots/dashboard/metricas/generar_excel.png)

---

## Cómo Exportar el Reporte

### Paso 1: Acceder al Botón de Exportación

En la sección **"Reportes & Analytics"** del Dashboard, encontrarás en la parte superior derecha el botón verde **"Exportar Excel"**.

### Paso 2: Generar el Reporte

1. Haz clic en el botón **"Exportar Excel"**
2. El sistema generará automáticamente el informe con todos los datos actuales
3. El archivo se descargará con el nombre `consultas-dashboard.xlsx`

:::info Datos en Tiempo Real
El Excel se genera con los **datos del momento exacto** en que haces clic. Si necesitas información actualizada, simplemente vuelve a exportar.
:::

---

## Contenido del Reporte Excel

El archivo Excel contiene **múltiples pestañas** con diferentes tipos de información, desde datos brutos hasta estadísticas procesadas.

### Pestañas del Excel

El reporte incluye las siguientes pestañas:

1. **📋 Resumen de Consultas** - Listado completo de todas las consultas con datos detallados
2. **📊 Estadísticas** - Métricas, gráficos y análisis agregados

---

## Pestaña 1: Resumen de Consultas

![Resumen de Consultas](/img/screenshots/dashboard/metricas/excel1.png)

Esta pestaña contiene el **listado completo** de todas las consultas con información detallada de cada ciudadano y su asesoramiento.

### Columnas Incluidas

La tabla incluye las siguientes columnas organizadas por categorías:

**Información del Asesoramiento:**
- **Nº:** Número de fila
- **Tipo de Asesoramiento:** Tipo de contacto (email, teléfono, presencial, etc.)
- **Número de ficha:** Identificador único de la consulta

**Datos del Ciudadano:**
- **Ciudadano:** Nombre completo del ciudadano
- **Email de Contacto:** Dirección de correo electrónico
- **Teléfono:** Número de contacto

**Datos Demográficos:**
- **Año de Nacimiento:** Año de nacimiento del ciudadano
- **Edad:** Edad calculada
- **Sexo:** Género (Hombre/Mujer)
- **País:** País de origen
- **Comunidad Autónoma:** Comunidad autónoma de residencia
- **Provincia:** Provincia de residencia
- **Municipio:** Municipio de residencia

**Columnas Adicionales:**
La tabla continúa con más columnas a la derecha (indicado por la columna naranja) que pueden incluir:
- Estado de la consulta
- Fecha de recepción
- Fecha de respuesta
- Categoría
- Portal de origen
- Operador asignado
- Notas internas
- Y más campos según la configuración del sistema

### Características de esta Pestaña

#### Datos Completos
Cada fila representa una consulta individual con **toda la información disponible** del ciudadano y el caso.

#### Formato de Tabla
Los datos están organizados en **formato de tabla de Excel**, lo que permite:
- **Filtrar** por cualquier columna
- **Ordenar** por diferentes criterios
- **Buscar** información específica
- **Crear tablas dinámicas** para análisis personalizado

#### Información Sensible
:::warning Privacidad
Esta pestaña contiene **datos personales sensibles** (nombres, emails, teléfonos). Maneja este archivo con confidencialidad y compártelo solo con personal autorizado.
:::

### Usos de esta Pestaña

**1. Análisis Detallado por Caso**
Busca consultas específicas por nombre, email o número de ficha para revisar casos individuales.

**2. Segmentación por Demografía**
Filtra por:
- Provincia o municipio para análisis geográfico
- Edad o sexo para identificar perfiles de usuarios
- Comunidad autónoma para reportes regionales

**3. Tablas Dinámicas**
Usa estos datos para crear tablas dinámicas personalizadas:
- Consultas por provincia y categoría
- Distribución por edad y tipo de asesoramiento
- Análisis de volumen por municipio

**4. Exportación Selectiva**
Filtra los datos que necesitas y copia solo esas filas a otro archivo para compartir información específica sin exponer todos los datos.

**5. Validación de Datos**
Verifica la calidad de los datos:
- Campos vacíos ("No especificada")
- Duplicados
- Datos incompletos que requieren actualización

---

## Pestaña 2: Estadísticas

![Contenido del Reporte Excel](/img/screenshots/dashboard/metricas/excel_estadiscticas1.png)

Esta pestaña contiene un **reporte estadístico completo** con formato profesional y visualizaciones.

### Encabezado del Reporte

**REPORTE ESTADÍSTICO DE CONSULTAS**

Incluye la fecha y hora exacta de generación, por ejemplo:
```
Generado el: martes, 11 de noviembre de 2025, 14:08
```

---

## Estructura de la Pestaña de Estadísticas

### 📊 RESUMEN GENERAL

**Columnas:**
- **Indicador:** Nombre de la métrica
- **Total:** Número total de consultas
- **Respondidas:** Consultas con respuesta enviada
- **Resueltas:** Consultas completadas y cerradas
- **% Resolución:** Porcentaje de efectividad
- **Gráfico:** Representación visual
- **Detalles:** Descripción del indicador

**Métricas incluidas:**

#### Total de Consultas
- **Total:** 23 consultas
- **Respondidas:** 7
- **Resueltas:** 12
- **% Resolución:** 52%
- **Descripción:** Base de datos completa

#### Tasa de Resolución Global
- **Total:** 23 consultas
- **Respondidas:** 7
- **Resueltas:** 12
- **% Resolución:** 52%
- **Descripción:** Indicador de efectividad

:::tip Interpretación
Una tasa de resolución del 52% indica que más de la mitad de las consultas se han completado exitosamente. Valores superiores al 70% se consideran excelentes.
:::

---

### 📁 DISTRIBUCIÓN POR ESTADO

Desglose detallado de consultas según su estado actual:

#### Pendientes
- **Total:** 7 consultas
- **Respondidas:** 0
- **Resueltas:** 0
- **% Resolución:** 0%
- **Estado:** Sin asignar o iniciar
- **Gráfico:** Barra vacía (sin progreso)

#### En Proceso
- **Total:** 4 consultas
- **Respondidas:** 0
- **Resueltas:** 0
- **% Resolución:** 0%
- **Estado:** Siendo atendidas
- **Gráfico:** Barra vacía (en trabajo)

#### Respondidas
- **Total:** 7 consultas
- **Respondidas:** 7
- **Resueltas:** 7
- **% Resolución:** 100%
- **Estado:** Esperando usuario
- **Gráfico:** Barra completa (negro)

#### Cerradas
- **Total:** 5 consultas
- **Respondidas:** 0
- **Resueltas:** 5
- **% Resolución:** 100%
- **Estado:** Completadas
- **Gráfico:** Barra completa (negro)

:::info Lectura del Gráfico
- **Barra negra completa:** Estado completado (100%)
- **Barra punteada/vacía:** En progreso o sin iniciar (0%)
- **Longitud de barra:** Proporcional al porcentaje de resolución
:::

---

## Secciones Adicionales del Excel

Aunque no se muestran en la imagen, el Excel también incluye:

### 📈 Tendencias Semanales
- Variación porcentual de consultas totales
- Variación de consultas cerradas
- Variación de consultas en proceso
- Comparativa con períodos anteriores

### ⏱️ Tiempos de Respuesta
- Tiempo promedio global
- Tiempo promedio por prioridad (Urgente, Alta, Normal)
- Cumplimiento de SLA por nivel

### 📊 Distribución Detallada
- Por categorías de consulta
- Por portales de origen (General, Familias, Mayores, etc.)
- Porcentajes y cantidades absolutas

### 📋 Datos Brutos
- Listado completo de todas las consultas
- Todos los campos disponibles
- Ideal para crear tablas dinámicas personalizadas

---

## Usos del Reporte Excel

### 📊 Análisis Offline
Trabaja con los datos sin necesidad de estar conectado al sistema. Ideal para reuniones o presentaciones fuera de la oficina.

### 📈 Presentaciones
Crea gráficos personalizados para reuniones con supervisores o el equipo. El formato profesional del reporte está listo para compartir.

### 📅 Histórico
Guarda copias periódicas (semanales, mensuales) para comparar la evolución en el tiempo y detectar tendencias.

### 🔄 Tablas Dinámicas
Usa la hoja de datos brutos para crear análisis personalizados con tablas dinámicas de Excel según tus necesidades específicas.

### 📤 Compartir
Envía datos a supervisores, departamentos externos o stakeholders que no tienen acceso directo al sistema.

### 📋 Informes Mensuales
Incluye las estadísticas en informes mensuales o trimestrales de gestión para mostrar el desempeño del equipo.

---

## Análisis del Excel

### Cómo Usar el Reporte

#### 1. Revisar el Resumen General
Empieza por la sección de **Resumen General** para obtener una visión global del estado de las consultas.

#### 2. Analizar Distribución por Estado
Revisa la sección de **Distribución por Estado** para identificar:
- ¿Hay muchas consultas pendientes que necesitan asignación?
- ¿Las consultas en proceso están avanzando?
- ¿Se están cerrando consultas adecuadamente?

#### 3. Identificar Cuellos de Botella
Los gráficos te ayudan a visualizar rápidamente:
- Estados con 0% de resolución (áreas de mejora)
- Estados con 100% (procesos funcionando bien)

#### 4. Crear Gráficos Personalizados
Usa los datos para crear tus propios gráficos:
- Gráficos de barras por estado
- Gráficos circulares de distribución
- Gráficos de tendencias temporales

#### 5. Filtrar y Ordenar
Usa las funcionalidades de Excel para:
- Filtrar por estado específico
- Ordenar por porcentaje de resolución
- Buscar patrones o anomalías

---

## Casos de Uso Comunes

### Caso 1: Reunión Semanal de Equipo
**Objetivo:** Mostrar el progreso del equipo durante la semana

**Pasos:**
1. Exporta el reporte al final de cada semana (ej: viernes)
2. Compara con el reporte de la semana anterior
3. Presenta las métricas de Resumen General
4. Discute los estados con 0% de resolución
5. Celebra las mejoras y define acciones correctivas

### Caso 2: Informe Mensual para Supervisores
**Objetivo:** Documentar el desempeño mensual

**Pasos:**
1. Exporta el último día del mes
2. Guarda con nombre descriptivo: `Reporte-Consultas-Nov-2025.xlsx`
3. Crea gráficos adicionales si es necesario
4. Incluye análisis de tendencias vs. mes anterior
5. Envía por email con observaciones clave

### Caso 3: Identificar Necesidades de Recursos
**Objetivo:** Determinar si el equipo necesita más personal

**Pasos:**
1. Exporta reportes durante varios períodos
2. Analiza la tendencia de "Pendientes" y "En Proceso"
3. Si aumentan consistentemente → considerar más recursos
4. Si disminuyen → equipo está gestionando bien la carga
5. Usa los datos para justificar solicitudes de personal

### Caso 4: Análisis de Calidad
**Objetivo:** Evaluar la calidad de las respuestas

**Pasos:**
1. Revisa la "Tasa de Resolución Global"
2. Compara "Respondidas" vs "Resueltas"
3. Si hay muchas respondidas pero pocas resueltas → revisar calidad
4. Identifica patrones en consultas que no se cierran
5. Define acciones de mejora (plantillas, formación, etc.)

---

## Consejos y Mejores Prácticas

### 📅 Exportación Regular
Establece una rutina de exportación:
- **Diaria:** Para equipos de alto volumen
- **Semanal:** Para seguimiento regular (recomendado)
- **Mensual:** Para informes oficiales

### 📂 Nomenclatura de Archivos
Usa nombres descriptivos para encontrar archivos fácilmente:
```
Reporte-Consultas-2025-11-11.xlsx
Reporte-Semanal-Sem-45-2025.xlsx
Reporte-Mensual-Noviembre-2025.xlsx
```

### 💾 Respaldo
Guarda los reportes en una carpeta compartida del equipo:
```
📁 Reportes CRM/
  📁 2025/
    📁 Noviembre/
      📄 Reporte-11-11-2025.xlsx
      📄 Reporte-18-11-2025.xlsx
```

### 📊 Crear Dashboard Comparativo
Usa varios reportes para crear un dashboard en Excel que compare:
- Semanas del mes actual
- Meses del año actual
- Año actual vs año anterior

### ⚠️ Privacidad de Datos
El reporte contiene información sensible:
- No lo compartas públicamente
- Envía solo a personal autorizado
- Elimina hojas con datos personales si es necesario antes de compartir

---

## Próximos Pasos

Ahora que sabes generar y analizar reportes, explora cómo puedes mejorar tus respuestas con [plantillas de respuesta](../plantillas/crear).

:::tip ¿Necesitas ayuda?
Si tienes dudas sobre cómo interpretar alguna métrica del reporte, consulta la sección de [Métricas del Dashboard](./metricas) para más detalles.
:::
