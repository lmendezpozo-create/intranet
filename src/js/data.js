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
export const students = [{ id: 3, name: 'Lucía Gómez', course: '10.º B' }, { id: 4, name: 'Diego Ramírez', course: '10.º B' }, { id: 5, name: 'Sofía Castillo', course: '10.º B' }];
export const grades = [{ studentId: 3, subject: 'Matemáticas', score: 85 }, { studentId: 3, subject: 'Inglés', score: 92 }, { studentId: 3, subject: 'Programación', score: 78 }, { studentId: 4, subject: 'Matemáticas', score: 76 }];
export const attendanceRecords = [{ studentId: 3, date: '10 ago. 2026', status: 'Presente' }, { studentId: 3, date: '11 ago. 2026', status: 'Presente' }, { studentId: 4, date: '11 ago. 2026', status: 'Tardía' }];
