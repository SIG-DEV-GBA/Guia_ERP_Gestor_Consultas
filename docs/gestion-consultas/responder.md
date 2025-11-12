---
sidebar_position: 2
---

# Responder a una Consulta

Una vez que accedas a una consulta, podrás ver toda la información del ciudadano, el historial completo de la conversación y enviar tu respuesta.

![Vista de Responder Consulta](/img/screenshots/gestion-consultas/ui_responder_consulta.png)

---

## 🔑 Asignación Automática de Consultas

:::warning Importante: Propiedad de la Consulta
Las consultas **no tienen propietario inicial**. Cuando eres el **primer agente en atender** una consulta, **se te asigna automáticamente** como responsable.

**Flujo de asignación:**
1. Consulta nueva → Sin propietario
2. Primer agente que la abre → Se asigna automáticamente a él
3. El propietario puede **derivarla** a otro trabajador si es necesario
:::

---

## Información General de la Consulta

En la parte superior verás el encabezado con:

### Identificadores
- **#000252**: ID único de la consulta
- **PENDIENTE**: Estado actual (amarillo)
- **🔴 ALTA**: Nivel de prioridad
- **✅ Cerrar Ticket**: Botón verde (esquina superior derecha)

---

## 👤 Información del Usuario (Panel Izquierdo)

### Datos del Consultante

El panel izquierdo muestra toda la información personal del ciudadano:

#### NOMBRE
- Ejemplo: **Georgi Borisov**
- Nombre completo del ciudadano que envió la consulta

#### EMAIL
- 📧 Ejemplo: `g.borisov@solidaridadintergeneracional.es`
- Email desde el que se envió la consulta

#### TELÉFONO
- 📱 Ejemplo: `663666664`
- Teléfono de contacto (si lo proporcionó)

#### UBICACIÓN
- 📍 Ejemplo: **Constantina, Sevilla, Andalucía**
- Localización geográfica del ciudadano

#### PAÍS
- 🌍 Ejemplo: **España**
- Tiene un icono de edición ✏️ para modificar si es necesario

#### SEXO ⚠️

:::danger Campo Obligatorio
**SEXO** aparece marcado como **"Requerido antes de responder"** en rojo.

**Importante:**
- Este campo **NO existe en el formulario original** que rellenan los ciudadanos
- Debe ser **asignado manualmente** por el agente antes de enviar la respuesta
- **Si no lo asignas**, el sistema **NO te permitirá enviar la respuesta**
- Aparecerá un **aviso de error** si intentas responder sin completarlo

**Cómo asignarlo:**
1. Haz clic en el icono de edición ✏️ junto a "SEXO"
2. Selecciona: **Hombre**, **Mujer** u **Otro**
3. Guarda el cambio
4. Ahora podrás enviar la respuesta

**¿Por qué es obligatorio?**
- El campo SEXO es necesario para estadísticas y análisis demográfico
- Permite orientar mejor los programas y ayudas según el perfil
- Es un dato requerido por normativas de seguimiento
:::

#### EDAD
- Ejemplo: **25 años (nacido en 2000)**
- Se calcula automáticamente si proporcionó la fecha de nacimiento

#### FECHA DE RECEPCIÓN
- 📅 Ejemplo: **07/11/2025, 10:45**
- Cuándo llegó la consulta al sistema

---

## 🌐 Portales (Asignación de Categorías)

![Editar Portales](/img/screenshots/gestion-consultas/ui_responder_consultas2.png)

Debajo de la información del usuario encontrarás la sección **Portales**.

### ¿Qué son los Portales?

Los portales son categorías que indican a qué colectivo o área pertenece la consulta:
- 👴 **Mayores**: Personas de tercera edad
- 👨‍👩‍👧 **Familias**: Núcleos familiares
- 👩 **Mujeres**: Colectivo específico de mujeres
- ♿ **Discapacidad**: Personas con discapacidad
- 📋 **General**: Consultas que no encajan en otras categorías

### Asignación Automática por IA

:::info Asignación Inteligente
La asignación de portales se hace **automáticamente mediante Inteligencia Artificial** al recibir la consulta.

