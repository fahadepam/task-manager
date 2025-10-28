import { memo } from 'react';
import Input from '../../../../components/input/Input.jsx';
import './TaskFilters.css';
import { TASK_STATUS } from "../../../../utils/constants.js";
import { useDebounce } from "../../../../hooks/useDebounce.js";

export const TaskFilters = memo(({ onSearch, onFilterChange }) => {
  const debouncedSearch = useDebounce(onSearch, 300);
  return (
    <div className="task-filters">
      <div className="task-filters__search">
        <Input
          type="text"
          placeholder="Search tasks..."
          onChange={(e) => debouncedSearch(e.target.value)}
        />
      </div>
      
      <div className="task-filters__status">
        <select
          className="task-filters__select"
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="">All Tasks</option>
          <option value={TASK_STATUS.INCOMPLETE}>Incomplete</option>
          <option value={TASK_STATUS.COMPLETED}>Complete</option>
        </select>
      </div>
    </div>
  );
});
