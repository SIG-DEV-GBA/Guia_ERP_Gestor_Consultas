---
sidebar_position: 2
---

# Conocer la Interfaz

Una vez que hayas iniciado sesión en el Portal Corporativo, llegarás al **Portal de Herramientas (ERP)** donde podrás acceder a diferentes aplicaciones corporativas. Esta guía te muestra cómo navegar y acceder a la aplicación de **Gestión de Consultas**.

## Portal de Herramientas (Dashboard)

![Portal de Herramientas](/img/screenshots/primeros-pasos/dashboard.png)

Después de iniciar sesión correctamente, verás el **Portal de Herramientas** - un sistema ERP (Enterprise Resource Planning) que centraliza todas las aplicaciones corporativas.

### 🔍 Buscador de Aplicaciones

En la parte superior encontrarás un **campo de búsqueda** donde puedes escribir:
- Nombre de la aplicación: "Consultas", "Fichas", "Usuarios"
- Descripción: "email", "mail", "gestión"
- Etiquetas: "Consultas", "Admin", "Gestión"

**Ejemplo**: Escribe "consultas" para encontrar rápidamente la app de Gestión de Consultas.

### 🏷️ Filtros por Categorías

Debajo del buscador verás **etiquetas de filtrado** para organizar las aplicaciones:

- **📋 Todas**: Muestra todas las herramientas disponibles (seleccionado por defecto)
- **📁 Fichas**: Sistemas de gestión de fichas de ayudas sociales
- **📧 Consultas**: Aplicaciones de consultas y comunicación relacionadas con correo electrónico
- **👥 Usuarios**: Gestión de usuarios y permisos

**Cómo usar los filtros:**
1. Haz clic en una categoría (ejemplo: "Consultas")
2. Solo se mostrarán las apps de esa categoría
3. Vuelve a hacer clic en "Todas" para ver todas las aplicaciones

:::tip Filtrado Rápido
Si solo necesitas trabajar con consultas por email, haz clic en la etiqueta **"Consultas"** para filtrar y ver únicamente las aplicaciones relacionadas.
:::

### 📱 Aplicaciones Disponibles

El dashboard muestra **tarjetas** con las aplicaciones a las que tienes acceso según tus permisos:

#### 📋 Gestor de fichas
- **Descripción**: Sistema de gestión de fichas de ayudas sociales
- **Etiquetas**: Fichas, Gestión

#### 📧 Gestión de Consultas
- **Descripción**: Sistema de consultas por email
- **Etiquetas**: Consultas, Mail
- **¿Quién lo usa?**: Agentes de atención al ciudadano
- **👉 Esta es la aplicación que usaremos en esta guía**

#### 👥 Gestión de usuarios
- **Descripción**: Administración de usuarios y permisos
- **Etiquetas**: Admin, Usuarios
- **¿Quién lo usa?**: Solo administradores del sistema
- **Nota**: Puede aparecer deshabilitada si no tienes permisos de administrador

:::info Acceso a la Aplicación
Haz clic en la tarjeta **"Gestión de Consultas"** (icono 📧) para acceder a la aplicación de consultas por email.
:::

---

## Permisos y Acceso

### Aplicaciones Deshabilitadas

Si una aplicación aparece **deshabilitada** o **en color gris**, significa que:

- ❌ **No tienes permisos** para usar esa aplicación
- 🔒 No podrás hacer clic en ella
- 👁️ Solo verás su nombre y descripción (sin acceso)

**Ejemplo**: La aplicación "Gestión de usuarios" solo está disponible para administradores. Si eres un agente estándar, la verás pero estará deshabilitada.

:::warning ¿No ves Gestión de Consultas?
Si la aplicación **"Gestión de Consultas" no aparece** en el dashboard o está deshabilitada:

1. **Verifica tu rol**: Confirma que tienes rol de "Agente" o "Admin"
2. **Contacta con tu supervisor**: Solicita que te asignen permisos para la aplicación de consultas
3. **Cierra sesión y vuelve a entrar**: A veces los permisos tardan unos minutos en actualizarse

:::

---

## Acceder a Gestión de Consultas

Una vez que hagas clic en la tarjeta **"Gestión de Consultas"**, se abrirá la aplicación específica de gestión de emails.

