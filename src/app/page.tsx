'use client';

import { useState, useMemo, useEffect } from 'react';
import { generateMockTasks, Task } from '../lib/mockData';
import { TaskList } from '../components/TaskList';
import { TaskDetail } from '../components/TaskDetail';
import { Modal } from '../components/Modal';
import { Plus } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Initialize tasks
  useEffect(() => {
    setTasks(generateMockTasks(2000));
  }, []);

  // Filter tasks based on search term
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => 
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [tasks, searchTerm]);

  const selectedTask = useMemo(() => {
    return tasks.find(t => t.id === selectedTaskId);
  }, [tasks, selectedTaskId]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we'd collect form data here
    const newTask: Task = {
      id: `task-${tasks.length + 1}`,
      title: 'New Task from Modal',
      description: 'This task was added via the smoothly animated modal.',
      status: 'todo',
      dueDate: new Date().toISOString().split('T')[0],
    };
    setTasks([newTask, ...tasks]);
    setIsModalOpen(false);
    setSelectedTaskId(newTask.id);
  };

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>My Tasks</h2>
          <button 
            className={styles.addButton} 
            onClick={() => setIsModalOpen(true)}
            title="Add New Task"
          >
            <Plus size={20} />
          </button>
        </div>
        <TaskList
          tasks={filteredTasks}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSelectTask={(task) => setSelectedTaskId(task.id)}
          selectedTaskId={selectedTaskId}
        />
      </aside>

      <main className={styles.main}>
        <TaskDetail task={selectedTask} />
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Create New Task"
      >
        <form className={styles.addForm} onSubmit={handleAddTask}>
          <div className={styles.formGroup}>
            <label>Task Title</label>
            <input type="text" placeholder="What needs to be done?" required />
          </div>
          <div className={styles.formGroup}>
            <label>Description</label>
            <textarea placeholder="Add some details..." rows={4} />
          </div>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Status</label>
              <select>
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Due Date</label>
              <input type="date" />
            </div>
          </div>
          <button type="submit" className={styles.submitButton}>Create Task</button>
        </form>
      </Modal>
    </div>
  );
}
