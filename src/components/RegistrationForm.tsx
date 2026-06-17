import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, Box, Typography, Stack } from '@mui/material';
import { step1Schema, Step1Data } from '../schemas/registerSchema';

export default function RegistrationForm({ onNext }: { onNext: (data: Step1Data) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    mode: 'onTouched', // Walidacja przy wyjściu z pola
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} noValidate sx={{ mt: 2 }}>
      <Typography variant="h6" gutterBottom>Krok 1: Dane podstawowe</Typography>
      
      <Stack spacing={3}>
        <TextField
          fullWidth
          label="Nazwa użytkownika"
          {...register('username')}
          error={!!errors.username}
          helperText={errors.username?.message}
          inputProps={{ 'aria-invalid': !!errors.username, 'aria-required': 'true' }}
        />

        <TextField
          fullWidth
          label="Email"
          type="email"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
          inputProps={{ 'aria-invalid': !!errors.email, 'aria-required': 'true' }}
        />

        <TextField
          fullWidth
          label="Hasło"
          type="password"
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
          inputProps={{ 'aria-invalid': !!errors.password, 'aria-required': 'true' }}
        />

        <Button 
          type="submit" 
          variant="contained" 
          disabled={!isValid}
          sx={{ mt: 2 }}
        >
          Dalej
        </Button>
      </Stack>
    </Box>
  );
}