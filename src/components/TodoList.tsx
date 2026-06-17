import { useMemo } from 'react';
import { List, ListItem, ListItemText, ListItemIcon, Checkbox, IconButton, Typography, Paper, Chip } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Todo } from '../types/todo.types'

interface TodoListProps {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ todos, filter, onToggle, onDelete }: TodoListProps) {
  const filteredTodos = useMemo(() => {
    return todos.filter(t => {
      if (filter === 'active') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    });
  }, [todos, filter]);

  return (
    <Paper variant='outlined'>
      <List disablePadding>
        {filteredTodos.map((todo) => (
          <ListItem 
            key={todo.id} 
            divider 
            secondaryAction={
              <IconButton color='error' onClick={() => onDelete(todo.id)}><DeleteOutlineIcon /></IconButton>
            }
          >
            <ListItemIcon>
              <Checkbox checked={todo.completed} onChange={() => onToggle(todo.id)} />
            </ListItemIcon>
            <ListItemText 
              primary={todo.text} 
              sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }} 
            />
            {todo.completed && <Chip label='Gotowe' size='small' color='success' />}
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}