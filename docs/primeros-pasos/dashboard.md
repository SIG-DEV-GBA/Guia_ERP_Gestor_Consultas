---
sidebar_position: 3
---

# Dashboard General

Una vez dentro de la aplicación de Gestión de Consultas, la primera vista que verás es el **Dashboard General** - tu panel de control para supervisar todas las consultas.

![Dashboard de Gestión de Consultas](/img/screenshots/dashboard/dashboard-consultas_manager.png)

:::info Actualización en Tiempo Real
Verás un indicador **"🟢 Actualizando en tiempo real"** en la esquina superior derecha. Esto significa que las estadísticas se refrescan automáticamente sin necesidad de recargar la página.
:::

---

## 📊 Métricas Principales

En la parte superior del dashboard hay **5 tarjetas con métricas clave** que te dan una visión rápida del estado de las consultas:

### 📧 Total Consultas
- **Qué muestra**: Número total de consultas registradas en el sistema
- **Ejemplo**: 25 consultas
- **Color**: Azul
- **Descripción**: "Todas las consultas en el sistema"

### ⏰ Pendientes
- **Qué muestra**: Consultas que aún no han sido respondidas
- **Ejemplo**: 23 consultas
- **Color**: Naranja (⚠️ indica necesidad de atención)
- **Descripción**: "Esperando asignación o respuesta"
- **Acción requerida**: Estas consultas necesitan que un agente las revise y responda

### ✅ Respondidas
- **Qué muestra**: Consultas que ya tienen respuesta enviada al ciudadano
- **Ejemplo**: 2 consultas
- **Color**: Verde (✓ indica completado)
- **Descripción**: "Consultas ya resueltas"
- **Estado**: Pueden estar esperando feedback del ciudadano o listas para cerrar

### 🔴 Urgentes
- **Qué muestra**: Consultas marcadas con prioridad urgente
- **Ejemplo**: 5 consultas
- **Color**: Rojo/Rosa (⚡ máxima prioridad)
- **Descripción**: "Requieren atención inmediata"
- **SLA**: Estas consultas requieren respuesta en **&lt;2 horas**
- **Importante**: Prioriza estas consultas sobre las demás

### 📈 Recibidas Hoy
- **Qué muestra**: Cuántas consultas nuevas llegaron en el día actual
- **Ejemplo**: 0 consultas
- **Color**: Morado
- **Descripción**: "Consultas de día actual"
- **Actualización**: El contador se resetea automáticamente cada día a las 00:00

:::tip Interpretación de las Métricas
- Si ves **muchas Pendientes** y **pocas Respondidas**: Hay carga de trabajo acumulada que requiere atención
- Si hay **Urgentes**: Prioriza esas primero antes que las demás
- Si las **Recibidas Hoy** es alto: Indica un día de mucha demanda
:::

---

## Diseño del Dashboard

El dashboard está organizado en **2 columnas principales** para facilitar el trabajo:

```
┌─────────────────────────────────────────────────────────────┐
│  📊 Métricas (5 tarjetas)                                   │
├──────────────────────────────┬──────────────────────────────┤
│                              │                              │
│   📋 CONSULTAS RECIENTES     │   🎯 ACCIONES RÁPIDAS       │
│                              │                              │
│   • 9 últimas pendientes     │   • Ver Todas Consultas     │
│   • Vista previa             │   • Gestionar Plantillas    │
│   • Paginación               │   • Ver Reportes            │
│                              │   • Retención Datos         │
│                              │                              │
│                              │   📈 RESUMEN SISTEMA        │
│                              │   • Tasa resolución         │
└──────────────────────────────┴──────────────────────────────┘
```

---

## 📋 Columna Izquierda: Consultas Recientes

Esta sección muestra las **9 últimas consultas en estado pendiente** que han llegado al sistema, ordenadas de más reciente a más antigua.

### Tarjeta de Consulta

Cada consulta se presenta en una tarjeta con la siguiente información:

#### 👤 Información del Ciudadano
- **Nombre completo**: Ejemplo: "Rosette BISSO BISSO"
- **Badge "NUEVA"**:
  - Aparece en azul cuando es una consulta recién llegada
  - Indica que aún no ha sido vista por ningún agente
