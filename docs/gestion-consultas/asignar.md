---
sidebar_position: 3
---

# Asignar Consultas

La asignación de consultas es fundamental para distribuir eficientemente el trabajo entre los agentes del equipo. Este documento explica cómo asignar y reasignar consultas correctamente.

---

## 🎯 ¿Cuándo Asignar una Consulta?

### Asignación Automática vs Manual

**Asignación Automática:**
- Las consultas **no tienen propietario inicial** cuando llegan al sistema
- El **primer agente que abre** una consulta se convierte en su propietario automáticamente
- Esto asegura que haya un responsable claro para cada caso

**Asignación Manual:**
Debes asignar o reasignar una consulta cuando:

1. **Especialización Necesaria**
   - La consulta requiere conocimientos específicos de otro agente
   - Ejemplo: Consulta sobre vivienda → Agente especializado en ese portal

2. **Distribución de Carga**
   - Un agente tiene demasiadas consultas activas
   - Necesitas balancear el trabajo del equipo
   - Un agente está de baja o vacaciones

3. **Compañero No Disponible**
   - El agente asignado está ausente
   - Urgencia requiere transferir a alguien disponible

4. **Escalamiento**
   - La consulta necesita aprobación de supervisor
   - Caso complejo que requiere más experiencia

5. **Derivación Interna**
   - El ciudadano solicita hablar con otro agente específico
   - Seguimiento de un caso anterior gestionado por otro compañero

:::warning Importante
Cuando eres el **primer agente en abrir** una consulta sin propietario, **se te asigna automáticamente**. No necesitas asignártela manualmente.
:::

---

## 📂 Abrir el Modal de Asignación

### Desde la Vista de Consulta Individual

Cuando estás visualizando o respondiendo una consulta:

1. **Busca el botón** `"Asignar"` o `"Reasignar"` en la parte superior
2. **Haz clic** en él
3. Se abrirá el **modal de asignación**

### Desde el Listado de Consultas

También puedes asignar desde el listado:

1. Localiza la consulta en la lista
2. Haz clic en el **menú de acciones** (tres puntos `⋮`)
3. Selecciona **"Asignar a..."**
4. Se abrirá el modal

:::tip Asignación en Lote
Puedes asignar múltiples consultas a la vez:
1. Marca las casillas de las consultas a asignar
2. Usa el botón **"Acciones en lote"** → **"Asignar seleccionadas"**
3. Todas se asignarán al mismo agente
:::

---

## 👥 Buscar y Seleccionar Agente

Una vez abierto el modal de asignación:

![Modal de asignación](/img/screenshots/gestion-consultas/modal_asignacion_user.png)

### Componentes del Modal

**1. Encabezado:**
- 👥 **Título**: "Asignar Ticket"
- **Descripción**: "Asigna este ticket a un agente disponible"

**2. Buscador de Agentes:**
- 🔍 Campo de búsqueda: "Buscar agente por email..."
- Escribe el nombre o email del agente
- La lista se filtra automáticamente mientras escribes

**3. Lista de Agentes Disponibles:**

Cada agente se muestra con:
- **Avatar**: Inicial del nombre/email en círculo de color
- **Email completo**: Dirección de correo del agente
- **Indicador de carga**: "X tickets activos"
  - 🟢 Verde: 0 tickets activos (muy disponible)
  - 🟡 Amarillo: 1-5 tickets activos (disponible)
  - 🟠 Naranja: 6-10 tickets activos (ocupado)
  - 🔴 Rojo: &gt;10 tickets activos (muy ocupado)

**4. Campos Adicionales:**
- **Nota Interna** (opcional): Campo de texto para añadir contexto
- **Botón "Asignar"**: Confirma la asignación

### Cómo Seleccionar el Agente Correcto

**Paso 1: Revisa la carga de trabajo**
- Busca agentes con menos tickets activos (verde/amarillo)
- Evita asignar a agentes sobrecargados (rojo) a menos que sea necesario

**Paso 2: Considera la especialización**
- Si la consulta es sobre un portal específico, asigna al experto
- Revisa quién ha gestionado casos similares antes

**Paso 3: Usa el buscador**
- Si conoces el agente ideal, escribe su email
- Ejemplo: "alicia@" → Filtra resultados

**Paso 4: Haz clic en la tarjeta del agente**
- La tarjeta se resaltará al seleccionarla
- Aparecerá marcada visualmente

---

## 📊 Indicadores de Carga de Trabajo

### ¿Qué Significa "X tickets activos"?

Este número indica cuántas consultas tiene el agente **en proceso** actualmente:

