// Respuesta de POST /api/auth/login y /api/auth/registro (AuthResponse.java)
export interface Sesion {
  token: string;
  nombre: string;
  email: string;
  rol: string;
}

export interface Credenciales {
  email: string;
  password: string;
}

export interface RegistroNuevo extends Credenciales {
  nombre: string;
}
