import {useState, useCallback, useEffect, useMemo} from 'react';
import { createTask, toggleTaskStatus, getTaskStats } from '../utils/taskHelpers.js';
import { LOCAL_STORAGE_KEYS } from "../utils/constants.js";

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.TASKS);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.warn('Failed to load tasks from localStorage:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch (error) {
      console.warn('Failed to save tasks to localStorage:', error);
    }
  }, [tasks]);

  const addTask = useCallback((title, priority) => {
    const newTask = createTask(title, priority);
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? toggleTaskStatus(task) : task
    ));
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(task => task.status !== 'completed'));
  }, []);

  const clearAll = useCallback(() => {
    setTasks([]);
  }, []);

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  return {
    tasks,
    addTask,
    deleteTask,
    toggleTask,
    updateTask,
    clearCompleted,
    clearAll,
    stats
  };
}
