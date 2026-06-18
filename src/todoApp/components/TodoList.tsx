import { useMemo } from 'react';
import { List, ListItem, ListItemText, ListItemIcon, Checkbox, IconButton, Box, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Todo } from '../types/todo.types';

export default function TodoList({ todos, onToggle, onDelete }: { todos: Todo[], onToggle: (id: string) => void, onDelete: (id: string) => void }) {
  
  return (
    <Box sx={{ mt: 3 }}>
      {/* Region ogłaszający zmiany dla czytników (Lab 8) */}
      <Box role="status" aria-live="polite" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
        Liczba zadań na liście: {todos.length}
      </Box>

      <List>
        {todos.map((todo) => (
          <ListItem 
            key={todo.id}
            secondaryAction={
              <IconButton edge="end" aria-label={`Usuń zadanie: ${todo.text}`} onClick={() => onDelete(todo.id)}>
                <DeleteIcon />
              </IconButton>
            }
          >
            <ListItemIcon>
              <Checkbox 
                checked={todo.completed} 
                onChange={() => onToggle(todo.id)}
                inputProps={{ 'aria-label': `Oznacz jako ${todo.completed ? 'nieukończone' : 'ukończone'}` }}
              />
            </ListItemIcon>
            <ListItemText 
              primary={todo.text} 
              sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}