| Tickets Activos | Color | Estado | Recomendación |
|----------------|-------|--------|---------------|
| 0 tickets | 🟢 Verde | Muy disponible | ✅ Asignar sin problema |
| 1-5 tickets | 🟡 Amarillo | Disponible | ✅ Asignar, carga normal |
| 6-10 tickets | 🟠 Naranja | Ocupado | ⚠️ Asignar solo si es su especialidad |
| &gt;10 tickets | 🔴 Rojo | Muy ocupado | ❌ Evitar asignar, buscar alternativa |

### Equilibrar la Carga del Equipo

**Buenas prácticas:**

1. **Distribuye equitativamente**
   - Asigna a agentes con menos carga cuando sea posible
   - Ayuda a mantener el equipo balanceado

2. **Prioriza especialización sobre disponibilidad**
   - Si la consulta requiere conocimientos específicos, asigna al experto
   - Incluso si tiene más carga de trabajo

3. **Comunica con el equipo**
   - Si un agente está sobrecargado, avisa al supervisor
   - Propón redistribución de casos si es necesario

---

## 📝 Añadir Nota para el Agente

### Campo "Nota Interna"

Al asignar, puedes añadir una **nota interna opcional** que:
- Explica por qué asignas esta consulta a ese agente
- Proporciona contexto adicional
- Indica acciones recomendadas
- Es visible solo para el equipo interno

### Ejemplos de Buenas Notas

```
✅ "Te asigno porque tienes experiencia con consultas de Portal de Vivienda.
    Ciudadano necesita información urgente sobre ayudas de alquiler."

✅ "Caso complejo que requiere tu aprobación como supervisor.
    El ciudadano solicita derivación a Servicios Sociales."

✅ "Reasigno porque voy de vacaciones la próxima semana.
    Ya respondí inicialmente, ver historial."

✅ "Ciudadano solicitó hablar contigo específicamente.
    Mencionó que gestionaste su caso anterior en marzo."
```

### Ejemplos de Notas a Evitar

```
❌ "Te lo paso"
❌ "Para ti"
❌ "Toma"
```

:::tip Cuándo Añadir Notas
- **Siempre** que reasignes una consulta que ya estabas gestionando
- Cuando asignes por especialización específica
- Si hay contexto importante que el nuevo agente debe saber
- En casos urgentes o sensibles
:::

---

## ✅ Confirmar Asignación

### Pasos Finales

1. **Selecciona el agente** de la lista
2. **(Opcional)** Añade una **nota interna** explicando la asignación
3. **Haz clic en "Asignar"** (botón azul en la parte inferior)
4. El modal se cerrará
5. Verás una **notificación de éxito**

### Qué Sucede al Asignar

Cuando confirmas la asignación, el sistema automáticamente:

1. ✅ Cambia el campo `asignado_a` al nuevo agente
2. ✅ Registra la acción en el **historial de actividad**
3. ✅ Envía **notificación al agente asignado**
4. ✅ Guarda la nota interna si la proporcionaste
5. ✅ Actualiza el contador de tickets activos del agente
6. ✅ Actualiza `ultima_actividad` de la consulta

El agente asignado recibirá:
- 🔔 Notificación en tiempo real (si está conectado)
- 📧 Email de notificación (configurable)
- 📋 La consulta aparece en su lista de "Asignadas a mí"

---

## 🔄 Reasignar Consultas

### ¿Qué es Reasignar?

**Reasignar** significa cambiar el agente responsable de una consulta que **ya tenía un propietario** asignado.

### Diferencia: Asignar vs Reasignar

| Acción | Situación | Botón |
|--------|-----------|-------|
| **Asignar** | Consulta sin propietario | `"Asignar"` |
| **Reasignar** | Consulta ya asignada a alguien | `"Reasignar"` |

### Cuándo Reasignar

1. **Cambio de Responsabilidad**
   - Ya no puedes continuar con el caso
   - Vacaciones, baja, cambio de turno

2. **Especialización Requerida**
   - Descubriste que necesitas un experto
   - Escalamiento a supervisor

3. **Mejor Distribución**
   - Detectaste sobrecarga en tu trabajo
   - Redistribución por decisión de equipo

4. **Solicitud del Ciudadano**
   - El ciudadano pide hablar con otro agente específico

### Proceso de Reasignación

El proceso es **idéntico al de asignación**:

1. Haz clic en `"Reasignar"`
2. Se abre el mismo modal
3. Selecciona el nuevo agente
4. **Importante**: Añade una nota explicando la reasignación
5. Confirma

:::warning Responsabilidad al Reasignar
Cuando reasignas una consulta:
- **Pierdes la propiedad** del ticket
- El nuevo agente se convierte en el responsable
- Debes **comunicar claramente** el contexto en la nota
- Si ya respondiste, explica qué se ha hecho y qué falta

**Ejemplo de nota completa:**
```
"Reasigno porque voy de vacaciones del 15 al 30 de noviembre.
Ya envié respuesta inicial solicitando documentación de ingresos.
Pendiente de recibir los documentos. Revisar en 1 semana."
```
:::

