# AGENTS.md

## 1. Descripción del proyecto

Este proyecto consiste en desarrollar una **Intranet Escolar** para centralizar información académica y administrativa.

La aplicación tendrá diferentes funcionalidades dependiendo del rol del usuario:

* Administración
* Docente
* Estudiante/Familia

El objetivo principal es crear una aplicación clara, accesible, segura y organizada.

---

# 2. Tecnologías

Utilizar principalmente:

* HTML5
* CSS3
* JavaScript
* Vite
* Node.js
* npm
* Axios
* SweetAlert2
* Git
* GitHub

No agregar frameworks o librerías adicionales sin necesidad.

---

# 3. Roles del sistema

## Administración

Puede:

* Gestionar usuarios.
* Registrar usuarios.
* Editar usuarios.
* Dar de baja usuarios.
* Asignar roles.
* Gestionar comunicados.
* Consultar información académica.
* Administrar recursos y aulas.

## Docente

Puede:

* Registrar calificaciones.
* Consultar calificaciones.
* Registrar asistencia.
* Consultar asistencia.
* Crear comunicados.
* Consultar comunicados.
* Reservar aulas.
* Reservar recursos.
* Publicar material y tareas.

## Estudiante/Familia

Puede:

* Consultar calificaciones.
* Consultar asistencia.
* Consultar horarios.
* Consultar calendario.
* Consultar actividades y exámenes.
* Descargar material.
* Consultar tareas.
* Consultar avisos oficiales.

Los estudiantes/familias no pueden modificar calificaciones, asistencia ni información administrativa.

---

# 4. Autenticación y autorización

Implementar autenticación mediante un sistema de inicio de sesión.

El sistema debe identificar el rol del usuario después de iniciar sesión.

Cada usuario debe tener acceso únicamente a las funcionalidades correspondientes a su rol.

Nunca confiar únicamente en ocultar botones para proteger una funcionalidad.

Las acciones importantes deben validar los permisos del usuario.

---

# 5. Requisitos funcionales

La aplicación debe implementar como mínimo:

1. Autenticación por roles.
2. Gestión de usuarios.
3. Registro y consulta de calificaciones.
4. Registro y consulta de asistencia.
5. Tablón de comunicados.
6. Consulta de información según el rol.
7. Consulta de horarios.
8. Calendario de actividades y exámenes.
9. Material y tareas.
10. Reserva de aulas y recursos.

---

# 6. Requisitos no funcionales

## Accesibilidad

La interfaz debe:

* Tener buen contraste.
* Utilizar etiquetas claras.
* Tener botones identificables.
* Permitir navegación mediante teclado.
* Utilizar textos fáciles de entender.
* Mostrar mensajes de error claros.
* Ser responsive.

## Seguridad

No exponer información personal innecesaria.

Nunca mostrar:

* Contraseñas.
* Información privada que el usuario no necesita.
* Datos de otros usuarios sin autorización.

Validar siempre los permisos antes de realizar acciones sensibles.

---

# 7. Estructura del proyecto

Mantener una estructura organizada.

Ejemplo:

```text
intranet-escolar/
│
├── src/
│   ├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── login.css
│   │   └── dashboard.css
│   │
│   ├── js/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── grades.js
│   │   ├── attendance.js
│   │   ├── announcements.js
│   │   └── dashboard.js
│   │
│   └── components/
│
├── index.html
├── package.json
├── package-lock.json
├── AGENTS.md
└── README.md
```

Mantener cada funcionalidad separada y evitar colocar todo el código JavaScript en un único archivo.

---

# 8. JavaScript

Utilizar JavaScript moderno.

Preferir:

* `const`
* `let`
* funciones
* objetos
* arrays
* clases cuando sean útiles
* métodos como `map()`, `filter()` y `find()`
* `async/await` para operaciones asíncronas

Evitar:

* Variables globales innecesarias.
* Código duplicado.
* Funciones excesivamente largas.
* Código difícil de mantener.

---

# 9. Datos

Cuando todavía no exista un backend, utilizar datos de prueba mediante arrays de objetos.

Ejemplo:

```js
const usuarios = [
  {
    id: 1,
    nombre: "Luis Mendez",
    rol: "estudiante"
  },
  {
    id: 2,
    nombre: "Carlos Perez",
    rol: "docente"
  }
];
```

