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

export const drinkSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  type_id: z
    .number({ invalid_type_error: 'Debes seleccionar un tipo.' })
    .positive('Debes seleccionar un tipo.'),
  price: z
    .number({ invalid_type_error: 'El precio es requerido.' })
    .positive('El precio debe ser mayor que cero.'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  ingredients: z.string().min(10, 'Los ingredientes deben tener al menos 10 caracteres.'),
  image: z.string().url('Debe ser una URL válida.').min(1, 'La imagen es requerida.'),
})

/**
 * @typedef {z.infer<typeof drinkSchema>} DrinkFormData
 */
