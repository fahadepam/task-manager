import { useTaskContext } from '../../../../context/TaskContext.jsx';
import './TaskCounter.css';

export const TaskCounter = () => {
  const { stats } = useTaskContext();
  
  return (
    <div className="task-counter">
      <div className="counter-item">
        <span className="counter-value">{stats.total}</span>
        <span className="counter-label">Total</span>
      </div>
      <div className="counter-item">
        <span className="counter-value">{stats.completed}</span>
        <span className="counter-label">Completed</span>
      </div>
      <div className="counter-item">
        <span className="counter-value">{stats.incomplete}</span>
        <span className="counter-label">Remaining</span>
      </div>
    </div>
  );
};