No utilizar información personal real.

---

# 10. Axios

Utilizar Axios cuando sea necesario consumir una API.

Ejemplo:

```js
import axios from "axios";
```

Las llamadas a APIs deben manejar correctamente:

* Estados de carga.
* Errores.
* Respuestas vacías.
* Datos incorrectos.

---

# 11. SweetAlert2

Utilizar SweetAlert2 para mensajes importantes para el usuario.

Ejemplos:

* Inicio de sesión exitoso.
* Usuario creado.
* Calificación registrada.
* Asistencia registrada.
* Comunicado publicado.
* Error de autenticación.
* Confirmación antes de eliminar información.

No utilizar `alert()` para funcionalidades principales si SweetAlert2 está disponible.

---

# 12. Diseño de interfaz

Mantener un diseño consistente en toda la aplicación.

Utilizar:

* Navbar o sidebar.
* Tarjetas.
* Tablas para información académica.
* Formularios claros.
* Botones consistentes.
* Indicadores de estado.

Ejemplo de estados:

```text
Disponible
No disponible
Pendiente
Entregada
Presente
Ausente
```

No crear diseños diferentes para cada sección sin una razón.

---

# 13. Git

Utilizar Git desde el inicio del proyecto.

No realizar cambios directamente en `main` cuando se esté desarrollando una nueva funcionalidad.

Crear ramas:

```text
feature/login
feature/usuarios
feature/calificaciones
feature/asistencia
feature/comunicados
feature/reservas
```

Utilizar commits pequeños y descriptivos.

Ejemplos:

```text
feat: agregar inicio de sesión
feat: agregar roles de usuario
feat: agregar registro de calificaciones
feat: agregar control de asistencia
feat: agregar comunicados
fix: corregir validación de permisos
style: mejorar diseño del dashboard
```

---

# 14. Reglas para realizar cambios

Antes de modificar código:

1. Revisar la estructura existente.
2. Revisar archivos relacionados.
3. Evitar modificar funcionalidades que no estén relacionadas.
4. Mantener el código existente que funciona.
5. No eliminar código sin una razón clara.
6. Comprobar que los cambios no rompan otras funcionalidades.

Cuando se agregue una nueva funcionalidad:

1. Crear o modificar los archivos necesarios.
2. Mantener la estructura del proyecto.
3. Probar la funcionalidad.
4. Corregir errores.
5. Revisar que los permisos por rol funcionen correctamente.
6. Crear un commit descriptivo.

---

# 15. Reglas de código

Priorizar código:

* Simple.
* Legible.
* Reutilizable.
* Modular.
* Fácil de mantener.

Utilizar nombres descriptivos.

Preferir:

```js
const estudiantesActivos = [];
```

En lugar de:

```js
const x = [];
```

Agregar comentarios únicamente cuando ayuden a entender una parte importante del código.

No agregar comentarios innecesarios.

---

# 16. Manejo de errores

Las operaciones que puedan fallar deben manejar errores.

Ejemplo:

```js
try {
  // operación
} catch (error) {
  console.error(error);
}
```

El usuario debe recibir un mensaje entendible.

No mostrar errores técnicos innecesarios al usuario.

---

# 17. Antes de terminar una tarea

Comprobar:

* ¿La funcionalidad funciona?
* ¿El rol correcto puede utilizarla?
* ¿Los demás roles están restringidos?
* ¿La interfaz es clara?
* ¿No se rompió otra funcionalidad?
* ¿No se expone información innecesaria?
* ¿El código sigue la estructura del proyecto?
* ¿Se puede ejecutar el proyecto correctamente?

---

# 18. Regla principal

**No implementar funcionalidades innecesarias antes de terminar las funcionalidades principales.**

Prioridad:

1. Login y autenticación.
2. Roles y permisos.
3. Dashboard.
4. Gestión de usuarios.
5. Calificaciones.
6. Asistencia.
7. Comunicados.
8. Horarios y calendario.
9. Material y tareas.
10. Reservas de aulas y recursos.

El objetivo es construir primero una versión funcional y después mejorar el diseño y agregar funcionalidades adicionales.
