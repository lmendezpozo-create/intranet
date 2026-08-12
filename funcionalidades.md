# Funcionalidades por tipo de usuario

La intranet debe mostrar diferentes funcionalidades dependiendo del rol del usuario que haya iniciado sesión.

---

## 👨‍🏫 Docentes

Los docentes tendrán acceso a las siguientes funcionalidades:

### 1. Registro y consulta de calificaciones

* Registrar calificaciones de los estudiantes.
* Consultar las notas de cada estudiante.
* Modificar una calificación cuando sea necesario.
* Consultar las calificaciones por materia o grupo.

### 2. Control de asistencia

* Registrar la asistencia de los estudiantes.
* Marcar estudiantes como:

  * Presente
  * Ausente
  * Tardía
  * Justificada
* Consultar el historial de asistencia.
* Ver el porcentaje de asistencia de cada estudiante.

### 3. Publicación de comunicados y circulares

Los docentes podrán publicar información para sus estudiantes.

Cada comunicado debe contener:

* Título.
* Descripción.
* Fecha.
* Materia o grupo al que está dirigido.
* Prioridad.

Ejemplo:

**Título:** Cambio de fecha del examen
**Fecha:** 15 de agosto
**Grupo:** 10-B
**Mensaje:** El examen de Matemáticas se realizará el lunes.

### 4. Reserva de aulas y recursos

Los docentes podrán consultar y reservar recursos de la institución.

Recursos disponibles:

* Aulas.
* Laboratorios.
* Proyectores.
* Salas de reuniones.
* Equipo tecnológico.

La reserva debe indicar:

* Recurso.
* Fecha.
* Hora de inicio.
* Hora de finalización.
* Docente que realiza la reserva.

El sistema debe evitar que dos docentes reserven el mismo recurso durante el mismo horario.

---

# 👨‍🎓 Estudiantes

Los estudiantes tendrán acceso a las siguientes funcionalidades:

### 1. Consulta de notas y horarios

Los estudiantes podrán consultar:

* Calificaciones.
* Materias.
* Profesores.
* Horarios.
* Aulas.
* Promedio académico.

Los estudiantes **no podrán modificar sus calificaciones**.

### 2. Calendario de actividades y exámenes

Crear un calendario donde los estudiantes puedan consultar:

* Exámenes.
* Entrega de tareas.
* Actividades escolares.
* Reuniones.
* Eventos importantes.

Cada evento debe mostrar:

* Nombre.
* Fecha.
* Hora.
* Materia.
* Descripción.

### 3. Descarga de material y tareas

Los estudiantes podrán consultar y descargar materiales proporcionados por los docentes.

Tipos de material:

* Documentos.
* Presentaciones.
* Guías.
* Imágenes.
* Tareas.

Cada recurso debe mostrar:

* Nombre.
* Materia.
* Docente.
* Fecha de publicación.
* Botón **Descargar**.

### 4. Avisos oficiales del centro

Los estudiantes podrán consultar los comunicados oficiales publicados por la institución.

Ejemplos:

* Suspensión de clases.
* Actividades escolares.
* Reuniones.
* Cambios de horario.
* Fechas importantes.

Los avisos deben mostrar:

* Título.
* Fecha.
* Descripción.
* Nivel de importancia.

---

# 🔐 Permisos según el rol

| Funcionalidad              | Docente | Estudiante |
| -------------------------- | :-----: | :--------: |
| Registrar calificaciones   |    ✅    |      ❌     |
| Consultar calificaciones   |    ✅    |      ✅     |
| Modificar calificaciones   |    ✅    |      ❌     |
| Registrar asistencia       |    ✅    |      ❌     |
| Consultar asistencia       |    ✅    |      ✅     |
| Publicar comunicados       |    ✅    |      ❌     |
| Consultar comunicados      |    ✅    |      ✅     |
| Reservar aulas             |    ✅    |      ❌     |
| Consultar horarios         |    ✅    |      ✅     |
| Consultar calendario       |    ✅    |      ✅     |
| Subir material             |    ✅    |      ❌     |
| Descargar material         |    ❌    |      ✅     |
| Consultar avisos oficiales |    ✅    |      ✅     |

## Objetivo

La intranet debe utilizar el **rol del usuario** para determinar qué opciones aparecen en el menú y qué acciones puede realizar.

Por ejemplo:

**Docente →** Dashboard → Calificaciones → Asistencia → Comunicados → Reservas

**Estudiante →** Dashboard → Notas → Horarios → Calendario → Material → Avisos
