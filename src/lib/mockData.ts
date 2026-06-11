export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

export const generateMockTasks = (count: number): Task[] => {
  const statuses: TaskStatus[] = ['todo', 'in-progress', 'done'];
  const tasks: Task[] = [];

  for (let i = 1; i <= count; i++) {
    tasks.push({
      id: `task-${i}`,
      title: `Task ${i}: ${['Implement', 'Review', 'Test', 'Deploy', 'Debug'][i % 5]} ${['Feature', 'Bug Fix', 'Refactor', 'Documentation', 'CI/CD'][i % 5]}`,
      description: `This is a detailed description for task ${i}. It includes information about what needs to be done and any relevant context for the task.`,
      status: statuses[i % 3],
      dueDate: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
  }

  return tasks;
};
