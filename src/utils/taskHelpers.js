import { PRIORITY_LEVELS, TASK_STATUS } from './constants.js';

export const generateTaskId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const createTask = (title, priority = PRIORITY_LEVELS.MEDIUM) => {
  return {
    id: generateTaskId(),
    title: title.trim(),
    priority,
    status: TASK_STATUS.INCOMPLETE,
    createdAt: new Date(),
    completedAt: null
  };
};

export const toggleTaskStatus = (task) => {
  const isCompleted = task.status === TASK_STATUS.COMPLETED;
  return {
    ...task,
    status: isCompleted ? TASK_STATUS.INCOMPLETE : TASK_STATUS.COMPLETED,
    completedAt: isCompleted ? null : new Date()
  };
};

export const getTaskStats = (tasks) => {
  const completed = tasks.filter(task => task.status === TASK_STATUS.COMPLETED).length;
  return {
    total: tasks.length,
    completed,
    incomplete: tasks.length - completed,
  };
};