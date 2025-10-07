import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.todo);

  const handleSave = () => {
    onEdit(editText);
    setIsEditing(false);
  };

  return (
    <li style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '5px 10px',
      border: '1px solid #ccc',
      marginBottom: '5px'
    }}>
      <div>
        <input type="checkbox" checked={todo.completed} onChange={onToggle}/>
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
          />
        ) : (
          <span style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            marginLeft: '8px'
          }}>
            {todo.todo}
          </span>
        )}
      </div>
      <div>
        {isEditing ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}
        <button onClick={onDelete} style={{color: 'red', marginLeft: 5}}>Delete</button>
      </div>
    </li>
  );
}
