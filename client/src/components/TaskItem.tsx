import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface TaskItemProps {
  id: string;
  title: string;
  description?: string;
  responsible: string;
  dueDate?: Date;
  completed: boolean;
  completedAt?: Date;
  isOverdue?: boolean;
  onToggle?: () => void;
}

export function TaskItem({
  id,
  title,
  description,
  responsible,
  dueDate,
  completed,
  completedAt,
  isOverdue,
  onToggle,
}: TaskItemProps) {
  const borderClass = isOverdue && !completed ? "border-l-4 border-l-destructive" : "";

  return (
    <div
      className={`p-4 rounded-md border bg-card ${borderClass} ${completed ? "opacity-70" : ""}`}
      data-testid={`task-item-${id}`}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          checked={completed}
          onCheckedChange={onToggle}
          className="mt-1"
          data-testid={`checkbox-task-${id}`}
        />
        <div className="flex-1 space-y-2">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <h4
                className={`font-medium ${completed ? "line-through" : ""}`}
                data-testid={`text-task-title-${id}`}
              >
                {title}
              </h4>
              {description && (
                <p className="text-sm text-muted-foreground mt-1" data-testid={`text-task-description-${id}`}>
                  {description}
                </p>
              )}
            </div>
            <div className="flex gap-2 flex-wrap">
              <Badge variant="secondary" data-testid={`badge-responsible-${id}`}>
                {responsible}
              </Badge>
              {dueDate && !completed && (
                <Badge
                  variant={isOverdue ? "destructive" : "outline"}
                  data-testid={`badge-duedate-${id}`}
                >
                  Due: {format(dueDate, "MMM d")}
                </Badge>
              )}
            </div>
          </div>
          {completed && completedAt && (
            <p className="text-xs text-muted-foreground font-mono" data-testid={`text-completed-timestamp-${id}`}>
              Completed: {format(completedAt, "MMM d, yyyy 'at' h:mm a")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