### 🔒 Bloqueo de Respuesta en Tickets Asignados a Otros

**¿Qué pasa si abres un ticket asignado a otra persona?**

Si intentas responder una consulta que está asignada a otro agente, verás un **bloqueo automático**:

![Ticket asignado a otro agente](/img/screenshots/gestion-consultas/ticket_asignado_otra_persona.png)

**Elementos del bloqueo:**

1. **Banner de advertencia** (amarillo/naranja):
   - 👥 Icono de asignación
   - **Título**: "Ticket Asignado a Otro Agente"
   - **Mensaje**: "Este ticket está siendo atendido por otro miembro del equipo. Solo el agente asignado puede responder."

2. **Instrucciones**:
   - ⓘ "Para responder, solicita que te reasignen este ticket usando el botón 'Asignar' en la parte superior."

3. **Editor bloqueado**:
   - 🔒 Candado visible
   - Texto: "Editor de respuestas bloqueado"
   - No puedes escribir ni enviar respuestas

**¿Por qué este bloqueo?**

Este sistema de bloqueo existe para:
- ✅ Evitar duplicación de respuestas
- ✅ Mantener un único responsable por consulta
- ✅ Prevenir confusión al ciudadano
- ✅ Asegurar seguimiento claro del caso

**¿Cómo puedo responder si necesito hacerlo?**

Si realmente necesitas responder esta consulta:

1. **Opción 1: Solicitar reasignación**
   - Contacta al agente asignado actual
   - Pídele que te reasigne el ticket
   - Explica por qué necesitas atenderlo

2. **Opción 2: El agente te reasigna**
   - El agente actual hace clic en `"Reasignar"`
   - Te selecciona de la lista
   - Añade nota explicando el cambio
   - Confirma la reasignación
   - Ahora el ticket es tuyo y puedes responder

3. **Opción 3: Añadir nota interna**
   - Aunque no puedas responder al ciudadano
   - **SÍ puedes añadir notas internas**
   - Útil para dar contexto al agente asignado

:::tip Buena Práctica
Si encuentras un ticket bloqueado pero tienes información valiosa para el caso:
1. Añade una **nota interna** con tu aporte
2. **Notifica al agente asignado** por chat/email
3. Deja que el responsable incorpore tu información en su respuesta

Esto mantiene la claridad de responsabilidad sin perder tu aporte.
:::

**Permisos de Supervisores:**

Los supervisores/administradores pueden tener permisos especiales para:
- Ver y responder tickets de cualquier agente
- Reasignar sin necesidad de confirmación
- Intervenir en casos urgentes

Consulta con tu supervisor sobre los permisos de tu rol.

---

## 🔍 Ver Historial de Asignaciones

### Consultar Quién Ha Gestionado una Consulta

Para ver el historial completo de asignaciones:

1. Abre la consulta
2. Ve a la pestaña **"Historial"** (panel lateral derecho)
3. Busca entradas de tipo:
   - `"asignacion"`: Primera asignación
   - `"reasignacion"`: Cambios posteriores
   - `"derivacion"`: Transferencias entre departamentos

Cada entrada muestra:
- 👤 Quién hizo la asignación
- 👥 A quién se asignó
- 📅 Fecha y hora
- 📝 Nota asociada (si la hay)

---

## 📌 Buenas Prácticas para Asignar

### 1. **Asigna Rápidamente**

- No dejes consultas sin propietario por mucho tiempo
- Asigna en cuanto identifiques al agente correcto
- Reduce tiempo de espera del ciudadano

### 2. **Comunica con Notas Claras**

```
✅ BUENA nota:
"Te asigno esta consulta sobre ayuda de emergencia.
La ciudadana es madre soltera con 2 hijos, situación urgente.
Requiere derivación a Servicios Sociales.
Por favor contactar en &lt;24h."

❌ MALA nota:
"Para ti, urgente"
```

### 3. **Considera la Carga de Trabajo**

- Revisa el indicador de tickets activos
- Evita sobrecargar siempre a los mismos agentes
- Busca equilibrio en el equipo

### 4. **Asigna por Especialización**

- Portal de Vivienda → Agente experto en vivienda
- Caso legal complejo → Supervisor o agente senior
- Consulta en otro idioma → Agente bilingüe

### 5. **Documenta las Reasignaciones**

Cada vez que reasignes, explica:
- ✅ Por qué reasignas
- ✅ Qué se ha hecho hasta ahora
- ✅ Qué queda pendiente
- ✅ Plazo recomendado (si aplica)

### 6. **Notifica Verbalmente en Casos Urgentes**

Si reasignas algo urgente:
1. Asigna en el sistema con nota
2. **Además**, avisa al agente por chat/teléfono
3. Confirma que lo ha visto

---

## 🚫 Errores Comunes al Asignar

