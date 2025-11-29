import axios from 'axios';
import API_BASE_URL, { setAuthToken, removeAuthToken } from './config';
import type { AuthRequest, AuthResponse, UsuarioRegisterDTO } from '../types';

export const authApi = {
  login: async (credentials: AuthRequest): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse | string>(
      `${API_BASE_URL}/auth/login`, // Esto llamará a /api/v1/auth/login
      {
        // Asegúrate de que estos nombres coincidan con tu AuthRequest.java
        correo: credentials.correo, 
        contrasena: credentials.contrasena 
      }
    );
    
    const token = typeof response.data === 'string' ? response.data : response.data.token;
    setAuthToken(token);
    return { token };
  },

  register: async (userData: UsuarioRegisterDTO): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse | string>(
      `${API_BASE_URL}/auth/register`,
      {
        // Mapeo exacto a tu Usuario.java
        nombre: userData.nombre,
        correo: userData.correo,
        contrasena: userData.contrasena,
        rol: userData.rol // 'CLIENTE', 'KIOSKERO', etc.
      }
    );
    
    const token = typeof response.data === 'string' ? response.data : response.data.token;
    setAuthToken(token);
    return { token };
  },

  logout: (): void => {
    removeAuthToken();
  },
};