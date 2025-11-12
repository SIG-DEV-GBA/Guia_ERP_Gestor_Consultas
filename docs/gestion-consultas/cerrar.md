---
sidebar_position: 4
---

# Cerrar Consultas

Cerrar correctamente una consulta es tan importante como responderla bien. Una consulta cerrada indica que el caso está resuelto y no requiere más seguimiento.

---

## 📋 ¿Cuándo Cerrar una Consulta?

### ✅ Casos que DEBEN Cerrarse

Cierra una consulta cuando:

1. **Consulta completamente resuelta**
   - El ciudadano recibió la información solicitada
   - Se completó el trámite o derivación
   - El problema está solucionado

2. **Ciudadano confirma satisfacción**
   - Responde agradeciendo
   - Indica que ya no necesita más ayuda
   - Confirma que está todo claro

3. **Sin respuesta tras solicitar información**
   - Pediste datos adicionales hace &gt;2 semanas
   - No has recibido respuesta
   - Dejaste nota clara al responder

4. **Duplicado o error**
   - Es una consulta duplicada de otra existente
   - Se envió por error (spam, prueba)
   - Ya está gestionada en otro ticket

### ❌ NO Cierres Si...

- **Esperando respuesta** del ciudadano (déjala en "Respondido")
- **Caso pendiente de derivación** interna
- **Documentación en trámite** (esperando aprobación, etc.)
- **Seguimiento programado** (cita futura, revisión pendiente)

:::warning Importante
Si tienes dudas sobre cerrar una consulta, **déjala en estado "Respondido"**. Es mejor mantenerla abierta que cerrarla prematuramente.
:::

---

## 🔧 Cómo Cerrar una Consulta

Existen **3 formas** de cerrar una consulta en el sistema:

### Método 1: Cierre Manual desde el Modal

Cuando estás visualizando o respondiendo una consulta, puedes cerrarla manualmente:

1. **Haz clic** en el botón `"Cerrar Consulta"` (parte superior de la interfaz)
2. Se abrirá un **modal de confirmación** con opciones:

![Modal de cierre de ticket](/img/screenshots/gestion-consultas/modal_cierre.png)

**Campos del modal:**

- ✅ **Información de cierre**: El sistema te recuerda que:
  - El estado cambiará a "Cerrado"
  - Se registrará la fecha de resolución
  - El usuario recibirá la respuesta final (si la proporcionas)
  - El ticket podrá ser reabierto si es necesario

- 📧 **Respuesta Final** (Opcional):
  - Campo de texto para escribir un mensaje final al usuario
  - Este mensaje se enviará por correo electrónico
  - Útil para despedidas formales o resúmenes

- 📝 **Nota de Cierre Interna** (Opcional):
  - Campo para añadir notas internas sobre el cierre
  - Solo visible para el equipo (no se envía al usuario)
  - Útil para documentar la resolución

3. **Completa los campos** opcionales si lo deseas
4. **Haz clic en "Cerrar Ticket"** (botón verde)

:::tip Cuándo Usar Este Método
- Cuando cierras una consulta sin enviar una respuesta nueva
- Cuando quieres añadir un mensaje de cierre personalizado
- Cuando necesitas documentar el motivo del cierre
:::

### Método 2: Cierre Automático al Enviar Respuesta

La forma más común de cerrar consultas es **después de enviar una respuesta**:

1. **Responde la consulta** como normalmente lo harías
2. **Haz clic en "Enviar Respuesta"**
3. Aparecerá un **modal de confirmación** con 3 opciones:

![Respuesta enviada - opciones](/img/screenshots/gestion-consultas/respuesta_enviada.png)

**Opciones disponibles:**

- ✅ **Cerrar Ticket** (botón verde):
  - Cierra la consulta inmediatamente
  - Marca el caso como resuelto
  - Ideal cuando la respuesta resuelve completamente el caso

- ← **Ver Lista de Consultas** (botón azul):
  - Deja la consulta en estado "Respondido"
  - Vuelve al listado de consultas
  - Útil cuando esperas respuesta del ciudadano

- 💬 **Quedarse Aquí** (botón gris):
  - Permanece en la vista de la consulta
  - Deja el ticket en estado "Respondido"
  - Útil si necesitas revisar algo más o añadir notas

:::tip Cuándo Usar Este Método
- **Cerrar inmediatamente**: Si tu respuesta resuelve todo y no esperas más interacción
- **Ver Lista**: Si respondiste pero puede haber seguimiento
- **Quedarse**: Si necesitas revisar o añadir algo más antes de continuar
:::