**Sin embargo:**
- La IA **puede cometer errores** en la categorización
- Es posible que una consulta esté mal clasificada
- **Es tu responsabilidad revisar y corregir** si es necesario
:::

### Cómo Editar los Portales

1. **Haz clic en el icono de edición** ✏️ junto a "Portales"
2. Se abre un **panel lateral** con la lista de todos los portales
3. **Selecciona** los portales apropiados (puedes elegir varios):
   - **Mayores** (si aplica)
   - **Familias** ✓ (ejemplo: ya seleccionado en verde)
   - **Mujeres** (si aplica)
   - **Discapacidad** (si aplica)
   - **General** (por defecto si no encaja en otros)

4. **Confirma** haciendo clic en el ✓ (check verde)
5. O **cancela** con la X si no quieres cambiar nada

**Ejemplo de corrección:**
- Consulta sobre ayuda para una familia → IA marca "General"
- **Correcto sería:** Desmarcar "General" y marcar "Familias"

:::tip Buena Práctica
**Siempre revisa la asignación de portales** antes de responder. Una categorización correcta ayuda a:
- Dirigir mejor las ayudas
- Generar estadísticas precisas
- Orientar políticas públicas adecuadamente
:::

---

## 📄 Consulta Original (Panel Central)

### Origen de la Consulta
- **SI: Consulta desde la web**
- Indica que llegó a través del formulario web del portal

### Contenido
Texto completo de la consulta del ciudadano:

**Ejemplo:**
> "Mujer de 25 años, con una menor de 5 años a cargo, necesito un pequeño empujón, ya que me a dado un vuelco económico, por gastos imprevistos"

### Ver Ayuda Relacionada
- 🔗 **Ver ayuda relacionada**: Enlace para consultar información sobre ayudas disponibles

---

## 💬 Historial de Conversación

### Historial de Respuestas

Muestra todas las interacciones previas:

#### Primera Respuesta
Cuando aún no se ha respondido, verás:

- 📧 **Icono de sobre**
- **"Primera respuesta"**
- **"Esta será la primera vez que respondemos a esta consulta"**

#### Conversaciones Posteriores
Si ya hay respuestas previas, aquí aparecerán:
- Respuestas del agente
- Réplicas del ciudadano
- Fecha y hora de cada mensaje
- Quién envió cada mensaje

### 🤖 Análisis de Sentimiento con IA

El sistema utiliza **Inteligencia Artificial** para analizar automáticamente el sentimiento de las respuestas de los ciudadanos. Esto te ayuda a entender rápidamente el estado emocional del consultante y priorizar tu atención.

![Análisis de sentimiento](/img/screenshots/gestion-consultas/analisis_sentimiento.png)

#### ¿Qué Verás en Cada Respuesta?

Cada mensaje del usuario incluye dos indicadores visuales:

**1. Corazones de Satisfacción (1-5):**
- 💚💚💚💚💚 **5 corazones verdes**: "Satisfecho" - El ciudadano está muy contento
- 🧡🧡🤍🤍🤍 **2 corazones naranjas**: "Insatisfecho" - El ciudadano está molesto o decepcionado

**2. Etiqueta de Sentimiento:**
- 🟢 **"Satisfecho"** (verde): Sentimiento positivo
- 🟠 **"Insatisfecho"** (naranja/rojo): Sentimiento negativo
- ⚪ **"Neutral"** (gris): Sin emoción clara

#### Ejemplos de la Interfaz:

**Mensaje Positivo:**
```
💚💚💚💚💚 Satisfecho
"Muchas gracias me ha ayudado"
```
- 5 corazones verdes llenos
- Etiqueta verde "Satisfecho"
- El ciudadano está agradecido

**Mensaje Negativo:**
```
🧡🧡🤍🤍🤍 Insatisfecho
"No me ha ayudado en nada, muy mal"
```
- 2 corazones naranjas (los otros 3 vacíos)
- Etiqueta naranja/roja "Insatisfecho"
- El ciudadano está frustrado

#### ¿Cómo Funciona?