- **Email del remitente**: Se muestra en gris debajo del nombre
  - Formato: `nombre <email@dominio.com>`
  - Ejemplo: `prueba.s<prueba@solidaridadintergeneracional.es>`

#### 💬 Contenido de la Consulta
- **Vista previa del texto**: Se muestran las primeras 2-3 líneas de la consulta
- **Ejemplo**: *"Hola me llamo rosette por favor necesito que os pongáis en contacto conmigo y les explico"*
- **Limitación**: El texto completo se ve al hacer clic en la tarjeta

#### 📊 Metadatos
- **📅 Fecha de recepción**: Cuándo llegó la consulta
  - Ejemplo: "07 nov 2025"
  - Formato: DD MMM YYYY
- **🏷️ Estado**: Badge de color que indica el estado actual
  - "pendiente" (amarillo)
  - "en proceso" (azul)
  - "respondido" (verde)
  - Etc.
- **📁 Categoría**: Tipo de consulta detectado automáticamente por IA
  - Ejemplos: "otros", "vivienda", "ayudas", "prestaciones"
  - Ayuda a organizar y priorizar

### Navegación y Paginación

Al final de la lista de consultas encontrarás controles de navegación:

- **⬅️ Anterior**: Ver el grupo de 9 consultas anteriores
- **Números de página**: 1, 2, 3... (la página actual está resaltada)
- **➡️ Siguiente**: Ver el siguiente grupo de 9 consultas

**Ejemplo de uso:**
- Estás en página 1 (consultas 1-9)
- Haz clic en "2" para ver las consultas 10-18
- Haz clic en "Siguiente" para avanzar a la página siguiente

:::tip Acceso Rápido a Consultas
Haz clic en **cualquier parte de la tarjeta** para abrir la consulta en detalle y poder:
- Ver el texto completo
- Ver todo el historial de conversación
- Responder al ciudadano
- Cambiar el estado o prioridad
:::

---

## 🎯 Columna Derecha: Acciones Rápidas

Esta sección contiene **botones de acceso directo** a las páginas principales de la aplicación.

### 📧 Ver Todas las Consultas

- **Descripción**: "Gestionar y responder consultas"
- **Color**: Azul claro
- **¿Qué hace?**: Te lleva a la vista completa de consultas con:
  - Todas las consultas (no solo pendientes)
  - Filtros avanzados por estado, prioridad, portal
  - Buscador con IA
  - Opciones de ordenamiento
- **Cuándo usarlo**:
  - Cuando necesites ver todas las consultas, no solo las recientes
  - Para usar filtros específicos
  - Para buscar una consulta en particular

### 📄 Gestionar Plantillas

- **Descripción**: "Crear y editar plantillas de respuesta"
- **Color**: Morado
- **¿Qué hace?**: Accede a la biblioteca de plantillas predefinidas
- **Funciones**:
  - Ver todas las plantillas disponibles
  - Crear nuevas plantillas
  - Editar plantillas existentes
  - Ver estadísticas de uso
- **Cuándo usarlo**:
  - Para crear respuestas reutilizables
  - Ahorrar tiempo en consultas frecuentes
  - Estandarizar respuestas del equipo

### 📊 Ver Reportes

- **Descripción**: "Analítica, métricas y estadísticas"
- **Color**: Naranja
- **¿Qué hace?**: Abre la sección de reportes completos
- **Incluye**:
  - Gráficos detallados
  - Métricas avanzadas (MTTR, P50, P90)
  - Análisis por agente
  - Exportación a Excel
- **Cuándo usarlo**:
  - Para analizar el rendimiento del equipo
  - Generar informes para supervisores
  - Identificar tendencias y patrones

### 📂 Retención de Datos

- **Descripción**: "Archivado y limpieza automática"
- **Color**: Verde
- **¿Qué hace?**: Gestión de políticas de retención de datos
- **Funciones**:
  - Configurar tiempo de retención
  - Archivado automático
  - Limpieza de datos antiguos
  - Cumplimiento normativo (RGPD)
- **Cuándo usarlo**:
  - Solo administradores
  - Configuración de políticas de datos
  - Auditorías y cumplimiento legal

:::info Navegación Rápida
Estos botones son **atajos directos** para acceder a las secciones principales sin necesidad de usar el menú de navegación superior. Úsalos para trabajar más rápidamente.
:::