### Barra de Navegación de la App

![Barra de navegación de Gestión de Consultas](/img/screenshots/primeros-pasos/header.png)

Al entrar a la aplicación, verás una nueva barra de navegación específica con:

#### 🏠 Portal Principal (izquierda)
- Botón para **volver al Portal de Herramientas**
- Útil si quieres cambiar a otra aplicación

#### 📧 Título de la App
- **Gestión de Consultas**
- **Sistema de emails** (subtítulo)

#### 🧭 Menú de Navegación (centro)
Las secciones principales de la app:

- **🏠 Inicio**: Dashboard con estadísticas y métricas de consultas
- **📧 Consultas**: Lista completa de consultas por email
- **📄 Plantillas**: Biblioteca de respuestas predefinidas
- **📊 Reportes**: Análisis, gráficos y exportación de datos
- **📈 Retención**: Métricas de retención (solo visible en desarrollo, puedes ignorarla)

#### 🟢 Indicador de Estado (derecha)
- **🟢 En vivo**: Los servicios de reconocimiento de email están funcionando correctamente
  - Significa que los emails entrantes se procesan automáticamente
  - Si está verde, todo funciona bien
- **🔴 Rojo**: Servicios caídos - contacta con soporte técnico
- **⚪ Gris**: Servicios detenidos o en mantenimiento

#### ⚙️ Herramientas Rápidas (derecha)
- **🔔 Notificaciones**: Centro de alertas sobre nuevas consultas o respuestas
- **💬 Mensajes**: Comunicación interna (si está habilitado)
- **👤 Perfil de Usuario**:
  - Muestra tu email corporativo (ejemplo: `g.borisov@solidaridad...`)
  - Estado: **"✅ Conectado"** cuando estás activo
  - Menú desplegable con opciones de cuenta y cerrar sesión

:::tip Verificación de Permisos como Agente
Si ves tu **email corporativo** y el estado **"Conectado"** en la esquina superior derecha, significa que:
- ✅ El sistema te ha **reconocido correctamente como agente autorizado**
- ✅ Tienes los **permisos necesarios** para gestionar consultas
- ✅ Puedes empezar a trabajar con las consultas sin problemas
:::

---

## Dashboard General de Consultas

![Dashboard de Gestión de Consultas](/img/screenshots/dashboard/dashboard-consultas_manager.png)

Al entrar a la aplicación por primera vez, verás el **Dashboard General** - la página de inicio que muestra un resumen completo del estado de las consultas.

:::info Actualización en Tiempo Real
Verás un indicador **"🟢 Actualizando en tiempo real"** en la esquina superior derecha, lo que significa que las estadísticas se refrescan automáticamente sin necesidad de recargar la página.
:::

### 📊 Bloques de Información Resumida

En la parte superior del dashboard hay **5 tarjetas con métricas clave**:

#### 📧 Total Consultas
- **Número**: 25 (ejemplo)
- **Descripción**: "Todas las consultas en el sistema"
- **Qué muestra**: Número total de consultas registradas
- **Color**: Azul

#### ⏰ Pendientes
- **Número**: 23 (ejemplo)
- **Descripción**: "Esperando asignación o respuesta"
- **Qué muestra**: Consultas que aún no han sido respondidas
- **Color**: Naranja
- **Acción requerida**: Estas consultas necesitan atención

#### ✅ Respondidas
- **Número**: 2 (ejemplo)
- **Descripción**: "Consultas ya resueltas"
- **Qué muestra**: Consultas que ya tienen respuesta enviada
- **Color**: Verde

#### 🔴 Urgentes
- **Número**: 5 (ejemplo)
- **Descripción**: "Requieren atención inmediata"
- **Qué muestra**: Consultas marcadas con prioridad urgente
- **Color**: Rojo/Rosa
- **Importante**: Estas requieren respuesta en &lt;2 horas

#### 📈 Recibidas Hoy
- **Número**: 0 (ejemplo)
- **Descripción**: "Consultas de día actual"
- **Qué muestra**: Cuántas consultas nuevas llegaron hoy
- **Color**: Morado
- **Actualización**: Se resetea cada día a las 00:00

:::tip Interpretación de las Métricas
Si ves muchas **Pendientes** y pocas **Respondidas**, significa que hay carga de trabajo acumulada. Si hay **Urgentes**, prioriza esas primero.
:::

