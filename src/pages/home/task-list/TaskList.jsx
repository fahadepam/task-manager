import { useMemo, useState, useCallback, memo } from 'react';
import { TaskItem } from './task-item/TaskItem.jsx';
import './TaskList.css';
import { useTaskContext } from "../../../context/TaskContext.jsx";
import { TaskFilters } from "./task-filters/TaskFilters.jsx";

export const TaskList = memo(() => {
  const { tasks, toggleTask, deleteTask, updateTask } = useTaskContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState();

  const filteredTasks = useMemo(() =>
    tasks.filter(task => {
      const matchesFilter = filter ? task.status === filter : true;
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    })
  , [tasks, searchQuery, filter])

  const handleOnSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleFilterChange = useCallback((filter) => {
    setFilter(filter);
  }, []);

  const handleEdit = useCallback((id, title) => {
    updateTask(id, { title });
  }, [updateTask]);

  return (
    <div className="task-list">
      <h2 className="task-list-title">Tasks</h2>
      <TaskFilters onSearch={handleOnSearch} onFilterChange={handleFilterChange} />
      {filteredTasks.length === 0 ? (
        <p className="no-tasks">No tasks available</p>
      ) : (
        <div className="task-list-items">
          {filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onEdit={handleEdit}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
});
