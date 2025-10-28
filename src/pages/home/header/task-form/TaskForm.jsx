import { useState } from 'react';
import { useTaskContext } from '../../../../context/TaskContext.jsx';
import Input from '../../../../components/input/Input.jsx';
import Button from '../../../../components/button/Button.jsx';
import './TaskForm.css';
import Modal from "../../../../components/Modal/Modal.jsx";

const TaskForm = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const { addTask } = useTaskContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) return;
    
    addTask(title.trim(), priority);
    setTitle('');
    setPriority('medium');
    onClose?.();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Task">
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="task-form__field">
          <label htmlFor="task-title" className="task-form__label">
            Task Title
          </label>
          <Input
            id="task-title"
            type="text"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="task-form__field">
          <label htmlFor="task-priority" className="task-form__label">
            Priority
          </label>
          <select
            id="task-priority"
            className="task-form__select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="task-form__actions">
          <Button type="button" onClick={onClose} className="task-form__cancel">
            Cancel
          </Button>
        <Button type="submit" disabled={!title.trim()}>
          Create Task
        </Button>
      </div>
      </form>
    </Modal>
  );
};

export default TaskForm;