---

## 📈 Resumen del Sistema

En la parte inferior derecha hay un **panel oscuro** con métricas adicionales del sistema:

### Tasa de Resolución

La métrica más importante para medir el rendimiento del equipo:

- **Qué muestra**: Porcentaje de consultas que han sido resueltas
- **Cálculo**: (Consultas resueltas / Total consultas) × 100
- **Ejemplo**:
  - "Tasa de resolución: **8%**"
  - "Consultas resueltas: **2/25**"
- **Barra de progreso**: Indicador visual del porcentaje
  - Verde: Se va llenando según el porcentaje

### Interpretación por Colores

Aunque el panel es oscuro, la barra de progreso usa colores para indicar el rendimiento:

- **🟢 Verde**: Tasa de resolución &gt;80% (excelente)
- **🟡 Amarillo**: Tasa de resolución 50-80% (aceptable)
- **🔴 Rojo/Bajo**: Tasa de resolución &lt;50% (necesita mejorar)

:::warning Objetivo de Tasa de Resolución
El objetivo del equipo es mantener una **tasa de resolución superior al 80%**.

**Si la tasa está muy baja:**
- Hay muchas consultas sin responder acumuladas
- El equipo puede estar sobrecargado
- Es necesario priorizar y responder más consultas
:::

### Casos de Ejemplo

**Escenario 1: Buen Rendimiento**
- Total: 100 consultas
- Resueltas: 85 consultas
- Tasa: 85% ✅ (verde)
- **Acción**: Mantener el ritmo

**Escenario 2: Rendimiento Medio**
- Total: 50 consultas
- Resueltas: 30 consultas
- Tasa: 60% ⚠️ (amarillo)
- **Acción**: Aumentar el ritmo de respuestas

**Escenario 3: Bajo Rendimiento**
- Total: 25 consultas
- Resueltas: 2 consultas
- Tasa: 8% ❌ (rojo)
- **Acción**: Priorizar responder consultas urgentemente

---

## Flujo de Trabajo Recomendado

Para aprovechar al máximo el dashboard, sigue este flujo:

### 1️⃣ Al Iniciar tu Turno

1. **Revisa las métricas superiores**:
   - ¿Cuántas consultas hay pendientes?
   - ¿Hay consultas urgentes?
   - ¿Cuántas han llegado hoy?

2. **Comprueba la tasa de resolución**:
   - Si está baja (&lt;80%), necesitas enfocarte en responder

3. **Mira las consultas recientes**:
   - Identifica las urgentes (badge rojo)
   - Prioriza las más antiguas de las pendientes

### 2️⃣ Durante tu Trabajo

- **Usa "Ver Todas las Consultas"**: Para acceder a filtros avanzados
- **Responde priorizando**:
  1. Urgentes primero
  2. Luego las más antiguas
  3. Después las normales
- **Usa plantillas**: Para ahorrar tiempo en consultas comunes

### 3️⃣ Al Finalizar tu Turno

- **Revisa tu progreso**:
  - ¿La tasa de resolución mejoró?
  - ¿Quedan consultas urgentes sin responder?
- **Deja notas**: En consultas que no pudiste completar
- **Verifica que no queden urgentes**: Antes de cerrar sesión

:::tip Productividad
El dashboard está diseñado para que en **un vistazo** sepas:
- Qué tan cargado está el sistema
- Qué consultas requieren atención inmediata
- Cuál es tu rendimiento actual

Úsalo como **punto de partida** cada vez que inicies sesión.
:::

---

## Próximos Pasos

Ahora que conoces el Dashboard General y sus métricas, puedes:

1. **[Ver y filtrar consultas](../gestion-consultas/ver-lista)** - Aprende a usar la vista completa con filtros avanzados
2. **[Responder una consulta](../gestion-consultas/responder)** - Guía paso a paso para enviar respuestas
3. **[Crear plantillas](../plantillas/crear-plantilla)** - Optimiza tu tiempo con respuestas predefinidas

:::info ¿Dudas sobre el Dashboard?
Si tienes preguntas sobre cómo interpretar alguna métrica o necesitas ayuda, contacta con tu supervisor o consulta el soporte técnico.
:::

---

**Siguiente:** [Ver y Filtrar Consultas](../gestion-consultas/ver-lista) →