- **Automático**: La IA analiza el texto al recibir cada respuesta
- **Sin intervención**: No necesitas hacer nada, se procesa solo
- **Instantáneo**: El análisis se muestra inmediatamente

#### ¿Para Qué Sirve?

Este análisis te permite:

1. **Priorizar casos urgentes**
   - Si ves "Insatisfecho" con pocos corazones, atiende con mayor urgencia
   - Casos negativos pueden necesitar escalamiento

2. **Ajustar tu tono de respuesta**
   - Usuario satisfecho → Mantén el tono profesional y cordial
   - Usuario insatisfecho → Usa más empatía, ofrece soluciones concretas

3. **Detectar problemas**
   - Múltiples respuestas negativas indican un caso complejo
   - Puede requerir derivación a supervisor

4. **Medir satisfacción**
   - Los supervisores usan estos datos para métricas de calidad
   - Ayuda a mejorar el servicio general

:::info Solo Informativo
El análisis de sentimiento es **solo una guía**. No reemplaza tu criterio profesional. Siempre lee el mensaje completo para entender el contexto real de la consulta.

La IA puede equivocarse ocasionalmente, especialmente con:
- Sarcasmo o ironía
- Frases ambiguas
- Mensajes muy cortos
:::

:::tip Buena Práctica con Mensajes Negativos
Si ves una respuesta marcada como "Insatisfecho":

1. **Lee con atención** el mensaje completo
2. **Identifica** la causa de la insatisfacción
3. **Responde con empatía**: "Lamento que nuestra respuesta anterior no haya sido útil..."
4. **Ofrece solución concreta**: No repitas información, da alternativas
5. **Considera derivar** a supervisor si el caso es complejo
6. **Añade nota interna** documentando la situación

**Ejemplo de respuesta apropiada:**
```
"Estimado/a [Nombre],

Lamento que la información anterior no haya resuelto su situación.
Entiendo su frustración y quiero asegurarme de que reciba la ayuda
que necesita.

Permítame ofrecerle estas alternativas específicas:
[Lista de soluciones concretas]

Quedo a su disposición para cualquier aclaración adicional.

Atentamente,
[Tu nombre]"
```
:::

---

## ✍️ Redactar Respuesta

![Redactar Respuesta](/img/screenshots/gestion-consultas/ui_responder_consultas2.png)

En la parte inferior del panel central encontrarás el **editor de respuesta**.

### Encabezado del Editor

**Título:** 📝 **Redactar Respuesta**
**Descripción:** "Envía tu respuesta al usuario"

:::info Asignación Automática
✅ **"Al enviar tu respuesta, este ticket se asignará automáticamente a ti"**

Esto confirma que serás el propietario de la consulta al responder.
:::

### Editor de Texto Rico

El sistema incluye un **editor completo** con formato de texto:

#### Barra de Herramientas

**Formato de texto:**
- **B**: Negrita
- **I**: Cursiva (Itálica)
- **U**: Subrayado
- **S**: Tachado

**Encabezados:**
- **H₁**: Encabezado nivel 1 (título grande)
- **H₂**: Encabezado nivel 2 (subtítulo)

**Listas:**
- **•**: Lista con viñetas (bullets)
- **1.**: Lista numerada

**Alineación:**
- **⫴**: Alinear izquierda
- **≡**: Alinear centro
- **⫵**: Alinear derecha

**Formato avanzado:**
- **{}**: Código (monospace)
- **`<>`**: Código en bloque
- **😊**: Emojis
- **🔗**: Insertar enlace
- **↶**: Deshacer
- **↷**: Rehacer

### Campo de Texto

**Placeholder:** *"Escribe tu respuesta aquí o arrastra archivos..."*

- Área amplia para redactar
- Puedes arrastrar archivos directamente aquí
- **Contador de caracteres:** "0 caracteres" (abajo a la izquierda)
- Soporta texto enriquecido (HTML)

:::tip Redacción Profesional
**Recomendaciones:**
- Usa un tono cordial y profesional
- Responde todos los puntos de su consulta
- Proporciona información clara y específica
- Incluye enlaces a recursos útiles si es necesario
- Despídete cordialmente
:::

