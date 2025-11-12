---
sidebar_position: 1
---

# Crear y Gestionar Plantillas de Respuesta

Las plantillas de respuesta te permiten ahorrar tiempo respondiendo consultas frecuentes con mensajes predefinidos y personalizables. Esta guía te enseña cómo crearlas, editarlas y organizarlas eficientemente.

---

## 🎯 Por Qué Usar Plantillas

### Beneficios de las Plantillas

**1. Ahorro de Tiempo**
- Responde consultas frecuentes en segundos
- No reescribas la misma información repetidamente
- Atiende más consultas en menos tiempo

**2. Consistencia en las Respuestas**
- Todo el equipo usa los mismos mensajes profesionales
- Información estandarizada y verificada
- Reduce errores por escribir rápido

**3. Calidad Garantizada**
- Las plantillas están revisadas y aprobadas
- Información actualizada centralmente
- Cumple con los estándares de la organización

**4. Facilita el Onboarding**
- Nuevos agentes tienen respuestas listas desde el primer día
- Aprenden las mejores prácticas viendo las plantillas
- Menor curva de aprendizaje

### Cuándo NO Usar Plantillas

- ❌ Casos muy sensibles o personales (violencia, duelo, etc.)
- ❌ Situaciones únicas que requieren respuesta personalizada
- ❌ Cuando el ciudadano especifica que ya recibió una respuesta "genérica"

**Regla de oro:** Usa plantillas como base, pero **siempre personaliza** con el nombre del ciudadano y contexto específico.

---

## 🔗 Acceder a Plantillas

### Opción 1: Desde el Menú Principal

1. En el **header** de la aplicación, haz clic en **"Plantillas"**
2. Se abrirá la vista completa de gestión de plantillas
3. URL directa: `https://consultas.si-erp.cloud/plantillas`

### Opción 2: Desde el Editor de Respuesta

Cuando estás respondiendo una consulta:

1. En el editor de respuesta, busca el icono `📄` o botón **"Plantillas"**
2. Se abrirá un selector de plantillas
3. Puedes insertar directamente o ir a gestionar plantillas

:::tip Acceso Rápido
Marca como favorito en tu navegador la URL de plantillas (`https://consultas.si-erp.cloud/plantillas`) para acceder rápidamente sin navegar por menús.
:::

---

## ✨ Crear Nueva Plantilla

![Formulario Nueva Plantilla](/img/screenshots/plantillas/nueva_pantilla.png)

### Paso 1: Abrir el Formulario

1. Ve a la sección **"Plantillas"**
2. Haz clic en el botón **"+ Nueva Plantilla"** o similar
3. Se abrirá un **modal** con el formulario

### Paso 2: Completar los Campos Obligatorios

El modal muestra:

**Encabezado:**
- 📝 Icono de plantilla
- **Título**: "Nueva Plantilla"
- **Descripción**: "Crea una plantilla de respuesta reutilizable"

---

## 📝 Campos del Formulario

### 1. Título de la Plantilla (*)

**Campo:** Texto simple
**Ejemplo:** "Respuesta estándar para consultas de vivienda"
**Obligatorio:** Sí

**Características:**
- Nombre descriptivo que identifica la plantilla
- Debe ser claro y específico
- Aparecerá en la lista de plantillas

**Buenas prácticas:**

```
✅ BUENOS títulos:
- "Información sobre Ayudas de Alquiler"
- "Requisitos para Tarjeta Sanitaria"
- "Derivación a Portal de Empleo"
- "Solicitud de Documentación Adicional"

❌ MALOS títulos:
- "Plantilla 1"
- "Respuesta"
- "Info"
- "Para vivienda"
```

### 2. Categoría

**Campo:** Texto libre
**Ejemplo:** "vivienda, empleo..."
**Obligatorio:** No (pero recomendado)

**Propósito:**
- Organizar plantillas por temas
- Facilitar búsquedas
- Agrupar plantillas relacionadas

**Ejemplos de categorías:**
- `vivienda`
- `empleo`
- `salud`
- `familia`
- `discapacidad`
- `mayores`
- `general`

:::info Categorías Múltiples
Puedes usar múltiples categorías separadas por comas:
- `vivienda, familia` - Para ayudas de alquiler familiar
- `empleo, discapacidad` - Para empleo con adaptaciones
:::