### ❌ Error 1: Asignar Sin Revisar Carga

```
Problema: Siempre asignas al mismo agente porque es muy eficiente
Resultado: Ese agente se sobrecarga y baja su calidad
Solución: Distribuye equitativamente, revisa indicadores
```

### ❌ Error 2: Reasignar Sin Nota

```
Problema: Reasignas sin explicar por qué o qué se ha hecho
Resultado: El nuevo agente pierde tiempo investigando el contexto
Solución: SIEMPRE añade nota al reasignar
```

### ❌ Error 3: Asignar a Alguien de Vacaciones

```
Problema: No verificaste disponibilidad del agente
Resultado: La consulta queda sin atender días
Solución: Consulta calendario del equipo antes de asignar
```

### ❌ Error 4: No Comunicar Casos Urgentes

```
Problema: Asignaste algo urgente solo en el sistema
Resultado: El agente no lo ve hasta horas después
Solución: Asigna + notifica directamente en casos urgentes
```

### ❌ Error 5: Asignar Fuera de Especialización

```
Problema: Asignaste consulta de discapacidad a agente de vivienda
Resultado: Respuesta incorrecta o tardía
Solución: Respeta las especializaciones del equipo
```

---

## 🎓 Ejemplos Prácticos

### Ejemplo 1: Primera Asignación por Especialización

**Situación:**
- Consulta nueva sobre ayudas de vivienda
- Tú no eres experto en ese portal
- Alicia es la especialista

**Pasos:**
1. Abres la consulta → Se te asigna automáticamente
2. Lees y determinas que es de vivienda
3. Haces clic en `"Reasignar"`
4. Buscas "alicia@"
5. Añades nota: "Te reasigno porque es consulta de Portal de Vivienda. Ciudadano necesita info sobre ayudas de alquiler urgente."
6. Confirmas

**Resultado:** Alicia recibe la consulta con contexto claro.

---

### Ejemplo 2: Reasignación por Vacaciones

**Situación:**
- Gestionas una consulta pero te vas de vacaciones
- Ya enviaste respuesta, esperas documentación
- Vicente puede continuar el caso

**Pasos:**
1. Abres la consulta
2. Haces clic en `"Reasignar"`
3. Seleccionas a Vicente
4. Añades nota:
```
"Me voy de vacaciones del 20/11 al 05/12.
Ya envié respuesta solicitando:
- DNI ciudadano
- Certificado de ingresos
- Contrato de alquiler

Esperar hasta el 25/11. Si no responde, llamar por teléfono.
Número en el campo 'teléfono' de la consulta."
```
5. Confirmas
6. Además, envías mensaje directo a Vicente por chat

**Resultado:** Vicente tiene toda la información para continuar sin interrupciones.

---

### Ejemplo 3: Asignación en Lote

**Situación:**
- Eres supervisor
- Llegaron 10 consultas nuevas de madrugada
- Quieres distribuirlas entre 2 agentes

**Pasos:**
1. Vas al listado de consultas
2. Filtras por estado "Pendiente"
3. Marcas las 5 primeras con checkbox
4. `"Acciones en lote"` → `"Asignar seleccionadas"`
5. Seleccionas primer agente
6. Nota: "Consultas nuevas del turno de noche, asignación inicial"
7. Confirmas
8. Repites con las otras 5 para el segundo agente

**Resultado:** Trabajo distribuido eficientemente en minutos.

---

## 📋 Checklist de Asignación

Antes de confirmar una asignación, verifica:

- [ ] ¿Seleccioné al agente correcto para esta consulta?
- [ ] ¿Revisé su carga de trabajo actual?
- [ ] ¿Este agente tiene la especialización necesaria?
- [ ] ¿Añadí una nota explicando la asignación? (si es reasignación: **obligatorio**)
- [ ] ¿La nota incluye contexto útil para el nuevo agente?
- [ ] ¿Es un caso urgente que requiere notificación adicional?
- [ ] ¿Verifiqué que el agente está disponible? (no de vacaciones)

Si marcaste **todas las casillas**, puedes asignar con confianza.

---

## Próximos Pasos

Ahora que dominas la asignación de consultas, continúa aprendiendo:

1. **[Responder Consultas](./responder)** - Cómo atender casos asignados a ti
2. **[Cerrar Consultas](./cerrar)** - Finalizar casos correctamente
3. **[Dashboard](../primeros-pasos/dashboard)** - Monitorea carga de trabajo del equipo

:::info ¿Dudas sobre Asignación?
Si no estás seguro a quién asignar una consulta:
- **Consulta con tu supervisor**
- **Revisa casos similares** anteriores
- **Pregunta en el chat del equipo**
- **Déjala sin asignar** temporalmente con nota explicando la duda

**Recuerda:** Es mejor pedir ayuda que hacer una asignación incorrecta que retrase la atención al ciudadano.
:::
