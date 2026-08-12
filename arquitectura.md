# Intranet Escolar

## Objetivo

Crear una intranet escolar moderna que permita a estudiantes, profesores y administradores acceder a información y funciones relacionadas con la institución.

## Tecnologías

Utilizar:

* HTML
* CSS
* JavaScript
* Vite
* Axios
* SweetAlert2

## Diseño

Crear una interfaz:

* Moderna y profesional.
* Responsive para computadora, tablet y celular.
* Fácil de navegar.
* Con colores relacionados con una institución educativa.
* Utilizar tarjetas, botones y un menú lateral o navbar.

---

## 1. Inicio de sesión

Crear una pantalla de login con:

* Correo o usuario.
* Contraseña.
* Botón "Iniciar sesión".
* Opción para cerrar sesión.

Crear diferentes tipos de usuario:

* Estudiante
* Profesor
* Administrador

Dependiendo del rol, el usuario deberá tener acceso a diferentes funciones.

---

## 2. Dashboard

Después de iniciar sesión, mostrar un panel principal con:

* Nombre del usuario.
* Rol.
* Resumen de información importante.
* Próximas clases.
* Tareas pendientes.
* Avisos recientes.
* Eventos próximos.

---

## 3. Estudiantes

Los estudiantes podrán:

* Ver sus materias.
* Ver sus profesores.
* Consultar calificaciones.
* Ver tareas.
* Ver horarios.
* Consultar avisos.
* Ver eventos escolares.

Crear tarjetas para mostrar las materias.

Ejemplo:

**Matemáticas**

* Profesor: Carlos Pérez
* Aula: 203
* Próxima clase: 10:00 AM

---

## 4. Profesores

Los profesores podrán:

* Ver sus materias.
* Ver estudiantes.
* Registrar calificaciones.
* Crear tareas.
* Publicar avisos.
* Consultar su horario.

---

## 5. Administrador

El administrador podrá:

* Registrar estudiantes.
* Registrar profesores.
* Crear materias.
* Modificar usuarios.
* Eliminar usuarios.
* Publicar anuncios.
* Administrar eventos.

---

## 6. Tareas

Crear una sección donde los estudiantes puedan ver:

* Nombre de la tarea.
* Materia.
* Descripción.
* Fecha de entrega.
* Estado: Pendiente / Entregada.

Los profesores podrán crear nuevas tareas.

---

## 7. Calificaciones

Crear una sección para mostrar:

| Materia      | Nota | Estado   |
| ------------ | ---: | -------- |
| Matemáticas  |   85 | Aprobado |
| Inglés       |   92 | Aprobado |
| Programación |   78 | Aprobado |

Los profesores podrán agregar o modificar calificaciones.

---

## 8. Horario

Crear una sección con el horario semanal del estudiante o profesor.

Mostrar:

* Día.
* Hora.
* Materia.
* Profesor.
* Aula.

---

## 9. Avisos

Crear una sección para anuncios importantes.

Ejemplo:

**Reunión de estudiantes**

Fecha: 15 de agosto
Hora: 10:00 AM
Lugar: Auditorio

Los administradores podrán crear nuevos avisos.

---

## 10. Eventos

Mostrar próximos eventos escolares:

* Exámenes.
* Reuniones.
* Actividades deportivas.
* Ferias.
* Vacaciones.
* Actividades estudiantiles.

---

## 11. Buscador

Agregar una barra de búsqueda para encontrar:

* Estudiantes.
* Profesores.
* Materias.
* Avisos.
* Eventos.

---

## 12. JavaScript

Utilizar JavaScript para manejar:

* Login.
* Roles de usuario.
* Renderizado de información.
* Búsqueda.
* Filtros.
* Tareas.
* Calificaciones.
* Avisos.
* Eventos.

Utilizar arreglos de objetos para almacenar temporalmente los datos.

Ejemplo:

```js
const estudiantes = [
  {
    nombre: "Luis",
    apellido: "Mendez",
    curso: "Programación",
    correo: "luis@example.com"
  }
];
```

---

## 13. Axios

Utilizar Axios para consumir una API cuando esté disponible.

Ejemplos de información que podría obtenerse mediante una API:

* Estudiantes.
* Profesores.
* Materias.
* Calificaciones.
* Tareas.

---

## 14. SweetAlert2

Utilizar SweetAlert2 para mostrar mensajes como:

* "Inicio de sesión exitoso."
* "Tarea creada correctamente."
* "Calificación actualizada."
* "Usuario eliminado."
* "¿Seguro que deseas cerrar sesión?"

---

## 15. Estructura del proyecto

Organizar el proyecto de forma clara:

```text
intranet-escolar/
│
├── src/
│   ├── css/
│   ├── js/
│   ├── components/
│   └── assets/
│
├── index.html
├── package.json
└── README.md
```

## Resultado esperado

La aplicación debe funcionar como una pequeña plataforma escolar donde cada usuario inicia sesión y obtiene acceso a las funciones correspondientes a su rol.

La interfaz debe ser clara, moderna y fácil de utilizar.