### Método 3: Cierre Automático por Inactividad

El sistema cierra automáticamente consultas que no han tenido actividad:

**Criterios:**
- Estado: `"Respondido"`
- Sin actividad durante **14 días o más**
- No archivada

**Frecuencia:** Todos los días a las **2:00 AM UTC**

**Proceso:**
1. El sistema identifica consultas inactivas
2. Cambia estado a `"Cerrado"` automáticamente
3. Registra en el historial: "Cierre automático por inactividad"
4. Calcula días de inactividad y guarda metadata

:::info Nota
Este cierre automático ayuda a mantener el CRM limpio. Si necesitas continuar con una consulta cerrada automáticamente, simplemente **reábrela** (ver sección más abajo).
:::

---

## 📝 Añadir Nota de Cierre

### ¿Por Qué Añadir Notas?

Las notas de cierre ayudan a:
- Documentar la resolución del caso
- Facilitar futuras consultas similares del mismo ciudadano
- Justificar el cierre en auditorías
- Proporcionar contexto a supervisores

### Cómo Añadir Nota de Cierre

**Antes de cerrar:**

1. Abre el **panel lateral derecho** con el icono `📝 Notas`
2. **Escribe una nota breve** explicando el cierre
3. **Guarda** la nota
4. **Cierra** la consulta

**Ejemplos de buenas notas de cierre:**

```
✅ "Consulta resuelta. Ciudadano recibió información sobre ayuda de alquiler. Derivado a Portal de Vivienda."

✅ "Cerrado por falta de respuesta. Se solicitó documentación adicional el 10/11, sin respuesta tras 2 semanas."

✅ "Duplicado de ticket #1234. Cerrado para evitar duplicidad. Caso gestionado en ticket original."

✅ "Ciudadano confirmó que recibió la ayuda solicitada. Caso resuelto satisfactoriamente."
```

:::danger Evita Notas Genéricas
❌ "Consulta resuelta"
❌ "Cerrado"
❌ "Ya está"

Estas notas no aportan información útil para el seguimiento.
:::

---

## ⚙️ Qué Sucede al Cerrar una Consulta

Cuando cierras una consulta (por cualquiera de los 3 métodos), el sistema realiza automáticamente estas acciones:

1. ✅ Estado cambia a `"Cerrado"`
2. ✅ Se registra `fecha_resolucion` (fecha y hora actual)
3. ✅ Se calcula `tiempo_resolucion` (tiempo desde creación hasta cierre)
4. ✅ Se registra en el **historial de actividad**
5. ✅ La métrica de **"Consultas Cerradas"** aumenta en 1
6. ✅ Si cumplió el SLA objetivo (&lt;24h), marca `sla_cumplido = true`
7. ✅ Si proporcionaste una respuesta final, se envía por email al ciudadano

---

## 📊 Impacto en Métricas

### Métricas Afectadas al Cerrar

Cuando cierras una consulta, se actualizan estas métricas:

#### 1. **Total Consultas Cerradas**
- Se suma +1 al contador global
- Visible en el dashboard principal

#### 2. **Tiempo de Resolución**
- Se calcula: `fecha_resolucion - fecha_recepcion`
- Promedio visible en métricas del equipo

#### 3. **SLA Cumplido**
- Si se cerró en &lt;24 horas: `SLA Cumplido ✅`
- Si tardó &gt;24 horas: `SLA No Cumplido ❌`

#### 4. **Tasa de Resolución**
- Porcentaje de consultas cerradas vs. totales
- Objetivo: &gt;80%

#### 5. **Consultas Pendientes**
- Se resta -1 del contador de pendientes
- Mejora visibilidad de carga de trabajo actual

### Ver Tus Métricas

Para consultar tus métricas personales:

1. Ve al **Dashboard**
2. Sección **"Mis Métricas"**
3. Revisa:
   - Consultas cerradas hoy/semana/mes
   - Tiempo promedio de resolución
   - % de SLA cumplido
   - Comparativa con equipo

---

## 🔄 Reabrir una Consulta Cerrada

### ¿Cuándo Reabrir?

Reabre una consulta cerrada si:

- El ciudadano responde pidiendo más información
- Se detectó que el caso no estaba completamente resuelto
- Hay nueva información relevante para el caso
- Se cometió un error al cerrarla

### Cómo Reabrir