### 3. Palabras Clave

**Campo:** Texto separado por comas
**Ejemplo:** "Separadas por comas"
**Obligatorio:** No (pero muy útil)

**Propósito:**
- Mejorar búsquedas dentro del sistema
- Etiquetas que describen el contenido
- Facilitar encontrar plantillas relevantes

**Ejemplo:**

```
Plantilla: "Información sobre Tarjeta Sanitaria"
Palabras clave: "tarjeta sanitaria, perdida tarjeta, duplicado tarjeta, médico, salud"
```

**Beneficio:** Cuando busques "médico", esta plantilla aparecerá aunque no tenga "médico" en el título.

### 4. Contenido de la Respuesta (*)

**Campo:** Editor de texto rico (TipTap)
**Obligatorio:** Sí

![Editor de contenido](/img/screenshots/plantillas/nueva_pantilla.png)

**Herramientas disponibles:**

#### Formato de Texto
- **B**: Negrita
- **I**: Cursiva (itálica)
- **U**: Subrayado
- **S**: Tachado

#### Encabezados
- **H1**: Encabezado nivel 1
- **H2**: Encabezado nivel 2

#### Listas
- 📋 **Lista desordenada** (viñetas)
- 🔢 **Lista ordenada** (números)

#### Alineación
- Alinear izquierda
- Centrar
- Alinear derecha

#### Otros
- **""**: Citas en bloque
- **`<>`**: Código en bloque
- **😊**: Insertar emoji
- **🔗**: Insertar enlace

#### Acciones
- ↶ Deshacer
- ↷ Rehacer

**Placeholder:** "Escribe aquí el contenido de la plantilla de respuesta..."

:::info Saludo Automático
**¡IMPORTANTE!** El sistema añade automáticamente el saludo personalizado al inicio de cada email:
```
Hola [Nombre del Ciudadano] 👋
```

**Por tanto:**
- ❌ NO incluyas "Estimado/a [NOMBRE]" ni saludos al crear plantillas
- ✅ Empieza directamente con el contenido de la información
- ✅ El sistema se encarga automáticamente de personalizar el saludo con el nombre real del ciudadano
:::

**Ejemplo de contenido de plantilla:**

```
Gracias por contactarnos. Le informamos que para acceder a las ayudas
de alquiler debe cumplir los siguientes requisitos:

1. Ser mayor de 18 años
2. Tener residencia legal en la comunidad
3. Ingresos familiares inferiores a X€ mensuales
4. No ser propietario de ninguna vivienda

Documentación necesaria:
- DNI/NIE
- Certificado de empadronamiento
- Justificante de ingresos
- Contrato de alquiler

Puede iniciar el trámite en el siguiente enlace:
[URL del portal]

Quedamos a su disposición para cualquier duda.

Atentamente,
Equipo de Atención Social
```

**Lo que recibirá el ciudadano:**
```
Hola María López 👋

Gracias por contactarnos. Le informamos que para acceder a las ayudas
de alquiler debe cumplir los siguientes requisitos:
[...]
```

:::warning Variables Dinámicas (Opcionales)
Si necesitas personalizar información específica además del nombre, puedes usar "placeholders" marcándolos visualmente:

**Usar formato:**
- `[FECHA]` - Reemplazar con fecha específica
- `[AGENTE]` - Reemplazar con nombre del operador
- `[CANTIDAD]` - Reemplazar con cifra específica

**Al usar la plantilla**, acuérdate de sustituir estos valores manualmente.

**Nota:** El nombre del ciudadano NO necesita placeholder, el sistema lo añade automáticamente.
:::

---

## 💾 Guardar la Plantilla

### Botones del Formulario

**Parte inferior del modal:**

1. **"Completa los campos obligatorios (*)"** (texto naranja)
   - Aparece si falta un campo requerido
   - Desaparece cuando todo está completo

2. **"Cancelar"** (botón secundario)
   - Cierra el modal sin guardar
   - Pierdes todos los cambios

3. **"Crear"** (botón azul)
   - Guarda la plantilla
   - Cierra el modal
   - La plantilla aparece en la lista

### Validación

El botón "Crear" se activa solo cuando:
- ✅ Título completo
- ✅ Contenido completo

**Si falta algo:** Verás el mensaje "Completa los campos obligatorios (*)" en naranja.

---

