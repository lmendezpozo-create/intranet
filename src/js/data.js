export const users = [
  { id: 1, name: 'Ana Morales', email: 'ana@horizonte.edu', password: 'admin123', role: 'admin', initials: 'AM' },
  { id: 2, name: 'Carlos Pérez', email: 'carlos@horizonte.edu', password: 'docente123', role: 'teacher', initials: 'CP' },
  { id: 3, name: 'Lucía Gómez', email: 'lucia@horizonte.edu', password: 'estudiante123', role: 'student', initials: 'LG' },
];
export const roleLabels = { admin: 'Administración', teacher: 'Docente', student: 'Estudiante / Familia' };
export const permissions = {
  admin: ['dashboard', 'users', 'grades', 'attendance', 'announcements', 'schedule', 'calendar', 'materials', 'reservations'],
  teacher: ['dashboard', 'grades', 'attendance', 'announcements', 'schedule', 'calendar', 'materials', 'reservations'],
  student: ['dashboard', 'grades', 'attendance', 'announcements', 'schedule', 'calendar', 'materials'],
};
export const navigation = [['dashboard', 'Resumen', '▦'], ['users', 'Usuarios', '◎'], ['grades', 'Calificaciones', '▤'], ['attendance', 'Asistencia', '◷'], ['announcements', 'Comunicados', '◉'], ['schedule', 'Horario', '▥'], ['calendar', 'Calendario', '□'], ['materials', 'Material y tareas', '▱'], ['reservations', 'Aulas y recursos', '⌂']];