---

## 📎 Adjuntar Archivos

![Adjuntar Archivos](/img/screenshots/gestion-consultas/ui_responder_consultas2.png)

Debajo del editor de texto hay un botón **📎 Adjuntar**.

### Límites de Adjuntos

:::warning Límite de Archivos
- **Máximo:** 5 archivos por respuesta
- **Tamaño:** Archivos pequeños (recomendado &lt;5 MB cada uno)
- **Razón:** Evitar saturar la base de datos

**Si necesitas enviar archivos grandes:**
- Usa servicios externos (Google Drive, WeTransfer)
- Envía el enlace de descarga en el texto de la respuesta
:::

### Tipos de Archivos Permitidos

Puedes adjuntar:
- 📄 **Documentos:** PDF, Word (.docx), Excel (.xlsx)
- 🖼️ **Imágenes:** JPG, PNG, GIF
- 📝 **Texto:** TXT
- 🗜️ **Comprimidos:** ZIP (si contiene varios documentos)

### Cómo Adjuntar

1. **Haz clic en "📎 Adjuntar"**
2. **Selecciona el archivo** desde tu ordenador
3. O **arrastra y suelta** directamente en el editor
4. El archivo aparecerá listado debajo del botón
5. Puedes **eliminar** con el icono ❌ si te equivocas

**Ejemplo de uso:**
- Envías información sobre una ayuda → Adjunta el PDF del formulario
- Explicas un trámite → Adjunta imagen del paso a paso

---

## 📋 Usar Plantillas

![Selector de Plantillas](/img/screenshots/gestion-consultas/ui_responder_consultas_plantillas.png)

Debajo del editor verás el botón **📋 Plantillas**.

### ¿Qué son las Plantillas?

Las plantillas son **respuestas predefinidas** para consultas frecuentes que te ahorran tiempo.

### Cómo Usar una Plantilla

1. **Haz clic en "📋 Plantillas"**
2. Se abre un **panel con búsqueda** de plantillas:
   - 🔍 **"Buscar plantilla..."**: Campo de búsqueda

3. **Lista de plantillas disponibles**:

   **Ejemplo de plantillas:**

   **Ayudas para Familias** (Tag: familia)
   - *"Le facilitamos un enlace donde podrá encontrar otras ayudas para familias..."*
   - **Usado 5 veces**

   **Información Insuficiente en la Consulta** (Tag: general)
   - *"Con los datos que nos proporciona en su consulta, no podemos indicarle de forma concisa qué tipo de prestaciones le p..."*
   - **Usado 3 veces**

   **Consulta Básica - Ayudas Vigentes** (Tag: ayudas)
   - *"Actualmente, en nuestro portal se encuentra vigente la ayuda: Nombre de la Ayuda: xxx..."*
   - **Usado 1 vez**

4. **Haz clic en la plantilla** que necesites
5. El contenido se **inserta automáticamente** en el editor
6. **Personaliza** el texto según la consulta específica

### Editor de Plantillas

Debajo de la lista de plantillas hay una **barra de herramientas reducida**:
- Formato básico (B, I, U, S)
- Encabezados (H₁, H₂)
- Listas (viñetas, numeradas)
- Alineación
- Código, emojis, enlaces
- Deshacer/rehacer

### Etiquetas (Tags)

Cada plantilla tiene un **tag de color**:
- 🟢 **familia**: Para consultas sobre familias
- ⚪ **general**: Respuestas generales
- 🔵 **ayudas**: Información sobre ayudas y subvenciones

**Uso:** Ayudan a identificar rápidamente el tipo de plantilla

:::tip Eficiencia con Plantillas
**Cuándo usar plantillas:**
- ✅ Consultas sobre información general de ayudas
- ✅ Solicitudes de documentación específica
- ✅ Preguntas frecuentes repetitivas
- ✅ Respuestas de cortesía ("Datos insuficientes", "Derivado a...")

**Cuándo NO usar plantillas:**
- ❌ Casos complejos que requieren explicación personalizada
- ❌ Consultas con situación personal delicada (personaliza más)
- ❌ Primera vez respondiendo a un ciudadano (personaliza el saludo)

