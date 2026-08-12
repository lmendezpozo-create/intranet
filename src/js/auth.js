import Swal from 'sweetalert2';
import { users } from './data.js';
const SESSION_KEY = 'horizonte-session';
export const getSession = () => { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch { return null; } };
export const login = async ({ email, password }) => {
  const user = users.find((item) => item.email === email.trim().toLowerCase() && item.password === password);
  if (!user) { await Swal.fire({ icon: 'error', title: 'Datos incorrectos', text: 'Revisa el correo y la contraseña.', confirmButtonText: 'Entendido' }); return null; }
  const session = { id: user.id, name: user.name, email: user.email, role: user.role, initials: user.initials };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  await Swal.fire({ icon: 'success', title: '¡Bienvenida!', text: `Has ingresado como ${user.name}.`, timer: 1500, showConfirmButton: false }); return session;
};
export const logout = async () => { const response = await Swal.fire({ icon: 'question', title: '¿Cerrar sesión?', text: 'Tendrás que iniciar sesión nuevamente.', showCancelButton: true, confirmButtonText: 'Cerrar sesión', cancelButtonText: 'Cancelar' }); if (response.isConfirmed) sessionStorage.removeItem(SESSION_KEY); return response.isConfirmed; };
