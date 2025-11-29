import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Extrae de forma segura un mensaje de error desde distintos shapes de error.
 * Acepta `unknown` y devuelve una cadena segura.
 */
export function getErrorMessage(err: unknown, fallback = 'Error inesperado') {
  if (err instanceof Error) return err.message;
  if (typeof err === 'object' && err !== null) {
    const maybe = err as { response?: { data?: { message?: unknown } } };
    const msg = maybe.response?.data?.message;
    if (typeof msg === 'string') return msg;
  }
  return fallback;
}