**Siempre personaliza:**
- Adapta la plantilla al caso concreto
- Añade información específica que no está en la plantilla
:::

---

## 📝 Notas Internas

![Modal de Notas Internas](/img/screenshots/gestion-consultas/ui_responder_consultas_modal_notas.png)

En el panel lateral izquierdo (debajo de Portales) hay una sección **📝 Notas Internas**.

### ¿Para Qué Sirven?

Las notas internas son **anotaciones privadas** del equipo que **NO ve el ciudadano**.

**Usos:**
- Dejar recordatorios para seguimiento
- Indicar acciones pendientes
- Comunicarte con otros agentes sobre la consulta
- Registrar conversaciones telefónicas
- Anotar documentación pendiente

### Cómo Crear una Nota

1. **Haz clic en el icono de edición** ✏️ junto a "Notas Internas"
2. Se abre un **modal naranja**:

   **🗒️ Notas Internas**
   - *"Anotaciones privadas del equipo"*

3. **Campo de texto grande** con placeholder:
   - *"✏️ Escribe tus notas aquí... Ejemplos:"*
   - "Consultar con Lorena antes de responder"
   - "Pendiente de verificar documentación"
   - "Usuario llamó el 15/03 - seguimiento necesario"
   - "Derivar a x persona"

4. 🔒 **"Privado - Solo visible para operadores"**
   - Confirmación de privacidad

5. **Botones:**
   - **Cancelar**: Descarta la nota
   - **📄 Guardar Nota**: Guarda la anotación (botón naranja)

### Estado de las Notas

:::warning Una Nota por Consulta
Cada consulta tiene **una única nota interna** asociada. No hay múltiples notas separadas.

**En el panel lateral verás:**
- **"Sin notas"**: No hay ninguna nota escrita aún
- **Texto de la nota**: Si ya existe una nota, verás su contenido

**Cómo funciona:**
- La primera vez que escribes una nota, se crea
- Si vuelves a editar, **reemplazas** el contenido anterior
- Puedes añadir más información, pero todo queda en el **mismo campo de texto**
- No se guardan versiones anteriores (solo la última versión)

**Recomendación:** Si varios agentes trabajan en la consulta, añade nueva información **al final** de la nota existente con fecha y tu nombre:
- Ejemplo: *"15/11 - Juan: Contacté por teléfono, pendiente documentación"*
:::

:::info Colaboración en Equipo
Las notas internas son **fundamentales** para el trabajo en equipo:
- Si derives la consulta, deja una nota explicando el contexto
- Si necesitas consultar algo, anótalo para no olvidarlo
- Si hay información sensible, regístrala aquí (no en la respuesta pública)
- Añade tu nombre y fecha cuando agregues información nueva
:::

---

## 📊 Actividad (Historial de Cambios)

En el panel lateral izquierdo, debajo de Notas Internas, está la sección **📈 Actividad**.

### ¿Qué Muestra?

Historial completo de todos los cambios en la consulta:

**Ejemplo:**
- **⚠️ Prioridad cambiada de normal a alta**
  - `normal` → `alta`
  - **Hace 3 días**

**Otros eventos registrados:**
- Cambios de estado (pendiente → en proceso → respondido)
- Cambios de prioridad
- Asignaciones a agentes
- Derivaciones
- Notas internas añadidas
- Respuestas enviadas

**Utilidad:**
- Ver quién hizo qué
- Entender el historial de la consulta
- Auditoría de acciones
- Seguimiento temporal

---

## ✅ Enviar Respuesta

![Botón Enviar Respuesta](/img/screenshots/gestion-consultas/ui_responder_consultas2.png)

Una vez hayas redactado tu respuesta, revisado los datos y añadido adjuntos (si es necesario):

### Botón de Envío

**✉️ Enviar Respuesta** (botón verde en la esquina inferior derecha)

### Validaciones Previas

:::danger Antes de Enviar
El sistema **validará automáticamente** que:

1. ✅ **Campo SEXO completado**
   - Si no está asignado → ❌ Error: "Debes asignar el sexo antes de responder"

