import { z } from 'zod';

export const step1Schema = z.object({
  username: z.string()
    .min(3, 'Nazwa użytkownika musi mieć min. 3 znaki')
    .max(20, 'Nazwa użytkownika jest za długa'),
  email: z.string()
    .email('Niepoprawny format adresu e-mail'),
  password: z.string()
    .min(8, 'Hasło musi mieć co najmniej 8 znaków')
    .regex(/[A-Z]/, 'Hasło musi zawierać wielką literę')
    .regex(/[0-9]/, 'Hasło musi zawierać cyfrę'),
});

export type Step1Data = z.infer<typeof step1Schema>;