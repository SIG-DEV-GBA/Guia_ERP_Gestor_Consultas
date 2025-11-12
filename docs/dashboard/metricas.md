---
sidebar_position: 1
---

# Métricas del Dashboard

El Dashboard te ofrece una vista completa del estado de las consultas mediante un **bento grid** con estadísticas en tiempo real.

![Vista General de Métricas](/img/screenshots/dashboard/metricas/metricas1.png)

## Visión General

### Total de Consultas
**Número total acumulado** de consultas recibidas en el sistema. Te permite ver el volumen total de trabajo gestionado.

### Recibidas Hoy
**Consultas nuevas recibidas** en el día actual. Útil para conocer la carga de trabajo diaria.

### Tasa de Resolución
**Porcentaje de consultas cerradas** con éxito del total. Indica la eficiencia del equipo en resolver las consultas.

---

## Estados de Consultas

### 🟠 Pendientes
**Consultas esperando asignación.** Todavía no han sido asignadas a ningún operador. Requieren revisión para asignarlas al equipo correspondiente.

### 🔵 En Proceso
**Consultas en atención activa.** Ya están asignadas a un operador que está trabajando en ellas.

### 🟢 Respondidas
**Consultas con respuesta enviada.** El operador ya ha enviado una respuesta al ciudadano, pero la consulta sigue abierta para posibles seguimientos.

### ⚫ Cerradas
**Consultas completadas y cerradas.** Finalizadas correctamente, sin necesidad de más acciones.

### 🔴 Urgentes
**Consultas que requieren atención inmediata.** Marcadas como prioritarias por su naturaleza o tiempo de espera.

---

## Tiempo de Respuesta

### ⏱️ Tiempo Promedio
**Tiempo medio** que tarda el equipo en dar la **primera respuesta** a una consulta desde que se recibe.

![Tiempo de Respuesta por Prioridad](/img/screenshots/dashboard/metricas/metricas2.png)

#### Por Nivel de Prioridad:

- **Urgente:** Tiempo promedio de primera respuesta a consultas urgentes
- **Alta:** Tiempo promedio de primera respuesta a consultas de alta prioridad
- **Normal:** Tiempo promedio de primera respuesta a consultas normales

:::tip Objetivo
Mantener los tiempos de respuesta lo más bajos posible, especialmente en consultas urgentes y de alta prioridad.
:::

---

## Tendencia Semanal

![Tendencia Semanal](/img/screenshots/dashboard/metricas/metricas2.png)

Compara la evolución de las consultas respecto a la semana anterior:

### Consultas Totales
**Variación porcentual** del número total de consultas respecto a los últimos 7 días. Ayuda a identificar tendencias de aumento o disminución de la carga de trabajo.

### Cerradas
**Variación porcentual** de consultas cerradas respecto a la semana anterior. Indica si el equipo está mejorando en la finalización de casos.

### En Proceso
**Variación porcentual** de consultas en proceso respecto a la semana anterior. Útil para ver si se está acumulando trabajo pendiente.

---

## Cumplimiento SLA

![Cumplimiento SLA](/img/screenshots/dashboard/metricas/metricas2.png)

**SLA (Service Level Agreement)** son los objetivos de tiempo de respuesta comprometidos:

### Por Prioridad:

- **12h - Urgente (50%):** Tiempo típico de respuesta para consultas urgentes. El objetivo es responder en menos de 2 horas.
- **169h - Alta (90%):** Tiempo máximo esperado para consultas de alta prioridad. El objetivo es responder en menos de 24 horas.
- **Normal (25%):** Porcentaje de consultas normales respondidas dentro del objetivo de 72 horas.

:::info Interpretación
- ✅ **100% o cercano:** Excelente cumplimiento
- ⚠️ **Por debajo del 75%:** Revisar procesos y recursos
- 🔴 **Por debajo del 50%:** Situación crítica que requiere atención inmediata
:::

![Detalle de Cumplimiento SLA](/img/screenshots/dashboard/metricas/metricas3.png)

### Tasa de Reapertura
**Porcentaje de consultas** que se han reabierto después de ser cerradas.

- **0% indica excelente calidad:** Las consultas se resuelven correctamente a la primera.
- **Porcentaje alto indica problemas:** Puede significar respuestas incompletas o falta de seguimiento.

---

## Distribución

![Categorías y Portales](/img/screenshots/dashboard/metricas/metricas4.png)

### Categorías
**Distribución de consultas por tipo de temática:**

- Muestra qué áreas reciben más consultas
- Ayuda a identificar necesidades de recursos o plantillas específicas
- Ejemplos: vivienda, ayudas sociales, empleo, educación, etc.

### Portales
**Distribución de consultas por origen (portal web):**

- **General:** Consultas del portal principal
- **Familias:** Consultas específicas del portal de familias
- **Mayores:** Consultas del portal de mayores
- **Discapacidad:** Consultas del portal de discapacidad
- **Mujeres:** Consultas del portal de mujeres
- **Edadismo:** Consultas del portal de edadismo

:::tip Uso Estratégico
Estas métricas te ayudan a:
- Identificar portales con mayor demanda
- Asignar recursos según necesidad
- Crear plantillas específicas por categoría
- Detectar tendencias y anticipar necesidades
:::

---

## Actualización

Las métricas se actualizan en **tiempo real** conforme los operadores trabajan con las consultas. No es necesario recargar la página para ver los cambios.

---

## Próximos Pasos

Ahora que entiendes las métricas, puedes [generar reportes](./reportes) detallados para análisis más profundos.