## 📋 Gestionar Plantillas Existentes

![Lista de Plantillas](/img/screenshots/plantillas/lista_plantillas.png)

### Vista de Lista

**Encabezado:**
- **"Plantillas (23)"** - Título con contador total
- **"Gestiona tus plantillas de respuesta"** - Descripción

### Elementos de Cada Plantilla

Cada plantilla en la lista muestra:

**1. Título de la Plantilla**
- Ejemplo: "Pérdida de Tarjeta Sanitaria"
- Texto grande, en negrita

**2. Categoría (Badge)**
- Ejemplo: `salud` (badge azul)
- Indica el tema principal

**3. Contenido (Preview)**
- Primeras líneas del contenido de la plantilla
- Te permite ver de qué trata sin abrirla

**4. Metadata (Parte inferior)**
- **Usado X veces**: Contador de uso
  - Ejemplo: "Usado 0 veces" o "Usado 1 veces"
- **Efectividad**: Porcentaje de efectividad
  - Ejemplo: "Efectividad: 0.78%"
  - Calculado por el sistema según respuestas positivas
- **Fecha**: Última actualización
  - Ejemplo: "5/11/2025"

**5. Palabras Clave (Tags)**
- Chips pequeños con las keywords
- Ejemplo: `tarjeta sanitaria`, `perdida tarjeta`, `duplicado tarjeta`
- Botón `+1 más` si hay muchas (colapsa las adicionales)

**6. Acciones (Iconos a la derecha)**
- 📋 **Copiar**: Copia el contenido al portapapeles
- ✏️ **Editar**: Abre modal de edición
- 🗑️ **Eliminar**: Borra la plantilla

### Ejemplos de Plantillas

**Plantilla 1: "Pérdida de Tarjeta Sanitaria"**
```
Categoría: salud
Contenido: "Le recomendamos que acuda al Centro de Salud que le corresponda..."
Usado: 0 veces
Efectividad: 0.78%
Tags: tarjeta sanitaria, perdida tarjeta, duplicado tarjeta
```

**Plantilla 2: "Atención Sanitaria"**
```
Categoría: salud
Contenido: "La actual reforma apuesta de forma decidida..."
Usado: 1 veces
Efectividad: 0.85%
Tags: atención sanitaria, tarjeta sanitaria, médico, +1 más
```

**Plantilla 3: "Bolsa de Empleo"**
```
Categoría: empleo
Contenido: "Le informamos que tiene a su disposición una bolsa de empleo..."
Usado: 0 veces
Efectividad: 0.8%
Tags: (no se muestran en la captura)
```

---

## ✏️ Editar una Plantilla

![Editar Plantilla](/img/screenshots/plantillas/editar_plantilla.png)

### Abrir el Editor

1. En la lista de plantillas, localiza la que quieres editar
2. Haz clic en el icono **✏️ Editar** (a la derecha)
3. Se abre un modal similar al de creación

### Modal de Edición

**Encabezado:**
- 📝 Icono de plantilla
- **Título**: "Editar Plantilla"
- **Descripción**: "Modifica los campos de tu plantilla"

**Campos (precargados):**
- **Título de la plantilla**: Valor actual editable
- **Categoría**: Valor actual editable
- **Palabras clave**: Valor actual editable
- **Contenido de la respuesta**: Texto completo editable con formato

**Ejemplo de la captura:**
```
Título: Atención Sanitaria
Categoría: salud
Palabras clave: atención sanitaria, tarjeta sanitaria, médico, salud
Contenido:
La actual reforma apuesta de forma decidida por el principio de
universalidad en la atención sanitaria. Esto implica que todos los
españoles tienen derecho a la asistencia sanitaria, al igual que los
extranjeros con residencia legal.

https://www.sanidad.gob.es/gabinete Prensa/reformaSanidad/claves.html
```

### Indicador de Estado

**Parte inferior izquierda:**
- ✅ **"Todo listo para guardar"** (verde)
  - Aparece cuando haces cambios válidos
  - Indica que puedes guardar sin problemas

### Botones

1. **"Cancelar"**: Descarta cambios y cierra
2. **"Actualizar"** (azul): Guarda los cambios