---

### Secciones del Dashboard

El dashboard está dividido en **2 columnas principales**:

### 📋 Columna Izquierda: Consultas Recientes

Esta sección muestra las **9 últimas consultas en estado pendiente** que han llegado al sistema.

#### Tarjeta de Consulta

Cada consulta muestra:

**Información del ciudadano:**
- **Nombre**: Ejemplo: "Rosette BISSO BISSO"
- **Badge "NUEVA"**: Indica que es una consulta recién llegada (en azul)
- **Email**: Se muestra debajo del nombre (ejemplo: `prueba.s<prueba@solidaridadintergeneracional.es>`)

**Contenido de la consulta:**
- **Texto**: Vista previa de las primeras líneas de la consulta
  - Ejemplo: *"Hola me llamo rosette por favor necesito que os pongáis en contacto conmigo y les explico"*

**Metadatos:**
- **Fecha**: Cuándo se recibió (ejemplo: "07 nov 2025")
- **Estado**: Badge que indica el estado actual (ejemplo: "pendiente" en amarillo)
- **Categoría**: Tipo de consulta detectado por IA (ejemplo: "otros", "vivienda")

**Navegación:**
- **Paginación**: En la parte inferior hay botones para navegar:
  - ⬅️ **Anterior**: Ver consultas anteriores
  - **Números de página**: 1, 2, 3...
  - ➡️ **Siguiente**: Ver más consultas

:::tip Acceso Rápido
Haz clic en cualquier tarjeta de consulta para abrirla en detalle y poder responderla directamente.
:::

---

### 🎯 Columna Derecha: Acciones Rápidas

Esta sección contiene **enlaces directos** a las diferentes páginas principales de la aplicación.

#### 📧 Ver Todas las Consultas
- **Descripción**: "Gestionar y responder consultas"
- **Acción**: Te lleva a la vista completa con filtros avanzados
- **Color**: Azul
- **Cuándo usarlo**: Para ver todas las consultas, no solo las pendientes

#### 📄 Gestionar Plantillas
- **Descripción**: "Crear y editar plantillas de respuesta"
- **Acción**: Accede a la biblioteca de plantillas predefinidas
- **Color**: Morado
- **Cuándo usarlo**: Para crear respuestas reutilizables y ahorrar tiempo

#### 📊 Ver Reportes
- **Descripción**: "Analítica, métricas y estadísticas"
- **Acción**: Abre la sección de reportes y gráficos
- **Color**: Naranja
- **Cuándo usarlo**: Para analizar rendimiento y exportar datos

#### 📂 Retención de Datos
- **Descripción**: "Archivado y limpieza automática"
- **Acción**: Gestión de retención y archivado (función avanzada)
- **Color**: Verde
- **Cuándo usarlo**: Solo administradores, para gestionar limpieza automática

:::info Navegación Rápida
Estos botones son **atajos** para acceder rápidamente a las secciones principales sin usar el menú superior.
:::

---

### 📈 Resumen del Sistema

En la parte inferior derecha hay un panel oscuro con **métricas adicionales**:

#### 📧 Resumen del Sistema
- **Tasa de resolución**: Porcentaje de consultas resueltas (ejemplo: 8%)
- **Consultas resueltas**: Fracción de resueltas vs totales (ejemplo: 2/25)
- **Barra de progreso**: Indicador visual del porcentaje

---

## Próximos Pasos

Ahora que conoces cómo navegar por el Portal de Herramientas y acceder a la aplicación de Gestión de Consultas, estás listo para:

1. **[Ver la lista de consultas](../gestion-consultas/ver-lista)** - Explora las consultas disponibles en detalle
2. **[Responder una consulta](../gestion-consultas/responder)** - Aprende a enviar respuestas a los ciudadanos
3. **[Usar plantillas](../plantillas/crear-plantilla)** - Crea respuestas predefinidas para mayor eficiencia

:::info ¿Necesitas Ayuda?
Si tienes dudas sobre cualquier elemento de la interfaz o no puedes acceder a alguna sección, contacta con soporte técnico o consulta esta documentación.
:::

---

**Siguiente:** [Ver Lista de Consultas](../gestion-consultas/ver-lista) →
