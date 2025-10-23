import { TaskItem } from "../TaskItem";
import { useState } from "react";

export default function TaskItemExample() {
  const [completed1, setCompleted1] = useState(false);
  const [completed2, setCompleted2] = useState(true);

  return (
    <div className="p-8 bg-background space-y-4 max-w-3xl">
      <TaskItem
        id="1"
        title="Complete direct deposit, benefits, ADP setup"
        description="Ensure all payroll and benefits information is collected and processed"
        responsible="HR"
        dueDate={new Date(2025, 0, 25)}
        completed={completed1}
        onToggle={() => setCompleted1(!completed1)}
      />
      <TaskItem
        id="2"
        title="Safety Training - Facility tour"
        description="Tour emphasizing emergency exits, first aid, and PPE"
        responsible="Safety Leader"
        completed={completed2}
        completedAt={new Date(2025, 0, 15, 14, 30)}
        onToggle={() => setCompleted2(!completed2)}
      />
      <TaskItem
        id="3"
        title="Blue Volt training initiation"
        responsible="Hiring Manager"
        dueDate={new Date(2025, 0, 10)}
        completed={false}
        isOverdue={true}
        onToggle={() => console.log("Toggle task 3")}
      />
    </div>
  );
}