:::tip Ediciones Comunes
Las razones más frecuentes para editar plantillas:
1. **Actualizar enlaces** rotos o cambiados
2. **Mejorar redacción** basándote en feedback
3. **Añadir información** nueva sobre un tema
4. **Corregir errores** tipográficos o datos incorrectos
5. **Actualizar palabras clave** para mejorar búsquedas
:::

---

## 📋 Copiar una Plantilla

### ¿Para Qué Sirve Copiar?

El botón **📋 Copiar** copia el contenido de la plantilla al portapapeles.

**Casos de uso:**

**1. Usar Múltiples Plantillas en una Respuesta**

Si necesitas combinar información de varias plantillas:

1. Abre una **pestaña nueva** en tu navegador
2. Ve a `https://consultas.si-erp.cloud/plantillas`
3. Haz clic en **📋 Copiar** en la primera plantilla
4. Vuelve a la pestaña de la consulta
5. **Pega** (Ctrl+V) el contenido en el editor
6. Repite con las otras plantillas necesarias
7. Edita y combina el contenido como necesites

**2. Crear Nueva Plantilla Basada en Otra**

Si quieres una plantilla similar a una existente:

1. Haz clic en **📋 Copiar** en la plantilla base
2. Haz clic en **+ Nueva Plantilla**
3. **Pega** el contenido copiado
4. Modifica título, categoría y contenido
5. Guarda como plantilla nueva

**3. Compartir Contenido Externamente**

- Copiar para enviar por email/chat a un compañero
- Usar en documentación externa
- Backup rápido del texto

:::tip Combinar Múltiples Plantillas
**Workflow recomendado:**

1. Abre `https://consultas.si-erp.cloud/plantillas` en pestaña nueva
2. Copia plantilla de "Saludo e introducción"
3. Pega en tu respuesta
4. Vuelve a plantillas
5. Copia plantilla específica del tema (ej: "Ayudas vivienda")
6. Pega debajo del saludo
7. Vuelve a plantillas
8. Copia plantilla de "Despedida y firma"
9. Pega al final
10. Personaliza con nombre del ciudadano y detalles específicos

**Resultado:** Respuesta profesional y completa en minutos.
:::

---

## 🗑️ Eliminar una Plantilla

### Proceso de Eliminación

1. Localiza la plantilla en la lista
2. Haz clic en el icono **🗑️ Eliminar** (a la derecha)
3. Aparecerá un modal de confirmación (probablemente)
4. Confirma la eliminación

:::danger Cuidado al Eliminar
**La eliminación es permanente.** No se puede deshacer.

**Antes de eliminar, pregúntate:**
- ¿Esta plantilla realmente no sirve?
- ¿Podría servir editándola en lugar de eliminarla?
- ¿Otros agentes la están usando? (mira "Usado X veces")
- ¿Tiene buena efectividad? (podría ser valiosa)

**Alternativa:** Si la plantilla está desactualizada, mejor **edítala** que eliminarla.
:::

### Cuándo SÍ Eliminar

- ✅ Información completamente obsoleta y sin uso
- ✅ Duplicados exactos de otra plantilla
- ✅ Plantillas de prueba que nunca se usaron
- ✅ Contenido incorrecto que no se puede arreglar editando

---

## 🏷️ Organización y Mejores Prácticas

### 1. Usa Nombres Descriptivos

```
✅ BIEN:
- "Información General sobre Ayudas de Alquiler"
- "Solicitud de Documentación - DNI y Certificados"
- "Derivación a Centro de Salud por Tarjeta Sanitaria"

❌ MAL:
- "Plantilla vivienda"
- "Info"
- "Respuesta 3"
```

### 2. Categoriza Consistentemente

Define categorías estándar para el equipo:

| Categoría | Uso |
|-----------|-----|
| `general` | Consultas sin portal específico |
| `vivienda` | Ayudas de alquiler, desahucios, vivienda social |
| `empleo` | Bolsas de trabajo, orientación laboral |
| `salud` | Tarjeta sanitaria, citas médicas |
| `familia` | Ayudas familiares, guarderías |
| `discapacidad` | Certificados, ayudas técnicas |
| `mayores` | Pensiones, residencias, teleasistencia |
| `tramites` | Procedimientos administrativos |

### 3. Añade Palabras Clave Útiles

**Piensa en:**
- ¿Qué buscaría yo para encontrar esta plantilla?
- ¿Qué sinónimos usan los ciudadanos?
- ¿Qué términos relacionados hay?

