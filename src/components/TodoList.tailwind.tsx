{/* Wewnątrz pętli todos.map w TodoList.tailwind.tsx */}
<li key={todo.id} className={`flex items-center gap-3 px-4 py-3 ${todo.completed ? 'bg-gray-50' : 'bg-white'}`}>
  {/* TODO 6: Checkbox */}
  <input 
    type='checkbox' 
    checked={todo.completed} 
    onChange={() => onToggle(todo.id)}
    className='w-5 h-5 rounded border-gray-300 text-brand-500 focus:ring-brand-500' 
  />
  
  {/* TODO 7: Span z tekstem */}
  <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
    {todo.text}
  </span>
  
  {/* TODO 8: Przycisk usuwania */}
  <button 
    onClick={() => onDelete(todo.id)}
    className='text-danger hover:text-red-700 font-medium text-sm transition-colors'
  >
    Usuń
  </button>
</li>