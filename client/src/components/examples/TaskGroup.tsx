import { TaskGroup } from "../TaskGroup";
import { useState } from "react";

export default function TaskGroupExample() {
  interface Task {
    id: string;
    title: string;
    description?: string;
    responsible: string;
    dueDate?: Date;
    completed: boolean;
    completedAt?: Date;
    isOverdue?: boolean;
  }

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "I9 - Time Sensitive",
      description: "Ensures that the new hire I9 is completed immediately",
      responsible: "Hiring Manager",
      dueDate: new Date(2025, 0, 20),
      completed: false,
      isOverdue: false,
    },
    {
      id: "2",
      title: "Complete direct deposit, benefits, ADP setup",
      responsible: "HR",
      completed: true,
      completedAt: new Date(2025, 0, 15, 10, 30),
    },
    {
      id: "3",
      title: "Review / Sign policies: attendance, safety, dress code",
      responsible: "Hiring Manager",
      completed: false,
    },
  ]);

  const handleToggle = (taskId: string) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const newCompleted = !task.completed;
        if (newCompleted) {
          return { ...task, completed: true, completedAt: new Date() };
        } else {
          const { completedAt, ...rest } = task;
          return { ...rest, completed: false };
        }
      }
      return task;
    }));
  };

  return (
    <div className="p-8 bg-background max-w-4xl">
      <TaskGroup
        title="Day 1-3 Orientation & Safety"
        description="Introduce the company, culture, and basic operations"
        tasks={tasks}
        defaultOpen={true}
        onTaskToggle={handleToggle}
      />
    </div>
  );
}