1. **Busca la consulta cerrada** (filtra por estado "Cerrado")
2. **Ábrela** para ver detalles
3. **Haz clic en "Reabrir Consulta"**
4. **Indica la razón**:
   - "Ciudadano aportó nueva información"
   - "Requiere seguimiento adicional"
   - "Error en cierre anterior"
   - "Nueva documentación recibida"
5. **Confirma** la reapertura

### Qué Sucede al Reabrir

- Estado cambia a `"En proceso"`
- Se incrementa contador `reabierto_count`
- Se registra en historial con tu usuario y razón
- Se añade nota interna automática con la razón
- `fecha_resolucion` se borra (pasa a `null`)

:::tip Buena Práctica al Reabrir
Cuando reabras una consulta, añade una **nota interna detallada** explicando:
- Qué nueva información apareció
- Qué acciones tomarás ahora
- Quién solicitó la reapertura (si fue otro agente o supervisor)

**Ejemplo:**
```
"Reabierta por solicitud del ciudadano (email 15/11).
Aporta nueva documentación sobre ingresos.
Revisaré y responderé antes del 17/11."
```
:::

---

## ✨ Buenas Prácticas para Cerrar

### 1. **Verifica Antes de Cerrar**

Antes de cerrar, pregúntate:

- ✅ ¿El ciudadano tiene toda la información necesaria?
- ✅ ¿Se completaron todas las derivaciones prometidas?
- ✅ ¿Hay alguna acción pendiente?
- ✅ ¿Dejé nota clara del cierre?

### 2. **Cierra Rápido Si Está Resuelto**

- No dejes consultas resueltas sin cerrar
- Revisa diariamente tu lista de "Respondidas"
- Cierra las que ya no esperan respuesta

**Beneficios:**
- Métricas más precisas
- Mejor visibilidad de trabajo pendiente
- Mayor satisfacción de supervisores

### 3. **Sé Claro en las Notas**

Escribe notas que cualquier compañero pueda entender:

```
✅ "Consulta sobre ayuda de alquiler. Informado sobre requisitos.
    Derivado a Portal de Vivienda. Ciudadano agradece."

❌ "Ya está"
```

### 4. **Cierra en Lote Si Es Posible**

Si tienes múltiples consultas resueltas:

1. Revisa rápidamente que todas están completas
2. Selecciónalas con las casillas
3. Usa **"Cerrar en lote"**
4. Ahorra tiempo y esfuerzo

### 5. **Documenta Cierres Sin Respuesta**

Si cierras por falta de respuesta del ciudadano:

- Indica cuándo solicitaste información
- Cuánto tiempo esperaste
- Deja claro que puede responder luego

**Ejemplo:**
```
"Cerrado por falta de respuesta. Se solicitó documentación
de ingresos el 01/11. Tras 3 semanas sin respuesta, se cierra.
Puede reabrir enviando la documentación solicitada."
```

### 6. **Revisa Métricas Semanalmente**

Cada semana, revisa:
- ¿Cuántas consultas cerraste?
- ¿Cuál fue tu tiempo promedio de resolución?
- ¿Cumpliste el SLA en la mayoría de casos?

Esto te ayuda a mejorar tu desempeño y detectar áreas de mejora.

---

## 🎯 Checklist de Cierre

Antes de cerrar cualquier consulta, verifica:

- [ ] Leí toda la conversación para confirmar que está resuelta
- [ ] No hay acciones pendientes (derivaciones, seguimientos)
- [ ] El ciudadano tiene toda la información que necesitaba
- [ ] Añadí una nota clara explicando el cierre
- [ ] Verifiqué que no haya respuestas recientes sin leer
- [ ] El motivo del cierre está documentado
- [ ] Si fue por falta de respuesta, esperé tiempo prudencial (&gt;2 semanas)

Si marcaste **todas las casillas**, puedes cerrar con confianza.

---

## Próximos Pasos

Ahora que dominas el cierre de consultas, explora:

1. **[Métricas y Reportes](../reportes/metricas)** - Analiza tu desempeño
2. **[Archivar Consultas](./archivar)** - Limpia consultas antiguas
3. **[Plantillas](../plantillas/crear-plantilla)** - Optimiza respuestas frecuentes

:::info ¿Dudas sobre Cerrar?
Si tienes dudas sobre si cerrar o no una consulta:
- **Consulta con tu supervisor**
- **Déjala en "Respondido"** hasta confirmación
- **Añade nota** indicando la duda
- **Revisa casos similares** anteriores

**Recuerda:** Es mejor mantener una consulta abierta de más, que cerrarla prematuramente y tener que reabrirla después.
:::