2. ✅ **Respuesta no vacía**
   - Si el editor está vacío → ❌ Error: "Debes escribir una respuesta"

3. ✅ **Portales asignados**
   - Al menos un portal debe estar seleccionado

**Si falta algo, aparecerá un mensaje de error** y no podrás enviar hasta completarlo.
:::

### Qué Ocurre al Enviar

1. **Se envía el email** al ciudadano con tu respuesta
2. **La consulta se asigna automáticamente a ti** (si no lo estaba ya)
3. **El estado cambia** (generalmente a "Respondido")
4. **Se registra en el historial** de conversación
5. **Recibes confirmación** de envío exitoso

### Después del Envío

- La consulta permanece **en tu lista** como "Respondido"
- Si el ciudadano **responde**, recibirás una **notificación**
- La consulta volverá a **"En proceso"** automáticamente
- Deberás revisar la nueva respuesta y **continuar la conversación** si es necesario

---

## 🔄 Guardar Borrador (Opcional)

:::tip Guardar sin Enviar
Si necesitas **interrumpir tu trabajo** antes de terminar:

**Aunque no haya botón explícito de "Guardar Borrador":**
- El sistema **guarda automáticamente** tu progreso cada cierto tiempo
- Puedes **cerrar la consulta** sin enviar
- Al volver, tu texto estará ahí (en la mayoría de casos)

**Recomendación:**
- Si necesitas pausar, **copia tu texto** a un documento externo por seguridad
- O termina la respuesta y envíala cuando esté completa
:::

---

## 🔁 Derivar a Otro Agente

Si la consulta **no corresponde a tu área** o necesita atención especializada:

### Cómo Derivar

1. **No respondas aún**
2. **Añade una Nota Interna** explicando el motivo:
   - "Esta consulta es sobre vivienda, derivar a Juan"
   - "Caso complejo, requiere supervisor"

3. **Contacta al agente destino** (por email, chat interno, etc.)
4. El otro agente abrirá la consulta y **se le asignará automáticamente**
5. O usa la función de **"Asignar"** si existe en tu sistema

:::warning Derivación Responsable
Cuando derives una consulta:
- ✅ **Deja notas claras** sobre el contexto
- ✅ **Informa al agente destino** activamente
- ✅ **No dejes la consulta sin seguimiento**
- ❌ **No derives sin explicación**
:::

---

## ✅ Cerrar Ticket

![Botón Cerrar Ticket](/img/screenshots/gestion-consultas/ui_responder_consulta.png)

En la esquina superior derecha verás el botón **✅ Cerrar Ticket** (verde).

### Cuándo Cerrar una Consulta

Cierra el ticket cuando:
- ✅ Ya respondiste completamente la consulta
- ✅ El ciudadano confirmó que está satisfecho
- ✅ No hay más acciones pendientes
- ✅ La consulta está resuelta definitivamente

### Qué Ocurre al Cerrar

1. **Estado cambia a "Cerrado"**
2. **La consulta sale de tu lista activa**
3. **Se archiva** pero permanece accesible para consulta histórica
4. **Se registra** en estadísticas como "resuelta"

:::warning No Cierres Si...
- ❌ Aún esperas respuesta del ciudadano
- ❌ Hay acciones pendientes (documentación, verificaciones)
- ❌ Derivaste a otro departamento y esperas su gestión
- ❌ El caso requiere seguimiento posterior

**En estos casos:** Deja la consulta en "Respondido" o "En proceso"
:::

---

## 📋 Flujo Completo de Respuesta

### Paso a Paso

**1️⃣ Abrir la Consulta**
- Desde la lista, haz clic en "Responder" o en la tarjeta de la consulta
- Se te asigna automáticamente

**2️⃣ Revisar Información**
- ✅ Lee cuidadosamente la consulta completa
- ✅ Revisa los datos del ciudadano
- ✅ Verifica **campo SEXO** (⚠️ obligatorio)
- ✅ Comprueba la **asignación de portales** (corrige si está mal)

**3️⃣ Añadir Notas Internas (si es necesario)**
- Si necesitas recordar algo
- Si requiere seguimiento
- Si hay información sensible

