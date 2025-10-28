import { useState, memo } from 'react';
import './TaskItem.css';

const getPriorityClass = (priority) => {
  switch (priority) {
    case 'high': return 'priority-high';
    case 'medium': return 'priority-medium';
    case 'low': return 'priority-low';
    default: return 'priority-medium';
  }
};

export const TaskItem = memo(({ task, onToggle, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleEdit = () => {
    if (isEditing) {
      onEdit(task.id, editTitle);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };


  return (
    <div className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.status === 'completed'}
        onChange={() => onToggle(task.id)}
        className="task-checkbox"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="task-edit-input"
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleEdit();
            if (e.key === 'Escape') handleCancel();
          }}
          autoFocus
        />
      ) : (
        <span className="task-title">{task.title}</span>
      )}
      
      <span className={`task-priority ${getPriorityClass(task.priority)}`}>
        {task.priority}
      </span>
      
      <div className="task-actions">
        {isEditing ? (
          <>
            <button onClick={handleEdit} className="btn-save">Save</button>
            <button onClick={handleCancel} className="btn-cancel">Cancel</button>
          </>
        ) : (
          <>
            <button onClick={handleEdit} className="btn-edit">Edit</button>
            <button onClick={() => onDelete(task.id)} className="btn-delete">Delete</button>
          </>
        )}
      </div>
    </div>
  );
});
