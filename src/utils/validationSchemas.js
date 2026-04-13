// src/utils/validationSchemas.js
import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string('El email es requerido').email('Email inválido').min(1, 'El email es requerido'),
  password: z
    .string('La contraseña es requerida')
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .min(1, 'La contraseña es requerida'),
})

/**
 * @typedef {z.infer<typeof loginSchema>} LoginFormData
 */