**Ejemplo:**
```
Plantilla: "Ayuda de Emergencia Social"
Keywords: emergencia, urgente, ayuda inmediata, crisis, sin recursos,
          alimentación, alquiler urgente, suministros
```

### 4. Estructura del Contenido Clara

**Sigue este formato:**

```
Saludo personalizado
[NOMBRE_CIUDADANO]

Introducción empática

Información principal:
1. Punto 1
2. Punto 2
3. Punto 3

Documentación necesaria (si aplica):
- Doc 1
- Doc 2

Siguiente paso / Call to action

Despedida profesional
[TU_NOMBRE/EQUIPO]
```

### 5. Revisa y Actualiza Regularmente

- 📅 Cada 3-6 meses revisa todas las plantillas
- 🔗 Verifica que los enlaces sigan funcionando
- 📊 Elimina plantillas con 0 usos tras 1 año
- ✨ Actualiza según cambios legislativos o de procedimiento

### 6. Mantén un Registro de Cambios

Cuando edites una plantilla importante, añade al final:

```
---
[Actualizado 15/11/2024 - Juan García]
- Actualizado enlace al nuevo portal
- Añadidos requisitos de 2024
```

---

## ✨ Plantillas de Alta Calidad

### Características de una Buena Plantilla

1. **Clara y Concisa**
   - Sin rodeos innecesarios
   - Información directa y útil
   - Párrafos cortos (3-4 líneas máximo)

2. **Empática pero Profesional**
   - Usa "Entendemos su situación..."
   - Evita lenguaje demasiado frío o robótico
   - Mantén tono formal pero cercano

3. **Completa**
   - Responde la pregunta principal
   - Incluye información complementaria relevante
   - Indica siguientes pasos claros

4. **Fácil de Personalizar**
   - Marca claramente qué cambiar: `[NOMBRE]`, `[FECHA]`
   - Secciones que pueden eliminarse si no aplican
   - Flexible para distintos casos

5. **Actualizada**
   - Enlaces funcionando
   - Información vigente
   - Referencias a legislación actual

### Ejemplo de Plantilla Bien Hecha

```
Asunto: Información sobre Ayudas de Alquiler

Estimado/a [NOMBRE_CIUDADANO],

Gracias por contactar con nosotros. Entendemos que está buscando
información sobre las ayudas de alquiler disponibles.

Le confirmamos que existen varias opciones de ayuda:

1. **Ayuda General de Alquiler**
   - Requisitos: Ingresos inferiores a [X]€, contrato de alquiler vigente
   - Cuantía: Hasta 40% del alquiler mensual
   - Plazo: Solicitud hasta el 31/12/2024

2. **Ayuda de Emergencia para Desahucios**
   - Para situaciones urgentes
   - Tramitación prioritaria (15 días)

Documentación necesaria para ambas:
- DNI/NIE del solicitante y convivientes
- Contrato de alquiler
- Certificado de empadronamiento
- Justificantes de ingresos (nóminas, pensión, etc.)

**Próximos pasos:**
1. Revise los requisitos completos en: [ENLACE AL PORTAL]
2. Prepare la documentación listada
3. Inicie la solicitud online o presencialmente

Quedamos a su disposición para resolver cualquier duda adicional.

Atentamente,
[TU_NOMBRE]
Equipo de Atención Social
[TELÉFONO/EMAIL DE CONTACTO]

---
[Actualizado 11/2024 - María López]
Requisitos según Orden [X]/2024
```

---

## Próximos Pasos

Ahora que sabes crear y gestionar plantillas profesionales:

1. **[Usar Plantillas al Responder](./usar)** - Cómo insertar y personalizar plantillas
2. **[Responder Consultas](../gestion-consultas/responder)** - Workflow completo de respuesta
3. **[Buenas Prácticas](../best-practices)** - Tips para mejorar tus respuestas

:::info ¿Necesitas Ayuda con Plantillas?
Si tienes dudas sobre:
- **Qué plantillas crear**: Consulta con tu supervisor
- **Cómo mejorar una plantilla**: Pide feedback a compañeros con experiencia
- **Problemas técnicos**: Contacta a soporte técnico

**Recuerda:** Las plantillas son herramientas para mejorar eficiencia, no para deshumanizar el servicio. Siempre personaliza según el caso.
:::
