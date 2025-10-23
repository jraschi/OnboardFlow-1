import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TaskItem } from "./TaskItem";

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

interface TaskGroupProps {
  title: string;
  description?: string;
  tasks: Task[];
  defaultOpen?: boolean;
  onTaskToggle?: (taskId: string) => void;
}

export function TaskGroup({
  title,
  description,
  tasks,
  defaultOpen = false,
  onTaskToggle,
}: TaskGroupProps) {
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <Accordion type="single" collapsible defaultValue={defaultOpen ? "item" : undefined}>
      <AccordionItem value="item" className="border rounded-md px-4">
        <AccordionTrigger className="hover:no-underline" data-testid={`accordion-trigger-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          <div className="flex items-center justify-between w-full pr-4">
            <div className="text-left">
              <h3 className="font-semibold text-lg">{title}</h3>
              {description && (
                <p className="text-sm text-muted-foreground mt-1">{description}</p>
              )}
            </div>
            <div className="text-sm text-muted-foreground">
              {completedCount}/{totalCount} completed
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 pt-4">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                {...task}
                onToggle={() => onTaskToggle?.(task.id)}
              />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
