import { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material'; // [cite: 158]
import AddIcon from '@mui/icons-material/Add'; // [cite: 159]

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');
  };

  return (
    <Box sx={{ mb: 3 }}> {/* [cite: 171] */}
      <Typography variant='h6' sx={{ mb: 1 }}> {/* [cite: 172] */}
        Dodaj nowe zadanie
      </Typography>
      <Box sx={{ display: 'flex', gap: 1 }}> {/* [cite: 175] */}
        <TextField
          fullWidth // [cite: 177]
          placeholder='Wpisz treść zadania...' // [cite: 178]
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        />
        <Button
          variant='contained' // [cite: 184]
          startIcon={<AddIcon />} // [cite: 185]
          onClick={handleSubmit}
          disabled={!text.trim()} // [cite: 187]
        >
          Dodaj
        </Button>
      </Box>
    </Box>
  );
}