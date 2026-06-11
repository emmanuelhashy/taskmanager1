'use client';

import { List } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { Task } from '../lib/mockData';
import styles from '../styles/TaskList.module.css';
import { Search, HelpCircle } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface TaskListProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  selectedTaskId?: string;
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const TaskList = ({ tasks, onSelectTask, selectedTaskId, searchTerm, onSearchChange }: TaskListProps) => {
  // The new rowComponent API expects these specific props
  const TaskRow = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const task = tasks[index];
    if (!task) return null;
    
    const isSelected = task.id === selectedTaskId;

    return (
      <div 
        style={style} 
        className={`${styles.taskItem} ${isSelected ? styles.selected : ''}`}
        onClick={() => onSelectTask(task)}
      >
        <div className={styles.taskTitle}>{task.title}</div>
        <div className={styles.taskMeta}>
          <Tooltip content={
            <div style={{ padding: '4px' }}>
              <strong>Status: {task.status.toUpperCase()}</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.75rem', opacity: 0.8 }}>
                Click card to see full details. Tooltip flips at edges!
              </p>
            </div>
          }>
            <span className={`${styles.status} ${styles[task.status]}`}>{task.status}</span>
          </Tooltip>
          <span className={styles.dueDate}>{task.dueDate}</span>
        </div>
      </div>
    );
  };


  return (
    <div className={styles.container}>
      <div className={styles.searchContainer}>
        <Search size={18} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search 2,000 tasks..."
          className={styles.searchInput}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className={styles.listWrapper}>
        <AutoSizer
          renderProp={({ height, width }) => (
            <List
              height={height ?? 0}
              rowCount={tasks.length}
              rowHeight={80}
              width={width ?? 0}
              rowComponent={TaskRow}
              rowProps={{}}
            />
          )}
        />
      </div>
    </div>
  );
};



