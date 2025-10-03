export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '8px',
        padding: '5px 10px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        backgroundColor: todo.completed ? '#f0f0f0' : '#fff'
      }}
    >
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
        />
        <span
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            marginLeft: '8px'
          }}
        >
          {todo.todo}
        </span>
      </div>
      <button onClick={onDelete} style={{ color: 'red' }}>Delete</button>
    </li>
  );
}
