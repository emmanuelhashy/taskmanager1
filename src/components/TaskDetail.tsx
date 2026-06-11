'use client';

import { Task } from '../lib/mockData';
import styles from '../styles/TaskDetail.module.css';
import { Tooltip } from './Tooltip';
import { Calendar, Clock, CheckCircle2, Circle, PlayCircle, HelpCircle } from 'lucide-react';

interface TaskDetailProps {
  task?: Task;
}

export const TaskDetail = ({ task }: TaskDetailProps) => {
  if (!task) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>📝</div>
        <h3>Select a task to view details</h3>
        <p>Choose a task from the sidebar to see its full information.</p>
      </div>
    );
  }

  const getStatusIcon = () => {
    switch (task.status) {
      case 'done': return <CheckCircle2 size={18} />;
      case 'in-progress': return <PlayCircle size={18} />;
      default: return <Circle size={18} />;
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.statusRow}>
          <Tooltip content={
            <div className={styles.helpTooltip}>
              <HelpCircle size={14} style={{ marginBottom: -2, marginRight: 4 }} />
              <strong>Status Help:</strong>
              <p>This icon shows the current lifecycle stage of your task. It will automatically flip its position if it gets too close to the screen edge!</p>
            </div>
          }>
            <div className={`${styles.statusBadge} ${styles[task.status]}`}>
              {getStatusIcon()}
              <span>{task.status}</span>
            </div>
          </Tooltip>
        </div>
        <h1 className={styles.title}>{task.title}</h1>
      </header>

      <div className={styles.metaSection}>
        <div className={styles.metaItem}>
          <Calendar size={18} />
          <span>Due: {task.dueDate}</span>
        </div>
        <div className={styles.metaItem}>
          <Clock size={18} />
          <span>Created: Recently</span>
        </div>
      </div>

      <section className={styles.descriptionSection}>
        <h3>Description</h3>
        <p className={styles.description}>{task.description}</p>
      </section>
      
      <div className={styles.actions}>
        <button className={styles.primaryButton}>Mark as Done</button>
        <button className={styles.secondaryButton}>Edit Task</button>
      </div>
    </div>
  );
};
