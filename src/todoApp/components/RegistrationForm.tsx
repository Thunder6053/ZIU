import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, Stack } from '@mui/material';
import { registerSchema, type RegisterData } from '../schemas/registerSchema';

export default function RegistrationForm({ onNext }: { onNext: (data: RegisterData) => void }) {
  const { register, handleSubmit, formState: { errors, isValid } } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched'
  });

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate>
      <Stack spacing={3}>
        <TextField
          label="Użytkownik"
          {...register('username')}
          error={!!errors.username}
          helperText={errors.username?.message}
          inputProps={{ 'aria-required': 'true' }}
        />
        <TextField
          label="Email"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
          inputProps={{ 'aria-required': 'true' }}
        />
        <TextField
          label="Hasło"
          type="password"
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
          inputProps={{ 'aria-required': 'true' }}
        />
        <Button type="submit" variant="contained" disabled={!isValid}>
          Zarejestruj się
        </Button>
      </Stack>
    </form>
  );
}