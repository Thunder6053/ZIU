import { useMemo } from 'react';
import { List, ListItem, ListItemText, ListItemIcon, Checkbox, IconButton, Typography, Paper, Chip } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Todo } from '../types/todo.types';

interface TodoListProps {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed'; // Dodano prop filter 
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ todos, filter, onToggle, onDelete }: TodoListProps) {
  // TODO 1: Filtrowanie z użyciem useMemo 
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });
  }, [todos, filter]);

  if (filteredTodos.length === 0) {
    return (
      <Typography color='text.secondary' textAlign='center' sx={{ py: 4 }}>
        Brak zadań dla wybranego filtru.
      </Typography>
    );
  }

  return (
    <Paper variant='outlined' sx={{ overflow: 'hidden' }}>
      <List disablePadding>
        {filteredTodos.map((todo, idx) => (
          <ListItem 
            key={todo.id} 
            divider={idx < filteredTodos.length - 1}
            secondaryAction={
              <IconButton color='error' onClick={() => onDelete(todo.id)}><DeleteOutlineIcon /></IconButton>
            }
          >
            <ListItemIcon>
              <Checkbox checked={todo.completed} onChange={() => onToggle(todo.id)} />
            </ListItemIcon>
            <ListItemText 
              primary={todo.text} 
              sx={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? 'text.disabled' : 'text.primary' }} 
            />
            {todo.completed && <Chip label='Ukończone' size='small' color='success' sx={{ mr: 1 }} />}
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}