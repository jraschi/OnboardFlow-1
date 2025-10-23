import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  completed: number;
  total: number;
}

export function ProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const getColor = () => {
    if (percentage >= 90) return "text-success";
    if (percentage >= 50) return "text-primary";
    return "text-warning";
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className={`font-medium ${getColor()}`} data-testid="text-progress-percentage">
          {percentage}% Complete
        </span>
        <span className="text-muted-foreground" data-testid="text-progress-fraction">
          {completed} of {total} tasks
        </span>
      </div>
      <Progress value={percentage} className="h-2" data-testid="progress-bar" />
    </div>
  );
}
