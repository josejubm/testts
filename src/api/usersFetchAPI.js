
const API_URL = import.meta.env.VITE_API_BACKEND_URL;


const getToken = () => localStorage.getItem('token');

const headers = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

/**
 * GET /users - Obtener todos los usuarios
 */
export const getUsers = async () => {
  const res = await fetch(`${API_URL}/users`, {
    method: 'GET',
    headers: headers(),
  });
  if (!res.ok) throw new Error('Error al obtener usuarios');
  return res.json();
};

/**
 * GET /users/{id} - Obtener un usuario por ID
 */
export const getUserById = async (id) => {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: 'GET',
    headers: headers(),
  });
  if (!res.ok) throw new Error(`Error al obtener usuario ${id}`);
  return res.json();
};

/**
 * POST /users - Crear nuevo usuario
 */
export const createUser = async (data) => {
  const res = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear usuario');
  return res.json();
};

/**
 * PUT /users/{id} - Actualizar usuario
 */
export const updateUser = async (id, data) => {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Error al actualizar usuario ${id}`);
  return res.json();
};

/**
 * DELETE /users/{id} - Eliminar usuario
 */
export const deleteUser = async (id) => {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: 'DELETE',
    headers: headers(),
  });
  if (!res.ok) throw new Error(`Error al eliminar usuario ${id}`);
  return res.ok;
};

