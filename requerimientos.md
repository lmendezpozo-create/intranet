# Requisitos de la Intranet Escolar

## Requisitos funcionales

La intranet debe implementar como mínimo las siguientes funcionalidades:

### 1. Autenticación por roles

El sistema debe permitir iniciar sesión y reconocer el tipo de usuario.

Roles:

* **Administración**
* **Docente**
* **Estudiante/Familia**

Cada rol tendrá diferentes permisos y funcionalidades.

### 2. Gestión de usuarios

El personal de administración podrá:

* Registrar nuevos usuarios.
* Consultar usuarios.
* Editar información de usuarios.
* Dar de baja usuarios.
* Asignar roles.

Los datos de cada persona deben almacenarse de manera organizada.

### 3. Módulo académico

El sistema debe permitir gestionar información académica.

#### Docentes

* Registrar calificaciones.
* Consultar calificaciones.
* Registrar asistencia.
* Consultar asistencia.

#### Estudiantes/Familias

* Consultar calificaciones.
* Consultar asistencia.
* Consultar horarios.
* Consultar información académica correspondiente.

Los estudiantes y familias **no podrán modificar las calificaciones ni la asistencia**.

### 4. Tablón de comunicados

Crear un espacio para publicar y consultar avisos oficiales del centro.

#### Administración y docentes

Podrán:

* Crear comunicados.
* Editar comunicados.
* Publicar avisos.
* Indicar la fecha y destinatarios.

#### Estudiantes/Familias

Podrán:

* Consultar los comunicados.
* Ver la fecha de publicación.
* Leer la información completa.

Ejemplo:

**Comunicado:** Reunión de padres
**Fecha:** 20 de agosto
**Destinatarios:** Familias de décimo año

### 5. Consulta según el rol

Cada usuario debe ver únicamente las funciones y datos que le corresponden.

#### Administración

* Gestión de usuarios.
* Gestión general del sistema.
* Consulta de información académica.
* Gestión de comunicados.

#### Docente

* Calificaciones.
* Asistencia.
* Comunicados.
* Reserva de aulas y recursos.
* Material y tareas.

#### Estudiante/Familia

* Notas.
* Asistencia.
* Horarios.
* Calendario.
* Material y tareas.
* Avisos oficiales.

El sistema debe impedir que un usuario acceda directamente a funciones que no tiene permitidas.

---

# Requisitos no funcionales

## 1. Interfaz clara y accesible

La aplicación debe tener una interfaz fácil de utilizar y comprender.

Debe incluir:

* Buen contraste entre texto y fondo.
* Etiquetas claras en formularios.
* Botones identificables.
* Navegación sencilla.
* Diseño responsive.
* Navegación mediante teclado.
* Mensajes claros cuando ocurre un error.
* Tamaños de texto legibles.

## 2. Protección de datos sensibles

La aplicación debe proteger la información personal de estudiantes, familias, docentes y administración.

Se debe:

* Mostrar únicamente la información necesaria.
* Evitar exponer datos personales innecesarios.
* Restringir información según el rol.
* No mostrar contraseñas.
* Validar los permisos antes de permitir acciones importantes.

## 3. Código versionado con Git

El proyecto debe utilizar **Git desde el primer día**.

Se recomienda:

* Crear un repositorio para el proyecto.
* Realizar commits frecuentes.
* Utilizar ramas para nuevas funcionalidades.
* Utilizar mensajes de commit claros.
* Subir el proyecto a GitHub.
* Utilizar Pull Requests para integrar cambios importantes.

Ejemplo de ramas:

```text
main
│
├── feature/login
├── feature/usuarios
├── feature/calificaciones
├── feature/asistencia
└── feature/comunicados
```

Ejemplos de commits:

```text
feat: agregar formulario de inicio de sesión
feat: agregar gestión de usuarios
feat: agregar registro de calificaciones
feat: agregar control de asistencia
feat: agregar tablón de comunicados
fix: corregir validación de roles
```

# Objetivo general

La intranet debe proporcionar una plataforma centralizada donde **administración, docentes y estudiantes/familias** puedan acceder a las herramientas e información que necesitan, manteniendo los permisos adecuados para cada rol y protegiendo los datos personales.