**4️⃣ Redactar la Respuesta**
- Usa el editor de texto rico
- O aplica una **plantilla** si aplica (y personaliza)
- Añade enlaces útiles si es necesario

**5️⃣ Adjuntar Archivos (opcional)**
- Máximo 5 archivos pequeños
- Solo si es necesario

**6️⃣ Revisar Antes de Enviar**
- ✅ Texto sin errores ortográficos
- ✅ Tono profesional y cordial
- ✅ Responde TODOS los puntos de la consulta
- ✅ Campo SEXO completado
- ✅ Portales correctos

**7️⃣ Enviar Respuesta**
- Clic en "✉️ Enviar Respuesta"
- Confirmación de envío exitoso

**8️⃣ Seguimiento**
- Si el ciudadano responde → Recibirás notificación
- Si está resuelto → Cierra el ticket
- Si requiere derivación → Deriva con notas claras

---

## 🎯 Buenas Prácticas

### Redacción Profesional

**DO ✅**
- Usa un tono cercano pero profesional
- Explica con claridad y detalle
- Proporciona pasos concretos si es necesario
- Incluye enlaces a recursos útiles
- Firma: "Atentamente, [Tu nombre], [Organización]"

**DON'T ❌**
- No uses jerga técnica sin explicar
- No copies y pegues plantillas sin personalizar
- No respondas con prisas y errores
- No ignores partes de la consulta
- No uses tono informal excesivo
- No envíes respuestas genéricas

### Gestión del Tiempo

**Prioriza:**
1. 🔴 **Urgentes** primero (responder en &lt;2 horas)
2. 🟠 **Alta prioridad** (responder en &lt;24 horas)
3. 🟡 **Normal** (responder en &lt;72 horas)
4. ⚪ **Baja** (responder en 1 semana)

### Calidad vs. Velocidad

- **Respuestas rápidas** son importantes
- **Respuestas completas y correctas** son más importantes
- Mejor tomarte 30 minutos más y dar una respuesta completa
- Que responder rápido pero mal y tener que volver a responder

### Plantillas con Inteligencia

**Usa plantillas para:**
- ✅ Preguntas muy frecuentes (20+ veces por semana)
- ✅ Respuestas de cortesía ("Gracias por contactar...")
- ✅ Información estándar (listado de ayudas vigentes)

**Pero siempre personaliza:**
- Situación específica
- Detalles del caso
- Tono adaptado al contexto
---

## ⚠️ Errores Comunes y Soluciones

### Error 1: No Puedo Enviar la Respuesta

**Síntoma:** El botón "Enviar" no funciona o da error

**Causas posibles:**
1. ❌ **Campo SEXO no asignado** → Asígnalo manualmente
2. ❌ **Editor vacío** → Escribe la respuesta
3. ❌ **Sin portales asignados** → Asigna al menos uno
4. ❌ **Adjunto muy grande** → Reduce el tamaño o usa enlace externo

**Solución:** Verifica cada campo obligatorio antes de enviar

### Error 2: Consulta No Se Me Asignó

**Síntoma:** La consulta sigue sin propietario después de abrirla

**Causa:** Puede que otro agente la esté viendo simultáneamente

**Solución:**
- Recarga la página
- Si persiste, contacta con soporte técnico

### Error 3: Plantilla No Se Inserta

**Síntoma:** Haces clic en plantilla pero no aparece en el editor

**Causa:** Puede ser un problema de caché o conexión

**Solución:**
- Recarga la página
- Prueba con otra plantilla
- Si persiste, copia y pega manualmente desde la biblioteca de plantillas

### Error 4: Portales Desaparecen al Editar

**Síntoma:** Editas portales pero no se guardan

**Causa:** Olvidaste hacer clic en el check verde ✓

**Solución:**
- Siempre confirma con ✓ después de editar
- No cierres el panel con X si quieres guardar

---

## 📞 Seguimiento Posterior

### Si el Ciudadano Responde

1. **Recibirás notificación** (campana 🔔 o email)
2. **La consulta vuelve a "En proceso"** automáticamente
3. **Ábrela de nuevo** y lee su respuesta
4. **Responde** continuando la conversación
5. **Cierra** cuando esté completamente resuelta

### Si No Responde

- Espera un tiempo prudencial (1-2 semanas)
- Si era urgente y no responde, considera llamar por teléfono
- Si no hay respuesta tras varias semanas, puedes cerrar el ticket con nota:
  - "Cerrado por falta de respuesta del ciudadano. Puede reabrir si lo necesita."

### Consultas Cerradas que Reciben Respuestas

**¿Qué pasa si un ciudadano responde a una consulta cerrada?**

- El ciudadano **puede responder** aunque la consulta esté cerrada
- Su respuesta **se registra en el sistema** correctamente
- El contador `respuestas_sin_atender` **aumenta automáticamente**
- **PERO**: El estado permanece como `"cerrado"`
- La consulta **NO se reabre automáticamente**

**¿Cómo continuar?**

1. **Recibirás notificación** de la nueva respuesta
2. **Accede a la consulta cerrada** desde el listado o búsqueda
3. **Lee la nueva respuesta** del ciudadano
4. Si necesitas responder:
   - Haz clic en **"Reabrir Consulta"**
   - Indica la **razón** (ej: "Ciudadano aportó nueva información")
   - El ticket vuelve a estado `"En proceso"`
   - Ya puedes responder normalmente

:::tip Buena Práctica
Cuando reabras una consulta, añade una nota interna breve explicando por qué:
- "Ciudadano aportó documentación solicitada"
- "Nueva consulta relacionada del mismo ciudadano"
- "Información anterior era incorrecta, se corrige"

Esto ayuda al seguimiento del historial del caso.
:::

---

## 🎓 Casos de Ejemplo

### Caso 1: Consulta Simple sobre Información

**Consulta:**
> "Hola, quiero saber qué ayudas hay para mayores de 65 años. Gracias."

**Respuesta sugerida:**
1. Usa plantilla **"Información sobre Ayudas para Mayores"**
2. Personaliza con el nombre
3. Añade enlaces a las ayudas vigentes
4. Adjunta PDF informativo si tienes
5. Envía

**Tiempo estimado:** 5-10 minutos

### Caso 2: Consulta Compleja que Requiere Derivación

**Consulta:**
> "Necesito ayuda urgente, me van a desahuciar y tengo dos niños pequeños..."

**Pasos:**
1. **NO uses plantilla** (caso sensible)
2. Responde con empatía y profesionalidad
3. Indica que derivarás a servicios sociales especializados
4. **Añade nota interna:** "Caso urgente, derivar a Dpto. Vivienda"
5. **Deriva** a compañero especializado
6. **Envía respuesta** indicando que recibirá contacto de especialista en 24h

**Tiempo estimado:** 15-20 minutos

### Caso 3: Información Insuficiente

**Consulta:**
> "Necesito ayuda"

**Pasos:**
1. Usa plantilla **"Información Insuficiente"**
2. Personaliza explicando qué datos necesitas:
   - Tipo de ayuda que busca
   - Situación personal
   - Documentación que tiene
3. Envía lista de puntos a aclarar
4. Pide que responda con más detalles

**Tiempo estimado:** 5 minutos

---

## Próximos Pasos

Ahora que sabes cómo responder consultas profesionalmente, aprende sobre:

1. **[Asignar consultas](./asignar)** - Cómo distribuir el trabajo en equipo
2. **[Cerrar consultas](./cerrar)** - Finalizar casos correctamente
3. **[Crear plantillas](../plantillas/crear-plantilla)** - Optimiza tu tiempo con respuestas predefinidas

:::info ¿Dudas al Responder?
Si tienes dudas sobre cómo responder una consulta específica:
- Consulta con tu supervisor
- Revisa respuestas anteriores similares
- Pregunta a compañeros con más experiencia
- Usa las plantillas como referencia

**Recuerda:** Es mejor preguntar que enviar una respuesta incorrecta.
:::

---

**Siguiente:** [Asignar Consultas a Otros Agentes](./asignar) →
